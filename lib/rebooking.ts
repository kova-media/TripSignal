import type { PoolClient } from 'pg';
import type { CabinClass, FlightSearchCriteria } from './flights/types';
import { getChainedFlightProvider } from './flights/fallback';
import { getDb } from './db';
import { sendRebookingDropEmail } from './email';
import { sendPushToUser } from './push';

// Rebooking watches: the user already bought a ticket and tells TripSignal
// the route, dates, cabin and price paid. On the alerts cron, each due
// watch gets exactly ONE provider search for the exact
// booked dates — no sampling fan-out, because every search costs
// ScrapingAnt credits. If the cheapest fare for the same route/dates/cabin
// is at least $25 below what they paid, they get an email so they can look
// at rebooking for credit. A second email only goes out on a further $25
// drop below the last alerted price.

export const REBOOKING_DROP_THRESHOLD = 25;

export type RebookingWatch = {
  id: string;
  email: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string | null;
  cabin: CabinClass;
  pricePaid: number;
  lowestSeen: number | null;
  lastAlertedPrice: number | null;
};

// Activates rebooking watches created by a signed-out user once they click
// the magic link — same flow as activatePendingAlerts.
export async function activatePendingRebookingWatches(userId: string): Promise<number> {
  const db = getDb();
  const result = await db.query(
    'update rebooking_watches set active = true, pending_verification = false where user_id = $1 and pending_verification = true and deleted_at is null returning id',
    [userId],
  );
  return result.rowCount ?? 0;
}

function daysBetween(startIso: string, endIso: string) {
  const start = new Date(`${startIso}T00:00:00Z`).getTime();
  const end = new Date(`${endIso}T00:00:00Z`).getTime();
  return Math.round((end - start) / 86_400_000);
}

function buildCriteria(watch: RebookingWatch): FlightSearchCriteria {
  const tripDays = watch.returnDate ? daysBetween(watch.departureDate, watch.returnDate) : 0;
  return {
    origin: watch.origin,
    destination: { type: 'airport', value: watch.destination },
    tripType: watch.returnDate ? 'round-trip' : 'one-way',
    // No price cap: lowest_seen should record the real cheapest fare even
    // when it is above what the user paid (same as cheapest-dates).
    maxPrice: 25000,
    cabin: watch.cabin,
    airlines: [],
    maxStops: null,
    minTripDays: tripDays,
    maxTripDays: tripDays,
    departureStart: watch.departureDate,
    departureEnd: watch.departureDate,
    passengers: 1,
  };
}

// Per-watch advisory lock, same pattern as alerts, so overlapping cron runs
// cannot check (and email about) the same watch twice.
async function tryWatchLock(client: PoolClient, watchId: string): Promise<boolean> {
  try {
    const result = await client.query<{ locked: boolean }>(
      'select pg_try_advisory_lock(hashtextextended($1, 0)) as locked',
      [`rebooking:${watchId}`],
    );
    return result.rows[0]?.locked === true;
  } catch {
    return false;
  }
}

async function unlockWatch(client: PoolClient, watchId: string) {
  await client
    .query('select pg_advisory_unlock(hashtextextended($1, 0))', [`rebooking:${watchId}`])
    .catch(() => undefined);
}

