import type { PoolClient } from 'pg';
import type { FlightOffer, FlightSearchCriteria } from './flights/types';
import { getFlightProvider } from './flights/provider';
import { getChainedFlightProvider } from './flights/fallback';
import { recentFallbackDiagnostics, summarizeFallbackDiagnostics } from './flights/fallback-shared';
import { recentScrapingAntDiagnostics, summarizeScrapingAntDiagnostics } from './flights/scrapingant';
import { getDb } from './db';
import { sendFareSignalEmail, sendMonthlyDigestEmail } from './email';
import { isSmsConfigured, sendSmsAlert } from './sms';
import { sendPushToUser } from './push';

// Returns true when there was nothing to send or the SMS went out, false
// when the Twilio send failed (so the caller can flag it for retry).
async function sendSmsSignal(alertId: string, offer: FlightOffer | undefined): Promise<boolean> {
  if (!offer || !isSmsConfigured()) return true;
  const db = getDb();
  const result = await db.query<{ phone: string | null; sms_opt_in: boolean }>('select u.phone, coalesce(u.sms_opt_in, false) as sms_opt_in from users u join alerts a on a.user_id = u.id where a.id = $1 limit 1', [alertId]);
  const row = result.rows[0];
  if (!row?.sms_opt_in || !row.phone) return true;
  const message = `TripSignal: $${Math.round(offer.price).toLocaleString()} ${offer.origin}→${offer.destination} is under your target. Check your email for details.`;
  try {
    await sendSmsAlert(row.phone, message);
    return true;
  } catch (error) {
    console.error('TripSignal SMS alert failed:', error);
    return false;
  }
}

// Retry SMS sends that failed on an earlier run. The offer JSON is stored
// on the signal row, so the retry needs no fresh search.
async function retryFailedSms(alertId: string) {
  const db = getDb();
  let failed: Array<{ id: string; offer: FlightOffer }>;
  try {
    const result = await db.query<{ id: string; offer: FlightOffer }>('select id, offer from signals where alert_id = $1 and sms_failed = true order by sent_at asc', [alertId]);
    failed = result.rows;
  } catch (error) {
    console.error(`TripSignal SMS retry lookup failed for alert ${alertId}:`, error);
    return;
  }
  for (const signal of failed) {
    const ok = await sendSmsSignal(alertId, signal.offer);
    if (ok) await db.query('update signals set sms_failed = false where id = $1', [signal.id]).catch(() => undefined);
  }
}

// Activates alerts created by a signed-out user once they click the magic
// link. Wired into the magic-link verify route by the coordinator; this
// helper only performs the activation.
export async function activatePendingAlerts(userId: string): Promise<number> {
  const db = getDb();
  const result = await db.query('update alerts set active = true, pending_verification = false where user_id = $1 and pending_verification = true and deleted_at is null returning id', [userId]);
  return result.rowCount ?? 0;
}

// Per-alert advisory lock so cron and an admin "Run now" cannot process
// the same alert at the same time. Held on the caller's dedicated client
// and released after the alert is done.
async function tryAlertLock(client: PoolClient, alertId: string): Promise<boolean> {
  try {
    const result = await client.query<{ locked: boolean }>('select pg_try_advisory_lock(hashtextextended($1, 0)) as locked', [alertId]);
    return result.rows[0]?.locked === true;
  } catch {
    return false;
  }
}

async function unlockAlert(client: PoolClient, alertId: string) {
  await client.query('select pg_advisory_unlock(hashtextextended($1, 0))', [alertId]).catch(() => undefined);
}

