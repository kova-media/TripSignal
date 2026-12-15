// Shared plumbing for the free-fallback flight search layer (Dec 15, 2026).
//
// Damian approved stacking free tiers behind the ScrapingAnt scraper:
// SerpApi (250 free Google Flights searches/month) first, HasData
// (1,000 free credits/month, 15 credits per Google Flights request, so
// ~67 requests) second. Neither key exists yet — both accounts are
// pending support unblocks — so everything here is env-gated and inert
// until SERPAPI_KEY / HASDATA_API_KEY are set in Vercel.
//
// Quota protection is the point of this file: a monthly counter per
// provider in Postgres, reserved atomically BEFORE each external call,
// with caps below the free allowances (SerpApi 240 of 250, HasData 60
// of ~67) so a burst can never spend the last searches or tip into a
// paid plan. If the counter cannot be read (no DATABASE_URL, DB error)
// the fallback fails closed and does not call out at all.
//
// Docs read Dec 15, 2026:
// - HasData: https://docs.hasdata.com/apis/google-travel/flights.md
//   (endpoint, x-api-key header, 15 credits/request, parameters)
// - SerpApi google_flights parameters via public references
//   (serpapi.com/google-flights-api itself was not fetchable).

import { getDb } from '../db';
import { getAirportsForCountry } from './country-airports';
import type { FlightOffer, FlightSearchCriteria, FlightSegment } from './types';

export type FallbackProviderName = 'serpapi' | 'hasdata';

export const FALLBACK_CAPS: Record<FallbackProviderName, number> = {
  serpapi: 240,
  hasdata: 60,
};

export function fallbackConfigured(name: FallbackProviderName): boolean {
  return name === 'serpapi' ? Boolean(process.env.SERPAPI_KEY) : Boolean(process.env.HASDATA_API_KEY);
}

function currentMonth(): string {
  return new Date().toISOString().slice(0, 7); // YYYY-MM, UTC
}

let usageTableReady: Promise<void> | null = null;

function ensureUsageTable(): Promise<void> {
  if (!usageTableReady) {
    usageTableReady = getDb()
      .query(
        `create table if not exists provider_usage (
           month text not null,
           provider text not null,
           count integer not null default 0,
           primary key (month, provider)
         )`,
      )
      .then(() => undefined)
      .catch((error) => {
        usageTableReady = null;
        throw error;
      });
  }
  return usageTableReady;
}

// Atomically claim one search against this month's cap. Returns false
// when the cap is reached or the counter is unavailable (fail closed).
export async function reserveFallbackSearch(name: FallbackProviderName): Promise<boolean> {
  try {
    await ensureUsageTable();
    const result = await getDb().query<{ count: number }>(
      `insert into provider_usage (month, provider, count) values ($1, $2, 1)
       on conflict (month, provider)
       do update set count = provider_usage.count + 1
       where provider_usage.count < $3
       returning count`,
      [currentMonth(), name, FALLBACK_CAPS[name]],
    );
    return result.rows.length > 0;
  } catch (error) {
    console.warn(`TripSignal ${name} usage counter unavailable, skipping fallback:`, error instanceof Error ? error.message : error);
    return false;
  }
}

// Give a reserved search back. HasData bills only successful requests
// (their docs), so a failed HasData call refunds its slot. SerpApi
// counts searches, so its reservations are never refunded.
export async function refundFallbackSearch(name: FallbackProviderName): Promise<void> {
  try {
    await ensureUsageTable();
    await getDb().query(
      'update provider_usage set count = greatest(count - 1, 0) where month = $1 and provider = $2',
      [currentMonth(), name],
    );
  } catch {
    // Best effort only; a lost refund just makes the cap conservative.
  }
}

export type FallbackUsage = {
  provider: FallbackProviderName;
  configured: boolean;
  month: string;
  used: number;
  cap: number;
};

export async function fallbackUsage(): Promise<FallbackUsage[]> {
  const month = currentMonth();
  let counts = new Map<string, number>();
  try {
    await ensureUsageTable();
    const result = await getDb().query<{ provider: string; count: number }>(
      'select provider, count from provider_usage where month = $1',
      [month],
    );
    counts = new Map(result.rows.map((row) => [row.provider, Number(row.count)]));
  } catch {
    counts = new Map();
  }
  return (Object.keys(FALLBACK_CAPS) as FallbackProviderName[]).map((provider) => ({
    provider,
    configured: fallbackConfigured(provider),
    month,
    used: counts.get(provider) ?? 0,
    cap: FALLBACK_CAPS[provider],
  }));
}

