import { NextResponse, after } from 'next/server';
import { getDb, ensureSchema } from '@/lib/db';
import { createMagicLink, getCurrentUser } from '@/lib/auth';
import { runAlertSearch, summarizeAlert } from '@/lib/alerts';
import { sendAlertCreatedEmail, sendMagicLinkEmail } from '@/lib/email';
import { REGION_NAMES } from '@/lib/flights/provider';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { recordUserLocation } from '@/lib/location';
import { DAILY_PRO_ERROR, isProAccount } from '@/lib/entitlements';
import { getFareGuidance } from '@/lib/fare-guidance';
import { recordEvent } from '@/lib/analytics';

// The first fare check runs after the response (see below) and a region
// search can take minutes, so give this route the full Hobby window.
export const maxDuration = 300;

type AlertInput = {
  origin: string;
  destinationMode: 'country' | 'airport' | 'region';
  destination: string;
  tripType?: 'round-trip' | 'one-way';
  maxPrice: number;
  airlineMode: string;
  maxStops: string;
  tripLength?: string;
  dateRange: string;
  dateStart?: string;
  dateEnd?: string;
  frequency: 'Daily' | 'Weekly' | 'Monthly';
  cabin: 'economy' | 'premium_economy' | 'business' | 'first';
  passengers?: number;
  email?: string;
};

