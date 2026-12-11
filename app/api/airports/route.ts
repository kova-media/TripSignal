import { NextRequest, NextResponse } from 'next/server';
import { loadAirports, type AirportRecord } from '@/lib/airports';

type AirportResult = {
  iata_code: string;
  name: string;
  municipality: string;
  iso_country: string;
  country_name: string;
  state_code?: string;
  latitude: number;
  longitude: number;
  weight: number;
};

const NEARBY_RADIUS_KM = 150;

const usStates: Record<string, string> = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware',
  FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana',
  ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana',
  NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota',
  OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee',
  TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming', DC: 'District of Columbia',
};

const airportTypeRank: Record<string, number> = {
  large_airport: 3,
  medium_airport: 2,
  small_airport: 1,
};

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')?.trim();
  if (!query || query.length < 2) return NextResponse.json({ airports: [] });

  try {
    const airports = await loadAirports();
    const normalizedQuery = normalize(query);
    const queryTokens = normalizedQuery.split(' ').filter(Boolean);

    const matches = airports
      .map((airport) => ({ airport, score: searchScore(airport, normalizedQuery, queryTokens) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);

    if (matches.length === 0) return NextResponse.json({ airports: [] });

    const directResults = matches.map(({ airport, score }) => toAirportResult(airport, score));
    const centers = matches
      .filter(({ airport }) => Number.isFinite(airport.latitude) && Number.isFinite(airport.longitude))
      .slice(0, 5)
      .map(({ airport }) => ({ lat: airport.latitude, lon: airport.longitude }));

    const nearby = findNearbyAirports(airports, centers, new Set(directResults.map((airport) => airport.iata_code)));

    const merged = [...directResults, ...nearby]
      .filter((airport, index, list) => list.findIndex((item) => item.iata_code === airport.iata_code) === index)
      .sort((a, b) => b.weight - a.weight);

    return NextResponse.json({ airports: merged });
  } catch (error) {
    console.error('TripSignal airport lookup error:', error);
    return NextResponse.json({ error: 'Airport lookup is temporarily unavailable.' }, { status: 502 });
  }
}

function searchScore(airport: AirportRecord, query: string, tokens: string[]) {
  const iata = normalize(airport.iata_code);
  const name = normalize(airport.name);
  const municipality = normalize(airport.municipality);
  const region = normalize(airport.iso_region.replace(`${airport.iso_country}-`, ''));
  const keywords = normalize(airport.keywords);
  const country = normalize(airport.iso_country);
  const searchable = `${name} ${municipality} ${iata} ${region} ${country} ${keywords}`;

  if (iata === query) return 5000;
  if (municipality === query) return 4500 + airportTypeRank[airport.type] * 10;
  if (name === query) return 4400 + airportTypeRank[airport.type] * 10;
  if (municipality.startsWith(query)) return 4000 + airportTypeRank[airport.type] * 10;
  if (name.startsWith(query)) return 3900 + airportTypeRank[airport.type] * 10;

  const allTokensMatch = tokens.length > 0 && tokens.every((token) => searchable.includes(token));
  if (!allTokensMatch) return 0;

  let score = 1000;
  if (municipality.includes(query)) score += 900;
  if (name.includes(query)) score += 700;
  if (keywords.includes(query)) score += 500;
  if (iata.includes(query)) score += 400;
  if (region === query || country === query) score += 300;
  return score + airportTypeRank[airport.type] * 10;
}

function findNearbyAirports(airports: AirportRecord[], centers: Array<{ lat: number; lon: number }>, directCodes: Set<string>) {
  const results = new Map<string, AirportResult & { distanceKm: number; typeRank: number }>();

  for (const airport of airports) {
    if (directCodes.has(airport.iata_code)) continue;

    const typeRank = airportTypeRank[airport.type] || 0;
    let nearestDistance = Infinity;
    for (const center of centers) {
      const distance = haversineKm(center.lat, center.lon, airport.latitude, airport.longitude);
      if (distance < nearestDistance) nearestDistance = distance;
    }

    if (nearestDistance > NEARBY_RADIUS_KM) continue;

    const result = toAirportResult(airport, 0);
    results.set(airport.iata_code, {
      ...result,
      distanceKm: nearestDistance,
      typeRank,
      weight: 1000 + typeRank * 10 - nearestDistance,
    });
  }

  return Array.from(results.values())
    .sort((a, b) => b.typeRank - a.typeRank || a.distanceKm - b.distanceKm)
    .map(({ distanceKm: _distanceKm, typeRank: _typeRank, ...airport }) => airport);
}

function toAirportResult(airport: AirportRecord, searchScoreValue: number): AirportResult {
  const stateCode = airport.iso_country === 'US' && airport.iso_region.startsWith('US-')
    ? airport.iso_region.slice(3)
    : undefined;
  const state = stateCode ? usStates[stateCode] || stateCode : undefined;
  const countryName = countryNameFromCode(airport.iso_country);
  const city = airport.municipality || airport.name;
  const location = state && countryName
    ? `${city}, ${state}, ${countryName}`
    : countryName
      ? `${city}, ${countryName}`
      : city;

  return {
    iata_code: airport.iata_code,
    name: airport.name,
    municipality: location,
    iso_country: airport.iso_country,
    country_name: countryName,
    state_code: stateCode,
    latitude: airport.latitude,
    longitude: airport.longitude,
    weight: searchScoreValue + airportTypeRank[airport.type] * 10,
  };
}

function normalize(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function countryNameFromCode(code: string) {
  if (!code) return '';
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) || code;
  } catch {
    return code;
  }
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const earthRadiusKm = 6371;
  const dLat = degreesToRadians(lat2 - lat1);
  const dLon = degreesToRadians(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(degreesToRadians(lat1)) * Math.cos(degreesToRadians(lat2)) * Math.sin(dLon / 2) ** 2;
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function degreesToRadians(value: number) {
  return value * (Math.PI / 180);
}

