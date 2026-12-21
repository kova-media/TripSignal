// Weekly deals email list — subscribers, tokens, and the digest send.
// Subscribers are just an email list (no account needed). Unsubscribe links
// carry an HMAC of the email keyed on CRON_SECRET, so only the holder of
// the link can remove an address.

import { createHmac } from 'crypto';
import { getDb, ensureSchema } from '@/lib/db';
import { getResend, brandLockup, escapeEmailHtml as esc } from '@/lib/email';
import { findAirportByCode } from '@/lib/airports';
import { getDeals, getRecentDeals, type Deal } from '@/lib/deals';

const FROM = 'TripSignal Alerts <alerts@tripsignal.travel>';
const DIGEST_DEAL_LIMIT = 3;

export function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function unsubscribeToken(email: string): string {
  const secret = process.env.CRON_SECRET ?? '';
  return createHmac('sha256', secret).update(email.trim().toLowerCase()).digest('hex').slice(0, 32);
}

function unsubscribeUrl(email: string): string {
  const base = process.env.SITE_URL ?? 'https://tripsignal.travel';
  return `${base}/api/deals/unsubscribe?email=${encodeURIComponent(email)}&token=${unsubscribeToken(email)}`;
}

export async function subscribeDealsEmail(email: string): Promise<{ ok: boolean; already: boolean }> {
  await ensureSchema();
  const normalized = email.trim().toLowerCase();
  const existing = await getDb().query<{ unsubscribed_at: string | null }>(
    'select unsubscribed_at from deal_subscribers where email = $1',
    [normalized],
  );
  if (existing.rows.length > 0) {
    if (existing.rows[0].unsubscribed_at) {
      await getDb().query('update deal_subscribers set unsubscribed_at = null where email = $1', [normalized]);
    }
    return { ok: true, already: true };
  }
  await getDb().query('insert into deal_subscribers (email) values ($1)', [normalized]);
  return { ok: true, already: false };
}

export async function unsubscribeDealsEmail(email: string, token: string): Promise<boolean> {
  if (token !== unsubscribeToken(email)) return false;
  await ensureSchema();
  const result = await getDb().query(
    'update deal_subscribers set unsubscribed_at = now() where email = $1 and unsubscribed_at is null',
    [email.trim().toLowerCase()],
  );
  return (result.rowCount ?? 0) > 0;
}

export async function listDealSubscribers(): Promise<string[]> {
  await ensureSchema();
  const result = await getDb().query<{ email: string }>(
    'select email from deal_subscribers where unsubscribed_at is null order by created_at asc',
  );
  return result.rows.map((row) => row.email);
}

// ---------------------------------------------------------------------------
// The weekly digest itself.
//
// Design: the dark signal-card look the fare alerts already use
// (lib/email.ts sendFareSignalEmail) — #0b0f0e ground, #151d27 cards,
// #2b3542 lines, brand blue #5b8def. The digest was the one email that
// never got that treatment, so it went out as a bare bulleted list.
// Tables and inline styles only, one column throughout, so Gmail, Apple
// Mail and a phone all get the same layout. Dark to begin with, which
// also means dark mode can't invert it into something unreadable.
//
// Everything on a card comes from the Deal row. The old template threw
// most of it away: the query already carries the travel dates, airline,
// stops, cabin, the day the fare was spotted and whether it's the
// cheapest the route has been in 30 days. A fare without dates isn't
// something anyone can act on, so the dates lead the details now.
// Fields a sighting doesn't hold simply don't render.

const BLUE = '#5b8def';
const BG = '#0b0f0e';
const CARD_BG = '#151d27';
const CARD_LINE = '#2b3542';
const TEXT = '#f2f4f1';
const SOFT = '#a9b0ad';
const FAINT = '#79837f';

export type DigestDeal = Deal & { originCity: string; destinationCity: string };

function countryName(code: string): string {
  const value = code.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(value)) return code;
  return new Intl.DisplayNames(['en'], { type: 'region' }).of(value) ?? value;
}

async function cityFor(code: string): Promise<string> {
  const airport = await findAirportByCode(code);
  return airport?.municipality?.trim() || code.toUpperCase();
}

export async function withCities(deals: Deal[]): Promise<DigestDeal[]> {
  return Promise.all(deals.map(async (deal) => ({
    ...deal,
    originCity: await cityFor(deal.origin),
    destinationCity: deal.destinationMode === 'country'
      ? countryName(deal.destination)
      : await cityFor(deal.destination),
  })));
}

