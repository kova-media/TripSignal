import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { isTrackedAirport } from '@/lib/airport-hubs';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import {
  getCheapestMonthRoute,
  CHEAPEST_MONTH_INDEX_MIN_RANKED_MONTHS,
  MONTH_RANK_MIN_OBSERVATIONS,
  type CheapestMonthRoute,
} from '@/lib/cheapest-month';
import { findAirportByCode } from '@/lib/airports';
import '../../../legal.css';
import { pageMetadata } from '@/lib/seo';

type Params = { origin: string; destination: string };

function isCode(value: string) {
  return /^[A-Za-z]{3}$/.test(value);
}

function priceLabel(value: number) {
  return `$${Math.round(value).toLocaleString()}`;
}

async function loadRoute(o: string, d: string): Promise<CheapestMonthRoute | null> {
  try {
    return await getCheapestMonthRoute(o, d);
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { origin, destination } = await params;
  const o = origin.toUpperCase();
  const d = destination.toUpperCase();
  const [from, to, route] = await Promise.all([
    findAirportByCode(o).catch(() => null),
    findAirportByCode(d).catch(() => null),
    loadRoute(o, d),
  ]);
  const fromName = from?.municipality ?? o;
  const toName = to?.municipality ?? d;
  const cheapest = route?.cheapest ?? null;
  const indexable = (route?.rankedMonths ?? 0) >= CHEAPEST_MONTH_INDEX_MIN_RANKED_MONTHS;
  const cityTitle = `${fromName} to ${toName}: cheapest month`;
  return pageMetadata({
    // A cheapest-month verdict needs at least two ranked months behind
    // it. Below that the page still works for people, but it is noindex
    // — same thin-data rule as the route price-history pages.
    robots: indexable ? undefined : { index: false, follow: true },
    title: cityTitle.length <= 47 ? cityTitle : `Cheapest month to fly ${o} → ${d}`,
    path: `/cheapest-month/${o}/${d}`,
    description: cheapest
      ? `${cheapest.label} is the cheapest month we've seen for ${fromName} to ${toName}, averaging ${priceLabel(cheapest.avg)} economy round trip across ${cheapest.count} checks. See every month's average and low.`
      : `Monthly average fares for ${fromName} to ${toName}, economy round trip, from fares TripSignal checked. See which month is cheapest.`,
  });
}

export default async function CheapestMonthRoutePage({ params }: { params: Promise<Params> }) {
  const { origin, destination } = await params;
  if (!isCode(origin) || !isCode(destination)) notFound();
  const o = origin.toUpperCase();
  const d = destination.toUpperCase();

  const [route, from, to] = await Promise.all([
    loadRoute(o, d),
    findAirportByCode(o).catch(() => null),
    findAirportByCode(d).catch(() => null),
  ]);
  const fromName = from?.municipality ? `${from.municipality} (${o})` : o;
  const toName = to?.municipality ? `${to.municipality} (${d})` : d;

  const watchParams = new URLSearchParams({
    origin: o,
    destination: d,
    trip: 'round-trip',
    cabin: 'economy',
  });
  if (route?.cheapest) watchParams.set('price', String(route.cheapest.low));
  const watchHref = `/alerts?${watchParams.toString()}`;

  const cheapest = route?.cheapest ?? null;
  const priciest = route?.priciest ?? null;
  const maxAvg = route?.months.length ? Math.max(...route.months.map((m) => m.avg)) : 0;

  let verdict: string | null = null;
  if (cheapest && priciest && cheapest.month !== priciest.month) {
    const saving = priciest.avg - cheapest.avg;
    verdict =
      `${cheapest.label} is the cheapest month we've seen on this route, averaging ` +
      `${priceLabel(cheapest.avg)} across ${cheapest.count} checks` +
      (saving > 0
        ? ` — about ${priceLabel(saving)} less than ${priciest.label}, the most expensive month we've ranked at ${priceLabel(priciest.avg)} on average.`
        : '.');
  } else if (cheapest) {
    verdict =
      `${cheapest.label} is the only month with enough checks to rank so far, averaging ` +
      `${priceLabel(cheapest.avg)}. More months will fill in as checks accumulate.`;
  }

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal · Cheapest month</p>
          <h1>
            Cheapest month to fly {o} → {d}
          </h1>
          <p>
            {fromName} to {toName}, economy round trip. Fares are grouped by the month the flight
            departs, from checks TripSignal actually ran — no estimates, no made-up prices. A month
            needs at least {MONTH_RANK_MIN_OBSERVATIONS} checks before we rank it.
          </p>
        </header>
        <div className="legal-body">
          {!route || route.months.length === 0 ? (
            <>
              <p>
                No dated fares seen for this route yet. The first checks are still laying down a
                baseline — set a watch and we&rsquo;ll start tracking it for you.
              </p>
              <p>
                <a className="button button-primary" href={watchHref}>
                  Watch this route
                </a>
              </p>
            </>
          ) : (
            <>
              {verdict ? <p className="route-verdict">{verdict}</p> : (
                <p>
                  Not enough checks in any single month to call a cheapest month yet — here is what
                  we have seen so far. This page fills in as checks accumulate.
                </p>
              )}
              <h2>Average fare by departure month</h2>
              <div className="month-list">
                {route.months.map((month) => (
                  <div
                    className={`month-row${cheapest && month.month === cheapest.month ? ' month-row-cheapest' : ''}`}
                    key={month.month}
                  >
                    <div className="month-row-head">
                      <strong>
                        {month.label}
                        {cheapest && month.month === cheapest.month ? (
                          <span className="month-badge">Cheapest</span>
                        ) : null}
                      </strong>
                      <span className="month-row-prices">
                        <strong>{priceLabel(month.avg)} avg</strong>
                        <small>
                          low {priceLabel(month.low)} · {month.count} check
                          {month.count === 1 ? '' : 's'}
                          {month.ranked ? '' : ' · not enough to rank'}
                        </small>
                      </span>
                    </div>
                    <div className="month-bar" aria-hidden="true">
                      <div
                        className="month-bar-fill"
                        style={{ width: `${maxAvg > 0 ? Math.max(6, Math.round((month.avg / maxAvg) * 100)) : 0}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="month-note">
                Averages cover the cheapest economy round-trip fare found on each check for that
                departure month, across {route.totalCount} checks in total. Months further out
                usually have fewer checks, and fares for a month can move as it gets closer — set a
                watch if you have a target price in mind.
              </p>
              <div className="route-actions">
                <a className="button button-primary" href={watchHref}>
                  Watch this route
                </a>
                <a className="text-link" href={`/routes/${o}/${d}`}>
                  Price history
                </a>
                <a className="text-link" href={`/cheapest-dates?origin=${o}&destination=${d}`}>
                  Find the cheapest dates
                </a>
                {isTrackedAirport(o) ? (
                  <a className="text-link" href={`/airports/${o}`}>
                    More from {o}
                  </a>
                ) : null}
                {isTrackedAirport(d) ? (
                  <a className="text-link" href={`/destinations/${d}`}>
                    Cheap flights into {d}
                  </a>
                ) : null}
                <a className="text-link" href="/guides/when-to-book">
                  When to book
                </a>
                <a className="text-link" href="/cheapest-month">
                  All routes by cheapest month
                </a>
              </div>
            </>
          )}
        </div>
      </article>
      <SiteFooter />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Cheapest month', path: '/cheapest-month' },
          { name: `${o} to ${d}`, path: `/cheapest-month/${o}/${d}` },
        ])}
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .route-verdict{font-size:16px;font-weight:600}
        .month-list{display:flex;flex-direction:column;gap:12px;margin-top:8px}
        .month-row{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px 20px}
        .month-row-cheapest{border-color:var(--accent)}
        .month-row-head{display:flex;align-items:center;justify-content:space-between;gap:16px}
        .month-row-head>strong{font-size:17px;letter-spacing:-.02em}
        .month-badge{display:inline-block;margin-left:10px;padding:2px 9px;border-radius:999px;background:var(--accent);color:#fff;font-size:11px;font-weight:700;vertical-align:2px}
        .month-row-prices{text-align:right;flex:none}
        .month-row-prices strong{font-size:17px;letter-spacing:-.02em}
        .month-row-prices small{display:block;color:var(--muted);font-size:13px;margin-top:4px}
        .month-bar{height:8px;border-radius:999px;background:var(--line);margin-top:12px;overflow:hidden}
        .month-bar-fill{height:100%;border-radius:999px;background:var(--accent)}
        .month-note{color:var(--muted);font-size:13px;line-height:1.7;margin-top:18px}
        .route-actions{display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin-top:28px}
        .legal-body h2{font-size:22px;margin:28px 0 8px}
      `,
        }}
      />
    </main>
  );
}
