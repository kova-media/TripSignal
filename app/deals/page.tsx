import type { Metadata } from 'next';
import Brand from '@/components/brand';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { isTrackedAirport } from '@/lib/airport-hubs';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import ShareDeal from '@/components/share-deal';
import DealsSignup from '@/components/deals-signup';
import { getDeals, getRecentDeals, getDealOrigins, type Deal } from '@/lib/deals';
import { getFareTrends, type FareTrend } from '@/lib/fare-trends';
import TrendBadge from '@/components/trend-badge';
import { SEED_ORIGINS } from '@/lib/seed-routes';
import { findAirportByCode } from '@/lib/airports';
import { getDestinationWeather, type DestinationWeather } from '@/lib/weather';
import '../legal.css';

export const metadata: Metadata = {
  alternates: { canonical: 'https://tripsignal.travel/deals' },
  title: 'Flight fare drops this week',
  description: 'The biggest flight fare drops TripSignal spotted in the last 7 days — real fares from live checks, updated daily. Set a watch and get alerted when your route drops.',
};

function countryName(code: unknown) {
  const value = String(code ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(value)) return String(code ?? 'Not set');
  return new Intl.DisplayNames(['en'], { type: 'region' }).of(value) ?? value;
}

function destinationLabel(deal: Deal) {
  if (deal.destinationMode === 'country') return countryName(deal.destination);
  return String(deal.destination).toUpperCase();
}

