// Destination weather for deal cards — Open-Meteo, free, no API key.
// Coordinates verified Dec 4, 2026 against the OurAirports database
// (the same source the site's airport search uses). Only airport
// destinations are covered; country deals and unknown codes return null
// and the card simply omits the weather line. The forecast call is
// cached for an hour so the deals page stays fast.

type AirportWeatherSpot = { city: string; lat: number; lon: number };

const SPOTS: Record<string, AirportWeatherSpot> = {
  ATL: { city: 'Atlanta', lat: 33.6367, lon: -84.428101 },
  BNA: { city: 'Nashville', lat: 36.1245, lon: -86.6782 },
  BUD: { city: 'Budapest', lat: 47.43018, lon: 19.262393 },
  CUN: { city: 'Cancún', lat: 21.040817, lon: -86.87347 },
  DEN: { city: 'Denver', lat: 39.860027, lon: -104.673792 },
  DFW: { city: 'Dallas-Fort Worth', lat: 32.896801, lon: -97.038002 },
  FLL: { city: 'Fort Lauderdale', lat: 26.072599, lon: -80.152702 },
  LAS: { city: 'Las Vegas', lat: 36.083361, lon: -115.151817 },
  LAX: { city: 'Los Angeles', lat: 33.942501, lon: -118.407997 },
  MCO: { city: 'Orlando', lat: 28.429399, lon: -81.308998 },
  MIA: { city: 'Miami', lat: 25.796011, lon: -80.289751 },
  MUC: { city: 'Munich', lat: 48.353802, lon: 11.7861 },
  ORD: { city: 'Chicago', lat: 41.9786, lon: -87.9048 },
  PHX: { city: 'Phoenix', lat: 33.435302, lon: -112.005905 },
  SEA: { city: 'Seattle', lat: 47.447943, lon: -122.310276 },
  SJC: { city: 'San Jose', lat: 37.362452, lon: -121.929188 },
};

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
  const spot = SPOTS[destination.trim().toUpperCase()];
  if (!spot) return null;
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${spot.lat}&longitude=${spot.lon}&current=temperature_2m,weather_code&temperature_unit=fahrenheit`;
    const res = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    const data = await res.json();
    const temp = data?.current?.temperature_2m;
    const code = data?.current?.weather_code;
    if (typeof temp !== 'number' || typeof code !== 'number') return null;
    return { city: spot.city, tempF: Math.round(temp), label: LABELS[code] ?? 'mixed weather' };
  } catch {
    return null;
  }
}