type AlertCriteria = {
  origin: string; destinationMode: 'country' | 'airport' | 'region'; destination: string; tripType?: 'round-trip' | 'one-way'; maxPrice: number; airlineMode: string; maxStops: string; tripLength: string; dateRange: string; dateStart?: string; dateEnd?: string; frequency: 'Daily' | 'Weekly' | 'Monthly'; cabin: 'economy' | 'premium_economy' | 'business' | 'first'; passengers?: number;
};
function tripDays(value: string): [number, number] { switch (value) { case '3–7 days': return [3, 7]; case '1–2 weeks': return [7, 14]; case '1–4 weeks': return [7, 28]; default: return [7, 21]; } }
function windowDays(value: string) { switch (value) { case 'Next 3 months': return 90; case 'Next 6 months': return 180; case 'Next 9 months': case 'Next 12 months': return 270; default: return 90; } }
function dateRangeBounds(alert: AlertCriteria): [string, string] { if (alert.dateStart && alert.dateEnd) return [alert.dateStart, alert.dateEnd]; const start = new Date(); const end = new Date(start); end.setUTCDate(end.getUTCDate() + windowDays(alert.dateRange)); return [start.toISOString().slice(0, 10), end.toISOString().slice(0, 10)]; }
function nextDepartureDate(alert: AlertCriteria, salt = 0) { const [startValue, endValue] = dateRangeBounds(alert); const start = new Date(`${startValue}T00:00:00Z`); const end = new Date(`${endValue}T00:00:00Z`); const [, maxTripDays] = tripDays(alert.tripLength); const spanDays = Math.max(0, Math.round((end.getTime() - start.getTime()) / 86_400_000)); const latestDepartureOffset = alert.tripType === 'one-way' ? spanDays : Math.max(0, spanDays - maxTripDays); const sampleCount: number = alert.destinationMode === 'airport' ? 4 : 2; const index = salt % sampleCount; const offset = Math.round((latestDepartureOffset * index) / (sampleCount - 1)); start.setUTCDate(start.getUTCDate() + offset); return start.toISOString().slice(0, 10); }
function buildCriteria(alert: AlertCriteria, salt = 0): FlightSearchCriteria { const [minTripDays, maxTripDays] = tripDays(alert.tripLength); const allAirlines = alert.airlineMode.toLowerCase() === 'all';
  // Specific dates (Dec 17, 2026): 'Custom dates' with a return after
  // departure means those exact dates, the same shape rebooking uses —
  // departure pinned, trip length fixed to the gap, no sampling or
  // rotation. A legacy custom watch with dateStart === dateEnd (the old
  // single-date field) keeps its old meaning: exact departure, rotating
  // trip length. One-way custom pins the departure either way.
  const exact = alert.dateRange === 'Custom dates' && alert.dateStart && alert.dateEnd && (alert.tripType === 'one-way' || alert.dateEnd > alert.dateStart)
    ? { departure: alert.dateStart, days: alert.tripType === 'one-way' ? 0 : Math.round((new Date(`${alert.dateEnd}T00:00:00Z`).getTime() - new Date(`${alert.dateStart}T00:00:00Z`).getTime()) / 86_400_000) }
    : null;
  if (exact) return { origin: alert.origin, destination: alert.destinationMode === 'airport' ? { type: 'airport', value: alert.destination.toUpperCase() } : alert.destinationMode === 'country' ? { type: 'country', value: alert.destination.toUpperCase() } : { type: 'region', value: alert.destination }, tripType: alert.tripType === 'one-way' ? 'one-way' : 'round-trip', maxPrice: alert.maxPrice, cabin: alert.cabin, airlines: allAirlines ? [] : [alert.airlineMode.toUpperCase()], maxStops: alert.maxStops === 'any' ? null : Number(alert.maxStops), minTripDays: exact.days, maxTripDays: exact.days, departureStart: exact.departure, departureEnd: exact.departure, passengers: alert.passengers ?? 1 };
  const departureStart = nextDepartureDate(alert, salt); const [, windowEnd] = dateRangeBounds(alert);
  // Credit trim (Dec 14, 2026): check ONE trip length per day, rotating
  // min/mid/max across days, instead of all three return dates in every
  // check. The provider fans out one fetch per return date, so this cuts
  // a watch check from 3 fetches per departure sample to 1. Coverage is
  // preserved over a 3-day cycle; fares persist for days, not hours.
  const day = Math.floor(Date.now() / 86_400_000);
  const tripLengthChoices = [...new Set([minTripDays, Math.round((minTripDays + maxTripDays) / 2), maxTripDays])];
  const pickedTripDays = tripLengthChoices[day % tripLengthChoices.length]!;
  return { origin: alert.origin, destination: alert.destinationMode === 'airport' ? { type: 'airport', value: alert.destination.toUpperCase() } : alert.destinationMode === 'country' ? { type: 'country', value: alert.destination.toUpperCase() } : { type: 'region', value: alert.destination }, tripType: alert.tripType === 'one-way' ? 'one-way' : 'round-trip', maxPrice: alert.maxPrice, cabin: alert.cabin, airlines: allAirlines ? [] : [alert.airlineMode.toUpperCase()], maxStops: alert.maxStops === 'any' ? null : Number(alert.maxStops), minTripDays: pickedTripDays, maxTripDays: pickedTripDays, departureStart, departureEnd: windowEnd, passengers: alert.passengers ?? 1 }; }
