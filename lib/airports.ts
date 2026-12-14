// Shared airport database — scheduled-service airports from OurAirports,
// bundled as a slim snapshot (lib/airport-data.json, generated Dec 14, 2026)
// instead of fetching and parsing the full 12.8 MB OurAirports CSV at
// runtime. That fetch+parse ran on every cold serverless instance and made
// the From/Destination airport search take seconds to return its first
// results. The snapshot holds the same 4,009 records the old filter kept
// (large/medium/small airports with an IATA code and scheduled service).
// Refresh it by re-running the filter over a fresh airports.csv download.
//
// Tuple layout: [iata, name, municipality, iso_country, iso_region, type,
// latitude, longitude, keywords, icao]

import airportData from './airport-data.json';

export type AirportRecord = {
  type: string;
  name: string;
  latitude: number;
  longitude: number;
  iso_country: string;
  iso_region: string;
  municipality: string;
  scheduled_service: string;
  icao_code: string;
  iata_code: string;
  keywords: string;
  // Precomputed normalized search fields, built once at module load so a
  // search request never re-normalizes thousands of records per keystroke.
  search: {
    iata: string;
    name: string;
    municipality: string;
    region: string;
    keywords: string;
    country: string;
    searchable: string;
  };
};

const airportTypeRank: Record<string, number> = {
  large_airport: 3,
  medium_airport: 2,
  small_airport: 1,
};

type AirportTuple = [string, string, string, string, string, string, number, number, string, string];

function normalizeQuery(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

const AIRPORTS: AirportRecord[] = (airportData as AirportTuple[]).map(
  ([iata, name, municipality, isoCountry, isoRegion, type, latitude, longitude, keywords, icao]) => {
    const search = {
      iata: normalizeQuery(iata),
      name: normalizeQuery(name),
      municipality: normalizeQuery(municipality),
      region: normalizeQuery(isoRegion.replace(`${isoCountry}-`, '')),
      keywords: normalizeQuery(keywords),
      country: normalizeQuery(isoCountry),
      searchable: '',
    };
    search.searchable = `${search.name} ${search.municipality} ${search.iata} ${search.region} ${search.country} ${search.keywords}`;
    return {
      type,
      name,
      latitude,
      longitude,
      iso_country: isoCountry,
      iso_region: isoRegion,
      municipality,
      scheduled_service: 'yes',
      icao_code: icao,
      iata_code: iata,
      keywords,
      search,
    };
  },
);

const AIRPORTS_BY_CODE = new Map(AIRPORTS.map((airport) => [airport.iata_code, airport]));

export async function loadAirports(): Promise<AirportRecord[]> {
  return AIRPORTS;
}

export async function findAirportByCode(code: string): Promise<AirportRecord | null> {
  const iata = code.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(iata)) return null;
  return AIRPORTS_BY_CODE.get(iata) ?? null;
}

export type AirportQueryMatch = { airport: AirportRecord; score: number };

// Same scoring the /api/airports search uses, so the lounges page resolves
// a city or airport name the same way the rest of the site does. Exact
// IATA code wins, then exact city (municipality), then exact airport name,
// then prefix matches, then all-tokens-match with a type-rank bonus.
export function airportSearchScore(airport: AirportRecord, query: string, tokens: string[]) {
  const { iata, name, municipality, region, keywords, country, searchable } = airport.search;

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

export { normalizeQuery as normalizeAirportQuery };

export async function findAirportsByQuery(rawQuery: string, limit = 5): Promise<AirportQueryMatch[]> {
  const query = normalizeQuery(rawQuery);
  if (query.length < 2) return [];
  const tokens = query.split(' ').filter(Boolean);
  return AIRPORTS
    .map((airport) => ({ airport, score: airportSearchScore(airport, query, tokens) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
