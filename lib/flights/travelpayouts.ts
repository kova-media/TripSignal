// Travelpayouts / Aviasales cached prices for seed routes only
// (Dec 15, 2026).
//
// The Aviasales Data API is free to Travelpayouts affiliates (marker
// 776063 already exists) but returns cached prices other Aviasales
// users found in the last 48 hours, stored up to 7 days — fine for
// seed-route baselines on /deals, never alert-grade, so this path is
// wired into seed checks only and offers are labeled cached in their
// source. The live Flight Search API needs 50,000 monthly users and
// is not used.
//
// The API token lives in the Travelpayouts profile (Profile -> API
// token) and has not been retrieved yet, so this is inert until
// TRAVELPAYOUTS_API_TOKEN is set in Vercel production env.
// Docs: support.travelpayouts.com Aviasales Data API (read Dec 2026).

import type { FlightOffer } from './types';

const TRAVELPAYOUTS_BASE = 'https://api.travelpayouts.com/aviasales/v3/prices_for_dates';

type CachedRow = {
  price?: number;
  departure_at?: string;
  return_at?: string;
  link?: string;
  expires_at?: string;
  airline?: string;
  transfers?: number;
};

export function travelpayoutsConfigured(): boolean {
  return Boolean(process.env.TRAVELPAYOUTS_API_TOKEN);
}

// Cheapest cached round-trip fare for a seed route in the departure
// month, or null when unconfigured / no cached data / expired. Never
// throws into the seed run.
export async function cachedSeedFare(origin: string, destination: string, departureMonth: string): Promise<FlightOffer | null> {
  const token = process.env.TRAVELPAYOUTS_API_TOKEN;
  if (!token) return null;
  try {
    const params = new URLSearchParams({
      origin,
      destination,
      departure_at: departureMonth,
      currency: 'usd',
      sorting: 'price',
      direct: 'false',
      limit: '30',
      page: '1',
      one_way: 'false',
    });
    const res = await fetch(`${TRAVELPAYOUTS_BASE}?${params}`, {
      headers: { 'X-Access-Token': token, 'Accept-Encoding': 'gzip, deflate' },
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) {
      console.warn(`TripSignal Travelpayouts cached lookup failed for ${origin}-${destination}: HTTP ${res.status}`);
      return null;
    }
    const json = (await res.json()) as { data?: CachedRow[] };
    const rows = (Array.isArray(json.data) ? json.data : [])
      .filter((row) => typeof row.price === 'number' && Number.isFinite(row.price) && row.price > 0 && typeof row.departure_at === 'string')
      // Docs: do not use expired prices.
      .filter((row) => !row.expires_at || new Date(row.expires_at).getTime() > Date.now())
      .sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    const best = rows[0];
    if (!best || typeof best.price !== 'number' || !best.departure_at) return null;
    const departureDate = best.departure_at.slice(0, 10);
    const returnDate = typeof best.return_at === 'string' ? best.return_at.slice(0, 10) : departureDate;
    const carrier = best.airline || 'Unknown airline';
    return {
      id: ['round-trip', departureDate, returnDate, origin, destination, carrier, best.price, `${origin}-${destination}|${destination}-${origin}`, 'travelpayouts-cached'].join(':'),
      price: best.price,
      currency: 'USD',
      origin,
      destination,
      departureDate,
      returnDate,
      stops: typeof best.transfers === 'number' ? best.transfers : 0,
      segments: [
        { marketingCarrier: carrier, operatingCarrier: carrier, origin, destination, departure: `${departureDate}T00:00:00`, arrival: `${departureDate}T00:00:00` },
        { marketingCarrier: carrier, operatingCarrier: carrier, origin: destination, destination: origin, departure: `${returnDate}T00:00:00`, arrival: `${returnDate}T00:00:00` },
      ],
      bookingUrl: best.link ? `https://www.aviasales.com${best.link}` : undefined,
      source: 'Travelpayouts cached (Aviasales)',
    };
  } catch (error) {
    console.warn(`TripSignal Travelpayouts cached lookup failed for ${origin}-${destination}:`, error instanceof Error ? error.message : error);
    return null;
  }
}
