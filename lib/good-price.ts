import { getDb, ensureSchema } from '@/lib/db';

// "Is this a good price?" checker (Dec 14, 2026). Zero-credit by design:
// this never runs a flight search. It only compares a price the visitor
// already found against fares TripSignal has actually observed and stored
// in fare_observations for the exact route.
//
// Scope matches the /routes price-history pages: economy round trips to a
// specific airport (destination_mode = 'airport'), exact direction only —
// the reverse route is never pooled in, and other cabins / one-ways are
// excluded so the comparison is like for like. Observations are sampled
// checks across varying departure dates and trip lengths, not every fare
// that was ever offered, and the page says so.

export const GOOD_PRICE_WINDOW_DAYS = 90;
// Below this many observations a percentile is noise, so the checker
// reports the exact count and gives no verdict at all.
export const GOOD_PRICE_MIN_OBSERVATIONS = 5;
// Sanity cap for visitor input, not a fare claim.
export const GOOD_PRICE_MAX_PRICE = 50000;

const GOOD_PRICE_WHERE = `destination_mode = 'airport' and trip_type = 'round-trip' and cabin = 'economy'`;

export type GoodPriceVerdict = 'great' | 'good' | 'typical' | 'high';

export type GoodPriceResult = {
  origin: string;
  destination: string;
  price: number;
  windowDays: number;
  observationCount: number;
  // Everything below is null when there are no observations at all.
  firstObservedAt: string | null;
  lastObservedAt: string | null;
  latestPrice: number | null;
  // Null until GOOD_PRICE_MIN_OBSERVATIONS is met: no verdict on thin data.
  verdict: GoodPriceVerdict | null;
  // Share of observed fares strictly above the visitor's price, 0–100.
  // "Cheaper than X% of the fares we've observed." Ties do not count.
  cheaperThanPercent: number | null;
  low: number | null;
  median: number | null;
  high: number | null;
  // The real observations themselves, shown when there are too few for a
  // verdict so the tool still says something useful and true.
  observations: GoodPriceObservation[];
  // Routes from this origin that do have enough history for a verdict.
  coveredRoutes: { destination: string; count: number; low: number }[];
};

export type GoodPriceObservation = {
  price: number;
  observedAt: string;
};

export function parseAirportCode(value: string | undefined | null): string | null {
  const code = String(value ?? '').trim().toUpperCase();
  return /^[A-Z]{3}$/.test(code) ? code : null;
}

export function parsePrice(value: string | undefined | null): number | null {
  const raw = String(value ?? '').trim().replace(/^\$/, '').replace(/,/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(raw)) return null;
  const price = Number(raw);
  if (!Number.isFinite(price) || price <= 0 || price > GOOD_PRICE_MAX_PRICE) return null;
  return price;
}

function medianOf(sorted: number[]): number {
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
}

// Verdict bands on cheaperThanPercent: top quartile of observed fares is
// "great", cheaper than the typical (median) fare is "good", the next
// quartile down is "typical", and the most expensive quartile is "high".
function verdictFor(cheaperThanPercent: number): GoodPriceVerdict {
  if (cheaperThanPercent >= 75) return 'great';
  if (cheaperThanPercent >= 50) return 'good';
  if (cheaperThanPercent >= 25) return 'typical';
  return 'high';
}

// Pure summary over stored observations (oldest first), split out from the
// query so the thresholds can be checked without a database.
export function summarizeGoodPrice(
  origin: string,
  destination: string,
  price: number,
  observations: GoodPriceObservation[],
): GoodPriceResult {
  const base: GoodPriceResult = {
    origin,
    destination,
    price,
    windowDays: GOOD_PRICE_WINDOW_DAYS,
    observationCount: observations.length,
    firstObservedAt: observations.length ? observations[0]!.observedAt : null,
    lastObservedAt: observations.length ? observations[observations.length - 1]!.observedAt : null,
    latestPrice: observations.length ? observations[observations.length - 1]!.price : null,
    verdict: null,
    cheaperThanPercent: null,
    low: null,
    median: null,
    high: null,
    observations,
    coveredRoutes: [],
  };
  if (observations.length < GOOD_PRICE_MIN_OBSERVATIONS) return base;

  const prices = observations.map((o) => o.price).sort((a, b) => a - b);
  const dearer = prices.filter((p) => p > price).length;
  const cheaperThanPercent = Math.round((dearer / prices.length) * 100);
  return {
    ...base,
    verdict: verdictFor(cheaperThanPercent),
    cheaperThanPercent,
    low: prices[0]!,
    median: Math.round(medianOf(prices)),
    high: prices[prices.length - 1]!,
  };
}

// Stored observations only — one read of fare_observations, no provider
// search, no ScrapingAnt credit. Throws on database failure; the page
// catches and shows an honest "couldn't check" state instead of a verdict.
export async function getGoodPriceCheck(
  origin: string,
  destination: string,
  price: number,
): Promise<GoodPriceResult> {
  await ensureSchema();
  const o = origin.trim().toUpperCase();
  const d = destination.trim().toUpperCase();
  const result = await getDb().query<{ price: number; observedAt: string }>(
    `select price::float as price, observed_at as "observedAt"
     from fare_observations
     where origin = $1 and destination = $2 and ${GOOD_PRICE_WHERE}
       and observed_at > now() - ($3::int * interval '1 day')
     order by observed_at asc`,
    [o, d, GOOD_PRICE_WINDOW_DAYS],
  );
  const summary = summarizeGoodPrice(o, d, price, result.rows);
  if (summary.verdict) return summary;
  const covered = await getDb().query<{ destination: string; count: number; low: number }>(
    `select destination, count(*)::int as count, min(price)::float as low
     from fare_observations
     where origin = $1 and destination <> $2 and ${GOOD_PRICE_WHERE}
       and observed_at > now() - ($3::int * interval '1 day')
     group by destination having count(*) >= ${GOOD_PRICE_MIN_OBSERVATIONS}
     order by count desc limit 6`,
    [o, d, GOOD_PRICE_WINDOW_DAYS],
  );
  return { ...summary, coveredRoutes: covered.rows };
}
