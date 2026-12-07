import { NextResponse } from 'next/server';
import { getFlightProvider } from '@/lib/flights/provider';
import type { FlightSearchCriteria } from '@/lib/flights/types';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export const runtime = 'nodejs';

// Cheapest dates for one route in one month. The scraper searches one
// departure date at a time, so a full month would take minutes and eat
// the ScrapingAnt budget — instead we sample 8 dates spread across the
// month (every 4th day). The page says so plainly: this is a sample,
// not every day. Each scan is ~8 live searches, so it is rate-limited
// harder than /api/anywhere (3 scans per 10 minutes per IP).
const TRIP_DAYS = [3, 5, 7, 10, 14] as const;

type CheapestDatesBody = {
  origin?: unknown;
  destination?: unknown;
  month?: unknown;
  tripDays?: unknown;
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export async function POST(request: Request) {
  if (!checkRateLimit(`cheapest-dates:${getClientIp(request)}`, 3, 10 * 60 * 1000)) {
    return NextResponse.json({ error: 'Too many date scans. Try again in a few minutes.' }, { status: 429 });
  }

  let body: CheapestDatesBody;
  try {
    body = (await request.json()) as CheapestDatesBody;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const origin = String(body.origin ?? '').trim().toUpperCase();
  const destination = String(body.destination ?? '').trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(origin) || !/^[A-Z]{3}$/.test(destination)) {
    return NextResponse.json({ error: 'Origin and destination must be three-letter airport codes.' }, { status: 400 });
  }
  if (origin === destination) {
    return NextResponse.json({ error: 'Origin and destination must be different airports.' }, { status: 400 });
  }

  const month = String(body.month ?? '').trim();
  if (!/^\d{4}-\d{2}$/.test(month)) {
    return NextResponse.json({ error: 'Month must look like 2026-12.' }, { status: 400 });
  }
  const [year, monthNum] = month.split('-').map(Number);
  const monthStart = `${month}-01`;
  const daysInMonth = new Date(Date.UTC(year!, monthNum!, 0)).getUTCDate();
  const monthEnd = `${month}-${String(daysInMonth).padStart(2, '0')}`;
  const horizon = addDays(new Date().toISOString().slice(0, 10), 270);
  const today = new Date().toISOString().slice(0, 10);
  if (monthEnd < today || monthStart > horizon) {
    return NextResponse.json({ error: 'Pick a month between this month and 9 months out.' }, { status: 400 });
  }

  const tripDays = TRIP_DAYS.includes(Number(body.tripDays) as (typeof TRIP_DAYS)[number])
    ? Number(body.tripDays)
    : 7;

  // Sample dates: every 4th day, skipping dates too soon to book (under
  // 2 days out) and dates past the 9-month horizon. At most 8 samples.
  const sampleDates: string[] = [];
  for (let day = 1; day <= daysInMonth && sampleDates.length < 8; day += 4) {
    const date = `${month}-${String(day).padStart(2, '0')}`;
    if (date < addDays(today, 2) || date > horizon) continue;
    sampleDates.push(date);
  }
  if (sampleDates.length === 0) {
    return NextResponse.json({ error: 'No bookable dates left in that month. Try next month.' }, { status: 400 });
  }

  const provider = getFlightProvider();
  const sampled: Array<{ date: string; price: number; returnDate: string; stops: number }> = [];
  let failures = 0;
  for (let i = 0; i < sampleDates.length; i += 1) {
    const date = sampleDates[i]!;
    if (i > 0) await sleep(1000);
    const criteria: FlightSearchCriteria = {
      origin,
      destination: { type: 'airport', value: destination },
      tripType: 'round-trip',
      maxPrice: 25000,
      cabin: 'economy',
      airlines: [],
      maxStops: null,
      minTripDays: tripDays,
      maxTripDays: tripDays,
      departureStart: date,
      departureEnd: date,
      passengers: 1,
    };
    try {
      const offers = await provider.search(criteria);
      const cheapest = offers
        .filter((offer) => Number.isFinite(offer.price) && offer.price > 0)
        .sort((a, b) => a.price - b.price)[0];
      if (cheapest) {
        sampled.push({ date, price: cheapest.price, returnDate: cheapest.returnDate, stops: cheapest.stops });
      }
    } catch (error) {
      failures += 1;
      console.warn(`TripSignal cheapest-dates failed for ${origin}-${destination} on ${date}:`, error instanceof Error ? error.message : error);
    }
  }

  sampled.sort((a, b) => a.price - b.price);
  return NextResponse.json({
    origin,
    destination,
    month,
    tripDays,
    sampled,
    checkedDates: sampleDates.length,
    unavailable: sampled.length === 0,
    message: sampled.length === 0 ? 'TripSignal couldn\'t load fares right now — the fare check itself failed, not the route. Try again in a few minutes.' : undefined,
    failedDates: failures,
  });
}
