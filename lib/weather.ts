// Destination weather — Open-Meteo, free, no API key.
// Any airport works: coordinates + city come from the shared OurAirports
// database (lib/airports.ts), so there is no hardcoded airport list to
// keep in sync. The forecast call is cached for an hour and fails silent
// (null) so a weather miss never breaks the page around it.

import { findAirportByCode } from '@/lib/airports';

export type DestinationWeather = { city: string; tempF: number; label: string };

const LABELS: Record<number, string> = {
  0: 'clear skies', 1: 'mainly clear', 2: 'partly cloudy', 3: 'overcast',
  45: 'foggy', 48: 'foggy',
  51: 'light drizzle', 53: 'drizzle', 55: 'drizzle', 56: 'freezing drizzle', 57: 'freezing drizzle',
  61: 'light rain', 63: 'rain', 65: 'heavy rain', 66: 'freezing rain', 67: 'freezing rain',
  71: 'light snow', 73: 'snow', 75: 'heavy snow', 77: 'snow grains',
  80: 'light showers', 81: 'showers', 82: 'heavy showers', 85: 'snow showers', 86: 'snow showers',
  95: 'thunderstorms', 96: 'storms with hail', 99: 'storms with hail',
};

export async function getDestinationWeather(destinationMode: string, destination: string): Promise<DestinationWeather | null> {
  if (destinationMode !== 'airport') return null;
  const airport = await findAirportByCode(destination).catch(() => null);
  if (!airport) return null;
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${airport.latitude}&longitude=${airport.longitude}&current=temperature_2m,weather_code&temperature_unit=fahrenheit`;
    const res = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    const data = await res.json();
    const temp = data?.current?.temperature_2m;
    const code = data?.current?.weather_code;
    if (typeof temp !== 'number' || typeof code !== 'number') return null;
    return { city: airport.municipality || airport.name, tempF: Math.round(temp), label: LABELS[code] ?? 'mixed weather' };
  } catch {
    return null;
  }
}