// In-process attempt log, same pattern as scrapingant.ts diagnostics:
// lib/alerts.ts reads it back to attach the real fallback outcome to
// the admin run record.
export type FallbackDiagnostic = { at: number; provider: string; outcome: string };

const diagnostics: FallbackDiagnostic[] = [];

export function recordFallbackDiagnostic(provider: string, outcome: string): void {
  diagnostics.push({ at: Date.now(), provider, outcome });
  if (diagnostics.length > 50) diagnostics.splice(0, diagnostics.length - 50);
}

export function recentFallbackDiagnostics(sinceMs: number): FallbackDiagnostic[] {
  return diagnostics.filter((entry) => entry.at >= sinceMs);
}

export function summarizeFallbackDiagnostics(entries: FallbackDiagnostic[]): string {
  return entries.map((entry) => `${entry.provider}:${entry.outcome}`).join(', ');
}

// --- Search jobs -------------------------------------------------------
// Mirrors the scraper's sampling (departureStart, trip-length midpoint)
// but deliberately narrower: a fallback search is scarce quota, so an
// airport watch spends 1 job and a region/country watch at most 3
// airports, instead of the scraper's up-to-6-airports x return-dates
// fan-out. Coverage rotates daily for multi-airport watches.

const REGION_AIRPORTS: Record<string, string[]> = {
  Europe: ['AMS', 'FCO', 'MAD', 'BCN', 'LIS', 'CPH', 'FRA', 'MUC', 'BER', 'VIE', 'PRG', 'BUD', 'WAW', 'ARN', 'OSL', 'HEL', 'ATH', 'ZAG', 'VCE', 'MXP', 'NAP', 'BRU', 'DUS', 'HAM', 'GVA', 'MAN', 'EDI', 'IST'],
  'North America': ['JFK', 'EWR', 'BOS', 'ATL', 'ORD', 'DFW', 'IAH', 'MIA', 'LAX', 'SFO', 'SEA', 'DEN', 'YYZ', 'YVR', 'MEX'],
  'South America': ['GRU', 'EZE', 'SCL', 'BOG', 'LIM', 'GIG'],
  Asia: ['NRT', 'HND', 'ICN', 'PEK', 'PVG', 'HKG', 'SIN', 'BKK', 'DEL', 'BOM', 'TPE', 'KUL'],
  Africa: ['JNB', 'CPT', 'CAI', 'NBO', 'CMN', 'ADD'],
  'Middle East': ['DOH', 'DXB', 'AUH', 'RUH', 'JED', 'IST', 'TLV'],
  Oceania: ['SYD', 'MEL', 'BNE', 'PER', 'AKL'],
};

export type FallbackJob = { destination: string; departureDate: string; returnDate: string };

function addDays(date: string, days: number): string {
  const parsed = new Date(`${date}T00:00:00Z`);
  parsed.setUTCDate(parsed.getUTCDate() + days);
  return parsed.toISOString().slice(0, 10);
}

export async function fallbackJobs(criteria: FlightSearchCriteria): Promise<FallbackJob[]> {
  const destination = criteria.destination;
  let destinations: string[];
  if (destination.type === 'airport') destinations = [destination.value];
  else if (destination.type === 'region') destinations = REGION_AIRPORTS[destination.value] ?? [];
  else destinations = await getAirportsForCountry(destination.value);
  if (destinations.length === 0) return [];
  if (destinations.length > 3) {
    const day = Math.floor(Date.now() / 86400000);
    const start = (day * 3) % destinations.length;
    destinations = Array.from({ length: 3 }, (_, i) => destinations[(start + i) % destinations.length]!);
  }
  const tripDays = Math.max(1, Math.round((criteria.minTripDays + criteria.maxTripDays) / 2));
  return destinations.map((airport) => ({
    destination: airport,
    departureDate: criteria.departureStart,
    returnDate: criteria.tripType === 'one-way' ? criteria.departureStart : addDays(criteria.departureStart, tripDays),
  }));
}

// --- Google Flights JSON -> FlightOffer --------------------------------
// SerpApi returns snake_case (best_flights / other_flights, flights[]
// with departure_airport {id, time}); HasData returns the camelCase
// twin (bestFlights / otherFlights, departureAirport). One mapper
// accepts both. Times arrive as "YYYY-MM-DD HH:MM" local strings.

type RawRecord = Record<string, unknown>;

function asRecord(value: unknown): RawRecord {
  return value && typeof value === 'object' ? (value as RawRecord) : {};
}

