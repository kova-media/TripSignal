import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { isTrackedAirport } from '@/lib/airport-hubs';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import { getRouteList, ROUTE_INDEX_MIN_OBSERVATIONS_90D, type RouteSummary } from '@/lib/route-history';
import { findAirportByCode } from '@/lib/airports';
import '../legal.css';
import Image from 'next/image';
import { getCityPhoto, cityPhotoUrl } from '@/lib/city-photos';
import { pageMetadata } from '@/lib/seo';
import { compareAirportPopularity } from '@/lib/airport-popularity';

export const metadata: Metadata = pageMetadata({
  title: "Flight price history by route",
  description: "Every route TripSignal watches, with the latest fare we saw and the 30-day low: real fares from live checks, so you can tell if a price is good.",
  path: "/routes",
});

function priceLabel(value: number | null) {
  if (value === null) return '—';
  return `$${Math.round(value).toLocaleString()}`;
}

function cityLabel(code: string, names: Map<string, string>) {
  return names.get(code) ?? code;
}

export default async function RoutesPage() {
  let routes: RouteSummary[] = [];
  try {
    // Only routes with enough history to index are listed; thin route
    // pages are noindex until their observation count builds up.
    routes = (await getRouteList()).filter(
      (route) => route.count90d >= ROUTE_INDEX_MIN_OBSERVATIONS_90D,
    );
  } catch {
    routes = [];
  }

  const codes = [...new Set(routes.flatMap((r) => [r.origin, r.destination]))];
  const names = new Map<string, string>();
  await Promise.all(codes.map(async (code) => {
    const airport = await findAirportByCode(code).catch(() => null);
    if (airport?.municipality) names.set(code, `${airport.municipality} (${code})`);
  }));

  const byOrigin = new Map<string, RouteSummary[]>();
  for (const route of routes) {
    const list = byOrigin.get(route.origin) ?? [];
    list.push(route);
    byOrigin.set(route.origin, list);
  }
  const origins = [...byOrigin.keys()].sort(compareAirportPopularity);

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Flight price history by route</h1>
          <p>Every route we check, with the latest fare we saw and the lowest fare in the last 30 days. Open a route to see its full price history and decide whether today&rsquo;s fare is actually good — these are real fares from live checks, not estimates. Each row says how many checks back it, because a low built on two sightings isn&rsquo;t the same as one built on twenty.</p>
        </header>
        <div className="legal-body">
          {routes.length === 0 ? (
            <p>No route history yet — the first checks are still laying down baselines, so check back soon.</p>
          ) : (
            origins.map((origin) => (
              <section key={origin}>
                <h2>From {isTrackedAirport(origin) ? <a href={`/airports/${origin}`}>{cityLabel(origin, names)}</a> : cityLabel(origin, names)}</h2>
                <div className="route-list">
                  {(byOrigin.get(origin) ?? []).map((route) => (
                    <a className="route-row-card" key={`${route.origin}-${route.destination}`} href={`/routes/${route.origin}/${route.destination}`}>
                      {(() => { const ph = getCityPhoto(route.destination); return ph ? (
                        <span className="route-thumb"><Image src={cityPhotoUrl(ph, 320)} alt={ph.alt} width={320} height={180} sizes="96px" loading="lazy" style={{ objectPosition: ph.focal }} /></span>
                      ) : (
                        <span className="route-thumb route-thumb-fallback" aria-hidden="true">{route.destination}</span>
                      ); })()}
                      <span className="route-row-main">
                        <strong>{route.origin} → {route.destination}</strong>
                        <small>{cityLabel(route.destination, names)} · {route.count30d} check{route.count30d === 1 ? '' : 's'} in 30 days</small>
                      </span>
                      <span className="route-row-prices">
                        <strong>{priceLabel(route.latestPrice)}</strong>
                        <small>30-day low {priceLabel(route.low30d)}</small>
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            ))
          )}
          <p style={{ marginTop: 40 }}>
            Looking for a route that isn&rsquo;t here? <a href="/alerts">Create a watch</a> for it and we&rsquo;ll start tracking it. Or see <a href="/deals">this week&rsquo;s fare drops</a>, browse <a href="/airports">airport hubs</a> and <a href="/destinations">destinations</a>, or check a fare you found with the <a href="/good-price-checker">good price checker</a>.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Routes', path: '/routes' }])} />
      <style dangerouslySetInnerHTML={{ __html: `
        .route-list{display:flex;flex-direction:column;gap:12px;margin-top:8px}
        .route-row-card{display:flex;align-items:center;gap:16px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px 20px;text-decoration:none;color:var(--ink);min-width:0;overflow:hidden}
        .route-row-card:hover{border-color:var(--accent)}
        .route-row-card strong{font-size:17px;letter-spacing:-.02em}
        .route-row-card small{display:block;color:var(--muted);font-size:13px;margin-top:4px}
        .route-row-prices{text-align:right;flex:0 1 auto;min-width:0}
        .route-row-prices small{color:var(--muted);overflow-wrap:break-word}
        .legal-body section{margin-bottom:32px}
        .legal-body section h2{font-size:22px;margin:0 0 4px}
        .route-thumb{flex:none;width:96px;height:64px;border-radius:12px;overflow:hidden}
        .route-thumb img{display:block;width:100%;height:100%;object-fit:cover}
        .route-thumb-fallback{display:flex;align-items:center;justify-content:center;background:linear-gradient(150deg,#0d2547,#1d4f9e 55%,#2f6fff 125%);color:rgba(255,255,255,.45);font-weight:700;letter-spacing:.04em}
        .route-row-main{flex:1;min-width:0}
        @media(max-width:640px){.route-thumb{width:64px;height:52px}.route-row-card{gap:12px;padding:12px 14px}}
      ` }} />
    </main>
  );
}
