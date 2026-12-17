import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { SEED_ROUTES, EXTRA_SEED_ROUTES } from '@/lib/seed-routes';
import { isTrackedAirport } from '@/lib/airport-hubs';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import { getRouteStats, ROUTE_INDEX_MIN_OBSERVATIONS_90D, type RouteObservation } from '@/lib/route-history';
import { getRouteTrend } from '@/lib/fare-trends';
import TrendBadge from '@/components/trend-badge';
import { findAirportByCode } from '@/lib/airports';
import '../../../legal.css';
import { pageMetadata } from '@/lib/seo';

type Params = { origin: string; destination: string };

function isCode(value: string) {
  return /^[A-Za-z]{3}$/.test(value);
}

function priceLabel(value: number | null) {
  if (value === null) return '—';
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

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { origin, destination } = await params;
  const o = origin.toUpperCase();
  const d = destination.toUpperCase();
  const [from, to] = await Promise.all([findAirportByCode(o).catch(() => null), findAirportByCode(d).catch(() => null)]);
  const fromName = from?.municipality ?? o;
  const toName = to?.municipality ?? d;
  let latest: number | null = null;
  let latestSeen: string | null = null;
  let observations90d = 0;
  let count30d = 0;
  let low30d: number | null = null;
  let avg30d: number | null = null;
  try {
    const stats = await getRouteStats(o, d);
    latest = stats.latest?.price ?? null;
    latestSeen = stats.latest ? seenDate(stats.latest.observedAt) : null;
    observations90d = stats.history.length;
    count30d = stats.count30d;
    low30d = stats.low30d;
    avg30d = stats.avg30d;
  } catch {
    latest = null;
    observations90d = 0;
  }
  // CTR template (Dec 15, 2026): fare first, then the two hooks this
  // page can actually deliver, price history and a drop alert. City
  // names when they fit, airport codes when they do not, so the title
  // stays within search-result length with the brand suffix added.
  const cityFareTitle = latest ? `${fromName} to ${toName} flights from ${priceLabel(latest)}` : null;
  const codeFareTitle = latest ? `Cheap flights ${o} to ${d} from ${priceLabel(latest)}: price history` : null;
  const fareTitle = cityFareTitle && cityFareTitle.length <= 47 ? cityFareTitle : codeFareTitle;
  const cityTitle = `${fromName} to ${toName} flights (${o} to ${d})`;
  // Meta description carries the observed low and average where the
  // checks exist, plus the alert hook. Thin routes say how many
  // checks the numbers rest on instead of implying a deep history.
  let description: string;
  if (latest && low30d !== null && avg30d !== null && count30d >= 3) {
    description = `${fromName} to ${toName} latest fare ${priceLabel(latest)}${latestSeen ? ` (seen ${latestSeen})` : ''}. 30-day low ${priceLabel(low30d)}, average ${priceLabel(avg30d)} across ${count30d} checks. See the price history and get alerted on a drop.`;
  } else if (latest) {
    description = `${fromName} to ${toName} latest fare ${priceLabel(latest)}${latestSeen ? ` (seen ${latestSeen})` : ''}, from ${count30d} check${count30d === 1 ? '' : 's'} in 30 days. See the price history so far and get alerted when it drops.`;
  } else {
    description = `Flight price history for ${fromName} to ${toName}: latest fare, 30-day low and average from fares TripSignal checked. Set an alert and get emailed on a drop.`;
  }
  return pageMetadata({
    // Thin history stays out of the index until the route has real data
    // behind it; the page itself keeps working for people either way.
    robots: observations90d >= ROUTE_INDEX_MIN_OBSERVATIONS_90D
      ? undefined
      : { index: false, follow: true },
    title: fareTitle ?? (cityTitle.length <= 47 ? cityTitle : `Cheap flights ${o} to ${d}: price history`),
    path: `/routes/${o}/${d}`,
    description,
  });
}

