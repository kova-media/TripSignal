import { NextResponse } from 'next/server';
import { getDb, ensureSchema } from '@/lib/db';
import { requireAdmin, isAdminError } from '@/lib/admin';
import {
  FIRST_PARTY_START,
  VERCEL_DAILY_BY_DATE,
  VERCEL_SNAPSHOT,
  VERCEL_SNAPSHOT_NOTE,
} from '@/lib/analytics-history';
import type {
  AnalyticsRange,
  AnalyticsResponse,
  FirstPartyTotals,
  LiveSnapshot,
  PanelRow,
  SeriesPoint,
} from '@/lib/analytics-types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Admin analytics query API (Dec 19, 2026).
//
// Two traffic sources, never blended into one identity:
//   * Before Dec 19, 2026: Vercel Web Analytics aggregates baked into
//     lib/analytics-history.ts (UTC days, complete days only, so Dec 19
//     can't double-count).
//   * From Dec 19 on: our own analytics_events (America/Chicago days).
// Panels, totals, live visitors and the funnel are first-party only,
// because Vercel never gave us per-event data to slice. Watches, signups,
// signals and affiliate clicks come from the real tables and cover the
// site's whole history.
//
// analytics_events arrives through ensureSchema(), so this route calls it
// first and still checks whether the table exists. If it doesn't (Part A's
// migration hasn't landed in this database yet), the route returns the
// Vercel history and the real-table numbers with firstPartyTableExists
// false, instead of a 500.

const TZ = 'America/Chicago';
const RANGES: AnalyticsRange[] = ['24h', '7d', '30d', '90d'];

// Referrer host to search engine. Vercel's snapshot already showed
// google.com and m.baidu.com in the wild, plus the Android Google app's
// package name, which is a search visit even though it isn't a hostname.
const SEARCH_ENGINE = `case
  when referrer_host ~* '(^|\\.)google\\.' or referrer_host ilike '%googlequicksearchbox%' then 'Google'
  when referrer_host ~* '(^|\\.)bing\\.com$' then 'Bing'
  when referrer_host ~* '(^|\\.)duckduckgo\\.com$' then 'DuckDuckGo'
  when referrer_host ~* 'search\\.yahoo\\.' then 'Yahoo'
  when referrer_host ~* '(^|\\.)brave\\.com$' then 'Brave Search'
  when referrer_host ~* '(^|\\.)baidu\\.com$' then 'Baidu'
  when referrer_host ~* '(^|\\.)yandex\\.' then 'Yandex'
  when referrer_host ~* '(^|\\.)ecosia\\.org$' then 'Ecosia'
  when referrer_host ~* '(^|\\.)startpage\\.com$' then 'Startpage'
  when referrer_host ~* '(^|\\.)kagi\\.com$' then 'Kagi'
  else null end`;

/* ------------------------------------------------------------------ dates */

function partsInChicago(date: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return { year: get('year'), month: get('month'), day: get('day'), hour: get('hour') % 24, minute: get('minute'), second: get('second') };
}

const pad = (n: number) => String(n).padStart(2, '0');
const dateKey = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;

function todayInChicago(now = new Date()) {
  const p = partsInChicago(now);
  return dateKey(p.year, p.month, p.day);
}

function addDays(key: string, days: number) {
  const [y, m, d] = key.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + days, 12));
  return dateKey(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
}

/** The instant a Chicago wall-clock time occurs, DST included. */
function chicagoInstant(key: string, hour = 0) {
  const [y, m, d] = key.split('-').map(Number);
  let guess = Date.UTC(y, m - 1, d, hour);
  for (let i = 0; i < 3; i += 1) {
    const p = partsInChicago(new Date(guess));
    const seen = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const wanted = Date.UTC(y, m - 1, d, hour);
    if (seen === wanted) break;
    guess += wanted - seen;
  }
  return new Date(guess);
}

function prettyDay(key: string) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  });
}

type Window = {
  start: Date; end: Date; previousStart: Date; previousEnd: Date;
  /** Chicago calendar days in the window, empty for 24h. */
  days: string[]; previousDays: string[];
  /** "YYYY-MM-DD HH:00" Chicago hour buckets, 24h only. */
  hours: string[]; previousHours: string[];
  label: string; previousLabel: string;
};

