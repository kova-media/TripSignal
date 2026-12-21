import { getDb, ensureSchema } from '@/lib/db';

export type Deal = {
  origin: string;
  destination: string;
  destinationMode: string | null;
  cabin: string | null;
  tripType: string | null;
  latestPrice: number;
  previousPrice: number;
  dropPercent: number;
  observedAt: string;
  // Travel dates of the fare (YYYY-MM-DD). Latest and previous share the
  // same dates — the deal partition is per route + dates — so the cards
  // can show when you'd actually fly.
  departureDate: string | null;
  returnDate: string | null;
  // True when this price is the cheapest the route (origin → destination,
  // same cabin + trip type) has been in the last 30 days, on at least
  // 3 observations — so a single sighting can't claim the badge.
  lowest30d: boolean;
  // From the stored offer of the latest sighting, when it holds them.
  airlines?: string | null;
  stops?: number | null;
};

// Public deal surfaces never show a fare whose departure has passed
// (Dec 17, 2026 roast: the map showed ATL-MIA flying Dec 14-21 on
// Dec 17). Sightings with no departure date stay eligible; everything
// dated must be bookable, i.e. departing today or later.
export const FUTURE_DEPARTURE = `(departure_date is null or departure_date >= current_date)`;
export const OFFER_AIRLINES = (alias: string) => `(select string_agg(distinct s->>'marketingCarrier', ' + ') from jsonb_array_elements(coalesce(${alias}.offer->'segments', '[]'::jsonb)) s where coalesce(s->>'marketingCarrier','') not in ('', 'Unknown airline'))`;
export const OFFER_STOPS = (alias: string) => `case when ${alias}.offer->>'stops' ~ '^[0-9]+$' then (${alias}.offer->>'stops')::int end`;


function routeKey(d: { origin: string; destinationMode: string | null; destination: string; tripType: string | null; cabin: string | null }) {
  return [d.origin, d.destinationMode ?? '', d.destination, d.tripType ?? '', d.cabin ?? ''].join('|');
}

// Cheapest observed fare per route over the last 30 days, with how many
// observations back it — the "lowest in 30 days" badge on deal cards.
async function getLowest30dByRoute(): Promise<Map<string, { min: number; count: number }>> {
  const result = await getDb().query<{ origin: string; destinationMode: string | null; destination: string; tripType: string | null; cabin: string | null; min: number; count: number }>(`
    select origin, destination_mode as "destinationMode", destination, trip_type as "tripType", cabin,
           min(price)::float as min, count(*)::int as count
    from fare_observations
    where origin is not null and destination is not null
      and observed_at > now() - interval '30 days'
    group by origin, destination_mode, destination, trip_type, cabin
  `);
  const map = new Map<string, { min: number; count: number }>();
  for (const row of result.rows) map.set(routeKey(row), { min: row.min, count: row.count });
  return map;
}

function withLowest30d(deals: Deal[], lowest: Map<string, { min: number; count: number }>): Deal[] {
  return deals.map((deal) => {
    const low = lowest.get(routeKey(deal));
    return { ...deal, lowest30d: !!low && low.count >= 3 && deal.latestPrice <= low.min };
  });
}

function dealsSql() {
  // Seed observations (alert_id IS NULL) partition by route only, not by
  // travel dates (batch 100, Dec 16, 2026). A seed check records the
  // cheapest fare in a 60-day window, so its dates drift every check;
  // requiring the exact same dates twice meant non-MCI origins (rechecked
  // every sixth day under the credit trim) essentially never registered a
  // drop, and /deals showed MCI only. For seeds the honest signal is "the
  // cheapest fare we spotted on this route fell" — the card shows the
  // latest fare's dates. User-watch observations keep the same-dates
  // partition: that trip, cheaper.
  return `
  with base as (
    select id, origin, destination_mode, destination, trip_type, cabin,
           departure_date, return_date, destination_airport,
           price::float as price, observed_at, offer,
           case when alert_id is null
             then origin || '|' || coalesce(destination_mode, '') || '|' || destination
                  || '|' || coalesce(trip_type, '') || '|' || coalesce(cabin, '') || '|seed'
             else origin || '|' || coalesce(destination_mode, '') || '|' || destination
                  || '|' || coalesce(trip_type, '') || '|' || coalesce(cabin, '')
                  || '|' || coalesce(departure_date::text, '')
                  || '|' || coalesce(return_date::text, '')
                  || '|' || coalesce(destination_airport, '')
           end as pkey
    from fare_observations
    where origin is not null and destination is not null
      and ($1::text is null or origin = $1)
      and ($2::text is null or cabin = $2)
  ),
  ranked as (
    select *, row_number() over (
             partition by pkey
             order by observed_at desc, id desc
           ) as rn
    from base
  ),
  latest as (select * from ranked where rn = 1 and observed_at > now() - ($3::int * interval '1 day') and (departure_date is null or departure_date >= current_date)),
  -- Previous sighting may be up to 30 days old even in the 7-day view:
  -- the drop is fresh when the latest sighting is, and extra-origin seeds
  -- only recheck every sixth day, so their baseline is routinely >7 days.
  previous as (select * from ranked where rn = 2 and observed_at > now() - interval '30 days'),
  joined as (
    select l.origin,
           l.destination_mode as "destinationMode",
           l.destination,
           l.trip_type as "tripType",
           l.cabin,
           l.price as "latestPrice",
           p.price as "previousPrice",
           round((((p.price - l.price) / nullif(p.price, 0)) * 100)::numeric, 1)::float as "dropPercent",
           l.observed_at as "observedAt",
           l.departure_date::text as "departureDate",
           l.return_date::text as "returnDate",
           ${OFFER_AIRLINES('l')} as airlines,
           ${OFFER_STOPS('l')} as stops
    from latest l
    join previous p on p.pkey = l.pkey
    where p.price > l.price and p.price > 0
      and (((p.price - l.price) / nullif(p.price, 0)) * 100 >= 3 or (p.price - l.price) >= 25)
  ),
  deduped as (
    select distinct on (origin, "destinationMode", destination, "tripType", cabin) *
    from joined
    order by origin, "destinationMode", destination, "tripType", cabin, "dropPercent" desc
  )
  select * from deduped
  order by "dropPercent" desc
  limit $4
`;
}