function isAirportDeal(deal: Deal): boolean {
  return deal.destinationMode === 'airport' && /^[A-Za-z]{3}$/.test(deal.destination);
}

function destCode(deal: Deal): string {
  return isAirportDeal(deal) ? deal.destination.toUpperCase() : deal.destination;
}

function money(value: number): string {
  return `$${Math.round(value).toLocaleString('en-US')}`;
}

// "Jan 14–21, 2027", "Jan 28–Feb 4, 2027", or a single date one way.
// Parsed at UTC noon so the day never shifts with the server's timezone.
function travelDates(deal: Deal): string | null {
  if (!deal.departureDate) return null;
  const dep = new Date(`${deal.departureDate}T12:00:00Z`);
  if (Number.isNaN(dep.getTime())) return null;
  const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
  const day = new Intl.DateTimeFormat('en-US', { day: 'numeric', timeZone: 'UTC' });
  const year = new Intl.DateTimeFormat('en-US', { year: 'numeric', timeZone: 'UTC' });
  const ret = deal.tripType !== 'one-way' && deal.returnDate ? new Date(`${deal.returnDate}T12:00:00Z`) : null;
  if (!ret || Number.isNaN(ret.getTime()) || deal.returnDate === deal.departureDate) {
    return `${month.format(dep)} ${day.format(dep)}, ${year.format(dep)}`;
  }
  if (month.format(dep) === month.format(ret) && year.format(dep) === year.format(ret)) {
    return `${month.format(dep)} ${day.format(dep)}–${day.format(ret)}, ${year.format(dep)}`;
  }
  if (year.format(dep) === year.format(ret)) {
    return `${month.format(dep)} ${day.format(dep)}–${month.format(ret)} ${day.format(ret)}, ${year.format(dep)}`;
  }
  return `${month.format(dep)} ${day.format(dep)}, ${year.format(dep)}–${month.format(ret)} ${day.format(ret)}, ${year.format(ret)}`;
}

function spottedLabel(deal: Deal): string | null {
  const seen = new Date(deal.observedAt);
  if (Number.isNaN(seen.getTime())) return null;
  return `Spotted ${new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Chicago' }).format(seen)}`;
}