function buildWindow(range: AnalyticsRange, now: Date): Window {
  if (range === '24h') {
    // 24 Chicago hour buckets ending with the hour we're in, rather than a
    // rolling 24h cut mid-hour. Bars stay whole hours and the last one is
    // labeled partial.
    const p = partsInChicago(now);
    const today = dateKey(p.year, p.month, p.day);
    const bucket = (offset: number) => {
      const total = p.hour + offset;
      const day = addDays(today, Math.floor(total / 24));
      return `${day} ${pad(((total % 24) + 24) % 24)}:00`;
    };
    const hours = Array.from({ length: 24 }, (_, i) => bucket(i - 23));
    const previousHours = Array.from({ length: 24 }, (_, i) => bucket(i - 47));
    const start = chicagoInstant(hours[0].slice(0, 10), Number(hours[0].slice(11, 13)));
    const previousStart = chicagoInstant(previousHours[0].slice(0, 10), Number(previousHours[0].slice(11, 13)));
    const fmt = (d: Date) => d.toLocaleString('en-US', { timeZone: TZ, month: 'short', day: 'numeric', hour: 'numeric', timeZoneName: 'short' });
    return {
      start, end: now, previousStart, previousEnd: start,
      days: [], previousDays: [], hours, previousHours,
      label: `${fmt(start)} – now`, previousLabel: `${fmt(previousStart)} – ${fmt(start)}`,
    };
  }
  const count = range === '7d' ? 7 : range === '30d' ? 30 : 90;
  const today = todayInChicago(now);
  const first = addDays(today, -(count - 1));
  const previousFirst = addDays(first, -count);
  const days = Array.from({ length: count }, (_, i) => addDays(first, i));
  const previousDays = Array.from({ length: count }, (_, i) => addDays(previousFirst, i));
  return {
    start: chicagoInstant(first), end: now,
    previousStart: chicagoInstant(previousFirst), previousEnd: chicagoInstant(first),
    days, previousDays, hours: [], previousHours: [],
    label: `${prettyDay(first)} – ${prettyDay(today)} (Central, today partial)`,
    previousLabel: `${prettyDay(previousFirst)} – ${prettyDay(addDays(first, -1))}`,
  };
}

/* ------------------------------------------------------------------ series */

type Bucket = { visitors: number; pageviews: number };

function mergeDays(days: string[], firstParty: Map<string, Bucket>, today: string, tableExists: boolean): SeriesPoint[] {
  return days.map((day) => {
    if (day >= FIRST_PARTY_START) {
      // No table yet means those days weren't measured either, not zero.
      if (!tableExists) return { t: day, visitors: null, pageviews: null, source: 'none' as const, partial: false };
      const row = firstParty.get(day);
      return {
        t: day, visitors: row?.visitors ?? 0, pageviews: row?.pageviews ?? 0,
        source: 'first-party' as const, partial: day === today,
      };
    }
    const vercel = VERCEL_DAILY_BY_DATE.get(day);
    if (vercel) {
      return { t: day, visitors: vercel.visitors, pageviews: vercel.pageviews, source: 'vercel' as const, partial: false };
    }
    // Before Vercel's 31-day window there's no traffic record at all.
    // Null, not zero: the chart leaves a gap instead of claiming nobody came.
    return { t: day, visitors: null, pageviews: null, source: 'none' as const, partial: false };
  });
}

function chartTotals(series: SeriesPoint[]) {
  const withData = series.filter((p) => p.pageviews !== null);
  return {
    pageviews: withData.reduce((sum, p) => sum + (p.pageviews ?? 0), 0),
    visitorDays: withData.reduce((sum, p) => sum + (p.visitors ?? 0), 0),
    daysWithData: withData.length,
    days: series.length,
  };
}

/* ----------------------------------------------------------------- queries */

type Db = ReturnType<typeof getDb>;

