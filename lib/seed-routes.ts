import type { FlightSearchCriteria } from './flights/types';
import { getFlightProvider } from './flights/provider';
import { getDb } from './db';

// Popular routes out of MCI, checked daily so the public Deals page has
// real fare drops to show — not just the routes the site's own users
// happen to watch. Economy round trips, 7 nights, one passenger.
//
// These checks only ever record observations into fare_observations (with
// alert_id NULL, so they never touch any user's dashboard or alerts) and
// never email anyone. A "deal" appears on /deals when a later check finds
// the same route + dates cheaper than the previous observation, so the
// first run only lays down baselines — drops register from the second run
// onward.
//
// Cost: one calendar call + one confirm per route (maxPrice 1 means only
// the single cheapest calendar hit gets confirmed), about 24 FlightPowers
// requests a day for the 12 routes below.
export const SEED_ROUTES: Array<{ origin: string; destination: string }> = [
  { origin: 'MCI', destination: 'LAS' },
  { origin: 'MCI', destination: 'MCO' },
  { origin: 'MCI', destination: 'DEN' },
  { origin: 'MCI', destination: 'PHX' },
  { origin: 'MCI', destination: 'LAX' },
  { origin: 'MCI', destination: 'SEA' },
  { origin: 'MCI', destination: 'BNA' },
  { origin: 'MCI', destination: 'ORD' },
  { origin: 'MCI', destination: 'ATL' },
  { origin: 'MCI', destination: 'DFW' },
  { origin: 'MCI', destination: 'CUN' },
  { origin: 'MCI', destination: 'MIA' },
];

export type SeedCheckSummary = {
  checked: number;
  recorded: number;
  errors: number;
  failures: string[];
};

function addDays(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function runSeedChecks(): Promise<SeedCheckSummary> {
  const db = getDb();
  const provider = getFlightProvider();
  const today = new Date().toISOString().slice(0, 10);
  const departureEnd = addDays(today, 60);
  const summary: SeedCheckSummary = { checked: 0, recorded: 0, errors: 0, failures: [] };

  for (const route of SEED_ROUTES) {
    // A 1s gap between routes, matching the alert worker's FlightPowers gap.
    if (summary.checked > 0) await sleep(1000);
    summary.checked += 1;
    try {
      const criteria: FlightSearchCriteria = {
        origin: route.origin,
        destination: { type: 'airport', value: route.destination },
        tripType: 'round-trip',
        // Deliberately 1: with no hit under target the provider confirms
        // only the single cheapest calendar hit, which is all a seed
        // check needs — and nothing is ever emailed for it.
        maxPrice: 1,
        cabin: 'economy',
        airlines: [],
        maxStops: null,
        minTripDays: 7,
        maxTripDays: 7,
        departureStart: today,
        departureEnd,
        passengers: 1,
      };
      const offers = await provider.search(criteria);
      const lowest = offers
        .filter((offer) => Number.isFinite(offer.price) && offer.price > 0)
        .sort((a, b) => a.price - b.price)[0];
      if (!lowest) {
        summary.errors += 1;
        summary.failures.push(`${route.origin}-${route.destination}: no fares returned`);
        continue;
      }
      await db.query(
        'insert into fare_observations (alert_id, price, offer, origin, destination_mode, destination, trip_type, cabin, departure_date, return_date, destination_airport) values ($1, $2, $3::jsonb, $4, $5, $6, $7, $8, $9, $10, $11)',
        [
          null,
          lowest.price,
          JSON.stringify(lowest),
          route.origin,
          'airport',
          route.destination,
          'round-trip',
          'economy',
          lowest.departureDate,
          lowest.returnDate,
          lowest.destination ?? route.destination,
        ],
      );
      summary.recorded += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Seed check failed.';
      console.warn(`TripSignal seed check failed for ${route.origin}-${route.destination}:`, message);
      summary.errors += 1;
      summary.failures.push(`${route.origin}-${route.destination}: ${message.slice(0, 200)}`);
    }
  }

  console.log(`TripSignal seed check: ${summary.checked} routes, ${summary.recorded} recorded, ${summary.errors} errors.`);
  return summary;
}
