import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { getCheapestInto, getLoungeCount, type HubFare } from '@/lib/airport-hubs';
import {
  DESTINATION_CODES,
  isDestinationCode,
  getDestinationDeals,
  getRecentDestinationDeals,
} from '@/lib/destinations';
import { findAirportByCode } from '@/lib/airports';
import type { Deal } from '@/lib/deals';
import { getFareTrends, type FareTrend } from '@/lib/fare-trends';
import TrendBadge from '@/components/trend-badge';
import { SEED_ROUTES, EXTRA_SEED_ROUTES } from '@/lib/seed-routes';
import { CityHero } from '@/components/city-photo';
import CollapsibleChips from '@/components/collapsible-chips';
import { CITY_PHOTOS } from '@/lib/city-photos';
import '../../legal.css';
import { pageMetadata } from '@/lib/seo';

type Params = { code: string };

function priceLabel(value: number) {
  return `$${Math.round(value).toLocaleString()}`;
}

function shortDate(value: string | null) {
  if (!value) return null;
  const d = new Date(`${value}T12:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function seenDate(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function fareDates(fare: HubFare) {
  const dep = shortDate(fare.departureDate);
  const ret = shortDate(fare.returnDate);
  if (!dep) return null;
  return ret ? `${dep} – ${ret}` : dep;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { code: rawCode } = await params;
  if (!/^[A-Za-z]{3}$/.test(rawCode) || !isDestinationCode(rawCode)) {
    return { title: 'Destination not found', robots: { index: false } };
  }
  const code = rawCode.toUpperCase();
  const record = await findAirportByCode(code).catch(() => null);
  const city = record?.municipality ?? code;
  return pageMetadata({
    title: `Cheap flights to ${city} (${code})`,
    description: `Fare drops into ${city} (${code}), the cheapest origins to fly in from on economy round-trip fares we have checked, and its airport lounges.`,
    path: `/destinations/${code}`,
  });
}

export default async function DestinationPage({ params }: { params: Promise<Params> }) {
  const { code: rawCode } = await params;
  if (!/^[A-Za-z]{3}$/.test(rawCode) || !isDestinationCode(rawCode)) notFound();
  const code = rawCode.toUpperCase();

  const record = await findAirportByCode(code).catch(() => null);
  const city = record?.municipality ?? code;

  let deals: Deal[] = [];
  let dealsAreRecent = false;
  try {
    deals = await getDestinationDeals(code);
    if (!deals.length) {
      deals = await getRecentDestinationDeals(code);
      dealsAreRecent = deals.length > 0;
    }
  } catch {
    deals = [];
  }
  const [cheapestInto, loungeCount, trends] = await Promise.all([
    getCheapestInto(code, 10).catch(() => [] as HubFare[]),
    getLoungeCount(code).catch(() => 0),
    getFareTrends().catch(() => new Map<string, FareTrend>()),
  ]);

  // City names for the origins shown, from the same OurAirports data
  // the airport hubs use. Codes alone if a lookup misses.
  const originCodes = [...new Set([...deals.map((deal) => deal.origin), ...cheapestInto.map((fare) => fare.origin)])];
  const originCities = new Map<string, string>();
  await Promise.all(
    originCodes.map(async (origin) => {
      const originRecord = await findAirportByCode(origin).catch(() => null);
      if (originRecord?.municipality) originCities.set(origin, originRecord.municipality);
    }),
  );
  const originLabel = (origin: string) => {
    const originCity = originCities.get(origin);
    return originCity ? `${originCity} (${origin})` : origin;
  };

  // Route price-history links: every tracked seed route into this
  // destination, plus any origin with a fare or drop shown above.
  const routeOrigins = [
    ...new Set([
      ...[...SEED_ROUTES, ...EXTRA_SEED_ROUTES]
        .filter((route) => route.destination === code)
        .map((route) => route.origin),
      ...originCodes,
    ]),
  ].sort();
  const POPULAR = ['LAS','MCO','MIA','LAX','JFK','DEN','ORD','ATL','DFW','PHX','SEA','SFO','BNA','CUN','BOS','EWR','IAH','CLT','MSP','DTW'];
  const otherDestinations = DESTINATION_CODES.filter((other) => other !== code)
    .sort((a, b) => {
      const pa = POPULAR.indexOf(a), pb = POPULAR.indexOf(b);
      if (pa !== -1 || pb !== -1) return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb);
      return a.localeCompare(b);
    });
  const otherCities = new Map<string, string>();
  await Promise.all(otherDestinations.map(async (other) => {
    const rec = await findAirportByCode(other).catch(() => null);
    if (rec?.municipality) otherCities.set(other, rec.municipality);
  }));
  const hasFareData = deals.length > 0 || cheapestInto.length > 0;

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal · Destination</p>
          <h1>Cheap flights to {city} ({code})</h1>
          <p>
            {record?.name ? `${record.name}. ` : ''}
            Fare drops into {code} and the cheapest origins to fly in from — every fare below is
            an economy round trip TripSignal actually checked, with the date we saw it. We
            don&rsquo;t sell tickets; set a watch and we&rsquo;ll email you when the fare drops.
          </p>
        </header>
        <CityHero code={code} label={`${city} (${code})`} />
        <div className="legal-body">
          <div className="dest-actions">
            <a className="button button-primary" href={`/alerts?destination=${code}&trip=round-trip&cabin=economy`}>
              Watch fares to {code}
            </a>
            <a className="text-link" href={`/airports/${code}`}>Flying from {code} instead?</a>
            <a className="text-link" href={`/layovers/${code}`}>Layover guide for {code}</a>
            <a className="text-link" href="/destinations">All destinations</a>
          </div>

          {!hasFareData ? (
            <p>
              No fares into {code} recorded in the last 30 days yet. Set a watch and we&rsquo;ll
              start tracking it for you.
            </p>
          ) : null}

          {deals.length > 0 ? (
            <>
              <h2>Fare drops into {code}{dealsAreRecent ? ' · last 30 days' : ' · this week'}</h2>
              <p>Economy round trips that got cheaper than the previous time we checked the same route and dates.</p>
              <div className="dest-list">
                {deals.map((deal) => {
                  const origin = deal.origin.toUpperCase();
                  const dep = shortDate(deal.departureDate);
                  const ret = shortDate(deal.returnDate);
                  const watchParams = new URLSearchParams({
                    origin,
                    destination: code,
                    trip: 'round-trip',
                    cabin: 'economy',
                    price: String(Math.round(deal.latestPrice)),
                  });
                  const trend = trends.get(`${origin}|${code}`);
                  return (
                    <div className="dest-row" key={`${origin}-${deal.departureDate}-${deal.returnDate}`}>
                      <div>
                        <strong>{originLabel(origin)} → {code}</strong>
                        {trend ? <TrendBadge trend={trend} /> : null}
                        <span>
                          {dep ? `flying ${dep}${ret ? ` – ${ret}` : ''} · ` : ''}
                          seen {seenDate(deal.observedAt)}
                          {deal.lowest30d ? ' · lowest in 30 days' : ''}
                        </span>
                      </div>
                      <div className="dest-price">
                        <strong>{priceLabel(deal.latestPrice)}</strong>
                        <span>was {priceLabel(deal.previousPrice)} · −{deal.dropPercent}%</span>
                      </div>
                      <div className="dest-row-actions">
                        <a className="text-link" href={`/alerts?${watchParams.toString()}`}>Watch this fare</a>
                        <a className="text-link" href={`/routes/${origin}/${code}`}>Price history</a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : null}

          {cheapestInto.length > 0 ? (
            <>
              <h2>Cheapest origins to fly into {code} from</h2>
              <p>
                Latest economy round-trip fare we checked from each origin in the last 30 days,
                cheapest first.
              </p>
              <div className="dest-list">
                {cheapestInto.map((fare) => (
                  <div className="dest-row" key={fare.origin}>
                    <div>
                      <strong>{originLabel(fare.origin)} → {code}</strong>
                      <span>
                        {fareDates(fare) ? `flying ${fareDates(fare)} · ` : ''}
                        seen {seenDate(fare.observedAt)}
                      </span>
                    </div>
                    <div className="dest-price">
                      <strong>{priceLabel(fare.price)}</strong>
                    </div>
                    <div className="dest-row-actions">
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
                <a href={`/lounges?airport=${code}`}>See {code} lounges</a>, or check <a href={`/lounge-access?airport=${code}`}>which ones you can get into</a>
              </p>
            </>
          ) : null}

          {routeOrigins.length > 0 ? (
            <>
              <h2>Route price history into {code}</h2>
              <CollapsibleChips noun="routes" items={routeOrigins.map((origin) => ({ href: `/routes/${origin}/${code}`, label: `${origin} → ${code}`, ariaLabel: `Price history ${origin} to ${code}` }))} />
            </>
          ) : null}

          <h2>Other destinations</h2>
          <CollapsibleChips
            noun="destinations"
            items={otherDestinations.map((other) => {
              const otherCity = CITY_PHOTOS[other]?.city ?? otherCities.get(other) ?? other;
              return { href: `/destinations/${other}`, label: otherCity, code: other, ariaLabel: `Cheap flights to ${otherCity} (${other})` };
            })}
          />
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Destinations', path: '/destinations' }, { name: `Cheap flights to ${city} (${code})`, path: `/destinations/${code}` }])} />
      <style dangerouslySetInnerHTML={{ __html: `
        .dest-actions{display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin:0 0 8px}
        .dest-list{display:flex;flex-direction:column;border-top:1px solid var(--line);margin:8px 0 12px}
        .dest-row{display:grid;grid-template-columns:1fr auto;gap:6px 16px;padding:14px 0;border-bottom:1px solid var(--line)}
        .dest-row strong{font-size:16px}
        .dest-row span{display:block;color:var(--muted);font-size:13px;margin-top:2px}
        .dest-price{text-align:right}
        .dest-price strong{font-size:19px}
        .dest-row-actions{grid-column:1/-1;display:flex;gap:16px}
        .dest-route-links{display:flex;flex-wrap:wrap;gap:10px 18px;margin:8px 0 12px}.link-chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 16px}.link-chip{display:inline-flex;gap:6px;align-items:center;padding:7px 12px;border:1px solid var(--line);border-radius:999px;font-size:14px;text-decoration:none;color:inherit;background:var(--panel,transparent)}.link-chip span{opacity:.6;font-size:12px;letter-spacing:.04em}.link-chip:hover{border-color:var(--accent,#3f86ff)}
        .legal-body h2{font-size:22px;margin:28px 0 8px}
      ` }} />
    </main>
  );
}
