import { NextResponse } from 'next/server';
import { getFareGuidance } from '@/lib/fare-guidance';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

// Target-price guidance (Dec 17, 2026). History only: this route used
// to burn a live provider search whenever a route had no observations,
// so an anonymous visitor poking at the form spent Damian's search
// credits. Now it reads fare_observations and says plainly when there
// isn't enough history.
export async function GET(request: Request) {
  try {
    if (!checkRateLimit(`fare-preview:${getClientIp(request)}`, 60, 60 * 1000)) {
      return NextResponse.json({ available: false, observations: 0 }, { status: 429 });
    }
    const params = new URL(request.url).searchParams;
    const origin = String(params.get('origin') ?? '').trim().toUpperCase();
    const destination = String(params.get('destination') ?? '').trim().toUpperCase();
    const destinationMode = params.get('destinationMode') === 'country' ? 'country' : 'airport';
    if (!/^[A-Z]{3}$/.test(origin)) return NextResponse.json({ available: false, observations: 0 });
    if (destinationMode === 'airport' && !/^[A-Z]{3}$/.test(destination)) return NextResponse.json({ available: false, observations: 0 });
    if (destinationMode === 'country' && !/^[A-Z]{2}$/.test(destination)) return NextResponse.json({ available: false, observations: 0 });
    const guidance = await getFareGuidance({
      origin,
      destination,
      destinationMode,
      tripType: params.get('tripType') ?? undefined,
      cabin: params.get('cabin') ?? undefined,
    });
    return NextResponse.json(guidance);
  } catch (error) {
    console.error('TripSignal fare guidance error:', error);
    return NextResponse.json({ available: false, observations: 0 }, { status: 500 });
  }
}
