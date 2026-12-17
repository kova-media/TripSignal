import { getDb, ensureSchema } from '@/lib/db';
import { TRACKED_AIRPORTS, type HubFare } from '@/lib/airport-hubs';
import { OFFER_AIRLINES, OFFER_STOPS, type Deal } from '@/lib/deals';

// Destination pages (/destinations/[code]) are the "cheap flights to X"
// mirror of the airport hubs (/airports/[code], "cheap flights from X").
// They exist for exactly the tracked airport set — the lounge-seed
// airports in lib/airport-hubs.ts. Every seed route TripSignal checks
// lands at one of these 15 codes, so no other destination has the
// observation history to support a page; anything else 404s. If the
// tracked set grows, these pages (and the sitemap paths below) grow
// with it automatically.
export const DESTINATION_CODES: string[] = TRACKED_AIRPORTS;

// For coordinator sitemap integration: every destination URL path,
// index first. Map over this exactly like TRACKED_AIRPORTS is mapped
// for /airports in app/sitemap.ts.
export const DESTINATION_PATHS: string[] = [
  '/destinations',
  ...DESTINATION_CODES.map((code) => `/destinations/${code}`),
];

export function isDestinationCode(code: string): boolean {
  return DESTINATION_CODES.includes(code.trim().toUpperCase());
}

// Destination fares are economy round trips only — same partition as the
// airport hubs and /routes price-history pages, and what the seed checks
// record. Every fare comes from fare_observations: fares TripSignal
// actually checked, never estimates, and no flight search runs to
// render these pages.
const DESTINATION_WHERE = `destination_mode = 'airport' and trip_type = 'round-trip' and cabin = 'economy'`;

export type DestinationSummary = {
  code: string;
  // Cheapest latest-per-origin fare into this destination (last 30
  // days), or null when nothing has been observed into it recently.
  cheapest: HubFare | null;
  // How many distinct origins have a fare into it in the last 30 days.
  originCount: number;
};

type SummaryRow = {
  origin: string;
  destination: string;
  price: number;
  observedAt: string;
  departureDate: string | null;
  returnDate: string | null;
};

// One query for the /destinations index: latest observed fare per
// (destination, origin) pair into a tracked destination in the last 30
// days, reduced to the cheapest origin per destination. Destinations
// with no recent observations still appear, with cheapest = null, so
// the index lists the full tracked set without inventing a fare.
export async function getDestinationSummaries(): Promise<DestinationSummary[]> {
  await ensureSchema();
  const result = await getDb().query<SummaryRow>(
    `select distinct on (destination, origin)
            origin, destination, price::float as price,
            observed_at as "observedAt",
            departure_date::text as "departureDate",
            return_date::text as "returnDate"
     from fare_observations
     where destination = any($1) and ${DESTINATION_WHERE}
       and observed_at > now() - interval '30 days'
       and (departure_date is null or departure_date >= current_date)
     order by destination, origin, observed_at desc`,
    [DESTINATION_CODES],
  );
  const byCode = new Map<string, DestinationSummary>(
    DESTINATION_CODES.map((code) => [code, { code, cheapest: null, originCount: 0 }]),
  );
  for (const row of result.rows) {
    const summary = byCode.get(row.destination);
    if (!summary) continue;
    summary.originCount += 1;
    if (!summary.cheapest || row.price < summary.cheapest.price) {
      summary.cheapest = {
        origin: row.origin,
        destination: row.destination,
        price: row.price,
        observedAt: row.observedAt,
        departureDate: row.departureDate,
        returnDate: row.returnDate,
      };
    }
  }
  return [...byCode.values()];
}

// Fare drops INTO a destination. lib/deals.ts only filters by origin,
// so this mirrors its logic — latest observation vs the previous one
// for the same route + travel dates, a drop of at least 3% or $25 —
// scoped to economy round trips landing at this airport, which is what
// the destination page labels its fares as.
function destinationDealsSql() {
  return `
  with ranked as (
    select id, origin, destination_mode, destination, trip_type, cabin,
           departure_date, return_date, destination_airport,
           price::float as price, observed_at, offer,
           row_number() over (
             partition by origin, destination_mode, destination, trip_type, cabin,
                          departure_date, return_date, destination_airport
             order by observed_at desc, id desc
           ) as rn
    from fare_observations
    where origin is not null and destination = $1 and ${DESTINATION_WHERE}
  ),
  latest as (select * from ranked where rn = 1 and observed_at > now() - ($2::int * interval '1 day') and (departure_date is null or departure_date >= current_date)),
  previous as (select * from ranked where rn = 2 and observed_at > now() - ($2::int * interval '1 day'))
  select l.origin,
         l.destination_mode as "destinationMode",
         l.destination,
         l.trip_type as "tripType",
         l.cabin,
         l.price as "latestPrice",
         p.price as "previousPrice",
         round((((p.price - l.price) / nullif(p.price, 0)) * 100)::numeric, 1)::float as "dropPercent",
         l.observed_at as "observedAt",
         l.departure_date::text as "departureDate",
         l.return_date::text as "returnDate",
         ${OFFER_AIRLINES('l')} as airlines,
         ${OFFER_STOPS('l')} as stops
  from latest l
  join previous p
    on p.origin = l.origin
   and p.destination_mode is not distinct from l.destination_mode
   and p.destination = l.destination
   and p.trip_type is not distinct from l.trip_type
   and p.cabin is not distinct from l.cabin
   and p.departure_date is not distinct from l.departure_date
   and p.return_date is not distinct from l.return_date
   and p.destination_airport is not distinct from l.destination_airport
  where p.price > l.price and p.price > 0
    and (((p.price - l.price) / nullif(p.price, 0)) * 100 >= 3 or (p.price - l.price) >= 25)
  order by "dropPercent" desc
  limit 10
`;
}

const DESTINATION_DEALS_SQL = destinationDealsSql();

// Same "lowest in 30 days" rule as lib/deals.ts: cheapest the route has
// been in 30 days, on at least 3 observations.
async function getLowest30dByOrigin(code: string): Promise<Map<string, { min: number; count: number }>> {
  const result = await getDb().query<{ origin: string; min: number; count: number }>(
    `select origin, min(price)::float as min, count(*)::int as count
     from fare_observations
     where destination = $1 and ${DESTINATION_WHERE}
       and observed_at > now() - interval '30 days'
       and (departure_date is null or departure_date >= current_date)
     group by origin`,
    [code],
  );
  return new Map(result.rows.map((row) => [row.origin, { min: row.min, count: row.count }]));
}

async function queryDestinationDeals(code: string, days: number): Promise<Deal[]> {
  await ensureSchema();
  const [result, lowest] = await Promise.all([
    getDb().query<Omit<Deal, 'lowest30d'>>(DESTINATION_DEALS_SQL, [code, days]),
    getLowest30dByOrigin(code),
  ]);
  return result.rows.map((deal) => {
    const low = lowest.get(deal.origin);
    return { ...deal, lowest30d: !!low && low.count >= 3 && deal.latestPrice <= low.min };
  });
}

// Drops into this destination seen in the last 7 days — the destination
// mirror of getDeals({ origin }) on the airport hubs.
export async function getDestinationDeals(code: string): Promise<Deal[]> {
  return queryDestinationDeals(code.trim().toUpperCase(), 7);
}

// Latest drops into this destination in the last 30 days, shown only
// when nothing dropped in the last 7 — mirror of getRecentDeals.
export async function getRecentDestinationDeals(code: string): Promise<Deal[]> {
  return queryDestinationDeals(code.trim().toUpperCase(), 30);
}