// Price history as a plain SVG line chart — no chart library, no client
// JS. One point per observation, oldest to newest.
function PriceChart({ history }: { history: RouteObservation[] }) {
  const width = 660;
  const height = 220;
  const padL = 46;
  const padR = 14;
  const padT = 16;
  const padB = 30;
  const times = history.map((r) => new Date(r.observedAt).getTime());
  const prices = history.map((r) => r.price);
  const tMin = Math.min(...times);
  const tMax = Math.max(...times);
  const pMin = Math.min(...prices);
  const pMax = Math.max(...prices);
  const yPad = Math.max((pMax - pMin) * 0.15, 5);
  const yMin = pMin - yPad;
  const yMax = pMax + yPad;
  const x = (t: number) => (tMax === tMin ? width / 2 : padL + ((t - tMin) / (tMax - tMin)) * (width - padL - padR));
  const y = (p: number) => (yMax === yMin ? height / 2 : padT + (1 - (p - yMin) / (yMax - yMin)) * (height - padT - padB));
  const points = history.map((r) => `${x(new Date(r.observedAt).getTime()).toFixed(1)},${y(r.price).toFixed(1)}`).join(' ');
  const first = history[0]!;
  const last = history[history.length - 1]!;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Price history, low ${priceLabel(pMin)}, high ${priceLabel(pMax)}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke="var(--line)" strokeWidth="1" />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke="var(--line)" strokeWidth="1" />
      <text x={padL - 8} y={y(pMax) + 4} textAnchor="end" fontSize="11" fill="var(--muted)">{priceLabel(pMax)}</text>
      <text x={padL - 8} y={y(pMin) + 4} textAnchor="end" fontSize="11" fill="var(--muted)">{priceLabel(pMin)}</text>
      <text x={padL} y={height - 10} fontSize="11" fill="var(--muted)">{seenDate(first.observedAt)}</text>
      <text x={width - padR} y={height - 10} textAnchor="end" fontSize="11" fill="var(--muted)">{seenDate(last.observedAt)}</text>
      <polyline points={points} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {history.map((r) => (
        <circle key={`${r.observedAt}-${r.price}`} cx={x(new Date(r.observedAt).getTime())} cy={y(r.price)} r="3" fill="var(--accent)" />
      ))}
    </svg>
  );
}