export function summarizeAlert(alert: AlertCriteria) { const destination = alert.destinationMode === 'airport' ? alert.destination.toUpperCase() : alert.destinationMode === 'country' ? alert.destination.toUpperCase() : alert.destination; const cabin = alert.cabin === 'premium_economy' ? 'Premium economy' : alert.cabin === 'business' ? 'Business' : alert.cabin === 'first' ? 'First class' : 'Economy'; const tripType = alert.tripType === 'one-way' ? 'One way' : 'Round trip'; return `${alert.origin} → ${destination} · ${tripType} · ${cabin} · under $${alert.maxPrice.toLocaleString()} · ${alert.dateRange === 'Custom dates' && alert.dateStart ? (alert.tripType === 'one-way' || !alert.dateEnd || alert.dateEnd === alert.dateStart ? alert.dateStart : `${alert.dateStart} to ${alert.dateEnd}`) : alert.dateRange} · ${alert.frequency}`; }
export async function runAlertSearch(alertId: string, email: string, criteria: AlertCriteria) {
  const db = getDb();
  await retryFailedSms(alertId);
  const runInserted = await db.query<{ id: string }>('insert into alert_runs (alert_id, status) values ($1, $2) returning id', [alertId, 'running']); const runId = runInserted.rows[0]?.id;
  // last_checked_at is stamped only after a check completes successfully.
  // Stamping it before the email send used to lose the notification until
  // the next due interval when the send failed; the signals dedup check
  // makes a re-send on the next run safe.
  const markChecked = async (offersFound: number, emailSent: boolean, lowestPrice?: number, qualifyingFound?: number) => {
    await db.query('update alerts set last_checked_at = now() where id = $1', [alertId]);
    if (runId) await db.query('update alert_runs set status = $1, finished_at = now(), offers_found = $2, email_sent = $3, lowest_price = $4, qualifying_found = $5 where id = $6', ['success', offersFound, emailSent, lowestPrice ?? null, qualifyingFound ?? null, runId]);
  };
  const runStartedAt = Date.now();
  try {
    const provider = getChainedFlightProvider();
    // Nov 14, 2026 (free mitigation for Google rate-limiting): an airport
    // alert used to sample 4 departure dates across its window (salts 0-3),
    // 3 return dates each — 12 requests per alert. Then earliest+latest
    // departure dates (salts 0 and 3) — 6 requests.
    // Dec 14, 2026 (ScrapingAnt credit budget: ~6,355 credits left,
    // renewal Jan 3, ~317/day to stay under): ONE departure sample per
    // day, alternating earliest/latest by day, and one rotating trip
    // length (see buildCriteria) — 1 request per airport alert per day,
    // full coverage over a 6-day cycle. Region/country alerts still do
    // one search over up to 6 airports, now 1 return date instead of 2.
    const day = Math.floor(Date.now() / 86_400_000);
    // Rotate through ALL FOUR departure samples (Dec 17, 2026). The trim
    // alternated only earliest/latest, so a flexible 9-month watch never
    // checked the middle of its window — Damian's MCI-FLL first check
    // sampled a same-day holiday departure ($524) and the spring fares
    // his $200 target was aimed at were unreachable. day % 4 cycles
    // fully for daily and weekly (7 mod 4) alike, same one fetch.
    const salts = criteria.destinationMode === 'airport' ? [day % 4] : [0];
    const results: FlightOffer[] = [];
    for (const salt of salts) results.push(...await provider.search(buildCriteria(criteria, salt)));
    const lowest = results.filter((offer) => Number.isFinite(offer.price) && offer.price > 0).sort((a, b) => a.price - b.price)[0];
    const tripType = criteria.tripType === 'one-way' ? 'one-way' : 'round-trip';
    if (lowest) await db.query('insert into fare_observations (alert_id, price, offer, origin, destination_mode, destination, trip_type, cabin, departure_date, return_date, destination_airport) values ($1, $2, $3::jsonb, $4, $5, $6, $7, $8, $9, $10, $11)', [alertId, lowest.price, JSON.stringify(lowest), criteria.origin, criteria.destinationMode, criteria.destination.toUpperCase(), tripType, criteria.cabin, lowest.departureDate, tripType === 'one-way' ? null : lowest.returnDate, lowest.destination]);
    const qualifying = results.filter((offer) => offer.price < criteria.maxPrice).sort((a, b) => a.price - b.price).filter((offer, index, array) => index === array.findIndex((candidate) => candidate.id === offer.id)).slice(0, 10);
    if (qualifying.length === 0) { await markChecked(results.length, false, lowest?.price, 0); return { offers: [], emailed: false }; }
    const ids = qualifying.map((offer) => offer.id);
    const existing = await db.query<{ offer_id: string; sent_at: string; reminder_sent_at: string | null }>('select offer_id, sent_at::text, reminder_sent_at::text from signals where alert_id = $1 and offer_id = any($2::text[])', [alertId, ids]);
    const sentById = new Map(existing.rows.map((row) => [row.offer_id, row]));
    const newOffers = qualifying.filter((offer) => !sentById.has(offer.id));
    if (newOffers.length === 0) {
      // Still-there reminder (Dec 17, 2026). Dedupe means an identical
      // fare never alerts twice, so missing the one email used to end
      // the story. If a check finds the same fare still under target
      // at least a week after we first emailed it, send exactly one
      // reminder for it — reminder_sent_at makes a second impossible.
      // No click signal exists (email links go straight to Google
      // Flights), so time is the only test. Paused or deleted watches
      // never reach here; the worker only runs active alerts. Skipped
      // when new fares emailed this run, so nobody gets two emails
      // from one check.
      const today = new Date().toISOString().slice(0, 10);
      const weekAgo = Date.now() - 7 * 86_400_000;
      const reminders = qualifying.filter((offer) => {
        const signal = sentById.get(offer.id);
        return signal && !signal.reminder_sent_at && new Date(signal.sent_at).getTime() <= weekAgo && offer.departureDate >= today;
      });
      if (reminders.length) {
        await sendFareSignalEmail(email, reminders, criteria as Parameters<typeof sendFareSignalEmail>[2], { reminder: true });
        await db.query('update signals set reminder_sent_at = now() where alert_id = $1 and offer_id = any($2::text[]) and reminder_sent_at is null', [alertId, reminders.map((offer) => offer.id)]);
        await markChecked(results.length, true, lowest?.price, qualifying.length);
        return { offers: reminders, emailed: true };
      }
      await markChecked(results.length, false, lowest?.price, qualifying.length); return { offers: qualifying, emailed: false };
    }
    await sendFareSignalEmail(email, newOffers, criteria as Parameters<typeof sendFareSignalEmail>[2]);
    const cheapestOffer = newOffers[0];
    if (cheapestOffer) {
      const routePath = criteria.destinationMode === 'airport' ? `/routes/${criteria.origin}/${criteria.destination.toUpperCase()}` : '/deals';
      await sendPushToUser({ email }, {
        title: `$${Math.round(cheapestOffer.price).toLocaleString()} ${cheapestOffer.origin} → ${cheapestOffer.destination}`,
        body: 'Under your target. Tap to see the fare.',
        url: routePath,
        tag: `fare-${alertId}`,
      }).catch(() => 0);
    }
    const smsFailed = !(await sendSmsSignal(alertId, newOffers[0]));
    for (const offer of newOffers) await db.query('insert into signals (alert_id, offer_id, offer, sms_failed) values ($1, $2, $3::jsonb, $4) on conflict (alert_id, offer_id) do nothing', [alertId, offer.id, JSON.stringify(offer), smsFailed]);
    await markChecked(results.length, true, lowest?.price, qualifying.length);
    return { offers: newOffers, emailed: true };
  } catch (error) { const message = error instanceof Error ? error.message : 'Alert search failed.';
    // The provider's generic "rate-limited" message hides the real cause.
    // Attach the ScrapingAnt attempt outcomes from this run (consent /
    // verification / captcha / no-flight-data per exit pool) so the admin
    // health page shows what actually happened (Dec 15, 2026).
    const attempts = summarizeScrapingAntDiagnostics(recentScrapingAntDiagnostics(runStartedAt));
    const fallbackAttempts = summarizeFallbackDiagnostics(recentFallbackDiagnostics(runStartedAt));
    const detail = `${message}${attempts ? ` [scrapingant: ${attempts}]` : ''}${fallbackAttempts ? ` [fallback: ${fallbackAttempts}]` : ''}`;
    if (runId) await db.query('update alert_runs set status = $1, finished_at = now(), error_message = $2 where id = $3', ['error', detail.slice(0, 2000), runId]).catch(() => undefined); throw error; }
}
export async function runDueAlerts() { const db = getDb();
  // Stale-run cleanup (Nov 19, 2026): a run killed mid-flight (function
  // timeout) leaves its alert_runs row stuck on 'running' forever — the
  // catch in runAlertSearch never gets to mark it. The advisory lock dies
  // with the session, so a stuck row blocks nothing, but it makes the
  // diagnostics page report a broken worker queue. Anything still
  // 'running' after 30 minutes (the same threshold diagnostics uses) is
  // dead: mark it failed so the log and the queue check stay truthful.
  await db.query(`update alert_runs set status = 'error', finished_at = now(), error_message = 'Search never finished (timed out).' where status = 'running' and started_at <= now() - interval '30 minutes'`).catch(() => undefined);
  // Daily is Pro-only (Dec 17, 2026). ensureSchema migrates free Daily
  // watches to Weekly, and this query is the backstop: a Daily row whose
  // owner isn't Pro right now is due on the weekly interval, never daily.
  const result = await db.query<{ id: string; email: string; criteria: AlertCriteria; frequency: string }>(`
    select a.id, a.email, a.criteria, a.frequency
    from alerts a
    left join users u on u.id = a.user_id
    where a.active = true and a.pending_verification = false and a.deleted_at is null
      and (a.last_checked_at is null
        or (a.frequency = 'Daily'
            and (coalesce(u.plan, 'free') <> 'free' or coalesce(u.subscription_status, '') in ('active', 'trialing', 'lifetime'))
            and a.last_checked_at <= now() - interval '24 hours')
        or ((a.frequency = 'Weekly'
             or (a.frequency = 'Daily'
                 and not (coalesce(u.plan, 'free') <> 'free' or coalesce(u.subscription_status, '') in ('active', 'trialing', 'lifetime'))))
            and a.last_checked_at <= now() - interval '7 days')
        or (a.frequency = 'Monthly' and a.last_checked_at <= now() - interval '30 days'))
    order by a.created_at asc`); const summary = { checked: 0, signals: 0, emails: 0, errors: 0, digests: 0, skipped: 0, rateLimitedErrors: 0 }; const client = await db.connect();
  // Soft time budget (Nov 14, 2026): with slower gaps between searches, a
  // run where searches succeed takes much longer than one where they fail
  // fast. Stop starting new alerts once ~200s have passed so the function
  // is not killed mid-run; skipped alerts stay due and are checked
  // tomorrow, and last_checked_at is only stamped on a completed check.
  const runStartedAt = Date.now();
  const RUN_BUDGET_MS = 200_000;
  // Gap between alerts: 5s for the scraper (Google rate-limits bursts),
  // 1s for FlightPowers (1,000 requests/hour allowance, fast calls).
  const interAlertGapMs = () => getFlightProvider().name === 'flightpowers' ? 1000 : 8000 + Math.random() * 7000;
  try { for (let index = 0; index < result.rows.length; index += 1) { const alert = result.rows[index]!; if (index > 0 && Date.now() - runStartedAt > RUN_BUDGET_MS) { summary.skipped = result.rows.length - index; console.warn(`TripSignal alert worker stopped after ${Math.round((Date.now() - runStartedAt) / 1000)}s with ${summary.skipped} alert(s) still due; they will be checked next run.`); break; } if (!(await tryAlertLock(client, alert.id))) continue; summary.checked += 1; try { const run = await runAlertSearch(alert.id, alert.email, alert.criteria); summary.signals += run.offers.length; if (run.emailed) summary.emails += 1; } catch (error) { summary.errors += 1; if (error instanceof Error && error.message.toLowerCase().includes('rate-limit')) summary.rateLimitedErrors += 1; console.error(`TripSignal alert ${alert.id} failed:`, error); } finally { await unlockAlert(client, alert.id); } if (index < result.rows.length - 1) await new Promise((resolve) => setTimeout(resolve, interAlertGapMs())); } } finally { client.release(); } try { summary.digests = await runMonthlyDigests(); } catch (error) { summary.errors += 1; console.error('TripSignal monthly digest run failed:', error); } return summary; }

