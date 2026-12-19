// Shape of GET /api/admin/analytics, shared by the route and the dashboard
// so the two can't drift. Definitions live here because several numbers
// look alike and aren't:
//
//  - A "visitor" in first-party data is a distinct visitor_hash with at
//    least one pageview. In Vercel history it's Vercel's own estimate.
//    The two identities never mix in one number.
//  - "Visitor-days" is the sum of daily visitor counts across a range.
//    One person on three days counts three times. It's the only visitor
//    figure that can span the Vercel/first-party seam, so it's labeled.
//  - "Bounce" here means a session with exactly one pageview. It doesn't
//    know whether that one page answered the question.
//  - Conversion steps count events, not people, because server-side
//    events (checkout, purchase, verification) may carry no visitor_hash.

export type AnalyticsRange = '24h' | '7d' | '30d' | '90d';
export type SeriesSource = 'vercel' | 'first-party' | 'none';

export type SeriesPoint = {
  /** YYYY-MM-DD (Chicago day, or Vercel UTC day before Dec 19) or ISO hour. */
  t: string;
  visitors: number | null;
  pageviews: number | null;
  source: SeriesSource;
  /** True for today / the current hour, which is still filling up. */
  partial: boolean;
};

export type PanelRow = {
  label: string;
  detail: string | null;
  /** Pageviews for traffic panels, clicks/uses/events where the panel says so. */
  count: number;
  visitors: number | null;
  /** Pageviews that arrived from a search engine, where that split matters. */
  search: number | null;
};

export type FirstPartyTotals = {
  visitors: number;
  pageviews: number;
  sessions: number;
  pagesPerSession: number | null;
  /** Percent of sessions with exactly one pageview. */
  singlePageSessionsPct: number | null;
  newVisitors: number;
  returningVisitors: number;
  watchCreated: number;
  watchVerified: number;
  signupEvents: number;
  checkoutStarted: number;
  proPurchased: number;
  toolUse: number;
  guideFilter: number;
};

export type BusinessTotals = {
  /** alerts rows created in range, deleted ones included: the watch happened. */
  watches: number;
  signups: number;
  signals: number;
  affiliateClicks: number;
};

export type LiveEvent = {
  at: string;
  type: string;
  path: string | null;
  referrerHost: string | null;
  device: string | null;
  browser: string | null;
  place: string | null;
  detail: string | null;
};

export type LiveSnapshot = {
  generatedAt: string;
  /** Distinct visitor_hash with a pageview or heartbeat in the last 5 minutes. */
  visitorsNow: number;
  /** Latest page per live visitor, grouped. */
  pages: { path: string; visitors: number }[];
  /** Newest events, heartbeats left out so the feed stays readable. */
  feed: LiveEvent[];
};

export type GuideSummary = {
  pageviews: number;
  visitors: number;
  distinctGuides: number;
  searchPageviews: number;
  watchCreatedOnGuide: number;
};

export type AnalyticsResponse = {
  range: AnalyticsRange;
  generatedAt: string;
  timezone: 'America/Chicago';
  firstPartyStart: string;
  /** False until Part A's ensureSchema migration has run in this database. */
  firstPartyTableExists: boolean;
  /** Timestamp of the first event ever collected, if any. Dec 19 is a partial day. */
  firstEventAt: string | null;
  /** Human label for the current and previous windows, Central Time. */
  windowLabel: string;
  previousLabel: string;
  /** Why a comparison is missing, when it is. Null when comparison is clean. */
  comparisonNote: string | null;
  live: LiveSnapshot;
  series: SeriesPoint[];
  /** Same length as series, aligned by index. Nulls where there's no data. */
  previousSeries: SeriesPoint[];
  hasPreviousSeries: boolean;
  /** Sums across the chart. visitorDays, not distinct people. */
  chartTotals: { pageviews: number; visitorDays: number; daysWithData: number; days: number };
  previousChartTotals: { pageviews: number; visitorDays: number; daysWithData: number; days: number } | null;
  totals: FirstPartyTotals;
  /** Null unless the whole previous window falls inside first-party collection. */
  previousTotals: FirstPartyTotals | null;
  business: BusinessTotals;
  previousBusiness: BusinessTotals;
  allTime: { users: number; proAccounts: number; watches: number; activeWatches: number; signals: number; affiliateClicks: number };
  panels: {
    topPages: PanelRow[];
    smallAirportGuides: PanelRow[];
    layoverGuides: PanelRow[];
    referrers: PanelRow[];
    searchEngines: PanelRow[];
    countries: PanelRow[];
    regions: PanelRow[];
    cities: PanelRow[];
    devices: PanelRow[];
    browsers: PanelRow[];
    os: PanelRow[];
    utmSources: PanelRow[];
    toolUse: PanelRow[];
    guideFilters: PanelRow[];
    affiliateVerticals: PanelRow[];
    affiliateProviders: PanelRow[];
  };
  guides: { smallAirport: GuideSummary; layover: GuideSummary; smallAirportIndexPageviews: number };
  funnel: { step: string; label: string; events: number; visitors: number | null; note: string }[];
  /** Full history from the real tables, daily, Chicago days. */
  businessSeries: { date: string; watches: number; signups: number; signals: number }[];
  vercelSnapshot: { note: string; panels: Record<string, PanelRow[]> };
};
