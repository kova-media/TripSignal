import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import AirportInput from '@/components/airport-input';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import {
  getGoodPriceCheck,
  parseAirportCode,
  parsePrice,
  GOOD_PRICE_MIN_OBSERVATIONS,
  GOOD_PRICE_WINDOW_DAYS,
  type GoodPriceResult,
  type GoodPriceVerdict,
} from '@/lib/good-price';
import '../legal.css';
import '../design-polish.css';
import { PhotoStrip } from '@/components/photo-strip';
import { TrackEventOnce } from '@/components/analytics-beacon';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Is this a good price? Flight price checker",
  description: "Enter a route and the fare you found, and see how it compares with the economy round-trip fares TripSignal has actually observed on that route.",
  path: "/good-price-checker",
});

// Reads stored fare observations per request; runs no flight search.
export const dynamic = 'force-dynamic';

const VERDICT_COPY: Record<GoodPriceVerdict, { headline: string; detail: string }> = {
  great: {
    headline: 'That is a great price for this route.',
    detail: 'It sits in the cheapest quarter of the fares we have observed.',
  },
  good: {
    headline: 'That is a good price for this route.',
    detail: 'It is cheaper than the typical fare we have observed.',
  },
  typical: {
    headline: 'That is about typical for this route.',
    detail: 'It is neither a standout deal nor unusually expensive against what we have observed.',
  },
  high: {
    headline: 'That is on the high side for this route.',
    detail: 'It sits in the most expensive quarter of the fares we have observed. If your dates can move, it may be worth watching the route instead of booking now.',
  },
};

function money(value: number): string {
  return `$${Math.round(value).toLocaleString('en-US')}`;
}

