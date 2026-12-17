import { getDb, ensureSchema } from '@/lib/db';
import { GUIDANCE_MIN_OBSERVATIONS, GUIDANCE_WINDOW_DAYS, type FareGuidance } from '@/lib/fare-guidance-shared';
export { targetRead, type FareGuidance } from '@/lib/fare-guidance-shared';

// Target-price guidance (Dec 17, 2026). History only, zero search
// credits: this reads fare_observations and never runs a provider
// search. The old fare preview burned a live search whenever a route
// had no history, which is exactly the credit leak Damian doesn't want
// from anonymous visitors.
//
// Bands come from the real observations, nothing else. Under five
// observations there's no "typical" worth claiming, so callers show the
// sightings themselves or nothing.

type Row = { price: string; observed_at: string };

function percentile(sorted: number[], p: number): number {
  const index = Math.min(sorted.length - 1, Math.max(0, Math.round((p / 100) * (sorted.length - 1))));
  return sorted[index]!;
}

export function summarizeGuidance(rows: Row[], matchLevel: FareGuidance['matchLevel']): FareGuidance {
  const clean = rows
    .map((row) => ({ price: Math.round(Number(row.price)), at: row.observed_at }))
    .filter((row) => Number.isFinite(row.price) && row.price > 0);
  const base: FareGuidance = {
    available: clean.length > 0,
    matchLevel: clean.length ? matchLevel : null,
    observations: clean.length,
    windowDays: GUIDANCE_WINDOW_DAYS,
    prices: clean.map((row) => row.price),
    lowest: null, lowestAt: null, latest: null, lastObservedAt: null,
    median: null, typicalLow: null, typicalHigh: null, dealUnder: null,
  };
  if (!clean.length) return base;
  const sorted = [...base.prices].sort((a, b) => a - b);
  const lowRow = clean.reduce((a, b) => (b.price < a.price ? b : a));
  base.lowest = sorted[0]!;
  base.lowestAt = lowRow.at;
  base.latest = clean[clean.length - 1]!.price;
  base.lastObservedAt = clean[clean.length - 1]!.at;
  if (clean.length < GUIDANCE_MIN_OBSERVATIONS) return base;
  base.median = percentile(sorted, 50);
  base.typicalLow = percentile(sorted, 25);
  base.typicalHigh = percentile(sorted, 75);
  base.dealUnder = Math.max(5, Math.round(base.typicalLow / 5) * 5);
  return base;
}

async function query(where: string, values: (string | number)[]) {
  return getDb().query<Row>(
    `select fo.price::text, fo.observed_at::text
     from fare_observations fo
     left join alerts a on a.id = fo.alert_id
     where (a.id is null or a.deleted_at is null)
       and fo.observed_at > now() - ($${values.length}::int * interval '1 day')
       and ${where}
     order by fo.observed_at asc
     limit 500`,
    values,
  );
}

export async function getFareGuidance(input: {
  origin: string;
  destination: string;
  destinationMode?: string;
  tripType?: string;
  cabin?: string;
}): Promise<FareGuidance> {
  await ensureSchema();
  const origin = input.origin.toUpperCase();
  const destination = input.destination.toUpperCase();
  const mode = input.destinationMode === 'country' ? 'country' : 'airport';
  const tripType = input.tripType === 'one-way' ? 'one-way' : 'round-trip';
  const cabin = (input.cabin ?? 'economy').toLowerCase();

  const routeWhere = `upper(coalesce(fo.origin, a.criteria->>'origin', '')) = $1
     and lower(coalesce(fo.destination_mode, a.criteria->>'destinationMode', 'airport')) = $2
     and upper(coalesce(fo.destination, a.criteria->>'destination', '')) = $3`;
  const exact = await query(
    `${routeWhere}
     and lower(coalesce(fo.trip_type, a.criteria->>'tripType', 'round-trip')) = $4
     and lower(coalesce(fo.cabin, a.criteria->>'cabin', 'economy')) = $5`,
    [origin, mode, destination, tripType, cabin, GUIDANCE_WINDOW_DAYS],
  );
  if (exact.rows.length >= GUIDANCE_MIN_OBSERVATIONS) return summarizeGuidance(exact.rows, 'matching');
  const route = await query(routeWhere, [origin, mode, destination, GUIDANCE_WINDOW_DAYS]);
  // Prefer whichever says more, but an exact thin sample beats a mixed
  // thin sample; only fall back when the route pool reaches a verdict.
  if (route.rows.length >= GUIDANCE_MIN_OBSERVATIONS && exact.rows.length < GUIDANCE_MIN_OBSERVATIONS) {
    return summarizeGuidance(route.rows, 'route');
  }
  return summarizeGuidance(exact.rows.length ? exact.rows : route.rows, exact.rows.length ? 'matching' : 'route');
}