function validEmail(email: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function validDate(value: string) { return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(`${value}T00:00:00Z`).getTime()); }

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AlertInput;
    const origin = String(body.origin ?? '').trim().toUpperCase();
    const destinationMode = body.destinationMode === 'country' ? 'country' : body.destinationMode === 'region' ? 'region' : 'airport';
    const destination = String(body.destination ?? '').trim();
    const tripType = body.tripType === 'one-way' ? 'one-way' : 'round-trip';
    const maxPrice = Number(body.maxPrice);
    const passengers = Number(body.passengers ?? 1);
    const dateRange = String(body.dateRange ?? 'Next 9 months').trim();
    const dateStart = body.dateStart ? String(body.dateStart).trim() : undefined;
    const dateEnd = body.dateEnd ? String(body.dateEnd).trim() : undefined;
    const rawAirlineMode = String(body.airlineMode ?? 'all').trim();
    const airlineMode = rawAirlineMode.toLowerCase() === 'all' ? 'all' : rawAirlineMode.toUpperCase();
    const cabin = body.cabin ?? 'economy';

    if (!/^[A-Z]{3}$/.test(origin)) return NextResponse.json({ error: 'Origin must be a three-letter airport code.' }, { status: 400 });
    if (destinationMode === 'airport' && !/^[A-Za-z]{3}$/.test(destination)) return NextResponse.json({ error: 'Destination airport must be a three-letter airport code.' }, { status: 400 });
    if (destinationMode === 'country' && !/^[A-Za-z]{2}$/.test(destination)) return NextResponse.json({ error: 'Destination country must be a two-letter country code.' }, { status: 400 });
    if (destinationMode === 'region' && !REGION_NAMES.includes(destination)) return NextResponse.json({ error: `Destination region must be one of: ${REGION_NAMES.join(', ')}.` }, { status: 400 });
    if (!Number.isFinite(maxPrice) || maxPrice <= 0) return NextResponse.json({ error: 'Enter a valid maximum price.' }, { status: 400 });
    if (!Number.isInteger(passengers) || passengers < 1 || passengers > 9) return NextResponse.json({ error: 'Choose between 1 and 9 passengers.' }, { status: 400 });
    if (!['Daily', 'Weekly', 'Monthly'].includes(body.frequency)) return NextResponse.json({ error: 'Choose a valid search frequency.' }, { status: 400 });
    if (!['economy', 'premium_economy', 'business', 'first'].includes(cabin)) return NextResponse.json({ error: 'Choose a valid cabin.' }, { status: 400 });
    if (dateRange === 'Custom dates') {
      if (!dateStart || !dateEnd || !validDate(dateStart) || !validDate(dateEnd)) return NextResponse.json({ error: 'Pick a valid departure and return date.' }, { status: 400 });
      if (tripType === 'round-trip' && dateEnd <= dateStart) return NextResponse.json({ error: 'The return date has to be after the departure date.' }, { status: 400 });
      const today = new Date().toISOString().slice(0, 10);
      if (dateStart < today) return NextResponse.json({ error: 'The departure date cannot be in the past.' }, { status: 400 });
    }

    const criteria = {
      origin,
      destinationMode,
      destination: destinationMode === 'region' ? destination : destination.toUpperCase(),
      tripType,
      maxPrice,
      airlineMode,
      maxStops: String(body.maxStops ?? '1'),
      tripLength: String(body.tripLength ?? '1–3 weeks'),
      dateRange,
      dateStart: dateRange === 'Custom dates' ? dateStart : undefined,
      dateEnd: dateRange === 'Custom dates' ? (tripType === 'one-way' ? dateStart : dateEnd) : undefined,
      frequency: body.frequency,
      cabin,
      passengers,
    } as const;

    await ensureSchema();
    const currentUser = await getCurrentUser();
    let userId = currentUser?.id;
    let signInEmailSent = false;
    const email = currentUser?.email ?? String(body.email ?? '').trim().toLowerCase();
    if (!validEmail(email)) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });

    // Throttle the anonymous path: a signed-out caller can otherwise mint
    // accounts and alerts for any email address at will.
    if (!userId) {
      const ip = getClientIp(request);
      if (!checkRateLimit(`alert-anon-email:${email}`, 5, 60 * 60 * 1000) || !checkRateLimit(`alert-anon-ip:${ip}`, 10, 60 * 60 * 1000)) {
        return NextResponse.json({ error: 'Too many alert requests. Try again later.' }, { status: 429 });
      }
    }

    // Signed-out creation no longer goes live: the alert is created inactive
    // and pending verification, and only becomes active when the owner clicks
    // the magic link (the coordinator wires activatePendingAlerts into the
    // verify route). No confirmation email and no initial search run until
    // then, so nothing is sent to an unverified address.
    const isAnonymous = !userId;
    if (isAnonymous) {
      const account = await createMagicLink(email);
      await sendMagicLinkEmail(email, account.url);
      userId = account.userId;
      signInEmailSent = true;
      // A signed-out watch creates the account too. Counting it here is
      // what keeps the signup number honest — the signup form alone
      // would miss everyone who arrived through a watch.
      if (account.isNewUser) {
        await recordEvent({ eventType: 'signup', request, props: { source: 'fare_watch', method: 'magic_link' } });
      }
    }

    const db = getDb();
    const client = await db.connect();
    let alertId = '';
    try {
      await client.query('BEGIN');
      await client.query('select pg_advisory_xact_lock(hashtextextended($1, 0))', [userId]);
      const accountResult = await client.query<{ plan: string; subscription_status: string; subscription_current_period_end: string | null; bonus_watches: number; search_credits: number }>('select plan, subscription_status, subscription_current_period_end, coalesce(bonus_watches, 0) as bonus_watches, coalesce(search_credits, 0) as search_credits from users where id = $1 limit 1', [userId]);
      const monthlyLimit = 1 + Number(accountResult.rows[0]?.bonus_watches ?? 0);
      // Daily checks are Pro-only, enforced here and not just in the
      // form: a tampered payload gets rejected, before any monthly
      // allowance or search credit is spent. Signed-out creation
      // resolves to the email's account first (and stays inactive
      // until that owner clicks the magic link), so the plan checked
      // is always the watch owner's.
      if (criteria.frequency === 'Daily' && !isProAccount(accountResult.rows[0])) {
        await client.query('ROLLBACK');
        return NextResponse.json({ error: DAILY_PRO_ERROR, code: 'DAILY_PRO_ONLY' }, { status: 403 });
      }
      if (!isProAccount(accountResult.rows[0])) {
        // Counts ALL alerts created this month, including soft-deleted ones —
        // deleting must not reset the free cap.
        const alertCountResult = await client.query<{ count: string }>(`select count(*)::text as count from alerts where user_id = $1 and created_at >= date_trunc('month', now())`, [userId]);
        if (Number(alertCountResult.rows[0]?.count ?? 0) >= monthlyLimit) {
          // Monthly allowance is spent first; only then draw on granted
          // search credits (admin grants, no expiry). Decrement happens in
          // this same locked transaction, so a failed insert rolls it back
          // and concurrent creations cannot double-spend a credit.
          const credits = Number(accountResult.rows[0]?.search_credits ?? 0);
          if (credits > 0) {
            await client.query('update users set search_credits = search_credits - 1 where id = $1 and search_credits > 0', [userId]);
          } else {
            await client.query('ROLLBACK');
            return NextResponse.json({ error: `Free accounts can create ${monthlyLimit} new watch${monthlyLimit === 1 ? '' : 'es'} each month. Upgrade to TripSignal Pro to create unlimited watches.`, code: 'FREE_ALERT_LIMIT', limit: monthlyLimit, period: 'month' }, { status: 403 });
          }
        }
      }
      const inserted = await client.query<{ id: string }>(
        isAnonymous
          ? `insert into alerts (email, user_id, criteria, frequency, active, pending_verification) values ($1, $2, $3::jsonb, $4, false, true) returning id`
          : `insert into alerts (email, user_id, criteria, frequency) values ($1, $2, $3::jsonb, $4) returning id`,
        [email, userId, JSON.stringify(criteria), criteria.frequency],
      );
      alertId = inserted.rows[0]?.id ?? '';
      if (!alertId) throw new Error('Could not create alert.');
      await client.query('COMMIT');
    } catch (error) {
      try { await client.query('ROLLBACK'); } catch {}
      throw error;
    } finally { client.release(); }

    // The transaction committed, so the watch is real. recordEvent
    // never throws, and it takes the page from the Referer, which is
    // how a watch started from a route page or a guide gets credited.
    await recordEvent({
      eventType: 'watch_created',
      request,
      props: {
        kind: 'fare_watch',
        origin: criteria.origin,
        destination: criteria.destination,
        destination_mode: criteria.destinationMode,
        trip_type: criteria.tripType,
        cabin: criteria.cabin,
        frequency: criteria.frequency,
        max_price: criteria.maxPrice,
        passengers: criteria.passengers,
        anonymous: isAnonymous,
        pending_verification: isAnonymous,
      },
    });
    if (!isAnonymous && userId) await recordUserLocation(userId);
    // Instant first look (Dec 17, 2026): what we've already observed
    // for this route, so creating a watch gives something back right
    // away. History only. Signed-in watches also get the existing live
    // first check below (it was already running; it just never told
    // anyone unless a fare qualified). Signed-out watches don't get a
    // live search until the owner verifies, so no credits burn on
    // unverified addresses.
    const guidance = destinationMode === 'region' ? null
      : await getFareGuidance({ origin, destination: criteria.destination, destinationMode, tripType, cabin }).catch(() => null);
    const firstCheck = {
      live: isAnonymous ? 'after-verification' : 'running',
      guidance,
      target: maxPrice,
      frequency: criteria.frequency,
    };
    if (isAnonymous) {
      return NextResponse.json({ alertId, active: false, pendingVerification: true, accountCreated: true, signInEmailSent, offers: [], confirmationSent: false, firstCheck });
    }

    // The confirmation email and the first fare check run after the
    // response is sent, so creating an alert returns right away instead
    // of hanging on "Creating your alert…" while a search runs. If the
    // background check is ever cut short, the daily worker still checks
    // the alert on schedule, and any fares found are emailed as usual.
    after(async () => {
      try { await sendAlertCreatedEmail(email, summarizeAlert(criteria)); }
      catch (error) { console.error('TripSignal confirmation email error:', error); }
      try { await runAlertSearch(alertId, email, criteria); }
      catch (error) { console.error('TripSignal initial alert search error:', error); }
    });

    return NextResponse.json({ alertId, active: true, accountCreated: !currentUser, signInEmailSent, offers: [], firstCheck });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not create alert.';
    console.error('TripSignal alert creation error:', error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
