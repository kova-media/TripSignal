// Destination weather — OBSERVED, not modeled.
//
// The forecast model (Open-Meteo) disagreed with the phone in Damian's
// pocket by 2°F and a cloud call (Dec 4: model said Barcelona 55°F,
// partly cloudy; Apple said 53°F, clear). So this now reads METAR — the
// actual hourly observation taken at the destination airport itself,
// from NOAA's Aviation Weather Center (free, no key). Every destination
// on this site is an airport, and every airport with scheduled service
// reports METAR, so coverage is the whole map.
//
// If there is no observation (no ICAO code, METAR down, unparseable),
// this returns null and the line is omitted — a missing line is more
// honest than a model guess that contradicts the weather outside.
// Cached 30 minutes; METARs update hourly.

import { findAirportByCode } from '@/lib/airports';

export type DestinationWeather = { city: string; tempF: number; label: string };

type MetarObservation = {
  temp?: number;
  cover?: string;
  clouds?: Array<{ cover?: string; base?: number }>;
  wxString?: string;
};

function labelFromMetar(obs: MetarObservation): string | null {
  const wx = (obs.wxString ?? '').toUpperCase();
  if (/\bTS\b/.test(wx) || wx.includes('TSRA') || wx.includes('TSGR')) return 'thunderstorms';
  if (wx.includes('SN') || wx.includes('SG') || wx.includes('PL') || wx.includes('IC')) return 'snow';
  if (wx.includes('RA') || wx.includes('DZ')) return 'rain';
  if (wx.includes('FG') || wx.includes('BR') || wx.includes('FU') || wx.includes('HZ')) return 'foggy';
  const cover = (obs.cover ?? obs.clouds?.[0]?.cover ?? '').toUpperCase();
  if (cover === 'CLR' || cover === 'SKC' || cover === 'NSC' || cover === '') return 'clear skies';
  if (cover === 'FEW') return 'mostly clear';
  if (cover === 'SCT') return 'partly cloudy';
  if (cover === 'BKN') return 'mostly cloudy';
  if (cover === 'OVC') return 'overcast';
  if (cover === 'VV') return 'overcast';
  return null;
}

export async function getDestinationWeather(destinationMode: string, destination: string): Promise<DestinationWeather | null> {
  if (destinationMode !== 'airport') return null;
  const airport = await findAirportByCode(destination).catch(() => null);
  const icao = airport?.icao_code?.trim().toUpperCase();
  if (!airport || !icao) return null;
  try {
    const url = `https://aviationweather.gov/api/data/metar?ids=${icao}&format=json`;
    const res = await fetch(url, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    const data = (await res.json()) as MetarObservation[];
    const obs = Array.isArray(data) ? data[0] : null;
    if (!obs || typeof obs.temp !== 'number') return null;
    const label = labelFromMetar(obs);
    if (!label) return null;
    return {
      city: airport.municipality || airport.name,
      tempF: Math.round((obs.temp * 9) / 5 + 32),
      label,
    };
  } catch {
    return null;
  }
}
