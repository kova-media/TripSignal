import { NextRequest, NextResponse } from 'next/server';
import { getDestinationWeather } from '@/lib/weather';

// Current weather at a destination airport, for the search screens.
// GET /api/weather?code=BCN → { city, tempF, label } or 404 when the
// code is unknown / the forecast is unavailable.
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code')?.trim() ?? '';
  if (!/^[A-Za-z]{3}$/.test(code)) {
    return NextResponse.json({ error: 'Pass a three-letter airport code.' }, { status: 400 });
  }
  const weather = await getDestinationWeather('airport', code);
  if (!weather) {
    return NextResponse.json({ error: 'Weather unavailable for this airport.' }, { status: 404 });
  }
  return NextResponse.json(weather);
}