export async function runMonthlyDigests() { const db = getDb(); const result = await db.query<{ id: string; email: string; criteria: AlertCriteria }>(`select id, email, criteria from alerts where active = true and pending_verification = false and deleted_at is null and created_at <= now() - interval '30 days' and last_checked_at is not null and (last_monthly_digest_at is null or last_monthly_digest_at <= now() - interval '30 days') order by created_at asc`); let sent = 0; const client = await db.connect(); try { for (const alert of result.rows) { if (!(await tryAlertLock(client, alert.id))) continue; try { const recentSignal = await db.query<{ id: string }>('select id from signals where alert_id = $1 and sent_at >= now() - interval \'30 days\' limit 1', [alert.id]); if (recentSignal.rows.length > 0) { await db.query('update alerts set last_monthly_digest_at = now() where id = $1', [alert.id]); continue; } const lowest = await db.query<{ price: string | null }>('select min(price) as price from fare_observations where alert_id = $1 and observed_at >= now() - interval \'30 days\'', [alert.id]); const lowestPrice = lowest.rows[0]?.price == null ? null : Number(lowest.rows[0].price); await sendMonthlyDigestEmail(alert.email, summarizeAlert(alert.criteria), lowestPrice, alert.criteria.maxPrice); await db.query('update alerts set last_monthly_digest_at = now() where id = $1', [alert.id]); sent += 1; } catch (error) { console.error(`TripSignal monthly digest for alert ${alert.id} failed:`, error); } finally { await unlockAlert(client, alert.id); } } } finally { client.release(); } return sent; }
