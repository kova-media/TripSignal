// HasData Google Flights fallback (Dec 15, 2026).
//
// Free plan: 1,000 credits/month; a Google Flights request costs 15
// credits (docs.hasdata.com/apis/google-travel/flights.md, read
// Dec 15, 2026), so ~67 requests/month. Account created Dec 15, 2026
// under tripsignal.travel@proton.me; the dashboard was broken pending
// support, so no API key exists yet. Inert until HASDATA_API_KEY is
// set in Vercel production env — setting it turns this on.
//
// Searches consumed: 1 request (15 credits) per job, plus 1
// departureToken follow-up per round-trip job for the return leg of
// the cheapest outbound. Monthly cap 60 requests enforced in
// fallback-shared.ts. HasData bills only successful requests, so a
// failed call refunds its reserved slot.

import {
  fallbackJobs,
  mapGoogleFlightsItineraries,
  mergeReturnLeg,
  recordFallbackDiagnostic,
  refundFallbackSearch,
  reserveFallbackSearch,
  type FallbackJob,
} from './fallback-shared';
import type { FlightOffer, FlightSearchCriteria } from './types';

const HASDATA_BASE = 'https://api.hasdata.com/scrape/google/flights';
const TIMEOUT_MS = 45000;

function travelClass(cabin: FlightSearchCriteria['cabin']): string {
  if (cabin === 'premium_economy') return 'premiumEconomy';
  return cabin; // economy | business | first
}

function stopsParam(maxStops: number | null): string | null {
  if (maxStops === null) return null;
  if (maxStops <= 0) return 'nonStop';
  if (maxStops === 1) return 'oneStopOrFewer';
  return 'twoStopsOrFewer';
}

function searchParams(job: FallbackJob, criteria: FlightSearchCriteria): URLSearchParams {
  const params = new URLSearchParams({
    departureId: criteria.origin,
    arrivalId: job.destination,
    outboundDate: job.departureDate,
    type: criteria.tripType === 'one-way' ? 'oneWay' : 'roundTrip',
    travelClass: travelClass(criteria.cabin),
    adults: String(Math.min(Math.max(criteria.passengers, 1), 9)),
    currency: 'USD',
    gl: 'us',
    hl: 'en',
    sortBy: 'price',
  });
  if (criteria.tripType === 'round-trip') params.set('returnDate', job.returnDate);
  const stops = stopsParam(criteria.maxStops);
  if (stops) params.set('stops', stops);
  if (criteria.airlines.length > 0) params.set('includeAirlines', criteria.airlines.join(','));
  // maxPrice deliberately not sent: cheapest over-target fare must
  // still be recorded, same as the scraper path.
  return params;
}

async function hasDataCall(apiKey: string, params: URLSearchParams): Promise<unknown> {
  if (!(await reserveFallbackSearch('hasdata'))) {
    throw new Error('HasData monthly fallback cap reached.');
  }
  let res: Response;
  try {
    res = await fetch(`${HASDATA_BASE}?${params}`, {
      headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    await refundFallbackSearch('hasdata');
    throw new Error(`HasData request failed: ${error instanceof Error ? error.message : String(error)}`);
  }
  let json: unknown = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }
  if (!res.ok) {
    await refundFallbackSearch('hasdata');
    const detail =
      json && typeof json === 'object'
        ? String((json as { message?: unknown; error?: unknown }).message ?? (json as { error?: unknown }).error ?? '').slice(0, 200)
        : '';
    throw new Error(`HasData search failed (HTTP ${res.status})${detail ? `: ${detail}` : ''}`);
  }
  return json;
}

export async function searchHasData(criteria: FlightSearchCriteria): Promise<FlightOffer[]> {
  const apiKey = process.env.HASDATA_API_KEY;
  if (!apiKey) throw new Error('HasData is not configured.');
  const jobs = await fallbackJobs(criteria);
  if (jobs.length === 0) throw new Error('HasData fallback has no destinations to search.');
  const offers: FlightOffer[] = [];
  let lastError = '';
  for (const job of jobs) {
    try {
      const json = await hasDataCall(apiKey, searchParams(job, criteria));
      const itineraries = mapGoogleFlightsItineraries(json, job, criteria, 'HasData (Google Flights)');
      const cheapest = itineraries[0];
      if (!cheapest) {
        recordFallbackDiagnostic('hasdata', `empty(${criteria.origin}-${job.destination})`);
        continue;
      }
      let offer = cheapest.offer;
      if (criteria.tripType === 'round-trip' && cheapest.departureToken) {
        try {
          const returnParams = searchParams(job, criteria);
          returnParams.set('departureToken', cheapest.departureToken);
          const returnJson = await hasDataCall(apiKey, returnParams);
          offer = mergeReturnLeg(offer, mapGoogleFlightsItineraries(returnJson, job, criteria, 'HasData (Google Flights)'));
        } catch (error) {
          recordFallbackDiagnostic('hasdata', `return-leg-skipped(${error instanceof Error ? error.message : 'error'})`);
        }
      }
      offers.push(offer, ...itineraries.slice(1, 5).map((entry) => entry.offer));
      recordFallbackDiagnostic('hasdata', `ok(${criteria.origin}-${job.destination},${itineraries.length} offers)`);
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
      recordFallbackDiagnostic('hasdata', `error(${lastError.slice(0, 120)})`);
    }
  }
  if (offers.length === 0) {
    throw new Error(lastError || 'HasData returned no fares.');
  }
  return offers.sort((a, b) => a.price - b.price).slice(0, 25);
}
