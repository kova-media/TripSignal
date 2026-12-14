import { getDb, ensureSchema } from '@/lib/db';

// Cheapest-month pages (/cheapest-month/[origin]/[destination]), built
// only from fares TripSignal has actually observed — never invented.
// Observations are grouped by the month the flight departs, so the page
// answers "which month is cheapest to fly this route" from the site's
// own checks. Economy round trips only, same rule as the /routes price
// history pages: that is what the seed checks record, and mixing cabins
// would corrupt the monthly averages.
export type MonthFare = {
  // '2027-01'
  month: string;
  // 'January 2027'
  label: string;
  avg: number;
  low: number;
  count: number;
  // A month needs at least this many observations before it can be
  // ranked against the others. Below it, one lucky fare would crown a
  // month cheapest on almost no evidence.
  ranked: boolean;
};

export type CheapestMonthRoute = {
  origin: string;
  destination: string;
  months: MonthFare[];
  totalCount: number;
  // Cheapest ranked month by average fare, or null when no month has
  // enough observations to rank.
  cheapest: MonthFare | null;
  // Most expensive ranked month — the comparison point for the verdict.
  priciest: MonthFare | null;
  rankedMonths: number;
};

export type CheapestMonthSummary = {
  origin: string;
  destination: string;
  totalCount: number;
  monthCount: number;
  rankedMonths: number;
  cheapest: MonthFare | null;
};

export const MONTH_RANK_MIN_OBSERVATIONS = 3;

// A cheapest-month page is only indexable once at least two months can
// be ranked against each other — a "cheapest month" verdict needs a
// comparison. Below that the page still works for people but is
// noindex and stays out of the sitemap, same thin-data rule as the
// route pages.
export const CHEAPEST_MONTH_INDEX_MIN_RANKED_MONTHS = 2;

const MONTH_WHERE = `destination_mode = 'airport' and trip_type = 'round-trip' and cabin = 'economy'
  and departure_date is not null
  and departure_date >= date_trunc('month', current_date)
  and observed_at > now() - interval '180 days'`;

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function monthLabel(month: string): string {
  const [year, monthNumber] = month.split('-').map(Number);
  const name = MONTH_NAMES[(monthNumber ?? 1) - 1] ?? month;
  return `${name} ${year}`;
}

type MonthRow = {
  origin: string;
  destination: string;
  month: string;
  avg: number;
  low: number;
  count: number;
};

function toMonthFare(row: MonthRow): MonthFare {
  return {
    month: row.month,
    label: monthLabel(row.month),
    avg: Math.round(row.avg),
    low: Math.round(row.low),
    count: row.count,
    ranked: row.count >= MONTH_RANK_MIN_OBSERVATIONS,
  };
}

function summarize(origin: string, destination: string, months: MonthFare[]): CheapestMonthRoute {
  const ranked = months.filter((m) => m.ranked);
  const byAvg = [...ranked].sort((a, b) => a.avg - b.avg);
  return {
    origin,
    destination,
    months,
    totalCount: months.reduce((sum, m) => sum + m.count, 0),
    cheapest: byAvg[0] ?? null,
    priciest: byAvg.length > 1 ? byAvg[byAvg.length - 1]! : null,
    rankedMonths: ranked.length,
  };
}

export async function getCheapestMonthRoute(
  origin: string,
  destination: string,
): Promise<CheapestMonthRoute> {
  await ensureSchema();
  const o = origin.trim().toUpperCase();
  const d = destination.trim().toUpperCase();
  const result = await getDb().query<MonthRow>(
    `select origin, destination,
            to_char(date_trunc('month', departure_date), 'YYYY-MM') as month,
            avg(price)::float as avg,
            min(price)::float as low,
            count(*)::int as count
     from fare_observations
     where origin = $1 and destination = $2 and ${MONTH_WHERE}
     group by origin, destination, month
     order by month asc`,
    [o, d],
  );
  return summarize(o, d, result.rows.map(toMonthFare));
}

// Every route with dated economy round-trip observations spread over at
// least two departure months — the /cheapest-month index. Routes with a
// single month of data cannot answer "which month is cheapest" yet, so
// they are not listed.
export async function getCheapestMonthRoutes(): Promise<CheapestMonthSummary[]> {
  await ensureSchema();
  const result = await getDb().query<MonthRow>(
    `select origin, destination,
            to_char(date_trunc('month', departure_date), 'YYYY-MM') as month,
            avg(price)::float as avg,
            min(price)::float as low,
            count(*)::int as count
     from fare_observations
     where ${MONTH_WHERE}
     group by origin, destination, month
     order by origin, destination, month asc`,
  );
  const byRoute = new Map<string, MonthRow[]>();
  for (const row of result.rows) {
    const key = `${row.origin}|${row.destination}`;
    const list = byRoute.get(key) ?? [];
    list.push(row);
    byRoute.set(key, list);
  }
  const summaries: CheapestMonthSummary[] = [];
  for (const rows of byRoute.values()) {
    if (rows.length < 2) continue;
    const route = summarize(rows[0]!.origin, rows[0]!.destination, rows.map(toMonthFare));
    summaries.push({
      origin: route.origin,
      destination: route.destination,
      totalCount: route.totalCount,
      monthCount: route.months.length,
      rankedMonths: route.rankedMonths,
      cheapest: route.cheapest,
    });
  }
  return summaries.sort((a, b) =>
    a.origin === b.origin
      ? a.destination.localeCompare(b.destination)
      : a.origin === 'MCI'
        ? -1
        : b.origin === 'MCI'
          ? 1
          : a.origin.localeCompare(b.origin),
  );
}