const EMPTY_TOTALS: FirstPartyTotals & Record<string, number> = {
  visitors: 0, pageviews: 0, sessions: 0, pagesPerSession: null as unknown as number,
  singlePageSessionsPct: null as unknown as number, newVisitors: 0, returningVisitors: 0,
  watchCreated: 0, watchVerified: 0, signupEvents: 0, checkoutStarted: 0,
  proPurchased: 0, toolUse: 0, guideFilter: 0,
  watchCreatedVisitors: 0, watchVerifiedVisitors: 0, signupVisitors: 0,
  checkoutVisitors: 0, proVisitors: 0,
};

async function firstPartyTotals(db: Db, start: Date, end: Date) {
  const result = await db.query<Record<string, string | number | null>>(
    `with ev as (
       select * from analytics_events where created_at >= $1 and created_at < $2
     ), pv as (
       select * from ev where event_type = 'pageview'
     ), sess as (
       select session_id, count(*) as n from pv where session_id is not null group by session_id
     ), vis as (
       select distinct visitor_hash from pv where visitor_hash is not null
     )
     select
       (select count(*) from vis)::int as visitors,
       (select count(*) from pv)::int as pageviews,
       (select count(*) from sess)::int as sessions,
       (select count(*) from sess where n = 1)::int as single_sessions,
       (select count(*) from pv where session_id is not null)::int as sessioned_pageviews,
       (select count(*) from vis v where exists (
          select 1 from analytics_events e
          where e.visitor_hash = v.visitor_hash and e.event_type = 'pageview' and e.created_at < $1
        ))::int as returning_visitors,
       count(*) filter (where event_type = 'watch_created')::int as watch_created,
       count(*) filter (where event_type = 'watch_verified')::int as watch_verified,
       count(*) filter (where event_type = 'signup')::int as signup_events,
       count(*) filter (where event_type = 'checkout_started')::int as checkout_started,
       count(*) filter (where event_type = 'pro_purchased')::int as pro_purchased,
       count(*) filter (where event_type = 'tool_use')::int as tool_use,
       count(*) filter (where event_type = 'guide_filter')::int as guide_filter,
       count(distinct visitor_hash) filter (where event_type = 'watch_created')::int as watch_created_visitors,
       count(distinct visitor_hash) filter (where event_type = 'watch_verified')::int as watch_verified_visitors,
       count(distinct visitor_hash) filter (where event_type = 'signup')::int as signup_visitors,
       count(distinct visitor_hash) filter (where event_type = 'checkout_started')::int as checkout_visitors,
       count(distinct visitor_hash) filter (where event_type = 'pro_purchased')::int as pro_visitors
     from ev`,
    [start.toISOString(), end.toISOString()],
  );
  const r = result.rows[0] ?? {};
  const n = (key: string) => Number(r[key] ?? 0);
  const sessions = n('sessions');
  return {
    visitors: n('visitors'),
    pageviews: n('pageviews'),
    sessions,
    pagesPerSession: sessions ? Math.round((n('sessioned_pageviews') / sessions) * 100) / 100 : null,
    singlePageSessionsPct: sessions ? Math.round((n('single_sessions') / sessions) * 1000) / 10 : null,
    newVisitors: n('visitors') - n('returning_visitors'),
    returningVisitors: n('returning_visitors'),
    watchCreated: n('watch_created'),
    watchVerified: n('watch_verified'),
    signupEvents: n('signup_events'),
    checkoutStarted: n('checkout_started'),
    proPurchased: n('pro_purchased'),
    toolUse: n('tool_use'),
    guideFilter: n('guide_filter'),
    watchCreatedVisitors: n('watch_created_visitors'),
    watchVerifiedVisitors: n('watch_verified_visitors'),
    signupVisitors: n('signup_visitors'),
    checkoutVisitors: n('checkout_visitors'),
    proVisitors: n('pro_visitors'),
  };
}