function dateLabel(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export default async function GoodPriceCheckerPage({
  searchParams,
}: {
  searchParams: Promise<{ origin?: string; destination?: string; price?: string }>;
}) {
  const params = await searchParams;
  const rawOrigin = String(params.origin ?? '').trim();
  const rawDestination = String(params.destination ?? '').trim();
  const rawPrice = String(params.price ?? '').trim();
  const submitted = Boolean(rawOrigin || rawDestination || rawPrice);

  const origin = parseAirportCode(rawOrigin);
  const destination = parseAirportCode(rawDestination);
  const price = parsePrice(rawPrice);

  let error = '';
  if (submitted) {
    if (!origin) error = 'Pick the origin airport, like Atlanta (ATL).';
    else if (!destination) error = 'Pick the destination airport, like Las Vegas (LAS).';
    else if (origin === destination) error = 'Origin and destination are the same airport — pick two different codes.';
    else if (price === null) error = 'Enter the price you found as a dollar amount, like 189.';
  }

  let result: GoodPriceResult | null = null;
  let checkFailed = false;
  if (!error && origin && destination && price !== null) {
    try {
      result = await getGoodPriceCheck(origin, destination, price);
    } catch {
      checkFailed = true;
    }
  }

  const verdict = result?.verdict ? VERDICT_COPY[result.verdict] : null;
  const medianDiff =
    result && result.median !== null ? Math.round(result.price - result.median) : null;

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell tool-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Is this a good price?</h1>
          <p>
            Found a fare and wondering whether to book it? Enter the route and the price, and
            we&rsquo;ll compare it with the economy round-trip fares we have actually observed on
            that exact route over the last {GOOD_PRICE_WINDOW_DAYS} days.
          </p>
        </header>
        <div className="legal-body">
          <PhotoStrip codes={[destination ?? '', 'LAS', 'MIA', 'DEN', 'JFK']} hrefFor={(code) => `/destinations/${code}`} />
          <form className="gp-form" action="/good-price-checker" method="get">
            <label>
              <span>From</span>
              <AirportInput name="origin" value={rawOrigin.toUpperCase()} placeholder="Atlanta or ATL" ariaLabel="From airport" />
            </label>
            <label>
              <span>To</span>
              <AirportInput name="destination" value={rawDestination.toUpperCase()} placeholder="Las Vegas or LAS" ariaLabel="To airport" />
            </label>
            <label>
              <span>Price you found (round trip, $)</span>
              <input name="price" defaultValue={rawPrice} placeholder="189" inputMode="decimal" autoComplete="off" />
            </label>
            <button className="button button-primary" type="submit">Check this price</button>
          </form>

          {/* A real check ran. Reported from the browser rather than
              here on the server, so Do Not Track and bot filtering
              apply; the price somebody typed stays out of it. */}
          {!error && origin && destination && price !== null ? (
            <TrackEventOnce
              type="tool_use"
              props={{ tool: 'good_price_checker', origin, destination, verdict: result?.verdict ?? (checkFailed ? 'error' : 'not_enough_data') }}
            />
          ) : null}
          {error && <p className="gp-error" role="alert">{error}</p>}
          {checkFailed && (
            <p className="gp-error" role="alert">
              We couldn&rsquo;t check that price just now — our fare records are temporarily
              unavailable. Try again in a few minutes.
            </p>
          )}

          {result && verdict && result.cheaperThanPercent !== null && (
            <section className="gp-result" aria-live="polite">
              <p className="gp-route">{result.origin} → {result.destination} · your price {money(result.price)}</p>
              <h2 className="gp-verdict">{verdict.headline}</h2>
              <p>
                {money(result.price)} is cheaper than {result.cheaperThanPercent}% of the{' '}
                {result.observationCount} economy round-trip fares we observed on this route
                {result.firstObservedAt && result.lastObservedAt
                  ? ` between ${dateLabel(result.firstObservedAt)} and ${dateLabel(result.lastObservedAt)}`
                  : ''}
                . {verdict.detail}
              </p>
              <div className="gp-stats">
                <div><span>Lowest observed</span><strong>{result.low !== null ? money(result.low) : '—'}</strong></div>
                <div><span>Typical (median)</span><strong>{result.median !== null ? money(result.median) : '—'}</strong></div>
                <div><span>Highest observed</span><strong>{result.high !== null ? money(result.high) : '—'}</strong></div>
                <div>
                  <span>Latest observed</span>
                  <strong>{result.latestPrice !== null ? money(result.latestPrice) : '—'}</strong>
                  {result.lastObservedAt && <small>{dateLabel(result.lastObservedAt)}</small>}
                </div>
              </div>
              {medianDiff !== null && medianDiff !== 0 && (
                <p className="gp-note">
                  That is {money(Math.abs(medianDiff))} {medianDiff < 0 ? 'below' : 'above'} the
                  typical (median) observed fare of {result.median !== null ? money(result.median) : ''}.
                </p>
              )}
              <p className="gp-links">
                <a href={`/routes/${result.origin}/${result.destination}`}>See this route&rsquo;s price history</a>
                {' · '}
                <a href={`/alerts?origin=${result.origin}&destination=${result.destination}&price=${Math.round(result.price)}&trip=round-trip&cabin=economy`}>
                  Watch this route for a drop
                </a>
              </p>
            </section>
          )}

          {result && !verdict && (
            <section className="gp-result" aria-live="polite">
              <p className="gp-route">{result.origin} → {result.destination} · your price {money(result.price)}</p>
              <h2 className="gp-verdict">Not enough data to call it yet.</h2>
              <p>
                We have {result.observationCount}{' '}
                {result.observationCount === 1 ? 'observed fare' : 'observed fares'} for this route
                in the last {result.windowDays} days, and we need at least{' '}
                {GOOD_PRICE_MIN_OBSERVATIONS} before a verdict means anything — so we won&rsquo;t
                guess.
                {result.latestPrice !== null && result.lastObservedAt
                  ? ` The latest fare we observed was ${money(result.latestPrice)} on ${dateLabel(result.lastObservedAt)}.`
                  : ''}
              </p>
              {result.observations.length > 0 && (
                <div className="gp-stats">
                  {result.observations.map((o, i) => (
                    <div key={i}><span>Observed</span><strong>{money(o.price)}</strong><small>{dateLabel(o.observedAt)}</small></div>
                  ))}
                </div>
              )}
              {result.coveredRoutes.length > 0 && (
                <>
                  <p className="gp-note" style={{ marginTop: 18 }}>
                    Routes from {result.origin} we do have enough history on — tap one to check
                    the same price against it:
                  </p>
                  <p className="gp-links">
                    {result.coveredRoutes.map((r, i) => (
                      <span key={r.destination}>
                        {i > 0 ? ' · ' : ''}
                        <a href={`/good-price-checker?origin=${result.origin}&destination=${r.destination}&price=${Math.round(result.price)}`}>
                          {result.origin} → {r.destination}
                        </a>{' '}
                        ({r.count} fares, from {money(r.low)})
                      </span>
                    ))}
                  </p>
                </>
              )}
              <p className="gp-links" style={{ marginTop: 14 }}>
                <a href={`/alerts?origin=${result.origin}&destination=${result.destination}&price=${Math.round(result.price)}&trip=round-trip&cabin=economy`}>
                  Watch this route and we&rsquo;ll email you if it drops
                </a>
              </p>
            </section>
          )}

          <details className="explain"><summary>How this check works</summary>
<p>
            TripSignal checks fares on the routes it tracks and stores what it actually sees.
            This checker compares your price against those stored observations for the exact
            route and direction you entered — economy round trips only, last{' '}
            {GOOD_PRICE_WINDOW_DAYS} days. It does not run a new flight search, so the fare you
            found may since have changed or sold out.
          </p>
          <p>
            Observed fares are sampled checks, not every fare ever offered: they cover a mix of
            departure dates and trip lengths, and a route we check rarely will have fewer of
            them. That is why the result always shows how many fares it is based on, and why
            routes with fewer than {GOOD_PRICE_MIN_OBSERVATIONS} observations get no verdict at
            all. A price can also be &ldquo;typical&rdquo; for the route and still be right for
            your dates — holiday weeks and weekends usually cost more than the median.
          </p>
          </details>
<p className="tool-next">
            Flying soon? Check <a href="/lounge-access">which lounges your access gets you into</a>,
            or browse <a href="/deals">this week&rsquo;s fare drops</a>.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }, { name: 'Good price checker', path: '/good-price-checker' }])} />
      <style dangerouslySetInnerHTML={{ __html: `
        .gp-form{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:end;background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:26px;margin-bottom:26px}
        .gp-form label{display:flex;flex-direction:column;gap:8px;min-width:0}
        .gp-form label>span{font-size:12px;font-weight:600}
        .gp-form input{width:100%;border:1px solid var(--line-strong);background:var(--bg);border-radius:11px;padding:13px 14px;color:var(--ink);outline:none;font-size:15px;text-transform:uppercase}
        .gp-form input[name="price"]{text-transform:none}
        .gp-form input:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
        .gp-form button{padding:14px 18px;white-space:nowrap;grid-column:1 / -1}
        .gp-error{color:#a24f4f;font-size:13px;margin:0 0 18px}
        .gp-result{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:26px;margin-bottom:26px}
        .gp-route{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);margin:0 0 8px}
        .legal-body .gp-verdict{margin:0 0 10px}
        .gp-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:20px 0 6px}
        .gp-stats>div{border:1px solid var(--line);border-radius:14px;padding:14px}
        .gp-stats span{display:block;font-size:11px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
        .gp-stats strong{display:block;font-size:20px;letter-spacing:-.02em;margin-top:6px;color:var(--ink)}
        .gp-stats small{display:block;color:var(--muted);font-size:12px;margin-top:2px}
        .gp-note{font-size:13px}
        .gp-links{font-size:13px;margin-bottom:0}
        @media(max-width:640px){.gp-form{grid-template-columns:1fr}.gp-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
      ` }} />
    </main>
  );
}
