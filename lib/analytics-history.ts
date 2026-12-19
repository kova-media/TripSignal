// Vercel Web Analytics history, captured Dec 19, 2026.
//
// Source: ~/workspace/tripsignal/vercel-history-2026-12-19.json, a pull of
// Vercel Web Analytics aggregates for the last 31 days (the Hobby plan's
// retention window). First-party collection into analytics_events started
// Dec 19, 2026, so this file is the only traffic record before that date.
//
// Two honest caveats, both surfaced in the admin UI:
//  1. Vercel's day buckets are UTC days. First-party days are
//     America/Chicago days. The seam at Dec 18/19 is therefore not a clean
//     midnight in either zone, and a few late-evening Central pageviews on
//     Dec 18 sit inside Vercel's Dec 19 UTC bucket, which we drop.
//  2. The daily series below stops at Dec 18, the last complete Vercel day,
//     so it can never double-count Dec 19 against first-party events. The
//     dimension snapshot (pages, referrers, countries, ...) is Vercel's
//     whole-window aggregate through Dec 19 13:00 UTC, because Vercel does
//     not let us subtract the partial day back out. It includes Dec 19's
//     partial 10 visitors / 11 pageviews and must never be added to
//     first-party totals; the UI shows it as a standalone snapshot.
//
// Vercel visitor counts are Vercel's own distinct-visitor estimate and are
// not the same identity as our visitor_hash. Summing daily visitors gives
// visitor-days, not distinct people, and the API labels it that way.

export const FIRST_PARTY_START = '2026-12-19';
export const VERCEL_HISTORY_START = '2026-11-19';
export const VERCEL_HISTORY_END = '2026-12-18';
export const VERCEL_SNAPSHOT_NOTE =
  'Vercel Web Analytics, Nov 19 – Dec 19, 2026 13:00 UTC (31-day Hobby window). Includes a partial Dec 19; shown on its own, never added to first-party numbers.';

export type VercelDay = { date: string; visitors: number; pageviews: number };
export type VercelDimensionRow = { label: string; visitors: number; pageviews: number };

/** Complete UTC days only, Nov 19 – Dec 18, 2026. Zero days are real zeroes. */
export const VERCEL_DAILY: VercelDay[] = [
  { date: '2026-11-19', visitors: 0, pageviews: 0 },
  { date: '2026-11-20', visitors: 0, pageviews: 0 },
  { date: '2026-11-21', visitors: 0, pageviews: 0 },
  { date: '2026-11-22', visitors: 0, pageviews: 0 },
  { date: '2026-11-23', visitors: 0, pageviews: 0 },
  { date: '2026-11-24', visitors: 0, pageviews: 0 },
  { date: '2026-11-25', visitors: 0, pageviews: 0 },
  { date: '2026-11-26', visitors: 0, pageviews: 0 },
  { date: '2026-11-27', visitors: 0, pageviews: 0 },
  { date: '2026-11-28', visitors: 0, pageviews: 0 },
  { date: '2026-11-29', visitors: 0, pageviews: 0 },
  { date: '2026-11-30', visitors: 0, pageviews: 0 },
  { date: '2026-12-01', visitors: 0, pageviews: 0 },
  { date: '2026-12-02', visitors: 0, pageviews: 0 },
  { date: '2026-12-03', visitors: 0, pageviews: 0 },
  { date: '2026-12-04', visitors: 3, pageviews: 11 },
  { date: '2026-12-05', visitors: 0, pageviews: 0 },
  { date: '2026-12-06', visitors: 0, pageviews: 0 },
  { date: '2026-12-07', visitors: 5, pageviews: 70 },
  { date: '2026-12-08', visitors: 10, pageviews: 21 },
  { date: '2026-12-09', visitors: 5, pageviews: 28 },
  { date: '2026-12-10', visitors: 6, pageviews: 35 },
  { date: '2026-12-11', visitors: 4, pageviews: 11 },
  { date: '2026-12-12', visitors: 6, pageviews: 23 },
  { date: '2026-12-13', visitors: 3, pageviews: 6 },
  { date: '2026-12-14', visitors: 13, pageviews: 131 },
  { date: '2026-12-15', visitors: 22, pageviews: 284 },
  { date: '2026-12-16', visitors: 15, pageviews: 221 },
  { date: '2026-12-17', visitors: 13, pageviews: 68 },
  { date: '2026-12-18', visitors: 19, pageviews: 46 },
];

export const VERCEL_DAILY_BY_DATE = new Map(VERCEL_DAILY.map((d) => [d.date, d]));