/** Every first-party panel in one round trip, tagged by panel name. */
async function firstPartyPanels(db: Db, start: Date, end: Date) {
  const panel = (
    name: string, label: string, detail: string, where: string, limit: number,
    groupBy = '2, 3', search = `count(*) filter (where (${SEARCH_ENGINE}) is not null)::int`,
    from = 'analytics_events',
  ) => `
    select * from (
      select '${name}' as panel, ${label} as label, ${detail} as detail,
             count(*)::int as count, count(distinct visitor_hash)::int as visitors,
             ${search} as search
      from ${from}
      where created_at >= $1 and created_at < $2 and ${where}
      group by ${groupBy}
      order by count desc, label asc
      limit ${limit}
    ) ${name.replace(/[^a-z]/gi, '_')}`;
  const pv = `event_type = 'pageview'`;
  const sql = [
    panel('topPages', `coalesce(nullif(path, ''), '(no path)')`, 'null::text', pv, 15),
    panel('smallAirportGuides', 'path', 'null::text', `${pv} and path like '/airports/%/guide'`, 15),
    panel('layoverGuides', 'path', 'null::text', `${pv} and path like '/layovers/%'`, 12),
    // Sources count session entries, not pageviews. The beacon sends the
    // referrer only on the landing pageview, so counting pageviews would
    // call every in-app click "direct" and bury Google.
    panel('referrers', `coalesce(nullif(referrer_host, ''), 'Direct (no referrer)')`, 'null::text', 'true', 12, '2, 3', undefined, 'entries'),
    panel('searchEngines', `(${SEARCH_ENGINE})`, 'null::text', `(${SEARCH_ENGINE}) is not null`, 10, '2, 3', undefined, 'entries'),
    panel('countries', `coalesce(nullif(country, ''), 'Unknown')`, 'null::text', pv, 12),
    panel('regions', `coalesce(nullif(region, ''), 'Unknown')`, 'country', pv, 12),
    panel('cities', `coalesce(nullif(city, ''), 'Unknown')`, `nullif(concat_ws(', ', region, country), '')`, pv, 12),
    panel('devices', `coalesce(nullif(device, ''), 'Unknown')`, 'null::text', pv, 8),
    panel('browsers', `coalesce(nullif(browser, ''), 'Unknown')`, 'null::text', pv, 10),
    panel('os', `coalesce(nullif(os, ''), 'Unknown')`, 'null::text', pv, 10),
    panel('utmSources', 'utm_source', `nullif(concat_ws(' · ', utm_medium, utm_campaign), '')`,
      `nullif(utm_source, '') is not null`, 12, '2, 3', undefined, 'entries'),
    // props shape is Part A's call, so accept the obvious keys and fall
    // back to the page the tool ran on rather than showing "unknown".
    panel('toolUse', `coalesce(props->>'tool', props->>'name', props->>'tool_name', props->>'toolName', path, 'Unknown tool')`,
      'null::text', `event_type = 'tool_use'`, 12, '2, 3', 'null::int'),
    panel('guideFilters', `coalesce(nullif(concat_ws(': ', props->>'filter', props->>'value'), ''), props->>'state', path, 'Guide filter')`,
      'null::text', `event_type = 'guide_filter'`, 12, '2, 3', 'null::int'),
  ].join('\n union all \n');
  const withEntries = `with entries as (
      select distinct on (session_id) *
      from analytics_events
      where event_type = 'pageview' and session_id is not null
        and created_at >= $1::timestamptz - interval '2 days' and created_at < $2
      order by session_id, created_at asc
    ) ${sql}`;
  const result = await db.query<{ panel: string; label: string; detail: string | null; count: number; visitors: number; search: number | null }>(
    withEntries, [start.toISOString(), end.toISOString()],
  );
  const grouped: Record<string, PanelRow[]> = {};
  for (const row of result.rows) {
    (grouped[row.panel] ??= []).push({
      label: row.label, detail: row.detail, count: Number(row.count),
      visitors: Number(row.visitors), search: row.search === null ? null : Number(row.search),
    });
  }
  return grouped;
}

async function guideSummaries(db: Db, start: Date, end: Date) {
  const summary = (prefix: string, pattern: string) => {
    const base = `from analytics_events where created_at >= $1 and created_at < $2 and path like '${pattern}'`;
    const pv = `${base} and event_type = 'pageview'`;
    return `
    (select count(*) ${pv})::int as ${prefix}_pageviews,
    (select count(distinct visitor_hash) ${pv})::int as ${prefix}_visitors,
    (select count(distinct path) ${pv})::int as ${prefix}_distinct,
    (select count(*) ${pv} and (${SEARCH_ENGINE}) is not null)::int as ${prefix}_search,
    (select count(*) ${base} and event_type = 'watch_created')::int as ${prefix}_watches`;
  };
  return db.query<Record<string, number>>(
    `select ${summary('sa', '/airports/%/guide')}, ${summary('lay', '/layovers/%')},
       (select count(*) from analytics_events where created_at >= $1 and created_at < $2
          and event_type = 'pageview' and path = '/airports/small')::int as index_pageviews`,
    [start.toISOString(), end.toISOString()],
  );
}