function cabinLabel(cabin: string | null) {
  if (!cabin) return 'Any cabin';
  return cabin.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function tripLabel(tripType: string | null) {
  if (tripType === 'one-way') return 'One way';
  return 'Round trip';
}

function dealKey(deal: Deal) {
  return `${deal.origin}-${deal.destination}-${deal.cabin}-${deal.tripType}`;
}

function priceLabel(value: number) {
  return `$${Math.round(value).toLocaleString()}`;
}

// Travel dates as "Mar 12 – Mar 19" (round trip) or "Departing Mar 12"
// (one way). Parsed at local noon so the date never shifts a day.
function formatShortDate(value: string | null) {
  if (!value) return null;
  const d = new Date(`${value}T12:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function dateRangeLabel(deal: Deal) {
  const dep = formatShortDate(deal.departureDate);
  if (!dep) return null;
  const ret = formatShortDate(deal.returnDate);
  if (deal.tripType === 'one-way' || !ret) return `Departing ${dep}`;
  return `${dep} – ${ret}`;
}

// One-click watch: opens the alert form prefilled with this deal's route
// and price. Airport deals only — country deals have no airport code to
// prefill, so they keep the generic "Create a watch" link below.
function watchHref(deal: Deal) {
  if (deal.destinationMode !== 'airport' || !/^[A-Za-z]{3}$/.test(deal.destination)) return null;
  const params = new URLSearchParams({
    origin: deal.origin,
    destination: deal.destination.toUpperCase(),
    price: String(Math.round(deal.latestPrice)),
    trip: deal.tripType === 'one-way' ? 'one-way' : 'round-trip',
  });
  if (deal.cabin) params.set('cabin', deal.cabin);
  return `/alerts?${params.toString()}`;
}

function shareText(deal: Deal) {
  const dates = dateRangeLabel(deal);
  return `${deal.origin} → ${destinationLabel(deal)} ${tripLabel(deal.tripType)} ${priceLabel(deal.latestPrice)} (was ${priceLabel(deal.previousPrice)}, down ${deal.dropPercent}%)${dates ? ` · ${dates}` : ''}`;
}

const CABINS = ['economy', 'premium_economy', 'business', 'first'];

export default async function DealsPage({ searchParams }: { searchParams?: Promise<{ origin?: string; cabin?: string }> }) {
  const params = (await searchParams) ?? {};
  const origin = /^[A-Za-z]{3}$/.test(params.origin ?? '') ? params.origin!.toUpperCase() : undefined;
  const cabin = CABINS.includes(params.cabin ?? '') ? params.cabin! : undefined;
  let deals: Deal[] = [];
  let recentDeals: Deal[] = [];
  let origins: string[] = [];
  let trends = new Map<string, FareTrend>();
  try {
    [deals, origins, trends] = await Promise.all([getDeals({ origin, cabin }), getDealOrigins(), getFareTrends().catch(() => new Map<string, FareTrend>())]);
    if (!deals.length) recentDeals = await getRecentDeals({ origin, cabin });
  } catch {
    deals = [];
    recentDeals = [];
    origins = [];
  }

  // Origin picker lists every seeded origin, not just ones with deals yet —
  // a new origin shows up the day its first seed check lands, and picking
  // it before that just shows the empty state. MCI first, then the rest
  // alphabetical. City names come from the airport database; a failed
  // lookup falls back to the bare code instead of breaking the page.
  const pickerOrigins = [...new Set([...SEED_ORIGINS, ...origins])].sort((a, b) =>
    a === 'MCI' ? -1 : b === 'MCI' ? 1 : a.localeCompare(b),
  );
  const originLabels = new Map<string, string>();
  try {
    await Promise.all(pickerOrigins.map(async (code) => {
      const airport = await findAirportByCode(code).catch(() => null);
      originLabels.set(code, airport?.municipality ? `${airport.municipality} (${code})` : code);
    }));
  } catch {
    for (const code of pickerOrigins) originLabels.set(code, code);
  }
  const originLabel = origin ? (originLabels.get(origin) ?? origin) : null;

  // Destination weather for the cards on show — fetched in parallel, and
  // a missing forecast just omits the line instead of breaking the page.
  const shownDeals = deals.length ? deals : recentDeals;
  const weatherByKey = new Map<string, DestinationWeather>();
  await Promise.all(shownDeals.map(async (deal) => {
    const weather = await getDestinationWeather(deal.destinationMode ?? '', deal.destination);
    if (weather) weatherByKey.set(dealKey(deal), weather);
  }));

  const dealsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Recent flight fare drops',
    description: deals.length
      ? 'Flight routes where TripSignal observed a fare drop in the last 7 days.'
      : 'The most recent flight fare drops TripSignal has observed.',
    itemListElement: shownDeals.map((deal, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${deal.origin} → ${destinationLabel(deal)} · ${cabinLabel(deal.cabin)} · ${tripLabel(deal.tripType)}`,
      description: `Fare dropped ${deal.dropPercent}% to ${priceLabel(deal.latestPrice)} (was ${priceLabel(deal.previousPrice)}).`,
      ...(deal.destinationMode === 'airport' && /^[A-Za-z]{3}$/.test(deal.destination)
        ? { url: `https://tripsignal.travel/routes/${deal.origin}/${deal.destination.toUpperCase()}` }
        : {}),
    })),
  };

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Recent fare drops</h1>
          <p>{originLabel ? `Routes out of ${originLabel} where TripSignal spotted fares falling in the last 7 days.` : `Routes where TripSignal spotted fares falling in the last 7 days. Pick your home airport below to see drops from there.`} Real observations from live fare checks — no made-up deals.</p>
        </header>
        <div className="legal-body">
          <form className="deal-filters" method="get" action="/deals">
            <label>From
              <select name="origin" defaultValue={origin ?? ''}>
                <option value="">Any origin</option>
                {pickerOrigins.map((code) => <option key={code} value={code}>{originLabels.get(code) ?? code}</option>)}
              </select>
            </label>
            <label>Cabin
              <select name="cabin" defaultValue={cabin ?? ''}>
                <option value="">Any cabin</option>
                {CABINS.map((code) => <option key={code} value={code}>{cabinLabel(code)}</option>)}
              </select>
            </label>
            <button className="button button-primary" type="submit">Filter</button>
            {origin || cabin ? <a className="text-link" href="/deals">Clear</a> : null}
          </form>
          {deals.length || recentDeals.length ? (
            <>
              {deals.length ? null : (
                <>
                  <h2>Most recent drops</h2>
                  <p>Nothing dropped in the last 7 days — these are the latest drops we&rsquo;ve spotted, with the date each was seen.</p>
                </>
              )}
              <div className="deal-list">
                {shownDeals.map((deal) => { const weather = weatherByKey.get(dealKey(deal)); const watch = watchHref(deal); const dates = dateRangeLabel(deal); const trend = deal.destinationMode === 'airport' ? trends.get(`${deal.origin}|${deal.destination.toUpperCase()}`) : undefined; return (
                  <article className="deal-card" key={dealKey(deal)}>
                    <div className="deal-route">
                      <strong>{deal.origin} → {destinationLabel(deal)}</strong>
                      {deal.lowest30d ? <span className="deal-lowest">Lowest in 30 days</span> : null}
                      {trend ? <TrendBadge trend={trend} /> : null}
                      <small>{cabinLabel(deal.cabin)} · {tripLabel(deal.tripType)}{dates ? ` · ${dates}` : null} · spotted {new Date(deal.observedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}{weather ? ` · ${weather.city} right now: ${weather.tempF}°F, ${weather.label}` : null}</small>
                      <div className="deal-actions">
                        {watch ? <a className="text-link" href={watch}>Watch this fare</a> : null}
                        {deal.destinationMode === 'airport' && /^[A-Za-z]{3}$/.test(deal.destination) ? <a className="text-link" href={`/routes/${deal.origin}/${deal.destination.toUpperCase()}`}>Price history</a> : null}
                        {isTrackedAirport(deal.origin) ? <a className="text-link" href={`/airports/${deal.origin}`}>More from {deal.origin}</a> : null}
                        {deal.destinationMode === 'airport' && isTrackedAirport(deal.destination) ? <a className="text-link" href={`/destinations/${deal.destination.toUpperCase()}`}>Flights into {deal.destination.toUpperCase()}</a> : null}
                        <ShareDeal text={shareText(deal)} />
                      </div>
                    </div>
                    <div className="deal-drop">
                      <strong>−{deal.dropPercent}%</strong>
                      <small>{priceLabel(deal.latestPrice)} <s>{priceLabel(deal.previousPrice)}</s></small>
                    </div>
                  </article>
                ); })}
              </div>
            </>
          ) : (
            <p>{originLabel ? `No fresh drops out of ${originLabel} yet — the first checks are still laying down baselines, so check back soon.` : `No fresh deals right now — check back soon.`}</p>
          )}
          <DealsSignup />
          <p style={{ marginTop: 48 }}>
            Want alerts like these for your own routes? <a href="/alerts">Create a watch</a> and we&rsquo;ll email you when a fare drops. Browse by <a href="/airports">departure airport</a> or <a href="/destinations">destination</a>, check a fare you found with the <a href="/good-price-checker">good price checker</a>, subscribe to the <a href="/rss.xml">RSS feed of fare drops</a>, or read <a href="/guides/cheap-flights">how to find cheap flights</a>.
          </p>
        </div>
      </article>
            <SiteFooter />
      <style dangerouslySetInnerHTML={{ __html: `
        .deal-list{display:flex;flex-direction:column;gap:14px;margin-top:8px}
        .deal-filters{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap;margin-bottom:22px}
        .deal-filters label{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:600;color:var(--muted)}
        .deal-filters select{border:1px solid var(--line-strong);background:var(--surface);border-radius:10px;padding:11px 12px;color:var(--ink);font:inherit;outline:none;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238a94a6' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;padding-right:44px}
        .deal-filters select:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
        .deal-filters .text-link{align-self:center;padding-bottom:2px}
        .deal-card{display:flex;align-items:center;justify-content:space-between;gap:16px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px 22px}
        .deal-route strong{font-size:18px;letter-spacing:-.02em}
        .deal-route small{display:block;color:var(--muted);font-size:13px;margin-top:5px}
        .deal-drop{text-align:right;flex:none}
        .deal-drop strong{color:#2e7d4f;font-size:24px;letter-spacing:-.02em}
        .deal-drop small{display:block;color:var(--muted);font-size:13px;margin-top:5px}
        .deal-drop s{color:var(--quiet)}
        .deal-lowest{display:inline-block;margin-left:10px;background:var(--accent-soft);color:var(--accent);font-size:12px;font-weight:600;border-radius:999px;padding:3px 9px;vertical-align:middle}
        .deal-actions{display:flex;gap:14px;margin-top:8px;font-size:13px}
        .deal-actions .text-link{font-size:13px}
        .deal-share{padding:0}
        .deals-signup{margin-top:40px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:22px}
        .deals-signup label{font-weight:600;font-size:15px}
        .deals-signup-row{display:flex;gap:10px;margin-top:12px}
        .deals-signup-row input{flex:1;min-width:0;border:1px solid var(--line-strong);background:var(--surface);border-radius:10px;padding:11px 12px;color:var(--ink);font:inherit;outline:none}
        .deals-signup-row input:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
        .deals-signup small{display:block;color:var(--muted);font-size:12px;margin-top:10px}
        .deals-signup-error{color:#b3261e;font-size:13px;margin-top:10px}
        .deals-signup-done{margin-top:40px;font-weight:600}
        @media(max-width:560px){.deal-card{flex-direction:column;align-items:flex-start}.deal-drop{text-align:left}.deals-signup-row{flex-direction:column}}
      ` }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dealsJsonLd) }} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Fare drops', path: '/deals' }])} />
    </main>
  );
}
