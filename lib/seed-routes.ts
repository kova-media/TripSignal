import type { FlightSearchCriteria } from './flights/types';
import { getFlightProvider } from './flights/provider';
import { getDb } from './db';

// Seed routes — the public Deals page's fare drops come from these, not
// from user watches, so the page has real deals to show. Economy round
// trips, 7 nights, one passenger.
//
// MCI routes run every day (home base). The other origins rotate: the
// extra routes are split into 3 groups and one group runs per day, so
// every extra route is checked about every third day. That keeps the
// daily check count near 20 instead of 37 — the ScrapingAnt free tier
// is 10,000 credits/month and one seed check costs one page fetch
// (10 credits datacenter, 25 on the residential fallback), so checking
// all 37 daily would eat the whole budget on seeds alone. A deal still
// registers inside the 7-day window because each route gets 2+
// observations a week.
//
// These checks only ever record observations into fare_observations (with
// alert_id NULL, so they never touch any user's dashboard or alerts) and
// never email anyone. A "deal" appears on /deals when a later check finds
// the same route + dates cheaper than the previous observation, so the
// first run only lays down baselines — drops register from the second run
// onward.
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

// Extra origins (Dec 7, 2026 — Damian: the deals page was MCI-only, which
// is irrelevant to anyone not flying out of Kansas City). Five big hubs,
// five popular leisure destinations each. Checked on rotation, not daily
// — one of the three index groups runs per day, so each route is checked
// about every third day. The list is ordered origin-major, so the groups
// spread each origin's routes across all three days.
export const EXTRA_SEED_ROUTES: Array<{ origin: string; destination: string }> = [
  { origin: 'DEN', destination: 'LAS' },
  { origin: 'DEN', destination: 'PHX' },
  { origin: 'DEN', destination: 'MCO' },
  { origin: 'DEN', destination: 'SEA' },
  { origin: 'DEN', destination: 'LAX' },
  { origin: 'ORD', destination: 'LAS' },
  { origin: 'ORD', destination: 'MCO' },
  { origin: 'ORD', destination: 'PHX' },
  { origin: 'ORD', destination: 'MIA' },
  { origin: 'ORD', destination: 'DEN' },
  { origin: 'DFW', destination: 'LAS' },
  { origin: 'DFW', destination: 'MCO' },
  { origin: 'DFW', destination: 'PHX' },
  { origin: 'DFW', destination: 'DEN' },
  { origin: 'DFW', destination: 'CUN' },
  { origin: 'ATL', destination: 'MCO' },
  { origin: 'ATL', destination: 'LAS' },
  { origin: 'ATL', destination: 'MIA' },
  { origin: 'ATL', destination: 'PHX' },
  { origin: 'ATL', destination: 'DEN' },
  { origin: 'LAX', destination: 'LAS' },
  { origin: 'LAX', destination: 'PHX' },
  { origin: 'LAX', destination: 'SEA' },
  { origin: 'LAX', destination: 'MCO' },
  { origin: 'LAX', destination: 'CUN' },
];

// Every origin the seed checks cover — the deals page lists these in the
// origin picker even before an origin's first observation lands.
export const SEED_ORIGINS: string[] = [...new Set([...SEED_ROUTES, ...EXTRA_SEED_ROUTES].map((route) => route.origin))];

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

  // MCI every day, plus one rotating group of the extra origins — each
  // extra route is checked about every third day (see the header note).
  const day = Math.floor(Date.now() / 86400000);
  const routes = [
    ...SEED_ROUTES,
    ...EXTRA_SEED_ROUTES.filter((_, i) => i % 3 === day % 3),
  ];

  for (const route of routes) {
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