async function liveSnapshot(db: Db, tableExists: boolean): Promise<LiveSnapshot> {
  const generatedAt = new Date().toISOString();
  if (!tableExists) return { generatedAt, visitorsNow: 0, pages: [], feed: [] };
  const [pages, feed] = await Promise.all([
    db.query<{ path: string; visitors: number }>(
      `with latest as (
         select distinct on (visitor_hash) visitor_hash, coalesce(nullif(path, ''), '(no path)') as path
         from analytics_events
         where created_at >= now() - interval '5 minutes'
           and event_type in ('pageview', 'heartbeat') and visitor_hash is not null
         order by visitor_hash, created_at desc
       )
       select path, count(*)::int as visitors from latest group by path order by visitors desc, path asc`,
    ),
    db.query<Record<string, string | null>>(
      `select created_at::text as at, event_type as type, path, referrer_host as "referrerHost",
              device, browser,
              nullif(concat_ws(', ', city, region, country), '') as place,
              coalesce(props->>'tool', props->>'name', props->>'filter',
                       nullif(concat_ws(' → ', props->>'origin', props->>'destination'), ''),
                       utm_source) as detail
       from analytics_events
       where event_type <> 'heartbeat' and created_at >= ('${FIRST_PARTY_START}'::timestamp at time zone '${TZ}')
       order by created_at desc
       limit 40`,
    ),
  ]);
  return {
    generatedAt,
    visitorsNow: pages.rows.reduce((sum, r) => sum + Number(r.visitors), 0),
    pages: pages.rows.map((r) => ({ path: r.path, visitors: Number(r.visitors) })),
    feed: feed.rows.map((r) => ({
      at: new Date(r.at as string).toISOString(), type: r.type as string, path: r.path,
      referrerHost: r.referrerHost, device: r.device, browser: r.browser,
      place: r.place, detail: r.detail,
    })),
  };
}

/* ------------------------------------------------------------------- route */