function cabinLabel(cabin: string | null): string | null {
  if (!cabin) return null;
  if (cabin === 'premium_economy') return 'Premium economy';
  if (cabin === 'first') return 'First class';
  return cabin.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function detailLine(deal: DigestDeal): string {
  const parts = [
    deal.airlines?.replace(/ \+ /g, ' / ') ?? null,
    deal.stops == null ? null : deal.stops === 0 ? 'Nonstop' : `${deal.stops} stop${deal.stops === 1 ? '' : 's'}`,
    cabinLabel(deal.cabin),
  ].filter((part): part is string => Boolean(part));
  return parts.join('  ·  ');
}

// Same Google Flights search the fare alert emails link to, built from
// this sighting's own route, dates and cabin.
function fareUrl(deal: DigestDeal): string {
  const cabin = deal.cabin === 'business' ? ' business class' : deal.cabin === 'first' ? ' first class' : '';
  const to = isAirportDeal(deal) ? destCode(deal) : deal.destinationCity;
  let query = `Flights from ${deal.origin} to ${to}`;
  if (deal.departureDate) {
    query += deal.tripType !== 'one-way' && deal.returnDate && deal.returnDate !== deal.departureDate
      ? ` on ${deal.departureDate} returning ${deal.returnDate}`
      : ` on ${deal.departureDate}`;
  }
  return `https://www.google.com/travel/flights?q=${encodeURIComponent(query + cabin)}&hl=en&curr=USD&gl=us`;
}

// The one-click watch /deals already offers: the alert form prefilled
// with this route and price. Airport deals only.
function watchUrl(deal: Deal): string | null {
  if (!isAirportDeal(deal)) return null;
  const params = new URLSearchParams({
    origin: deal.origin,
    destination: deal.destination.toUpperCase(),
    price: String(Math.round(deal.latestPrice)),
    trip: deal.tripType === 'one-way' ? 'one-way' : 'round-trip',
  });
  if (deal.cabin) params.set('cabin', deal.cabin);
  return `https://tripsignal.travel/alerts?${params.toString()}`;
}

function historyUrl(deal: Deal): string | null {
  return isAirportDeal(deal) ? `https://tripsignal.travel/routes/${deal.origin}/${deal.destination.toUpperCase()}` : null;
}

function pill(label: string, strong = false): string {
  return `<span style="display:inline-block;padding:5px 11px;border-radius:999px;background:${strong ? BLUE : '#16283f'};border:1px solid ${strong ? BLUE : '#2c4a73'};color:${strong ? '#ffffff' : '#9dbcfa'};font-size:12px;line-height:16px;font-weight:700;white-space:nowrap">${esc(label)}</span>`;
}

function dealCard(deal: DigestDeal, featured: boolean): string {
  const dates = travelDates(deal);
  const spotted = spottedLabel(deal);
  const details = detailLine(deal);
  const watch = watchUrl(deal);
  const history = historyUrl(deal);
  const route = `${esc(deal.originCity)} <span style="color:${BLUE};font-weight:400">→</span> ${esc(deal.destinationCity)}`;
  const routeHtml = history
    ? `<a href="${esc(history)}" style="color:${TEXT};text-decoration:none">${route}</a>`
    : route;
  const codes = [
    `${deal.origin} → ${destCode(deal)}`,
    deal.tripType === 'one-way' ? 'One way' : 'Round trip',
    dates,
  ].filter(Boolean).join('  ·  ');
  const extraLinks = [
    watch ? `<a href="${esc(watch)}" style="color:${BLUE};text-decoration:none;font-weight:700">Watch this fare</a>` : null,
    history ? `<a href="${esc(history)}" style="color:${BLUE};text-decoration:none;font-weight:700">Price history</a>` : null,
  ].filter(Boolean).join(`<span style="color:#4c575f">&nbsp;&nbsp;·&nbsp;&nbsp;</span>`);

  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:separate;background:${CARD_BG};border:1px solid ${featured ? '#35507a' : CARD_LINE};border-radius:20px">
    <tr><td style="padding:${featured ? '24px 24px 22px' : '20px 22px 18px'}">
      ${featured ? `<div style="color:${BLUE};font-size:11px;line-height:15px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;padding-bottom:14px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${BLUE};margin-right:9px"></span>Biggest drop</div>` : ''}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%"><tr>
        <td style="vertical-align:middle">${pill(`↓ ${deal.dropPercent}%`, featured)}${deal.lowest30d ? `&nbsp;${pill('Lowest in 30 days')}` : ''}</td>
        ${spotted ? `<td align="right" style="text-align:right;vertical-align:middle;color:${FAINT};font-size:12px;line-height:16px;white-space:nowrap;padding-left:10px">${esc(spotted)}</td>` : ''}
      </tr></table>
      <div style="color:${TEXT};font-size:${featured ? '30px' : '23px'};line-height:${featured ? '36px' : '29px'};font-weight:800;letter-spacing:-.03em;margin-top:16px">${routeHtml}</div>
      <div style="color:${SOFT};font-size:14px;line-height:21px;margin-top:7px">${esc(codes)}</div>
      ${details ? `<div style="color:${FAINT};font-size:13px;line-height:20px;margin-top:3px">${esc(details)}</div>` : ''}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-top:18px"><tr>
        <td style="vertical-align:middle;border-top:1px solid ${CARD_LINE};padding-top:17px">
          <span style="color:${TEXT};font-size:${featured ? '46px' : '34px'};line-height:1;font-weight:800;letter-spacing:-.04em"><span style="font-size:${featured ? '20px' : '16px'};letter-spacing:0;color:#7d8783;vertical-align:${featured ? '14px' : '10px'};margin-right:2px">$</span>${Math.round(deal.latestPrice).toLocaleString('en-US')}</span>
          <span style="color:${FAINT};font-size:15px;line-height:20px;margin-left:10px"><s>${money(deal.previousPrice)}</s></span>
        </td>
        <td align="right" style="text-align:right;vertical-align:middle;border-top:1px solid ${CARD_LINE};padding-top:17px;padding-left:12px;white-space:nowrap">
          <a href="${esc(fareUrl(deal))}" style="display:inline-block;background:${TEXT};color:#101413;text-decoration:none;padding:12px 19px;border-radius:999px;font-size:14px;line-height:18px;font-weight:700">See fare</a>
        </td>
      </tr></table>
      ${extraLinks ? `<div style="font-size:13px;line-height:20px;margin-top:15px">${extraLinks}</div>` : ''}
    </td></tr>
  </table>`;
}

function darkShell(options: { title: string; kicker: string; preheader: string; body: string; footer: string }): string {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>${esc(options.title)}</title>
<style>:root{color-scheme:dark}@media only screen and (max-width:620px){.shell{padding:20px 12px 28px!important}.headline{font-size:32px!important;line-height:36px!important}}</style></head>
<body bgcolor="${BG}" style="margin:0;padding:0;background:${BG};color:${TEXT};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden">${esc(options.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${BG}" style="width:100%;background:${BG}"><tr><td class="shell" align="center" style="padding:34px 16px 40px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px">
<tr><td style="padding:0 2px 26px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%"><tr>
  <td style="vertical-align:middle"><a href="https://tripsignal.travel" style="text-decoration:none">${brandLockup(TEXT, 42)}</a></td>
  <td align="right" style="text-align:right;vertical-align:middle;color:${BLUE};font-size:11px;line-height:15px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;padding-left:12px">${esc(options.kicker)}</td>
</tr></table></td></tr>
${options.body}
<tr><td style="padding:30px 4px 0;border-top:1px solid ${CARD_LINE};color:${FAINT};font-size:12px;line-height:19px">${options.footer}</td></tr>
</table></td></tr></table></body></html>`;
}

// The subject used to read "MCI to 10 destinations" no matter what was
// inside, because it took the first deal's origin and the total count.
// The digest is the biggest drops anywhere we check, so the body mixes
// origins on purpose and the subject was the thing lying. Now it names
// the lead deal, and it only claims one home airport when every deal in
// the email really does leave from there.
export function digestSubject(deals: DigestDeal[], windowDays: 7 | 30): string {
  const lead = deals[0];
  const when = deals.length === 1
    ? windowDays === 7 ? "This week's fare drop" : 'The latest fare drop'
    : windowDays === 7 ? "This week's fare drops" : 'The latest fare drops';
  const rest = deals.length > 1 ? `, plus ${deals.length - 1} more` : '';
  const oneOrigin = deals.every((deal) => deal.origin === lead.origin);
  if (oneOrigin && deals.length > 1) {
    return `${when} from ${lead.originCity}: ${lead.destinationCity} ${money(lead.latestPrice)}${rest}`;
  }
  return `${when}: ${lead.originCity} to ${lead.destinationCity} ${money(lead.latestPrice)}${rest}`;
}

export function renderWeeklyDealsDigest(deals: DigestDeal[], windowDays: 7 | 30, unsubscribe: string): { subject: string; html: string; text: string } {
  const subject = digestSubject(deals, windowDays);
  const single = deals.length === 1;
  const headline = single
    ? windowDays === 7 ? 'The fare that fell this week.' : 'The latest fare that fell.'
    : windowDays === 7 ? 'Fares that fell this week.' : 'The latest fares that fell.';
  const intro = single
    ? windowDays === 7
      ? 'The biggest drop TripSignal spotted in the last 7 days. It is a real fare from a live check, with the dates you would fly and the day we saw it.'
      : 'Nothing dropped in the last 7 days, so this is the latest drop TripSignal has spotted. It is a real fare from a live check, with the dates you would fly and the day we saw it.'
    : windowDays === 7
      ? 'The biggest drops TripSignal spotted in the last 7 days. Every one is a real fare from a live check, with the dates you would fly and the day we saw it.'
      : 'Nothing dropped in the last 7 days, so these are the latest drops TripSignal has spotted. Every one is a real fare from a live check, with the dates you would fly and the day we saw it.';
  const cards = deals
    .map((deal, index) => `<tr><td style="padding-bottom:14px">${dealCard(deal, index === 0)}</td></tr>`)
    .join('');

  const html = darkShell({
    title: subject,
    kicker: 'Weekly deals',
    preheader: `${deals[0].originCity} to ${deals[0].destinationCity} is ${money(deals[0].latestPrice)}, down ${deals[0].dropPercent}% from ${money(deals[0].previousPrice)}.`,
    body: `<tr><td style="padding:0 2px 26px">
        <h1 class="headline" style="margin:0;color:${TEXT};font-size:40px;line-height:43px;font-weight:800;letter-spacing:-.045em">${esc(headline)}</h1>
        <p style="margin:16px 0 0;color:${SOFT};font-size:16px;line-height:25px">${esc(intro)}</p>
      </td></tr>
      ${cards}
      <tr><td align="center" style="text-align:center;padding:16px 2px 6px">
        <a href="https://tripsignal.travel/deals" style="display:inline-block;background:${BLUE};color:#ffffff;text-decoration:none;padding:15px 30px;border-radius:999px;font-size:15px;line-height:19px;font-weight:700">See all deals</a>
        <div style="margin-top:16px;font-size:13px;line-height:20px;color:${FAINT}">Or <a href="https://tripsignal.travel/deal-map" style="color:${BLUE};text-decoration:none;font-weight:700">open the Deal Map</a> and pick your home airport.</div>
      </td></tr>
      <tr><td style="padding:26px 2px 30px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#10161d;border:1px solid ${CARD_LINE};border-radius:20px"><tr><td style="padding:22px 24px">
          <div style="color:${TEXT};font-size:18px;line-height:24px;font-weight:800;letter-spacing:-.02em">Stop checking flight prices.</div>
          <p style="margin:9px 0 0;color:${SOFT};font-size:14px;line-height:22px">${single ? 'This is the drop we happened to spot.' : 'These are the drops we happened to spot.'} Set a watch for the trip you actually want, with the price you would pay, and TripSignal keeps checking it for you.</p>
          <div style="margin-top:16px"><a href="https://tripsignal.travel/alerts" style="color:${BLUE};text-decoration:none;font-size:14px;line-height:19px;font-weight:700">Watch a route free&nbsp;&nbsp;→</a></div>
        </td></tr></table>
      </td></tr>`,
    footer: `Prices and availability can change, and a fare we spotted may already be gone. TripSignal watches fares and sends alerts; we don't sell tickets or guarantee a price.<br><br>
      You're getting this because you signed up for the TripSignal weekly deals email. <a href="${esc(unsubscribe)}" style="color:${BLUE};text-decoration:underline">Unsubscribe</a><br><br>
      TripSignal · <a href="https://tripsignal.travel" style="color:${BLUE};text-decoration:none">tripsignal.travel</a>`,
  });

  const text = [
    `TripSignal: ${headline}`,
    '',
    intro,
    '',
    ...deals.map((deal) => {
      const dates = travelDates(deal);
      const details = detailLine(deal);
      const spotted = spottedLabel(deal);
      return [
        `${deal.originCity} to ${deal.destinationCity} (${deal.origin} to ${destCode(deal)})`,
        `  ${money(deal.latestPrice)}, was ${money(deal.previousPrice)}, down ${deal.dropPercent}%${deal.lowest30d ? ' · Lowest in 30 days' : ''}`,
        `  ${[deal.tripType === 'one-way' ? 'One way' : 'Round trip', dates, details || null, spotted].filter(Boolean).join(' · ')}`,
        `  See fare: ${fareUrl(deal)}`,
      ].join('\n');
    }),
    '',
    'See all deals: https://tripsignal.travel/deals',
    'Watch a route free: https://tripsignal.travel/alerts',
    '',
    "Prices and availability can change, and a fare we spotted may already be gone. TripSignal watches fares and sends alerts; we don't sell tickets or guarantee a price.",
    '',
    `You're getting this because you signed up for the TripSignal weekly deals email. Unsubscribe: ${unsubscribe}`,
  ].join('\n');

  return { subject, html, text };
}

export function renderDealsWelcome(): { subject: string; html: string; text: string } {
  const html = darkShell({
    title: "You're on the TripSignal deals list",
    kicker: 'Weekly deals',
    preheader: "Every Monday, the biggest fare drops we spotted. Real fares from live checks.",
    body: `<tr><td style="padding:0 2px 8px">
        <h1 class="headline" style="margin:0;color:${TEXT};font-size:40px;line-height:43px;font-weight:800;letter-spacing:-.045em">You're on the list.</h1>
        <p style="margin:16px 0 0;color:${SOFT};font-size:16px;line-height:25px">Every Monday we'll email you the biggest fare drops we spotted, with the dates you would fly and the day we saw each fare. Real fares from live checks, no made-up deals.</p>
        <p style="margin:14px 0 0;color:${SOFT};font-size:16px;line-height:25px">If there's one trip you actually care about, a watch beats a weekly email. Set the route and the price you would pay, and we'll keep checking it.</p>
      </td></tr>
      <tr><td style="padding:22px 2px 30px">
        <a href="https://tripsignal.travel/deals" style="display:inline-block;background:${BLUE};color:#ffffff;text-decoration:none;padding:15px 28px;border-radius:999px;font-size:15px;line-height:19px;font-weight:700">See this week's deals</a>
        <span style="font-size:14px;line-height:20px">&nbsp;&nbsp;&nbsp;<a href="https://tripsignal.travel/alerts" style="color:${BLUE};text-decoration:none;font-weight:700">Watch a route free</a></span>
      </td></tr>`,
    footer: `TripSignal watches fares and sends alerts; we don't sell tickets or guarantee a price.<br><br>
      TripSignal · <a href="https://tripsignal.travel" style="color:${BLUE};text-decoration:none">tripsignal.travel</a>`,
  });
  return {
    subject: "You're on the TripSignal deals list",
    html,
    text: `You're on the TripSignal deals list.\n\nEvery Monday we'll email you the biggest fare drops we spotted, with the dates you would fly and the day we saw each fare. Real fares from live checks, no made-up deals.\n\nSee this week's deals: https://tripsignal.travel/deals\nWatch a route free: https://tripsignal.travel/alerts`,
  };
}

// Stored sightings only — getDeals/getRecentDeals query fare_observations,
// so neither the live send nor a test spends search credits.
async function loadDigestDeals(): Promise<{ deals: DigestDeal[]; windowDays: 7 | 30 } | null> {
  let rows = await getDeals();
  let windowDays: 7 | 30 = 7;
  if (rows.length === 0) {
    rows = await getRecentDeals();
    windowDays = 30;
  }
  if (rows.length === 0) return null;
  // Three fares, tops (Damian, Dec 21, 2026: ten was too many). The cap
  // lives here, in the email's own loader, on purpose: getDeals() also
  // feeds /deals, the airport hubs, RSS, the embed and the per-airport
  // feeds, and none of those should shrink because the email did. The
  // query already sorts by drop percentage, so slicing keeps the three
  // biggest drops in whichever window we landed in.
  return { deals: await withCities(rows.slice(0, DIGEST_DEAL_LIMIT)), windowDays };
}

export async function sendWeeklyDealsDigest(): Promise<{ sent: number; deals: number }> {
  const subscribers = await listDealSubscribers();
  if (subscribers.length === 0) return { sent: 0, deals: 0 };
  const loaded = await loadDigestDeals();
  if (!loaded) return { sent: 0, deals: 0 };
  const { deals, windowDays } = loaded;

  const resend = getResend();
  let sent = 0;
  for (const email of subscribers) {
    // Rendered per subscriber only because the unsubscribe link carries
    // their own token. The deals are the same for everyone.
    const { subject, html, text } = renderWeeklyDealsDigest(deals, windowDays, unsubscribeUrl(email));
    const { error } = await resend.emails.send({ from: FROM, to: email, subject, html, text });
    if (!error) sent += 1;
  }
  return { sent, deals: deals.length };
}

// One test copy for the signed-in admin, through the same Resend path and
// template as the real Monday send. The subscriber list is never read or
// touched, the subject is marked as a test, and the unsubscribe token is
// deliberately inert: it isn't a valid HMAC for any address, so tapping
// it changes nothing.
export async function sendWeeklyDealsDigestTest(to: string): Promise<{ subject: string; deals: number; windowDays: 7 | 30 }> {
  const loaded = await loadDigestDeals();
  if (!loaded) throw new Error('No stored fare drops to put in a test digest right now.');
  const { deals, windowDays } = loaded;
  const base = process.env.SITE_URL ?? 'https://tripsignal.travel';
  const inertUnsubscribe = `${base}/api/deals/unsubscribe?email=${encodeURIComponent(to)}&token=TEST-INERT-TOKEN`;
  const rendered = renderWeeklyDealsDigest(deals, windowDays, inertUnsubscribe);
  const subject = `[Test] ${rendered.subject}`;
  const { error } = await getResend().emails.send({ from: FROM, to, subject, html: rendered.html, text: rendered.text });
  if (error) throw new Error(`Resend rejected the test digest: ${error.message}`);
  return { subject, deals: deals.length, windowDays };
}
