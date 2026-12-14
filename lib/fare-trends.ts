import { getDb, ensureSchema } from '@/lib/db';

// Fare trend badges (Dec 14, 2026): is a route getting cheaper or more
// expensive? Computed only from fares TripSignal has actually observed —
// average economy round-trip price in the last 7 days vs the 7 days
// before that, same partition the route pages use. No searches, no
// estimates: a route with too little data gets no badge at all.
export type FareTrend = {
  direction: 'rising' | 'falling' | 'flat';
  // Percent change of the recent average vs the prior average, 1 decimal.
  changePercent: number;
  recentAvg: number;
  priorAvg: number;
  recentCount: number;
  priorCount: number;
};

// A route needs at least 3 observations across the 14 days, with at least
// 1 in each half, before a trend means anything.
const MIN_TOTAL_OBSERVATIONS = 3;
// Moves within ±3% are noise, not a trend.
const FLAT_BAND_PERCENT = 3;

const TREND_WHERE = `destination_mode = 'airport' and trip_type = 'round-trip' and cabin = 'economy'`;

type TrendRow = {
  origin: string;
  destination: string;
  recentAvg: number | null;
  priorAvg: number | null;
  recentCount: number;
  priorCount: number;
};

function toTrend(row: TrendRow): FareTrend | null {
  if (row.recentAvg === null || row.priorAvg === null || row.priorAvg <= 0) return null;
  if (row.recentCount < 1 || row.priorCount < 1) return null;
  if (row.recentCount + row.priorCount < MIN_TOTAL_OBSERVATIONS) return null;
  const changePercent = Math.round(((row.recentAvg - row.priorAvg) / row.priorAvg) * 1000) / 10;
  const direction = changePercent > FLAT_BAND_PERCENT ? 'rising' : changePercent < -FLAT_BAND_PERCENT ? 'falling' : 'flat';
  return {
    direction,
    changePercent,
    recentAvg: Math.round(row.recentAvg),
    priorAvg: Math.round(row.priorAvg),
    recentCount: row.recentCount,
    priorCount: row.priorCount,
  };
}

const TREND_SELECT = `
  select origin, destination,
         avg(price) filter (where observed_at > now() - interval '7 days')::float as "recentAvg",
         avg(price) filter (where observed_at <= now() - interval '7 days')::float as "priorAvg",
         count(*) filter (where observed_at > now() - interval '7 days')::int as "recentCount",
         count(*) filter (where observed_at <= now() - interval '7 days')::int as "priorCount"
  from fare_observations
  where ${TREND_WHERE}
    and observed_at > now() - interval '14 days'
`;

// Every route with enough recent data to call a trend, keyed
// "ORIGIN|DESTINATION" — one query for the deals and hub pages.
export async function getFareTrends(): Promise<Map<string, FareTrend>> {
  await ensureSchema();
  const result = await getDb().query<TrendRow>(`${TREND_SELECT} group by origin, destination`);
  const map = new Map<string, FareTrend>();
  for (const row of result.rows) {
    const trend = toTrend(row);
    if (trend) map.set(`${row.origin}|${row.destination}`, trend);
  }
  return map;
}

// One route's trend for its price-history page; null when data is thin.
export async function getRouteTrend(origin: string, destination: string): Promise<FareTrend | null> {
  await ensureSchema();
  const result = await getDb().query<TrendRow>(
    `${TREND_SELECT} and origin = $1 and destination = $2 group by origin, destination`,
    [origin.trim().toUpperCase(), destination.trim().toUpperCase()],
  );
  const row = result.rows[0];
  return row ? toTrend(row) : null;
}
