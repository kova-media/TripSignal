import { getDb, ensureSchema } from '@/lib/db';
import { LOUNGE_SEED_DATA } from '@/lib/lounge-seed-data';
import { COVERED_AIRPORTS } from '@/lib/covered-airports';

// Airport hub pages (/airports/[code]) exist for every covered airport
// (lib/covered-airports.ts, ~104 large/medium hubs). Every fare shown on
// a hub page comes from fare_observations, i.e. fares TripSignal
// actually checked; airports with no observations show an honest empty
// state, never an invented fare.
export const TRACKED_AIRPORTS: string[] = COVERED_AIRPORTS;

export function isTrackedAirport(code: string): boolean {
  return TRACKED_AIRPORTS.includes(code.trim().toUpperCase());
}

export function seedLoungeCount(code: string): number {
  const airport = code.trim().toUpperCase();
  return LOUNGE_SEED_DATA.filter((entry) => entry.airport === airport).length;
}

export type HubFare = {
  origin: string;
  destination: string;
  price: number;
  observedAt: string;
  departureDate: string | null;
  returnDate: string | null;
};

// Hub fares are economy round trips only — that is what the seed checks
// record, same rule as the /routes price-history pages.
const HUB_WHERE = `destination_mode = 'airport' and trip_type = 'round-trip' and cabin = 'economy'`;

type HubFareRow = {
  origin: string;
  destination: string;
  price: number;
  observedAt: string;
  departureDate: string | null;
  returnDate: string | null;
};

function toHubFare(row: HubFareRow): HubFare {
  return {
    origin: row.origin,
    destination: row.destination,
    price: row.price,
    observedAt: row.observedAt,
    departureDate: row.departureDate,
    returnDate: row.returnDate,
  };
}

// Latest observed fare per destination departing this airport (last 30
// days), cheapest first.
export async function getCheapestDestinations(code: string, limit = 8): Promise<HubFare[]> {
  await ensureSchema();
  const result = await getDb().query<HubFareRow>(
    `select distinct on (destination)
            origin, destination, price::float as price,
            observed_at as "observedAt",
            departure_date::text as "departureDate",
            return_date::text as "returnDate"
     from fare_observations
     where origin = $1 and ${HUB_WHERE}
       and observed_at > now() - interval '30 days'
       and (departure_date is null or departure_date >= current_date)
     order by destination, observed_at desc`,
    [code.trim().toUpperCase()],
  );
  return result.rows.map(toHubFare).sort((a, b) => a.price - b.price).slice(0, limit);
}

// Latest observed fare per origin flying into this airport (last 30 days),
// cheapest first.
export async function getCheapestInto(code: string, limit = 8): Promise<HubFare[]> {
  await ensureSchema();
  const result = await getDb().query<HubFareRow>(
    `select distinct on (origin)
            origin, destination, price::float as price,
            observed_at as "observedAt",
            departure_date::text as "departureDate",
            return_date::text as "returnDate"
     from fare_observations
     where destination = $1 and ${HUB_WHERE}
       and observed_at > now() - interval '30 days'
       and (departure_date is null or departure_date >= current_date)
     order by origin, observed_at desc`,
    [code.trim().toUpperCase()],
  );
  return result.rows.map(toHubFare).sort((a, b) => a.price - b.price).slice(0, limit);
}

// Lounge count for the hub summary: the airport_lounges table (seeded plus
// any live Priority Pass lookups stored since), falling back to the seed
// count if the table has nothing for this airport.
export async function getLoungeCount(code: string): Promise<number> {
  const airport = code.trim().toUpperCase();
  try {
    await ensureSchema();
    const result = await getDb().query<{ count: string }>(
      'select count(*)::text as count from airport_lounges where airport = $1',
      [airport],
    );
    const count = Number(result.rows[0]?.count ?? 0);
    if (count > 0) return count;
  } catch {
    // Fall through to the seed count.
  }
  return seedLoungeCount(airport);
}