export default async function RoutePage({ params }: { params: Promise<Params> }) {
  const { origin, destination } = await params;
  if (!isCode(origin) || !isCode(destination)) notFound();
  const o = origin.toUpperCase();
  const d = destination.toUpperCase();

  let stats;
  try {
    stats = await getRouteStats(o, d);
  } catch {
    stats = null;
  }
  const trend = await getRouteTrend(o, d).catch(() => null);
  const [from, to] = await Promise.all([findAirportByCode(o).catch(() => null), findAirportByCode(d).catch(() => null)]);
  const fromName = from?.municipality ? `${from.municipality} (${o})` : o;
  const toName = to?.municipality ? `${to.municipality} (${d})` : d;
  const latest = stats?.latest ?? null;

  const watchParams = new URLSearchParams({ origin: o, destination: d, trip: 'round-trip', cabin: 'economy' });
  if (latest) watchParams.set('price', String(Math.round(latest.price)));
  const watchHref = `/alerts?${watchParams.toString()}`;

  let verdict: string | null = null;
  if (latest && stats && stats.count30d >= 5) {
    if (stats.low30d !== null && latest.price <= stats.low30d) verdict = `Lowest we've seen in 30 days — a good time to book this route.`;
    else if (stats.avg30d !== null && latest.price <= stats.avg30d) verdict = `Below the 30-day average of ${priceLabel(stats.avg30d)} — a decent fare for this route.`;
    else if (stats.avg30d !== null) verdict = `Above the 30-day average of ${priceLabel(stats.avg30d)} — set a watch and we'll tell you when it drops.`;
  }

  const recent = stats ? [...stats.history].reverse().slice(0, 10) : [];

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal · Price history</p>
          <h1>{o} → {d}</h1>
          <p>{fromName} to {toName}, economy round trip. Every fare below is one TripSignal actually checked — no estimates, no made-up prices.</p>
        </header>
        <div className="legal-body">
          {!stats || !latest ? (
            <>
              <p>No fares seen for this route yet. The first checks are still laying down a baseline — set a watch and we&rsquo;ll start tracking it for you.</p>
              <p><a className="button button-primary" href={watchHref}>Watch this route</a></p>
            </>
          ) : (
            <>
              <div className="route-stats">
                <div><span>Latest fare</span><strong>{priceLabel(latest.price)}</strong><small>seen {seenDate(latest.observedAt)}{shortDate(latest.departureDate) ? ` · flying ${shortDate(latest.departureDate)}${shortDate(latest.returnDate) ? ` – ${shortDate(latest.returnDate)}` : ''}` : ''}</small></div>
                <div><span>30-day low</span><strong>{priceLabel(stats.low30d)}</strong><small>{stats.count30d} check{stats.count30d === 1 ? '' : 's'} in 30 days</small></div>
                <div><span>30-day average</span><strong>{priceLabel(stats.avg30d)}</strong><small>high {priceLabel(stats.high30d)}</small></div>
                <div><span>90-day low</span><strong>{priceLabel(stats.low90d)}</strong><small>lowest in the last 90 days</small></div>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: 13.5, lineHeight: 1.65 }}>
                Based on {stats.history.length} check{stats.history.length === 1 ? '' : 's'} in the last 90 days
                {stats.history.length ? ` (${seenDate(stats.history[0]!.observedAt)} to ${seenDate(stats.history[stats.history.length - 1]!.observedAt)})` : ''},
                {' '}{stats.count30d} of them in the last 30. Checks sample different departure dates and trip lengths,
                so two sightings aren&rsquo;t always the same trip at two prices.
                {stats.count30d < 5 ? ' That is thin data, so treat the low and average as what we happened to see, not what this route costs.' : ''}
                {' '}<a href="/fare-data">How our fare data works</a>.
              </p>
              {verdict ? <p className="route-verdict">{verdict}</p> : null}
              {trend ? (
                <p style={{ marginTop: 4 }}>
                  14-day trend<TrendBadge trend={trend} />
                  <span style={{ color: 'var(--muted)', fontSize: 13, marginLeft: 10 }}>
                    average ${trend.recentAvg.toLocaleString()} last 7 days vs ${trend.priorAvg.toLocaleString()} the week before
                  </span>
                </p>
              ) : null}
              {stats.history.length > 1 ? (
                <>
                  <h2>Price history · last 90 days</h2>
                  <div className="route-chart"><PriceChart history={stats.history} /></div>
                </>
              ) : null}
              <h2>Recent fares we&rsquo;ve seen</h2>
              <div className="route-history-list">
                {recent.map((row) => (
                  <div className="route-history-row" key={`${row.observedAt}-${row.price}`}>
                    <span>{seenDate(row.observedAt)}</span>
                    <span>{shortDate(row.departureDate) ? `${shortDate(row.departureDate)}${shortDate(row.returnDate) ? ` – ${shortDate(row.returnDate)}` : ''}` : '—'}</span>
                    <strong>{priceLabel(row.price)}</strong>
                  </div>
                ))}
              </div>
              <div className="route-actions">
                <a className="button button-primary" href={watchHref}>Watch this route</a>
                <a className="text-link" href={`/cheapest-dates?origin=${o}&destination=${d}`}>Find the cheapest dates</a>
                <a className="text-link" href={`/cheapest-month/${o}/${d}`}>Cheapest month to fly</a>
                <a className="text-link" href={`/good-price-checker?origin=${o}&destination=${d}${latest ? `&price=${Math.round(latest.price)}` : ''}`}>Is this a good price?</a>
                {isTrackedAirport(o) ? <a className="text-link" href={`/airports/${o}`}>More from {o}</a> : null}
                {isTrackedAirport(d) ? <a className="text-link" href={`/destinations/${d}`}>Cheap flights into {d}</a> : null}
                <a className="text-link" href="/guides/when-to-book">When to book</a>
                <a className="text-link" href="/rebooking">Already booked? Watch for a drop</a>
                {d === 'LAS' ? <a className="text-link" href="/blog/cheapest-month-to-fly-to-las-vegas">Cheapest month to fly to Las Vegas</a> : null}
                {[...SEED_ROUTES, ...EXTRA_SEED_ROUTES].some((route) => route.origin === d && route.destination === o) ? <a className="text-link" href={`/routes/${d}/${o}`}>Reverse route {d} → {o}</a> : null}
                <a className="text-link" href="/routes">All routes</a>
              </div>
            </>
          )}
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Routes', path: '/routes' }, { name: `${o} to ${d}`, path: `/routes/${o}/${d}` }])} />
      <style dangerouslySetInnerHTML={{ __html: `
        .route-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin:8px 0 20px}
        .route-stats>div{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px 18px}
        .route-stats span{display:block;color:var(--muted);font-size:12px;font-weight:600}
        .route-stats strong{display:block;font-size:26px;letter-spacing:-.02em;margin-top:6px}
        .route-stats small{display:block;color:var(--muted);font-size:12px;margin-top:4px}
        .route-verdict{font-size:16px;font-weight:600}
        .route-chart{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px;margin:8px 0 28px}
        .route-history-list{display:flex;flex-direction:column;border-top:1px solid var(--line);margin-top:8px}
        .route-history-row{display:grid;grid-template-columns:120px 1fr auto;gap:12px;padding:11px 0;border-bottom:1px solid var(--line);font-size:14px}
        .route-history-row span{color:var(--muted)}
        .route-actions{display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin-top:28px}
        .legal-body h2{font-size:22px;margin:28px 0 8px}
      ` }} />
    </main>
  );
}