export async function runRebookingChecks() {
  const db = getDb();
  const summary = { checked: 0, emailed: 0, errors: 0, skipped: 0, deactivated: 0 };

  // Trips that already departed are done — stop watching them.
  const deactivated = await db.query(
    `update rebooking_watches set active = false
     where active = true and deleted_at is null and departure_date < current_date
     returning id`,
  );
  summary.deactivated = deactivated.rowCount ?? 0;

  // Cadence follows the plan, because every search costs credits
  // (Dec 17, 2026): Pro watches are due after 20 hours (daily, even if
  // the cron is somehow triggered twice), free or ownerless watches
  // after 7 days. There's no user-facing frequency choice here, so the
  // worker is the whole enforcement — an existing free watch that was
  // running daily simply stops being due until its week is up, and an
  // upgrade makes it daily on the next run with nothing to re-pick.
  // A never-checked watch is due immediately on either plan.
  // Least-recently-checked first so a time-budget cutoff never starves
  // the same watches twice.
  const result = await db.query<{
    id: string;
    email: string;
    origin: string;
    destination: string;
    departure_date: string;
    return_date: string | null;
    cabin: CabinClass;
    price_paid: string;
    lowest_seen: string | null;
    last_alerted_price: string | null;
  }>(
    `select w.id, w.email, w.origin, w.destination,
            w.departure_date::text as departure_date,
            w.return_date::text as return_date,
            w.cabin, w.price_paid, w.lowest_seen, w.last_alerted_price
     from rebooking_watches w
     left join users u on u.id = w.user_id
     where w.active = true and w.pending_verification = false and w.deleted_at is null
       and w.departure_date >= current_date
       and (w.last_checked_at is null
            or ((coalesce(u.plan, 'free') <> 'free' or coalesce(u.subscription_status, '') in ('active', 'trialing', 'lifetime'))
                and w.last_checked_at <= now() - interval '20 hours')
            or w.last_checked_at <= now() - interval '7 days')
     order by w.last_checked_at asc nulls first, w.created_at asc`,
  );

  const provider = getChainedFlightProvider();
  // Soft time budget: this runs after runDueAlerts inside the same cron
  // function (300s Hobby limit, alerts budget ~200s). Stop starting new
  // watches after ~60s; skipped watches stay due for tomorrow.
  const runStartedAt = Date.now();
  const RUN_BUDGET_MS = 60_000;
  const interWatchGapMs = () => provider.name === 'flightpowers' ? 1000 : 8000 + Math.random() * 7000;
  const client = await db.connect();
  try {
    for (let index = 0; index < result.rows.length; index += 1) {
      const row = result.rows[index]!;
      if (index > 0 && Date.now() - runStartedAt > RUN_BUDGET_MS) {
        summary.skipped = result.rows.length - index;
        console.warn(
          `TripSignal rebooking worker stopped after ${Math.round((Date.now() - runStartedAt) / 1000)}s with ${summary.skipped} watch(es) still due; they will be checked next run.`,
        );
        break;
      }
      if (!(await tryWatchLock(client, row.id))) continue;
      const watch: RebookingWatch = {
        id: row.id,
        email: row.email,
        origin: row.origin,
        destination: row.destination,
        departureDate: row.departure_date,
        returnDate: row.return_date,
        cabin: row.cabin,
        pricePaid: Number(row.price_paid),
        lowestSeen: row.lowest_seen == null ? null : Number(row.lowest_seen),
        lastAlertedPrice: row.last_alerted_price == null ? null : Number(row.last_alerted_price),
      };
      summary.checked += 1;
      try {
        const offers = await provider.search(buildCriteria(watch));
        // Only fares for the exact booked dates count. If the provider
        // returns nearby dates, they are not the user's flight.
        const exact = offers.filter(
          (offer) =>
            Number.isFinite(offer.price) &&
            offer.price > 0 &&
            offer.departureDate === watch.departureDate &&
            (!watch.returnDate || offer.returnDate === watch.returnDate),
        );
        const cheapest = exact.sort((a, b) => a.price - b.price)[0] ?? null;

        let alertedPrice: number | null = null;
        if (
          cheapest &&
          cheapest.price <= watch.pricePaid - REBOOKING_DROP_THRESHOLD &&
          (watch.lastAlertedPrice == null ||
            cheapest.price <= watch.lastAlertedPrice - REBOOKING_DROP_THRESHOLD)
        ) {
          await sendRebookingDropEmail(
            watch.email,
            {
              origin: watch.origin,
              destination: watch.destination,
              departureDate: watch.departureDate,
              returnDate: watch.returnDate,
              cabin: watch.cabin,
              pricePaid: watch.pricePaid,
            },
            cheapest.price,
          );
          await sendPushToUser({ email: watch.email }, {
            title: `${watch.origin} → ${watch.destination} dropped to $${Math.round(cheapest.price).toLocaleString()}`,
            body: `You paid $${Math.round(watch.pricePaid).toLocaleString()}. Rebooking could save you money.`,
            url: '/rebooking',
            tag: `rebooking-${watch.id}`,
          }).catch(() => 0);
          alertedPrice = cheapest.price;
          summary.emailed += 1;
        }

        await db.query(
          `update rebooking_watches
           set last_checked_at = now(),
               lowest_seen = case
                 when $2::numeric is null then lowest_seen
                 when lowest_seen is null then $2::numeric
                 else least(lowest_seen, $2::numeric)
               end,
               last_alerted_price = coalesce($3::numeric, last_alerted_price)
           where id = $1`,
          [watch.id, cheapest ? cheapest.price : null, alertedPrice],
        );
      } catch (error) {
        // Search or email failed: leave last_checked_at unstamped so the
        // watch is retried tomorrow. Never email on a failed check.
        summary.errors += 1;
        console.error(`TripSignal rebooking watch ${watch.id} failed:`, error);
      } finally {
        await unlockWatch(client, row.id);
      }
      if (index < result.rows.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, interWatchGapMs()));
      }
    }
  } finally {
    client.release();
  }
  return summary;
}
