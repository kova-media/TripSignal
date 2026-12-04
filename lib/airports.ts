// Shared airport database — the OurAirports CSV the site's airport search
// already uses. Extracted from app/api/airports/route.ts so the weather
// lookup (and anything else server-side) can resolve an IATA code to a
// city + coordinates without duplicating the CSV parse.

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
};

const OUR_AIRPORTS_URL = 'https://davidmegginson.github.io/ourairports-data/airports.csv';
const AIRPORT_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

const airportTypeRank: Record<string, number> = {
  large_airport: 3,
  medium_airport: 2,
  small_airport: 1,
};

let airportDataPromise: Promise<AirportRecord[]> | null = null;
let airportDataLoadedAt = 0;

export async function loadAirports() {
  const now = Date.now();
  if (airportDataPromise && now - airportDataLoadedAt < AIRPORT_CACHE_TTL_MS) return airportDataPromise;

  airportDataLoadedAt = now;
  airportDataPromise = fetch(OUR_AIRPORTS_URL, {
    headers: { Accept: 'text/csv' },
    next: { revalidate: 86400 },
  })
    .then(async (response) => {
      if (!response.ok) throw new Error(`Airport database returned ${response.status}`);
      return parseAirports(await response.text());
    })
    .catch((error) => {
      airportDataPromise = null;
      airportDataLoadedAt = 0;
      throw error;
    });

  return airportDataPromise;
}

export async function findAirportByCode(code: string): Promise<AirportRecord | null> {
  const iata = code.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(iata)) return null;
  const airports = await loadAirports();
  return airports.find((airport) => airport.iata_code === iata) ?? null;
}

function parseAirports(csv: string): AirportRecord[] {
  const rows = parseCsv(csv);
  if (rows.length < 2) return [];

  const headers = rows[0];
  const index = new Map(headers.map((header, position) => [header, position]));
  const get = (row: string[], key: string) => row[index.get(key) ?? -1] || '';

  const airports: AirportRecord[] = [];
  for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
    const row = rows[rowIndex];
    const type = get(row, 'type');
    const iata = get(row, 'iata_code').trim().toUpperCase();
    const scheduled = get(row, 'scheduled_service').toLowerCase();
    const latitude = Number(get(row, 'latitude_deg'));
    const longitude = Number(get(row, 'longitude_deg'));

    if (!airportTypeRank[type] || !iata || scheduled !== 'yes' || !Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;

    airports.push({
      type,
      name: get(row, 'name'),
      latitude,
      longitude,
      iso_country: get(row, 'iso_country').trim().toUpperCase(),
      iso_region: get(row, 'iso_region').trim().toUpperCase(),
      municipality: get(row, 'municipality'),
      scheduled_service: scheduled,
      icao_code: get(row, 'icao_code').trim().toUpperCase(),
      iata_code: iata,
      keywords: get(row, 'keywords'),
    });
  }

  return airports;
}

function parseCsv(csv: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;

  for (let i = 0; i < csv.length; i += 1) {
    const char = csv[i];
    const next = csv[i + 1];

    if (char === '"') {
      if (quoted && next === '"') {
        field += '"';
        i += 1;
      } else {
        quoted = !quoted;
      }
    } else if (char === ',' && !quoted) {
      row.push(field);
      field = '';
    } else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && next === '\n') i += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += char;
    }
  }

  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}
