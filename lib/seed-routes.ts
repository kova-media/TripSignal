import type { FlightSearchCriteria } from './flights/types';
import { getFlightProvider } from './flights/provider';
import { cachedSeedFare } from './flights/travelpayouts';
import type { FlightOffer } from './flights/types';
import { getDb } from './db';

// Seed routes — the public Deals page's fare drops come from these, not
// from user watches, so the page has real deals to show. Economy round
// trips, 7 nights, one passenger.
//
// MCI routes rotate in thirds (Dec 14, 2026 credit trim): one third runs
// per day, so each MCI route is checked every third day. The other
// origins rotate in sixths, each extra route about every sixth day. That
// keeps seed checks near 8 fetches/day instead of 20 — the ScrapingAnt
// free tier is 10,000 credits/month, one seed check costs one page fetch
// (~11 credits with consent cookies), and Dec 14 left ~6,355 credits
// until the Jan 3 renewal (~317/day budget across everything). A deal
// still registers inside the 7-day window: MCI routes get 2-3
// observations a week, extras land in the 30-day fallback.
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
  { origin: 'MCI', destination: 'SFO' },
  { origin: 'MCI', destination: 'JFK' },
];

// Extra origins (Dec 7, 2026 — Damian: the deals page was MCI-only, which
// is irrelevant to anyone not flying out of Kansas City). Five big hubs,
// five popular leisure destinations each. Checked on rotation, not daily
// — one of six index groups runs per day since the Dec 14 credit trim, so
// each route is checked about every sixth day. The list is ordered
// origin-major, so the groups spread each origin's routes across days.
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
  // Dec 17, 2026: seeds used to search departures from today, so the
  // cheapest hit usually flew the same day and was unbookable (past
  // departure) within 24 hours. Two weeks out is the floor now.
  const departureStart = addDays(today, 14);
  const departureEnd = addDays(today, 75);
  const summary: SeedCheckSummary = { checked: 0, recorded: 0, errors: 0, failures: [] };

  // One third of the MCI routes plus one sixth of the extra origins per
  // day (Dec 14, 2026 credit trim — see the header note).
  const day = Math.floor(Date.now() / 86400000);
  const routes = [
    ...SEED_ROUTES.filter((_, i) => i % 3 === day % 3),
    ...EXTRA_SEED_ROUTES.filter((_, i) => i % 6 === day % 6),
  ];

  for (const route of routes) {
    // Jittered 4-8s gap between routes (Dec 15, 2026): a 1s metronome
    // burst is what draws Google's verification pages on shared exits.
    if (summary.checked > 0) await sleep(4000 + Math.random() * 4000);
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
        departureStart,
        departureEnd,
        passengers: 1,
      };
      let lowest: FlightOffer | undefined;
      try {
        const offers = await provider.search(criteria);
        lowest = offers
          .filter((offer) => Number.isFinite(offer.price) && offer.price > 0)
          .sort((a, b) => a.price - b.price)[0];
      } catch (error) {
        console.warn(`TripSignal seed search failed for ${route.origin}-${route.destination}, trying cached fare:`, error instanceof Error ? error.message : error);
      }
      // Travelpayouts cached prices (Dec 15, 2026): seed baselines only,
      // never alerts. Inert until TRAVELPAYOUTS_API_TOKEN is set; the
      // offer's source labels it cached wherever it surfaces.
      if (!lowest) {
        lowest = (await cachedSeedFare(route.origin, route.destination, today.slice(0, 7))) ?? undefined;
      }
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
