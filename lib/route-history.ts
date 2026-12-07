import { getDb, ensureSchema } from '@/lib/db';

// Price history for the /routes pages, built only from fares TripSignal
// has actually observed — never invented. Seed checks record one economy
// round-trip observation per route per check, so the history is the
// site's own record of what each route has cost over time.
export type RouteObservation = {
  price: number;
  observedAt: string;
  departureDate: string | null;
  returnDate: string | null;
};

export type RouteStats = {
  origin: string;
  destination: string;
  latest: RouteObservation | null;
  count30d: number;
  low30d: number | null;
  avg30d: number | null;
  high30d: number | null;
  low90d: number | null;
  // Last 90 days, oldest first — the chart input.
  history: RouteObservation[];
};

export type RouteSummary = {
  origin: string;
  destination: string;
  latestPrice: number | null;
  latestObservedAt: string | null;
  low30d: number | null;
  count30d: number;
};

// Route pages cover economy round trips only: that is what the seed
// checks record, and mixing cabins would corrupt "is this a good price".
const ROUTE_WHERE = `destination_mode = 'airport' and trip_type = 'round-trip' and cabin = 'economy'`;

export async function getRouteStats(origin: string, destination: string): Promise<RouteStats> {
  await ensureSchema();
  const o = origin.trim().toUpperCase();
  const d = destination.trim().toUpperCase();
  const result = await getDb().query<{ price: number; observedAt: string; departureDate: string | null; returnDate: string | null }>(
    `select price::float as price, observed_at as "observedAt",
            departure_date::text as "departureDate", return_date::text as "returnDate"
     from fare_observations
     where origin = $1 and destination = $2 and ${ROUTE_WHERE}
       and observed_at > now() - interval '90 days'
     order by observed_at asc`,
    [o, d],
  );
  const history: RouteObservation[] = result.rows.map((row) => ({
    price: row.price,
    observedAt: row.observedAt,
    departureDate: row.departureDate,
    returnDate: row.returnDate,
  }));
  const cutoff30d = Date.now() - 30 * 86400000;
  const last30 = history.filter((row) => new Date(row.observedAt).getTime() >= cutoff30d);
  const prices30 = last30.map((row) => row.price);
  const prices90 = history.map((row) => row.price);
  return {
    origin: o,
    destination: d,
    latest: history.length ? history[history.length - 1]! : null,
    count30d: last30.length,
    low30d: prices30.length ? Math.min(...prices30) : null,
    avg30d: prices30.length ? Math.round(prices30.reduce((a, b) => a + b, 0) / prices30.length) : null,
    high30d: prices30.length ? Math.max(...prices30) : null,
    low90d: prices90.length ? Math.min(...prices90) : null,
    history,
  };
}

// Every route with an economy round-trip observation in the last 90 days,
// with its latest fare and 30-day low — the /routes index. Routes with no
// recent observations are not listed: a route page with no data is a dead
// end, and the index should only promise routes we can actually show.
export async function getRouteList(): Promise<RouteSummary[]> {
  await ensureSchema();
  const [latest, stats] = await Promise.all([
    getDb().query<{ origin: string; destination: string; price: number; observedAt: string }>(
      `select distinct on (origin, destination) origin, destination,
              price::float as price, observed_at as "observedAt"
       from fare_observations
       where ${ROUTE_WHERE} and observed_at > now() - interval '90 days'
       order by origin, destination, observed_at desc`,
    ),
    getDb().query<{ origin: string; destination: string; low: number; count: number }>(
      `select origin, destination, min(price)::float as low, count(*)::int as count
       from fare_observations
       where ${ROUTE_WHERE} and observed_at > now() - interval '30 days'
       group by origin, destination`,
    ),
  ]);
  const statMap = new Map(stats.rows.map((row) => [`${row.origin}|${row.destination}`, row]));
  return latest.rows
    .map((row) => {
      const s = statMap.get(`${row.origin}|${row.destination}`);
      return {
        origin: row.origin,
        destination: row.destination,
        latestPrice: row.price,
        latestObservedAt: row.observedAt,
        low30d: s?.low ?? null,
        count30d: s?.count ?? 0,
      };
    })
    .sort((a, b) => (a.origin === b.origin ? a.destination.localeCompare(b.destination) : a.origin.localeCompare(b.origin)));
}
