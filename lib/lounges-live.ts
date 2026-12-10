import { getDb, ensureSchema } from '@/lib/db';

// Live lounge lookup for airports with no stored records, using Priority
// Pass's own directory. Two unauthenticated requests, no key, no account:
// a JSON search API resolves the IATA code to PP's airport page, then the
// airport page's server-rendered payload carries the lounge list. Results
// are stored in airport_lounges so the next search for the airport is
// instant. Any failure returns null and the caller keeps the empty state —
// never a fabricated list.
//
// Verified against live PP responses on 2026-12-10. Only items with
// outletCategory "LOUNGE" are kept: the same payload also lists REST
// (Minute Suites), UNWIND (Gameway) and REFRESH (spa) outlets, which are
// not lounges.

const PP_BASE = 'https://www.prioritypass.com';

export type LiveLoungeRow = {
  id: string;
  name: string;
  terminal: string | null;
  location: string | null;
  airside: boolean | null;
  access_methods: string[];
  membership_required: boolean | null;
  day_pass_price: string | null;
  hourly_price: string | null;
  max_stay: string | null;
  amenities: string[];
  guest_policy: string | null;
  hours: string | null;
  source_name: string | null;
  source_url: string | null;
  last_verified_at: string | null;
};

async function fetchText(url: string, timeoutMs: number): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'TripSignal/1.0 (lounge lookup)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

type SearchMatch = { url?: string; locationType?: string };

export async function lookupAndStoreLiveLounges(airport: string): Promise<LiveLoungeRow[] | null> {
  try {
    const searchText = await fetchText(
      `${PP_BASE}/api/inventoryloungesearchNpd?term=${airport}&locale=en-GB`,
      6000,
    );
    const matches = JSON.parse(searchText) as SearchMatch[];
    const airportMatch =
      matches.find((m) => m.locationType === 'AIRPORT' && typeof m.url === 'string') ||
      matches.find((m) => typeof m.url === 'string' && m.url.startsWith('/lounges/'));
    if (!airportMatch?.url) return null;

    const pageHtml = await fetchText(`${PP_BASE}/en-GB${airportMatch.url}`, 8000);
    // The lounge list lives in Next.js RSC payload chunks, double-escaped.
    // Unescaping \" back to " turns the items into plain JSON text.
    const unescaped = pageHtml.replace(/\\"/g, '"');
    const itemPattern =
      /"name":"([^"]+)","terminalName":"([^"]*)","loungeImg":"[^"]*","openHours":"([^"]*)","tags":\[[^\]]*\],"slug":"([^"]+)","isPreBookAvailable":(?:true|false),"loungeCode":"([^"]+)","outletCategory":"LOUNGE"/g;
    const seen = new Set<string>();
    const rows: LiveLoungeRow[] = [];
    for (const m of unescaped.matchAll(itemPattern)) {
      const [, name, terminal, openHours, slug, code] = m;
      if (seen.has(code)) continue;
      seen.add(code);
      rows.push({
        id: code,
        name,
        terminal: terminal || null,
        location: null,
        airside: null,
        access_methods: ['Priority Pass'],
        membership_required: true,
        day_pass_price: null,
        hourly_price: null,
        max_stay: null,
        amenities: [],
        guest_policy: null,
        hours: openHours ? `Daily ${openHours}` : null,
        source_name: 'Priority Pass',
        source_url: `${PP_BASE}/en-GB${airportMatch.url}/${slug}`,
        last_verified_at: new Date().toISOString(),
      });
    }
    if (!rows.length) return null;

    // Store for next time. A store failure must not lose the result.
    try {
      await ensureSchema();
      const db = getDb();
      const client = await db.connect();
      try {
        await client.query('BEGIN');
        await client.query('delete from airport_lounges where airport = $1', [airport]);
        for (const row of rows) {
          await client.query(
            `insert into airport_lounges
               (airport, name, terminal, location, airside, access_methods, membership_required,
                day_pass_price, hourly_price, max_stay, amenities, guest_policy, hours,
                source_name, source_url, last_verified_at)
             values ($1, $2, $3, $4, $5, $6::jsonb, $7, $8, $9, $10, $11::jsonb, $12, $13, $14, $15, $16)`,
            [
              airport,
              row.name,
              row.terminal,
              row.location,
              row.airside,
              JSON.stringify(row.access_methods),
              row.membership_required,
              row.day_pass_price,
              row.hourly_price,
              row.max_stay,
              JSON.stringify(row.amenities),
              row.guest_policy,
              row.hours,
              row.source_name,
              row.source_url,
              row.last_verified_at,
            ],
          );
        }
        await client.query('COMMIT');
      } catch (error) {
        try {
          await client.query('ROLLBACK');
        } catch {}
        throw error;
      } finally {
        client.release();
      }
    } catch {}

    return rows;
  } catch {
    return null;
  }
}
