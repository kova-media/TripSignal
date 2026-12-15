// SerpApi Google Flights fallback (Dec 15, 2026).
//
// Free plan: 250 searches/month. Account created Dec 15, 2026 under
// tripsignal.travel@proton.me; phone verification was blocked as
// "suspicious activities" and support was contacted, so no API key
// exists yet. This module is inert until SERPAPI_KEY is set in Vercel
// production env — setting it is the only step needed to turn it on.
//
// Searches consumed: 1 per job (airport watch = 1 job, region/country
// = up to 3 jobs), plus 1 departure_token follow-up per round-trip job
// to fetch the return leg for the cheapest outbound. So a rescued
// airport round-trip watch costs 2 searches. The monthly cap (240) is
// enforced in fallback-shared.ts before every call.
//
// Parameter names per SerpApi's google_flights engine references read
// Dec 15, 2026. `stops` is deliberately not sent (references disagree
// on its enum); maxStops is enforced on the mapped offers instead.
// max_price is not sent either: the cheapest over-target fare must
// still be recorded, same as the scraper path.

import {
  fallbackJobs,
  mapGoogleFlightsItineraries,
  mergeReturnLeg,
  recordFallbackDiagnostic,
  reserveFallbackSearch,
  type FallbackJob,
} from './fallback-shared';
import type { FlightOffer, FlightSearchCriteria } from './types';

const SERPAPI_BASE = 'https://serpapi.com/search.json';
const TIMEOUT_MS = 45000;

function travelClass(cabin: FlightSearchCriteria['cabin']): string {
  if (cabin === 'premium_economy') return '2';
  if (cabin === 'business') return '3';
  if (cabin === 'first') return '4';
  return '1';
}

function searchParams(apiKey: string, job: FallbackJob, criteria: FlightSearchCriteria): URLSearchParams {
  const params = new URLSearchParams({
    engine: 'google_flights',
    api_key: apiKey,
    departure_id: criteria.origin,
    arrival_id: job.destination,
    outbound_date: job.departureDate,
    type: criteria.tripType === 'one-way' ? '2' : '1',
    travel_class: travelClass(criteria.cabin),
    adults: String(Math.min(Math.max(criteria.passengers, 1), 9)),
    currency: 'USD',
    hl: 'en',
    gl: 'us',
  });
  if (criteria.tripType === 'round-trip') params.set('return_date', job.returnDate);
  if (criteria.airlines.length > 0) params.set('include_airlines', criteria.airlines.join(','));
  return params;
}

async function serpApiCall(params: URLSearchParams): Promise<unknown> {
  // Reserve first: the cap check and the spend are one atomic step, so
  // parallel cron work cannot overshoot the free allowance.
  if (!(await reserveFallbackSearch('serpapi'))) {
    throw new Error('SerpApi monthly fallback cap reached.');
  }
  let res: Response;
  try {
    res = await fetch(`${SERPAPI_BASE}?${params}`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch (error) {
    throw new Error(`SerpApi request failed: ${error instanceof Error ? error.message : String(error)}`);
  }
  let json: unknown = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }
  const errorField =
    json && typeof json === 'object' && 'error' in json ? String((json as { error: unknown }).error) : null;
  if (!res.ok || errorField) {
    // Never include the request URL: it carries the API key.
    throw new Error(`SerpApi search failed (HTTP ${res.status})${errorField ? `: ${errorField.slice(0, 200)}` : ''}`);
  }
  return json;
}

export async function searchSerpApi(criteria: FlightSearchCriteria): Promise<FlightOffer[]> {
  const apiKey = process.env.SERPAPI_KEY;
  if (!apiKey) throw new Error('SerpApi is not configured.');
  const jobs = await fallbackJobs(criteria);
  if (jobs.length === 0) throw new Error('SerpApi fallback has no destinations to search.');
  const offers: FlightOffer[] = [];
  let lastError = '';
  for (const job of jobs) {
    try {
      const params = searchParams(apiKey, job, criteria);
      const json = await serpApiCall(params);
      const itineraries = mapGoogleFlightsItineraries(json, job, criteria, 'SerpApi (Google Flights)');
      const cheapest = itineraries[0];
      if (!cheapest) {
        recordFallbackDiagnostic('serpapi', `empty(${criteria.origin}-${job.destination})`);
        continue;
      }
      let offer = cheapest.offer;
      // Round trip: one departure_token follow-up for the cheapest
      // outbound only, to price the return leg for real. If the cap
      // refuses the second search, the outbound offer still carries
      // Google's total round-trip price, so it is usable as-is.
      if (criteria.tripType === 'round-trip' && cheapest.departureToken) {
        try {
          const returnParams = searchParams(apiKey, job, criteria);
          returnParams.set('departure_token', cheapest.departureToken);
          const returnJson = await serpApiCall(returnParams);
          offer = mergeReturnLeg(offer, mapGoogleFlightsItineraries(returnJson, job, criteria, 'SerpApi (Google Flights)'));
        } catch (error) {
          recordFallbackDiagnostic('serpapi', `return-leg-skipped(${error instanceof Error ? error.message : 'error'})`);
        }
      }
      offers.push(offer, ...itineraries.slice(1, 5).map((entry) => entry.offer));
      recordFallbackDiagnostic('serpapi', `ok(${criteria.origin}-${job.destination},${itineraries.length} offers)`);
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
      recordFallbackDiagnostic('serpapi', `error(${lastError.slice(0, 120)})`);
    }
  }
  if (offers.length === 0) {
    throw new Error(lastError || 'SerpApi returned no fares.');
  }
  return offers.sort((a, b) => a.price - b.price).slice(0, 25);
}