/** Whole-window dimension snapshot. See caveat 2 at the top of this file. */
export const VERCEL_SNAPSHOT: Record<string, VercelDimensionRow[]> = {
  // Top public paths. /admin* is left out (it's Damian and Muse checking
  // the site, and some paths carry user/alert UUIDs). 'Others' is Vercel's
  // own rollup of the long tail, kept because dropping it would understate
  // how much traffic landed on deep pages.
  pages: [
    { label: "/", visitors: 45, pageviews: 180 },
    { label: "Others", visitors: 38, pageviews: 164 },
    { label: "/signin", visitors: 14, pageviews: 20 },
    { label: "/alerts", visitors: 13, pageviews: 33 },
    { label: "/cheapest-dates", visitors: 11, pageviews: 12 },
    { label: "/deals", visitors: 11, pageviews: 35 },
    { label: "/lounges", visitors: 11, pageviews: 22 },
    { label: "/layovers", visitors: 9, pageviews: 11 },
    { label: "/airports/ATL", visitors: 8, pageviews: 8 },
    { label: "/guides/cheap-flights", visitors: 8, pageviews: 8 },
    { label: "/profile", visitors: 8, pageviews: 18 },
    { label: "/account", visitors: 7, pageviews: 8 },
    { label: "/destinations", visitors: 7, pageviews: 19 },
    { label: "/lounge-access", visitors: 7, pageviews: 19 },
    { label: "/routes/ATL/LAS", visitors: 7, pageviews: 7 },
    { label: "/advertise", visitors: 6, pageviews: 20 },
    { label: "/airports", visitors: 6, pageviews: 7 },
    { label: "/anywhere", visitors: 6, pageviews: 7 },
    { label: "/deal-map", visitors: 6, pageviews: 28 },
    { label: "/flight-time-calculator", visitors: 6, pageviews: 6 },
    { label: "/rebooking", visitors: 6, pageviews: 8 },
    { label: "/routes", visitors: 6, pageviews: 6 },
    { label: "/routes/MCI/BNA", visitors: 6, pageviews: 6 },
    { label: "/airports/MHK/guide", visitors: 5, pageviews: 10 },
  ],
  // Empty label is Vercel's bucket for no referrer (direct / stripped).
  referrers: [
    { label: "", visitors: 98, pageviews: 917 },
    { label: "google.com", visitors: 26, pageviews: 27 },
    { label: "facebook.com", visitors: 7, pageviews: 7 },
    { label: "m.facebook.com", visitors: 3, pageviews: 3 },
    { label: "m.baidu.com", visitors: 2, pageviews: 5 },
    { label: "com.google.android.googlequicksearchbox", visitors: 1, pageviews: 4 },
    { label: "go.bsky.app", visitors: 1, pageviews: 1 },
    { label: "pinterest.com", visitors: 1, pageviews: 1 },
    { label: "uneed.best", visitors: 1, pageviews: 1 },
  ],
  countries: [
    { label: "US", visitors: 118, pageviews: 934 },
    { label: "FR", visitors: 3, pageviews: 4 },
    { label: "CN", visitors: 2, pageviews: 5 },
    { label: "SE", visitors: 2, pageviews: 2 },
    { label: "CA", visitors: 1, pageviews: 1 },
    { label: "DE", visitors: 1, pageviews: 1 },
    { label: "GB", visitors: 1, pageviews: 1 },
    { label: "IE", visitors: 1, pageviews: 1 },
    { label: "NL", visitors: 1, pageviews: 1 },
    { label: "PH", visitors: 1, pageviews: 1 },
    { label: "PK", visitors: 1, pageviews: 8 },
    { label: "SG", visitors: 1, pageviews: 6 },
    { label: "TH", visitors: 1, pageviews: 1 },
  ],
  devices: [
    { label: "desktop", visitors: 83, pageviews: 564 },
    { label: "mobile", visitors: 47, pageviews: 395 },
    { label: "", visitors: 4, pageviews: 7 },
  ],
  browsers: [
    { label: "Chrome", visitors: 83, pageviews: 564 },
    { label: "Chrome Mobile", visitors: 27, pageviews: 267 },
    { label: "Mobile Safari", visitors: 13, pageviews: 116 },
    { label: "Brave", visitors: 3, pageviews: 4 },
    { label: "Google Search App", visitors: 3, pageviews: 7 },
    { label: "", visitors: 2, pageviews: 2 },
    { label: "Android Browser", visitors: 2, pageviews: 5 },
    { label: "Chrome Mobile iOS", visitors: 1, pageviews: 1 },
  ],
  os: [
    { label: "GNU/Linux", visitors: 40, pageviews: 184 },
    { label: "Android", visitors: 29, pageviews: 272 },
    { label: "Windows", visitors: 27, pageviews: 38 },
    { label: "iOS", visitors: 20, pageviews: 128 },
    { label: "Mac", visitors: 15, pageviews: 339 },
    { label: "", visitors: 2, pageviews: 2 },
    { label: "Chrome OS", visitors: 1, pageviews: 3 },
  ],
};
