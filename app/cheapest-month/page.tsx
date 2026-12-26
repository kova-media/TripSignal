import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { isTrackedAirport } from '@/lib/airport-hubs';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import { getCheapestMonthRoutes, type CheapestMonthSummary } from '@/lib/cheapest-month';
import { findAirportByCode } from '@/lib/airports';
import '../legal.css';
import '../design-polish.css';
import { CardThumb } from '@/components/photo-strip';
import { getCityPhoto } from '@/lib/city-photos';
import { pageMetadata } from '@/lib/seo';
import { compareAirportPopularity } from '@/lib/airport-popularity';

export const metadata: Metadata = pageMetadata({
  title: "Cheapest month to fly, by route",
  description: "Which month is cheapest to fly each route TripSignal watches? Monthly average economy round-trip fares from real checks, by route.",
  path: "/cheapest-month",
});

// Monthly averages move as checks accumulate; refresh hourly.
export const revalidate = 3600;

function priceLabel(value: number) {
  return `$${Math.round(value).toLocaleString()}`;
}

function cityLabel(code: string, names: Map<string, string>) {
  return names.get(code) ?? code;
}

export default async function CheapestMonthIndexPage() {
  let routes: CheapestMonthSummary[] = [];
  try {
    routes = await getCheapestMonthRoutes();
  } catch {
    routes = [];
  }

  const codes = [...new Set(routes.flatMap((r) => [r.origin, r.destination]))];
  const names = new Map<string, string>();
  await Promise.all(
    codes.map(async (code) => {
      const airport = await findAirportByCode(code).catch(() => null);
      if (airport?.municipality) names.set(code, `${airport.municipality} (${code})`);
    }),
  );

  const byOrigin = new Map<string, CheapestMonthSummary[]>();
  for (const route of routes) {
    const list = byOrigin.get(route.origin) ?? [];
    list.push(route);
    byOrigin.set(route.origin, list);
  }
  const origins = [...byOrigin.keys()].sort((a, b) =>
    compareAirportPopularity(a, b),
  );

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell tool-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Cheapest month to fly, by route</h1>
          <p>
            Every route we check, grouped by the month the flight departs. The cheapest month is
            the one with the lowest average fare across our checks — economy round trips only, real
            fares we actually saw, not estimates. A month needs at least three checks before we
            rank it, so early routes may still be gathering data.
          </p>
        </header>
        <div className="legal-body">
          {routes.length === 0 ? (
            <p>
              No route has two months of fare history yet — the checks are still laying down
              baselines, so check back soon.
            </p>
          ) : (
            origins.map((origin) => (
              <section key={origin}>
                <h2>
                  From{' '}
                  {isTrackedAirport(origin) ? (
                    <a href={`/airports/${origin}`}>{cityLabel(origin, names)}</a>
                  ) : (
                    cityLabel(origin, names)
                  )}
                </h2>
                <div className="route-list card-grid-2">
                  {(byOrigin.get(origin) ?? []).map((route) => (
                    <a
                      className="route-row-card"
                      key={`${route.origin}-${route.destination}`}
                      href={`/cheapest-month/${route.origin}/${route.destination}`}
                    >
                      <CardThumb code={route.destination} badge={route.cheapest ? route.cheapest.label : null} caption={getCityPhoto(route.destination) ? `${getCityPhoto(route.destination)!.city} · ${route.destination}` : null} />
                      <span className="route-card-body">
                      <span>
                        <strong>
                          {route.origin} → {route.destination}
                        </strong>
                        <small>
                          {cityLabel(route.destination, names)} · {route.monthCount} months ·{' '}
                          {route.totalCount} checks
                        </small>
                      </span>
                      <span className="route-row-prices">
                        {route.cheapest ? (
                          <>
                            <strong>{route.cheapest.label}</strong>
                            <small>
                              avg {priceLabel(route.cheapest.avg)} · low{' '}
                              {priceLabel(route.cheapest.low)}
                            </small>
                          </>
                        ) : (
                          <>
                            <strong>Still gathering</strong>
                            <small>not enough checks per month yet</small>
                          </>
                        )}
                      </span>
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            ))
          )}
          <p className="tool-next">
            Flexible on dates within a month? Try{' '}
            <a href="/cheapest-dates">cheapest dates</a> for a specific route, see the{' '}
            <a href="/routes">price history by route</a>, or{' '}
            <a href="/alerts">create a watch</a> and we&rsquo;ll email you when a fare drops under
            your target. Not sure a fare is good? The{' '}
            <a href="/good-price-checker">good price checker</a> compares it against what we have
            seen.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Cheapest month', path: '/cheapest-month' },
        ])}
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .route-list{margin-top:8px}
        .route-row-card{display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--line);border-radius:18px;overflow:hidden;text-decoration:none;color:var(--ink)}.route-card-body{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 20px;min-width:0}
        .route-card-body>span:first-child{flex:1 1 auto;min-width:0}
        .route-row-card:hover{border-color:var(--accent)}
        .route-row-card strong{font-size:17px;letter-spacing:-.02em}
        .route-row-card small{display:block;color:var(--muted);font-size:13px;margin-top:4px}
        .route-row-prices{text-align:right;flex:0 1 auto;min-width:0}
        .route-row-prices small{color:var(--muted);overflow-wrap:break-word}
        .legal-body section{margin-bottom:32px}
        .legal-body section h2{font-size:22px;margin:0 0 4px}
      `,
        }}
      />
    </main>
  );
}