function pick(record: RawRecord, ...keys: string[]): unknown {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null) return record[key];
  }
  return undefined;
}

function toIsoTime(value: unknown, fallbackDate: string): string {
  if (typeof value === 'string') {
    const match = value.match(/(\d{4}-\d{2}-\d{2})[ T](\d{2}):(\d{2})/);
    if (match) return `${match[1]}T${match[2]}:${match[3]}:00`;
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return `${value}T00:00:00`;
  }
  return `${fallbackDate}T00:00:00`;
}

export type MappedItinerary = {
  offer: FlightOffer;
  departureToken: string | null;
};

export function mapGoogleFlightsItineraries(
  json: unknown,
  job: FallbackJob,
  criteria: FlightSearchCriteria,
  source: string,
): MappedItinerary[] {
  const root = asRecord(json);
  const lists = [
    pick(root, 'best_flights', 'bestFlights'),
    pick(root, 'other_flights', 'otherFlights'),
  ].filter(Array.isArray) as unknown[][];
  const mapped: MappedItinerary[] = [];
  for (const list of lists) {
    for (const raw of list) {
      const itinerary = asRecord(raw);
      const price = Number(pick(itinerary, 'price'));
      if (!Number.isFinite(price) || price <= 0) continue;
      const rawFlights = pick(itinerary, 'flights');
      const flights = Array.isArray(rawFlights) ? rawFlights.map(asRecord) : [];
      const segments: FlightSegment[] = flights.map((flight) => {
        const depAirport = asRecord(pick(flight, 'departure_airport', 'departureAirport'));
        const arrAirport = asRecord(pick(flight, 'arrival_airport', 'arrivalAirport'));
        const airline = String(pick(flight, 'airline') ?? 'Unknown airline');
        return {
          marketingCarrier: airline,
          operatingCarrier: airline,
          flightNumber: typeof pick(flight, 'flight_number', 'flightNumber') === 'string'
            ? String(pick(flight, 'flight_number', 'flightNumber'))
            : undefined,
          origin: String(pick(depAirport, 'id') ?? criteria.origin),
          destination: String(pick(arrAirport, 'id') ?? job.destination),
          departure: toIsoTime(pick(depAirport, 'time'), job.departureDate),
          arrival: toIsoTime(pick(arrAirport, 'time'), job.departureDate),
        };
      });
      const layovers = pick(itinerary, 'layovers');
      const stops = Array.isArray(layovers) ? layovers.length : Math.max(0, segments.length - 1);
      if (criteria.maxStops !== null && stops > criteria.maxStops) continue;
      const totalDuration = Number(pick(itinerary, 'total_duration', 'totalDuration'));
      const airlines = [...new Set(segments.map((segment) => segment.marketingCarrier))].join('-') || 'Unknown airline';
      const token = pick(itinerary, 'departure_token', 'departureToken');
      mapped.push({
        departureToken: typeof token === 'string' && token.length > 0 ? token : null,
        offer: {
          id: [criteria.tripType, job.departureDate, job.returnDate, criteria.origin, job.destination, airlines, price, segments.map((s) => `${s.origin}-${s.destination}`).join('|')].join(':'),
          price,
          currency: 'USD',
          origin: criteria.origin,
          destination: job.destination,
          departureDate: job.departureDate,
          returnDate: job.returnDate,
          stops,
          totalDurationMinutes: Number.isFinite(totalDuration) && totalDuration > 0 ? totalDuration : undefined,
          segments,
          source,
        },
      });
    }
  }
  return mapped.sort((a, b) => a.offer.price - b.offer.price);
}

// Merge a return-leg response (departure_token follow-up) into the
// outbound offer: the follow-up's cheapest itinerary carries the real
// total price and the return segments.
export function mergeReturnLeg(outbound: FlightOffer, returnItineraries: MappedItinerary[]): FlightOffer {
  const best = returnItineraries[0];
  if (!best) return outbound;
  return {
    ...outbound,
    id: `${outbound.id}|ret:${best.offer.id}`,
    price: best.offer.price,
    stops: Math.max(outbound.stops, best.offer.stops),
    totalDurationMinutes:
      outbound.totalDurationMinutes && best.offer.totalDurationMinutes
        ? outbound.totalDurationMinutes + best.offer.totalDurationMinutes
        : outbound.totalDurationMinutes ?? best.offer.totalDurationMinutes,
    segments: [...outbound.segments, ...best.offer.segments],
  };
}
