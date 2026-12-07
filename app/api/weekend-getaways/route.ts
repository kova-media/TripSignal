import { NextResponse } from 'next/server';
import { getFlightProvider } from '@/lib/flights/provider';
import type { FlightOffer, FlightSearchCriteria } from '@/lib/flights/types';
import { SEED_ROUTES, EXTRA_SEED_ROUTES } from '@/lib/seed-routes';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export const runtime = 'nodejs';

// Weekend getaways: the cheapest Friday-to-Sunday round trips from one
// airport. One live search per destination (2-night trips), so a scan
// costs about one fetch per route — rate-limited to 5 scans per 10
// minutes per IP. Destinations are the routes TripSignal already tracks
// out of that origin, so the page never promises a weekend it has no
// routes for.
type WeekendBody = {
  origin?: unknown;
  weekend?: unknown;
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// The soonest Friday that is today or later — if today is Saturday, this
// weekend has already started, so it means next Friday.
function nextFriday(fromIso: string) {
  const d = new Date(`${fromIso}T00:00:00Z`);
  while (d.getUTCDay() !== 5) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

export async function POST(request: Request) {
  if (!checkRateLimit(`weekends:${getClientIp(request)}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: 'Too many weekend scans. Try again in a few minutes.' }, { status: 429 });
  }

  let body: WeekendBody;
  try {
    body = (await request.json()) as WeekendBody;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const origin = String(body.origin ?? '').trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(origin)) {
    return NextResponse.json({ error: 'Origin must be a three-letter airport code.' }, { status: 400 });
  }
  const weekend = Number(body.weekend) === 1 ? 1 : 0;

  const destinations = [...new Set(
    [...SEED_ROUTES, ...EXTRA_SEED_ROUTES]
      .filter((route) => route.origin === origin)
      .map((route) => route.destination),
  )];
  if (destinations.length === 0) {
    return NextResponse.json({ error: `No weekend routes tracked from ${origin} yet — try MCI, DEN, ORD, DFW, ATL or LAX.` }, { status: 400 });
  }

  const today = new Date().toISOString().slice(0, 10);
  const friday = addDays(nextFriday(today), weekend * 7);
  const sunday = addDays(friday, 2);
  const horizon = addDays(today, 270);
  if (friday > horizon) {
    return NextResponse.json({ error: 'That weekend is past the 9-month search window.' }, { status: 400 });
  }

  const provider = getFlightProvider();
  const results: Array<{ destination: string; price: number; offer: FlightOffer }> = [];
  let failures = 0;
  for (let i = 0; i < destinations.length; i += 1) {
    const destination = destinations[i]!;
    if (i > 0) await sleep(1000);
    const criteria: FlightSearchCriteria = {
      origin,
      destination: { type: 'airport', value: destination },
      tripType: 'round-trip',
      maxPrice: 25000,
      cabin: 'economy',
      airlines: [],
      maxStops: null,
      minTripDays: 2,
      maxTripDays: 2,
      departureStart: friday,
      departureEnd: friday,
      passengers: 1,
    };
    try {
      const offers = await provider.search(criteria);
      const cheapest = offers
        .filter((offer) => Number.isFinite(offer.price) && offer.price > 0)
        .sort((a, b) => a.price - b.price)[0];
      if (cheapest) results.push({ destination, price: cheapest.price, offer: cheapest });
    } catch (error) {
      failures += 1;
      console.warn(`TripSignal weekend scan failed for ${origin}-${destination} on ${friday}:`, error instanceof Error ? error.message : error);
    }
  }

  results.sort((a, b) => a.price - b.price);
  return NextResponse.json({
    origin,
    friday,
    sunday,
    results,
    unavailable: results.length === 0,
    message: results.length === 0 ? 'TripSignal couldn\'t load fares right now — the fare check itself failed, not the route. Try again in a few minutes.' : undefined,
    failedRoutes: failures,
  });
}