const DEALS_SQL = dealsSql();

// Homepage hero pick. "Today" is the America/Chicago calendar day, the
// same day boundary the analytics and deals digest already use. The
// biggest percentage drop recorded today wins; when nothing qualifying
// was recorded today, the most recent qualifying drop is returned with
// isToday false so the card can date it instead of calling it today's.
// Pure function over already-collected deals — no fare search runs here.
export function pickDealOfTheDay(deals: Deal[], now: Date = new Date()): { deal: Deal; isToday: boolean } | null {
  if (!deals.length) return null;
  const dayFmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' });
  const today = dayFmt.format(now);
  const todays = deals.filter((deal) => dayFmt.format(new Date(deal.observedAt)) === today);
  if (todays.length) {
    const deal = [...todays].sort((a, b) => b.dropPercent - a.dropPercent || +new Date(b.observedAt) - +new Date(a.observedAt))[0];
    return { deal, isToday: true };
  }
  const deal = [...deals].sort((a, b) => +new Date(b.observedAt) - +new Date(a.observedAt) || b.dropPercent - a.dropPercent)[0];
  return { deal, isToday: false };
}

// Same qualifying rules and 30-day window as getRecentDeals, but every
// deduped drop is returned so today's biggest and the most recent are
// both in the set even when older drops are larger. Reads stored
// observations only; spends no fare search credits.
export async function getDealOfTheDay(): Promise<{ deal: Deal; isToday: boolean } | null> {
  await ensureSchema();
  const result = await getDb().query<Deal>(DEALS_SQL, [null, null, 30, 10000]);
  return pickDealOfTheDay(result.rows.map((row) => ({ ...row, lowest30d: false })));
}

export async function getDeals(filters?: { origin?: string; cabin?: string }): Promise<Deal[]> {
  await ensureSchema();
  const [result, lowest] = await Promise.all([
    getDb().query<Deal>(DEALS_SQL, [filters?.origin ?? null, filters?.cabin ?? null, 7, 10]),
    getLowest30dByRoute(),
  ]);
  return withLowest30d(result.rows, lowest);
}

// Latest drops seen in the last 30 days, shown only when nothing dropped
// in the last 7 — so the page has something real instead of an empty state.
export async function getRecentDeals(filters?: { origin?: string; cabin?: string }): Promise<Deal[]> {
  await ensureSchema();
  const [result, lowest] = await Promise.all([
    getDb().query<Deal>(DEALS_SQL, [filters?.origin ?? null, filters?.cabin ?? null, 30, 10]),
    getLowest30dByRoute(),
  ]);
  return withLowest30d(result.rows, lowest);
}

// Origins with a deal in the last 30 days, plus origins with any recent
// observation in the last 30 days — so the filter list never shows stale
// origins from trips long since gone quiet.
export async function getDealOrigins(): Promise<string[]> {
  await ensureSchema();
  const [deals, recent] = await Promise.all([
    getRecentDeals(),
    getDb().query<{ origin: string }>(`select distinct origin from fare_observations where origin is not null and observed_at > now() - interval '30 days' order by origin asc`),
  ]);
  const origins = new Set<string>([...deals.map((deal) => deal.origin), ...recent.rows.map((row) => row.origin)]);
  return [...origins].sort();
}

// Deal Map: more pins than the deals list, same honest drop rule.
export async function getDealMapDeals(origin?: string): Promise<{ deals: Deal[]; windowDays: 7 | 30 }> {
  await ensureSchema();
  const [week, lowest] = await Promise.all([
    getDb().query<Deal>(DEALS_SQL, [origin ?? null, null, 7, 60]),
    getLowest30dByRoute(),
  ]);
  if (week.rows.length) return { deals: withLowest30d(week.rows, lowest), windowDays: 7 };
  const month = await getDb().query<Deal>(DEALS_SQL, [origin ?? null, null, 30, 60]);
  return { deals: withLowest30d(month.rows, lowest), windowDays: 30 };
}

// Deal Map fallback: cheapest latest observed fare per destination for an
// origin (last 30 days), so an origin with no qualifying drop still shows
// real sightings instead of an empty map. dropPercent 0 marks "not a drop".
export async function getCheapestObserved(origin: string): Promise<Deal[]> {
  await ensureSchema();
  const result = await getDb().query<Deal>(`
    with latest as (
      select distinct on (destination) origin, destination_mode, destination, trip_type, cabin,
             departure_date, return_date, price::float as price, observed_at, offer
      from fare_observations
      where origin = $1 and destination is not null and destination_mode = 'airport'
        and (cabin = 'economy' or cabin is null)
        and observed_at > now() - interval '30 days'
        and (departure_date is null or departure_date >= current_date)
      order by destination, observed_at desc, id desc
    )
    select origin, destination_mode as "destinationMode", destination,
           trip_type as "tripType", cabin, price as "latestPrice",
           price as "previousPrice", 0::float as "dropPercent",
           observed_at as "observedAt", departure_date::text as "departureDate",
           return_date::text as "returnDate",
           ${OFFER_AIRLINES('latest')} as airlines,
           ${OFFER_STOPS('latest')} as stops
    from latest order by price asc limit 12
  `, [origin]);
  return result.rows.map((r) => ({ ...r, lowest30d: false }));
}