export async function GET(request: Request) {
  try {
    await requireAdmin();
    await ensureSchema();
    const db = getDb();
    const params = new URL(request.url).searchParams;
    const range = (RANGES as string[]).includes(params.get('range') ?? '')
      ? (params.get('range') as AnalyticsRange) : '30d';

    const exists = await db.query<{ ok: boolean }>(
      `select to_regclass('public.analytics_events') is not null as ok`,
    );
    const tableExists = Boolean(exists.rows[0]?.ok);

    // The dashboard polls this every 15 seconds for the live number; the
    // full report only reloads when the range changes.
    if (params.get('live') === '1') {
      return NextResponse.json({ live: await liveSnapshot(db, tableExists), firstPartyTableExists: tableExists });
    }

    const now = new Date();
    const win = buildWindow(range, now);
    const today = todayInChicago(now);
    const firstPartyStartInstant = chicagoInstant(FIRST_PARTY_START);
    // A first-party comparison only means something when the whole previous
    // window was being collected. Half a window against a full one would
    // invent growth that never happened.
    const previousIsCollected = win.previousStart >= firstPartyStartInstant;
    // Anything timestamped before Dec 19 isn't collection (a test row, a
    // clock problem), so first-party queries never reach back past it.
    const fpStart = win.start > firstPartyStartInstant ? win.start : firstPartyStartInstant;

    const noRows = Promise.resolve({ rows: [] as never[] });
    const [
      live, buckets, totalsRow, previousTotalsRow, panels, guides,
      business, businessSeries, affiliate, firstEvent,
    ] = await Promise.all([
      liveSnapshot(db, tableExists),
      tableExists
        ? db.query<{ bucket: string; visitors: number; pageviews: number }>(
            range === '24h'
              ? `select to_char(date_trunc('hour', created_at at time zone '${TZ}'), 'YYYY-MM-DD HH24:00') as bucket,
                        count(distinct visitor_hash)::int as visitors, count(*)::int as pageviews
                 from analytics_events
                 where event_type = 'pageview' and created_at >= $1 and created_at < $2
                 group by 1`
              : `select (created_at at time zone '${TZ}')::date::text as bucket,
                        count(distinct visitor_hash)::int as visitors, count(*)::int as pageviews
                 from analytics_events
                 where event_type = 'pageview' and created_at >= $1 and created_at < $2
                 group by 1`,
            [win.previousStart.toISOString(), win.end.toISOString()],
          )
        : noRows,
      tableExists ? firstPartyTotals(db, fpStart, win.end) : Promise.resolve(null),
      tableExists && previousIsCollected
        ? firstPartyTotals(db, win.previousStart, win.previousEnd) : Promise.resolve(null),
      tableExists ? firstPartyPanels(db, fpStart, win.end) : Promise.resolve({} as Record<string, PanelRow[]>),
      tableExists ? guideSummaries(db, fpStart, win.end) : Promise.resolve(null),
      db.query<Record<string, number>>(
        `select
           (select count(*) from alerts where created_at >= $1 and created_at < $2)::int as watches,
           (select count(*) from alerts where created_at >= $3 and created_at < $4)::int as prev_watches,
           (select count(*) from users where created_at >= $1 and created_at < $2)::int as signups,
           (select count(*) from users where created_at >= $3 and created_at < $4)::int as prev_signups,
           (select count(*) from signals where sent_at >= $1 and sent_at < $2)::int as signals,
           (select count(*) from signals where sent_at >= $3 and sent_at < $4)::int as prev_signals,
           (select count(*) from affiliate_clicks where clicked_at >= $1 and clicked_at < $2)::int as clicks,
           (select count(*) from affiliate_clicks where clicked_at >= $3 and clicked_at < $4)::int as prev_clicks,
           (select count(*) from users)::int as all_users,
           (select count(*) from users where plan <> 'free')::int as pro_accounts,
           (select count(*) from alerts)::int as all_watches,
           (select count(*) from alerts where deleted_at is null and active)::int as active_watches,
           (select count(*) from signals)::int as all_signals,
           (select count(*) from affiliate_clicks)::int as all_clicks`,
        [win.start.toISOString(), win.end.toISOString(), win.previousStart.toISOString(), win.previousEnd.toISOString()],
      ),
      db.query<{ kind: string; day: string; n: number }>(
        `select 'watches' as kind, (created_at at time zone '${TZ}')::date::text as day, count(*)::int as n from alerts group by 2
         union all select 'signups', (created_at at time zone '${TZ}')::date::text, count(*)::int from users group by 2
         union all select 'signals', (sent_at at time zone '${TZ}')::date::text, count(*)::int from signals group by 2`,
      ),
      db.query<{ panel: string; label: string; detail: string | null; count: number }>(
        `select * from (
           select 'affiliateVerticals' as panel, vertical as label, null::text as detail, count(*)::int as count
           from affiliate_clicks where clicked_at >= $1 and clicked_at < $2 group by vertical order by count desc limit 10
         ) v
         union all
         select * from (
           select 'affiliateProviders', provider, vertical, count(*)::int
           from affiliate_clicks where clicked_at >= $1 and clicked_at < $2 group by provider, vertical order by count desc limit 12
         ) p`,
        [win.start.toISOString(), win.end.toISOString()],
      ),
      tableExists
        ? db.query<{ at: string | null }>(`select min(created_at)::text as at from analytics_events where created_at >= ('${FIRST_PARTY_START}'::timestamp at time zone '${TZ}')`)
        : Promise.resolve({ rows: [{ at: null }] }),
    ]);

    const bucketMap = new Map<string, Bucket>(
      buckets.rows.map((r) => [r.bucket, { visitors: Number(r.visitors), pageviews: Number(r.pageviews) }]),
    );
    const firstEventAt = firstEvent.rows[0]?.at ? new Date(firstEvent.rows[0].at).toISOString() : null;

    let series: SeriesPoint[];
    let previousSeries: SeriesPoint[];
    if (range === '24h') {
      const hourPoint = (bucket: string, partial: boolean): SeriesPoint => {
        const start = chicagoInstant(bucket.slice(0, 10), Number(bucket.slice(11, 13)));
        // Hours that ended before the first event ever collected weren't
        // being measured. Gap, not zero.
        const beforeCollection = bucket.slice(0, 10) < FIRST_PARTY_START
          || (firstEventAt !== null && start.getTime() + 3_600_000 <= Date.parse(firstEventAt));
        if (beforeCollection) return { t: bucket, visitors: null, pageviews: null, source: 'none', partial: false };
        const row = bucketMap.get(bucket);
        return { t: bucket, visitors: row?.visitors ?? 0, pageviews: row?.pageviews ?? 0, source: 'first-party', partial };
      };
      series = win.hours.map((h, i) => hourPoint(h, i === win.hours.length - 1));
      previousSeries = win.previousHours.map((h) => hourPoint(h, false));
    } else {
      series = mergeDays(win.days, bucketMap, today, tableExists);
      previousSeries = mergeDays(win.previousDays, bucketMap, today, tableExists);
    }
    // One measured day out of thirty isn't a comparison line, it's a dot
    // that invites a conclusion. Require at least two.
    const hasPreviousSeries = previousSeries.filter((p) => p.pageviews !== null).length >= 2;
    const previousChart = hasPreviousSeries ? chartTotals(previousSeries) : null;

    const totals = { ...EMPTY_TOTALS, ...(totalsRow ?? {}) } as typeof EMPTY_TOTALS;
    const strip = (t: typeof EMPTY_TOTALS | null): FirstPartyTotals | null => (t ? {
      visitors: t.visitors, pageviews: t.pageviews, sessions: t.sessions,
      pagesPerSession: t.pagesPerSession as unknown as number | null,
      singlePageSessionsPct: t.singlePageSessionsPct as unknown as number | null,
      newVisitors: t.newVisitors, returningVisitors: t.returningVisitors,
      watchCreated: t.watchCreated, watchVerified: t.watchVerified,
      signupEvents: t.signupEvents, checkoutStarted: t.checkoutStarted,
      proPurchased: t.proPurchased, toolUse: t.toolUse, guideFilter: t.guideFilter,
    } : null);

    // Full business history, zero-filled from the first real row to today.
    const byDay = new Map<string, { watches: number; signups: number; signals: number }>();
    for (const row of businessSeries.rows) {
      const entry = byDay.get(row.day) ?? { watches: 0, signups: 0, signals: 0 };
      entry[row.kind as 'watches' | 'signups' | 'signals'] = Number(row.n);
      byDay.set(row.day, entry);
    }
    const firstBusinessDay = [...byDay.keys()].sort()[0];
    const businessDaily: AnalyticsResponse['businessSeries'] = [];
    if (firstBusinessDay) {
      for (let day = firstBusinessDay; day <= today; day = addDays(day, 1)) {
        businessDaily.push({ date: day, ...(byDay.get(day) ?? { watches: 0, signups: 0, signals: 0 }) });
        if (businessDaily.length > 1500) break;
      }
    }

    const b = business.rows[0] ?? {};
    const guideRow = (guides?.rows[0] ?? {}) as Record<string, number>;
    const summaryAt = (prefix: string) => ({
      pageviews: Number(guideRow[`${prefix}_pageviews`] ?? 0),
      visitors: Number(guideRow[`${prefix}_visitors`] ?? 0),
      distinctGuides: Number(guideRow[`${prefix}_distinct`] ?? 0),
      searchPageviews: Number(guideRow[`${prefix}_search`] ?? 0),
      watchCreatedOnGuide: Number(guideRow[`${prefix}_watches`] ?? 0),
    });

    const affiliatePanels: Record<string, PanelRow[]> = {};
    for (const row of affiliate.rows) {
      (affiliatePanels[row.panel] ??= []).push({
        label: row.label, detail: row.detail, count: Number(row.count), visitors: null, search: null,
      });
    }

    const response: AnalyticsResponse = {
      range,
      generatedAt: now.toISOString(),
      timezone: TZ,
      firstPartyStart: FIRST_PARTY_START,
      firstPartyTableExists: tableExists,
      firstEventAt,
      windowLabel: win.label,
      previousLabel: win.previousLabel,
      comparisonNote: !tableExists
        ? 'First-party collection hasn’t created its table in this database yet, so there’s nothing to compare.'
        : previousIsCollected ? null
          : `No like-for-like first-party comparison yet: collection started Dec 19, 2026, and the previous window (${win.previousLabel}) runs before that. Watches, signups and signals still compare cleanly, because those tables go back to the beginning.`,
      live,
      series,
      previousSeries,
      hasPreviousSeries,
      chartTotals: chartTotals(series),
      previousChartTotals: previousChart,
      totals: strip(totals) as FirstPartyTotals,
      previousTotals: strip(previousTotalsRow as typeof EMPTY_TOTALS | null),
      business: {
        watches: Number(b.watches ?? 0), signups: Number(b.signups ?? 0),
        signals: Number(b.signals ?? 0), affiliateClicks: Number(b.clicks ?? 0),
      },
      previousBusiness: {
        watches: Number(b.prev_watches ?? 0), signups: Number(b.prev_signups ?? 0),
        signals: Number(b.prev_signals ?? 0), affiliateClicks: Number(b.prev_clicks ?? 0),
      },
      allTime: {
        users: Number(b.all_users ?? 0), proAccounts: Number(b.pro_accounts ?? 0),
        watches: Number(b.all_watches ?? 0), activeWatches: Number(b.active_watches ?? 0),
        signals: Number(b.all_signals ?? 0), affiliateClicks: Number(b.all_clicks ?? 0),
      },
      panels: {
        topPages: panels.topPages ?? [],
        smallAirportGuides: panels.smallAirportGuides ?? [],
        layoverGuides: panels.layoverGuides ?? [],
        referrers: panels.referrers ?? [],
        searchEngines: panels.searchEngines ?? [],
        countries: panels.countries ?? [],
        regions: panels.regions ?? [],
        cities: panels.cities ?? [],
        devices: panels.devices ?? [],
        browsers: panels.browsers ?? [],
        os: panels.os ?? [],
        utmSources: panels.utmSources ?? [],
        toolUse: panels.toolUse ?? [],
        guideFilters: panels.guideFilters ?? [],
        affiliateVerticals: affiliatePanels.affiliateVerticals ?? [],
        affiliateProviders: affiliatePanels.affiliateProviders ?? [],
      },
      guides: {
        smallAirport: summaryAt('sa'),
        layover: summaryAt('lay'),
        smallAirportIndexPageviews: Number(guideRow.index_pageviews ?? 0),
      },
      funnel: [
        { step: 'visitors', label: 'Visitors', events: totals.visitors, visitors: totals.visitors, note: 'Distinct visitor_hash with a pageview' },
        { step: 'watch_created', label: 'Watch created', events: totals.watchCreated, visitors: totals.watchCreatedVisitors || null, note: 'watch_created events' },
        { step: 'watch_verified', label: 'Watch verified', events: totals.watchVerified, visitors: totals.watchVerifiedVisitors || null, note: 'Email confirmation clicked' },
        { step: 'signup', label: 'Account signup', events: totals.signupEvents, visitors: totals.signupVisitors || null, note: 'signup events; the users table is the source of truth above' },
        { step: 'checkout_started', label: 'Checkout started', events: totals.checkoutStarted, visitors: totals.checkoutVisitors || null, note: 'Stripe checkout opened' },
        { step: 'pro_purchased', label: 'Pro purchased', events: totals.proPurchased, visitors: totals.proVisitors || null, note: 'Stripe webhook confirmed' },
      ],
      businessSeries: businessDaily,
      vercelSnapshot: {
        note: VERCEL_SNAPSHOT_NOTE,
        panels: Object.fromEntries(Object.entries(VERCEL_SNAPSHOT).map(([name, rows]) => [
          name,
          rows.map((r) => ({
            label: r.label || (name === 'referrers' ? 'Direct (no referrer)' : 'Unknown'),
            detail: null, count: r.pageviews, visitors: r.visitors, search: null,
          })),
        ])),
      },
    };
    return NextResponse.json(response);
  } catch (error) {
    if (isAdminError(error)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    console.error('Admin analytics failed:', error);
    return NextResponse.json({ error: 'Could not load analytics.' }, { status: 500 });
  }
}
