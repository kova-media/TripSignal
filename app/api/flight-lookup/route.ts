import { NextResponse } from 'next/server';
import { lookupFlight, normalizeFlightNumber } from '@/lib/flight-lookup';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

// GET /api/flight-lookup?flight=AA100
// Resolves a flight number to its usual route (airline, origin,
// destination) via the free adsbdb public API. No booking data, no price,
// no date-specific schedule exists behind this — the rebooking form shows
// the result as a confirm card and the user verifies it.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const raw = searchParams.get('flight') ?? '';
  const flightNumber = normalizeFlightNumber(raw);
  if (!flightNumber) {
    return NextResponse.json(
      { error: 'Enter a flight number like AA100 or WN1234.' },
      { status: 400 },
    );
  }

  const ip = getClientIp(request);
  if (!checkRateLimit(`flight-lookup:${ip}`, 30, 60 * 60 * 1000)) {
    return NextResponse.json({ error: 'Too many lookups. Try again later.' }, { status: 429 });
  }

  const result = await lookupFlight(flightNumber);
  if (!result) {
    return NextResponse.json(
      { found: false, error: `We could not find flight ${flightNumber}. Enter the route manually below.` },
      { status: 404 },
    );
  }

  return NextResponse.json({ found: true, flight: result });
}
