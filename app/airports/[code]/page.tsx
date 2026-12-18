import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import CollapsibleChips from '@/components/collapsible-chips';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import { isTrackedAirport, getCheapestDestinations, getCheapestInto, getLoungeCount, type HubFare } from '@/lib/airport-hubs';
import { findAirportByCode } from '@/lib/airports';
import { getDeals, getRecentDeals, type Deal } from '@/lib/deals';
import { getFareTrends, type FareTrend } from '@/lib/fare-trends';
import TrendBadge from '@/components/trend-badge';
import { SEED_ROUTES, EXTRA_SEED_ROUTES, SEED_ORIGINS } from '@/lib/seed-routes';
import { CityHero } from '@/components/city-photo';
import SponsorSlot from '@/components/sponsor-slot';
import '../../legal.css';
import { pageMetadata } from '@/lib/seo';
import { getSmallAirportGuide } from '@/lib/small-airport-guides';

type Params = { code: string };

function priceLabel(value: number) {
  return `$${Math.round(value).toLocaleString()}`;
}

function shortDate(value: string | null) {
  if (!value) return null;
  const d = new Date(`${value}T12:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', ...(d.getTime() - Date.now() > 150 * 86400000 ? { year: 'numeric' as const } : {}) });
}

function seenDate(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function countryName(code: unknown) {
  const value = String(code ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(value)) return String(code ?? 'Not set');
  return new Intl.DisplayNames(['en'], { type: 'region' }).of(value) ?? value;
}

function dealDestinationLabel(deal: Deal) {
  if (deal.destinationMode === 'country') return countryName(deal.destination);
  return String(deal.destination).toUpperCase();
}

function fareDates(fare: HubFare) {
  const dep = shortDate(fare.departureDate);
  const ret = shortDate(fare.returnDate);
  if (!dep) return null;
  return ret ? `${dep} – ${ret}` : dep;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { code: rawCode } = await params;
  if (!/^[A-Za-z]{3}$/.test(rawCode) || !isTrackedAirport(rawCode)) {
    return { title: 'Airport not found', robots: { index: false } };
  }
  const code = rawCode.toUpperCase();
  const record = await findAirportByCode(code).catch(() => null);
  const city = record?.municipality ?? code;
  return pageMetadata({
    title: `Cheap flights from ${city} (${code})`,
    description: `Fare drops departing ${city} (${code}), the cheapest destinations checked, cheap flights into ${code}, and its airport lounges.`,
    path: `/airports/${code}`,
  });
}

export default async function AirportHubPage({ params }: { params: Promise<Params> }) {
  const { code: rawCode } = await params;
  if (!/^[A-Za-z]{3}$/.test(rawCode) || !isTrackedAirport(rawCode)) notFound();
  const code = rawCode.toUpperCase();

  const record = await findAirportByCode(code).catch(() => null);
  const city = record?.municipality ?? code;

  let deals: Deal[] = [];
  let dealsAreRecent = false;
  try {
    deals = await getDeals({ origin: code });
    if (!deals.length) {
      deals = await getRecentDeals({ origin: code });
      dealsAreRecent = deals.length > 0;
    }
  } catch {
    deals = [];
  }
  const [cheapestFrom, cheapestInto, loungeCount, trends] = await Promise.all([
    getCheapestDestinations(code).catch(() => [] as HubFare[]),
    getCheapestInto(code).catch(() => [] as HubFare[]),
    getLoungeCount(code).catch(() => 0),
    getFareTrends().catch(() => new Map<string, FareTrend>()),
  ]);

  const allSeedRoutes = [...SEED_ROUTES, ...EXTRA_SEED_ROUTES];
  const routeLinks = [
    ...allSeedRoutes.filter((route) => route.origin === code),
    ...allSeedRoutes.filter((route) => route.destination === code),
  ];
  const hasFareData = deals.length > 0 || cheapestFrom.length > 0 || cheapestInto.length > 0;

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal · Airport</p>
          <h1>{city} ({code})</h1>
          <p>
            {record?.name ? `${record.name}. ` : ''}
            Fare drops, cheapest destinations and lounges — every fare below is one TripSignal
            actually checked, economy round trip.
          </p>
        </header>
        <CityHero code={code} label={`${city} (${code})`} />
        <SponsorSlot code={code} showEmptyState />
        <div className="legal-body">
          <div className="hub-actions">
            <a className="button button-primary" href={`/alerts?origin=${code}`}>Watch fares from {code}</a>
            <a className="text-link" href={`/cheapest-dates?origin=${code}`}>Cheapest dates from {code}</a>
            {SEED_ORIGINS.includes(code) ? (
              <a className="text-link" href={`/weekend-getaways?origin=${code}`}>Weekend getaways</a>
            ) : null}
            <a className="text-link" href={`/destinations/${code}`}>Cheap flights into {code}</a>
            <a className="text-link" href={`/lounge-access?airport=${code}`}>Lounge access at {code}</a>
            {getSmallAirportGuide(code) ? (
              <a className="text-link" href={`/airports/${code}/guide`}>Food, parking and when to arrive at {code}</a>
            ) : null}
            <a className="text-link" href={`/layovers/${code}`}>Layover guide for {code}</a>
            <a className="text-link" href="/cheapest-month">Cheapest month by route</a>
            <a className="text-link" href={`/deals?origin=${code}`}>Fare drops from {code}</a>
            <a className="text-link" href={`/feeds/${code}.xml`}>Deal feed for {code} (RSS)</a>
            <a className="text-link" href="/guides/how-fare-alerts-work">How fare alerts work</a>
            <a className="text-link" href="/airports">All airports</a>
          </div>

          {!hasFareData ? (
            <p>No fares recorded for {code} yet. Set a watch and we&rsquo;ll start tracking it for you.</p>
          ) : null}

          {deals.length > 0 ? (
            <>
              <h2>Fare drops departing {code}{dealsAreRecent ? ' · last 30 days' : ' · this week'}</h2>
              <div className="hub-list">
                {deals.map((deal) => {
                  const dest = dealDestinationLabel(deal);
                  const dep = shortDate(deal.departureDate);
                  const ret = shortDate(deal.returnDate);
                  const watchParams = new URLSearchParams({
                    origin: code,
                    trip: deal.tripType === 'one-way' ? 'one-way' : 'round-trip',
                    price: String(Math.round(deal.latestPrice)),
                  });
                  if (deal.destinationMode === 'airport') watchParams.set('destination', dest);
                  if (deal.cabin) watchParams.set('cabin', deal.cabin);
                  return (
                    <div className="hub-row" key={`${deal.destination}-${deal.cabin}-${deal.tripType}-${deal.departureDate}`}>
                      <div>
                        <strong>{code} → {dest}</strong>
                        <span>
                          {dep ? `${dep}${ret ? ` – ${ret}` : ''} · ` : ''}
                          seen {seenDate(deal.observedAt)}
                          {deal.airlines ? ` · ${deal.airlines}` : ''}{deal.stops != null ? (deal.stops === 0 ? ' · nonstop' : ` · ${deal.stops} stop${deal.stops === 1 ? '' : 's'}`) : ''}{deal.lowest30d ? ' · lowest in 30 days' : ''}
                        </span>
                      </div>
                      <div className="hub-price">
                        <strong>{priceLabel(deal.latestPrice)}</strong>
                        <span>was {priceLabel(deal.previousPrice)} · −{deal.dropPercent}%</span>
                      </div>
                      <div className="hub-row-actions">
                        <a className="text-link" href={`/alerts?${watchParams.toString()}`}>Watch this fare</a>
                        {deal.destinationMode === 'airport' ? (
                          <a className="text-link" href={`/routes/${code}/${dest}`}>Price history</a>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : null}

          {cheapestFrom.length > 0 ? (
            <>
              <h2>Cheapest destinations from {code}</h2>
              <p>Latest fare we checked for each destination in the last 30 days, cheapest first.</p>
              <div className="hub-list">
                {cheapestFrom.map((fare) => (
                  <div className="hub-row" key={fare.destination}>
                    <div>
                      <strong>{code} → {isTrackedAirport(fare.destination) ? <a href={`/airports/${fare.destination}`}>{fare.destination}</a> : fare.destination}</strong>
                      <span>
                        {fareDates(fare) ? `flying ${fareDates(fare)} · ` : ''}
                        seen {seenDate(fare.observedAt)}
                      </span>
                    </div>
                    <div className="hub-price">
                      <strong>{priceLabel(fare.price)}</strong>
                    </div>
                    <div className="hub-row-actions">
                      <a className="text-link" href={`/routes/${code}/${fare.destination}`}>Price history</a>
                      <a className="text-link" href={`/alerts?origin=${code}&destination=${fare.destination}&trip=round-trip&cabin=economy&price=${Math.round(fare.price)}`}>Watch</a>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : null}

          {cheapestInto.length > 0 ? (
            <>
              <h2>Cheap flights into {code}</h2>
              <p>Latest fare we checked from each origin in the last 30 days, cheapest first.</p>
              <div className="hub-list">
                {cheapestInto.map((fare) => (
                  <div className="hub-row" key={fare.origin}>
                    <div>
                      <strong>{isTrackedAirport(fare.origin) ? <a href={`/airports/${fare.origin}`}>{fare.origin}</a> : fare.origin} → {code}</strong>
                      <span>
                        {fareDates(fare) ? `flying ${fareDates(fare)} · ` : ''}
                        seen {seenDate(fare.observedAt)}
                      </span>
                    </div>
                    <div className="hub-price">
                      <strong>{priceLabel(fare.price)}</strong>
                    </div>
                    <div className="hub-row-actions">
                      <a className="text-link" href={`/routes/${fare.origin}/${code}`}>Price history</a>
                      <a className="text-link" href={`/alerts?origin=${fare.origin}&destination=${code}&trip=round-trip&cabin=economy&price=${Math.round(fare.price)}`}>Watch</a>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : null}

          {loungeCount > 0 ? (
            <>
              <h2>Lounges at {code}</h2>
              <p>
                {loungeCount} lounge{loungeCount === 1 ? '' : 's'} on record at {city} ({code}) —
                locations, hours and how to get in.{' '}
                <a href={`/lounges?airport=${code}`}>See {code} lounges</a>, or check{' '}
                <a href={`/lounge-access?airport=${code}`}>which ones you can get into</a>.
              </p>
            </>
          ) : null}

          {routeLinks.length > 0 ? (
            <>
              <h2>Route price history</h2>
              <CollapsibleChips noun="routes" items={routeLinks.map((route) => ({ href: `/routes/${route.origin}/${route.destination}`, label: `${route.origin} → ${route.destination}` }))} />
            </>
          ) : null}
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Airports', path: '/airports' }, { name: `${city} (${code})`, path: `/airports/${code}` }])} />
      <style dangerouslySetInnerHTML={{ __html: `
        .hub-actions{display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin:0 0 8px}
        .hub-list{display:flex;flex-direction:column;border-top:1px solid var(--line);margin:8px 0 12px}
        .hub-row{display:grid;grid-template-columns:1fr auto;gap:6px 16px;padding:14px 0;border-bottom:1px solid var(--line)}
        .hub-row strong{font-size:16px}
        .hub-row span{display:block;color:var(--muted);font-size:13px;margin-top:2px}
        .hub-price{text-align:right}
        .hub-price strong{font-size:19px}
        .hub-row-actions{grid-column:1/-1;display:flex;gap:16px}
        .hub-route-links{display:flex;flex-wrap:wrap;gap:10px 18px;margin:8px 0 12px}
        .legal-body h2{font-size:22px;margin:28px 0 8px}
      ` }} />
    </main>
  );
}
