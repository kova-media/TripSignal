'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  AnalyticsRange, AnalyticsResponse, LiveSnapshot, PanelRow,
} from '@/lib/analytics-types';
import AnalyticsChart, { MiniBars, formatBucket } from './analytics-chart';
import styles from './analytics.module.css';

// The analytics dashboard (Dec 19, 2026). Everything on this page says
// which source it came from, because the page spans a seam: Vercel's
// aggregates before Dec 19, our own events from Dec 19 on, and the real
// watches/signups/signals tables across the whole history. Numbers that
// can't be compared yet say so instead of showing a made-up percentage.

const RANGES: { value: AnalyticsRange; label: string }[] = [
  { value: '24h', label: '24 hours' },
  { value: '7d', label: '7 days' },
  { value: '30d', label: '30 days' },
  { value: '90d', label: '90 days' },
];

const EVENT_LABEL: Record<string, string> = {
  pageview: 'Pageview',
  watch_created: 'Watch created',
  watch_verified: 'Watch verified',
  signup: 'Signup',
  checkout_started: 'Checkout started',
  pro_purchased: 'Pro purchased',
  tool_use: 'Tool used',
  guide_filter: 'Guide filter',
  alert_click: 'Alert click',
  affiliate_click: 'Affiliate click',
};

const n = (value: number) => value.toLocaleString('en-US');

function relative(at: string, now: number) {
  const seconds = Math.max(0, Math.floor((now - Date.parse(at)) / 1000));
  if (seconds < 45) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function centralTime(at: string) {
  return new Date(at).toLocaleString('en-US', {
    timeZone: 'America/Chicago', month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
  });
}

/** A change against the previous window, or an honest reason there isn't one. */
function Delta({ current, previous, suffix = '' }: { current: number | null; previous: number | null; suffix?: string }) {
  if (current === null) return <span className={styles.deltaFlat}>no data yet</span>;
  if (previous === null) return <span className={styles.deltaFlat}>no collected previous window</span>;
  if (previous === 0 && current === 0) return <span className={styles.deltaFlat}>0 in the previous window too</span>;
  if (previous === 0) return <span className={styles.deltaUp}>up from 0</span>;
  const change = ((current - previous) / previous) * 100;
  const rounded = Math.abs(change) >= 10 ? Math.round(change) : Math.round(change * 10) / 10;
  return (
    <span className={change > 0 ? styles.deltaUp : change < 0 ? styles.deltaDown : styles.deltaFlat}>
      {change > 0 ? '▲' : change < 0 ? '▼' : '—'} {Math.abs(rounded)}% vs {n(previous)}{suffix} before
    </span>
  );
}

function Kpi({
  label, value, children, note,
}: {
  label: string; value: string; children?: React.ReactNode; note?: string;
}) {
  return (
    <div className={styles.kpi}>
      <span className={styles.kpiLabel}>{label}</span>
      <strong>{value}</strong>
      {children && <div className={styles.kpiDelta}>{children}</div>}
      {note && <small>{note}</small>}
    </div>
  );
}

function Panel({
  title, note, rows, unit, empty, showSearch = false, linkPaths = false, wide = false, pretty = false,
}: {
  title: string; note?: string; rows: PanelRow[]; unit: string; empty: string;
  showSearch?: boolean; linkPaths?: boolean; wide?: boolean; pretty?: boolean;
}) {
  // Tool and filter ids arrive as cheapest_dates; nobody needs the underscores.
  const display = (label: string) => (pretty && !label.startsWith('/')
    ? label.replaceAll('_', ' ').replace(/\b[a-z]/g, (c) => c.toUpperCase())
    : label);
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <section className={`${styles.panel} ${wide ? styles.panelWide : ''}`}>
      <header>
        <h3>{title}</h3>
        <span>{unit}</span>
      </header>
      {note && <p className={styles.panelNote}>{note}</p>}
      {rows.length ? (
        <div className={styles.rows}>
          {rows.map((row, i) => (
            <div className={styles.row} key={`${row.label}-${row.detail ?? ''}-${i}`}>
              <i className={styles.rowBar} style={{ width: `${Math.max(2, (row.count / max) * 100)}%` }} />
              <span className={styles.rowLabel} title={row.label}>
                {linkPaths && row.label.startsWith('/')
                  ? <Link href={row.label}>{row.label}</Link>
                  : display(row.label)}
                {row.detail && <small>{row.detail}</small>}
                {showSearch && row.search !== null && row.search > 0 && (
                  <small className={styles.searchTag}>{n(row.search)} landed from search</small>
                )}
              </span>
              <span className={styles.rowCount}>
                {n(row.count)}
                {row.visitors !== null && <small>{n(row.visitors)} visitors</small>}
              </span>
            </div>
          ))}
        </div>
      ) : <p className={styles.empty}>{empty}</p>}
    </section>
  );
}

function Section({
  eyebrow, title, note, children,
}: {
  eyebrow: string; title: string; note?: string; children: React.ReactNode;
}) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeading}>
        <div>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        {note && <span className={styles.sectionNote}>{note}</span>}
      </div>
      {children}
    </section>
  );
}

const EMPTY_FIRST_PARTY = 'Nothing recorded in this window yet. Collection started Dec 19, 2026, so this fills in as real visits arrive.';

export default function AnalyticsDashboard() {
  const [range, setRange] = useState<AnalyticsRange>('30d');
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [live, setLive] = useState<LiveSnapshot | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPrevious, setShowPrevious] = useState(true);
  const [now, setNow] = useState(() => Date.now());
  const requestId = useRef(0);

  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('range');
    if (asked && RANGES.some((r) => r.value === asked)) setRange(asked as AnalyticsRange);
  }, []);

  const load = useCallback(async (wanted: AnalyticsRange) => {
    const id = ++requestId.current;
    setLoading(true);
    try {
      const response = await fetch(`/api/admin/analytics?range=${wanted}`, { cache: 'no-store' });
      if (response.status === 401) throw new Error('Your admin session expired. Sign in again and come back.');
      if (!response.ok) throw new Error('The analytics query failed. The server log has the detail.');
      const payload = await response.json() as AnalyticsResponse;
      if (id !== requestId.current) return;
      setData(payload);
      setLive(payload.live);
      setError(null);
    } catch (cause) {
      if (id === requestId.current) setError(cause instanceof Error ? cause.message : 'Could not load analytics.');
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(range);
    const url = new URL(window.location.href);
    url.searchParams.set('range', range);
    window.history.replaceState(null, '', url);
  }, [range, load]);

  // Live visitors refresh every 15 seconds, but only while somebody's
  // actually looking. A forgotten admin tab shouldn't query Postgres all
  // night, and coming back to the tab refreshes immediately.
  useEffect(() => {
    const refresh = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const response = await fetch('/api/admin/analytics?live=1', { cache: 'no-store' });
        if (!response.ok) return;
        const payload = await response.json() as { live: LiveSnapshot };
        setLive(payload.live);
        setNow(Date.now());
      } catch { /* the next tick tries again */ }
    };
    const timer = window.setInterval(() => { void refresh(); setNow(Date.now()); }, 15_000);
    const onVisible = () => { if (document.visibilityState === 'visible') void refresh(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', onVisible); };
  }, []);

  if (!data) {
    return (
      <div className={styles.state} role="status">
        {error ? (
          <>
            <strong>Analytics didn&apos;t load.</strong>
            <p>{error}</p>
            <button type="button" className={styles.retry} onClick={() => void load(range)}>Try again</button>
          </>
        ) : <p><span className={styles.pulseDot} /> Loading traffic…</p>}
      </div>
    );
  }

  const { totals, previousTotals, business, previousBusiness, guides, panels } = data;
  // The picker state changes before the new data lands, so the page renders
  // the range the loaded data actually covers. Reading daily buckets as
  // hours mid-switch is a crash, not a loading state.
  const viewRange = data.range;
  const currentLive = live ?? data.live;
  const searchSessions = panels.searchEngines.reduce((sum, r) => sum + r.count, 0);
  const entrySessions = panels.referrers.reduce((sum, r) => sum + r.count, 0);
  const guideSearchShare = guides.smallAirport.pageviews
    ? Math.round((guides.smallAirport.searchPageviews / guides.smallAirport.pageviews) * 100) : null;

  return (
    <div className={loading ? styles.loading : undefined}>
      <div className={styles.toolbar}>
        <div className={styles.rangePicker} role="group" aria-label="Time range">
          {RANGES.map((option) => (
            <button
              key={option.value} type="button"
              className={range === option.value ? styles.rangeActive : undefined}
              aria-pressed={range === option.value}
              onClick={() => setRange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <span className={styles.windowLabel}>
          {data.windowLabel} · previous {data.previousLabel}
        </span>
        <button type="button" className={styles.refresh} onClick={() => void load(range)}>
          {loading ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>
      {error && <p className={styles.errorBanner}>{error} Showing the last numbers that loaded.</p>}

      <p className={styles.seamNote}>
        <strong>First-party collection started Dec 19, 2026.</strong> Earlier days are Vercel&apos;s
        aggregates from its 31-day Hobby window (Nov 19 – Dec 18, UTC days), so nothing before
        Nov 19 exists and Dec 19 itself is a partial day
        {data.firstEventAt ? ` — the first event landed ${centralTime(data.firstEventAt)}` : ''}.
        {' '}Panels, the funnel and live visitors are first-party only, because Vercel never gave
        us individual events to slice. Watches, signups and signals come from the real tables and
        go back to the beginning.
        {!data.firstPartyTableExists && (
          <> <strong>The analytics_events table isn&apos;t in this database yet</strong>, so everything
          first-party below is empty until collection deploys.</>
        )}
      </p>

      {/* ------------------------------------------------------------ live */}
      <section className={styles.liveGrid}>
        <div className={styles.liveCard}>
          <span className={styles.kpiLabel}><span className={styles.pulseDot} /> Visitors right now</span>
          <strong className={styles.liveNumber}>{n(currentLive.visitorsNow)}</strong>
          <p>
            {currentLive.visitorsNow === 0
              ? 'Nobody has a page open this minute. That’s normal at this size — the number moves the moment somebody lands.'
              : currentLive.visitorsNow === 1 ? 'One person has TripSignal open.' : `${n(currentLive.visitorsNow)} people have TripSignal open.`}
          </p>
          <small>
            Distinct visitors with a pageview or a visible-page heartbeat in the last 5 minutes.
            Refreshes every 15 seconds while this tab is visible · updated {relative(currentLive.generatedAt, now)}.
          </small>
          {currentLive.pages.length > 0 && (
            <div className={styles.livePages}>
              <span className={styles.kpiLabel}>Pages they&apos;re on</span>
              {currentLive.pages.map((page) => (
                <div key={page.path} className={styles.livePage}>
                  <Link href={page.path}>{page.path}</Link>
                  <b>{n(page.visitors)}</b>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.feedCard}>
          <header>
            <h3>Recent activity</h3>
            <span>HEARTBEATS HIDDEN · CENTRAL</span>
          </header>
          {currentLive.feed.length ? (
            <div className={styles.feed}>
              {currentLive.feed.map((event, i) => (
                <div className={styles.feedRow} key={`${event.at}-${event.type}-${i}`}>
                  <span className={`${styles.feedKind} ${styles[`kind_${event.type}`] ?? ''}`}>
                    {EVENT_LABEL[event.type] ?? event.type.replaceAll('_', ' ')}
                  </span>
                  <span className={styles.feedBody}>
                    {event.path ? <Link href={event.path}>{event.path}</Link> : <span>No page recorded</span>}
                    <small>
                      {[
                        event.detail?.replaceAll('_', ' '),
                        event.referrerHost ? `from ${event.referrerHost}` : null,
                        event.place,
                        [event.device, event.browser].filter(Boolean).join(' · ') || null,
                      ].filter(Boolean).join('  ·  ') || 'No extra detail on this event'}
                    </small>
                  </span>
                  <time title={centralTime(event.at)}>{relative(event.at, now)}</time>
                </div>
              ))}
            </div>
          ) : (
            <p className={styles.empty}>
              No events yet. Collection just started on Dec 19, 2026 — the first real pageview,
              watch or signup shows up here within 15 seconds.
            </p>
          )}
        </div>
      </section>

      {/* ----------------------------------------------------------- chart */}
      <Section
        eyebrow="Traffic"
        title={viewRange === '24h' ? 'The last 24 hours' : 'Visitors and pageviews by day'}
        note={viewRange === '24h' ? 'FIRST-PARTY ONLY · WHOLE CENTRAL HOURS' : 'SLATE = VERCEL · BLUE/TEAL = OURS'}
      >
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div className={styles.chartTotals}>
              <span><b>{n(data.chartTotals.pageviews)}</b> pageviews in the chart</span>
              <span>
                <b>{n(data.chartTotals.visitorDays)}</b>{' '}
                {viewRange === '24h' ? 'visitor-hours' : 'visitor-days'}
                <small> — daily visitors added up, so one person on three days counts three times</small>
              </span>
              <span><b>{data.chartTotals.daysWithData}/{data.chartTotals.days}</b> {viewRange === '24h' ? 'hours' : 'days'} measured</span>
            </div>
            {data.hasPreviousSeries && (
              <label className={styles.previousToggle}>
                <input type="checkbox" checked={showPrevious} onChange={(e) => setShowPrevious(e.target.checked)} />
                Previous {viewRange === '24h' ? '24 hours' : 'period'} (dashed)
              </label>
            )}
          </div>
          <div className={styles.legend}>
            <span><i className={styles.swatchPageviews} /> Pageviews</span>
            <span><i className={styles.swatchVisitors} /> Visitors</span>
            {viewRange !== '24h' && <span><i className={styles.swatchVercel} /> Vercel history</span>}
            {showPrevious && data.hasPreviousSeries && <span><i className={styles.swatchPrevious} /> Previous period pageviews</span>}
            <span className={styles.legendHint}>Hover or tap a {viewRange === '24h' ? 'hour' : 'day'} for exact numbers</span>
          </div>
          <AnalyticsChart
            series={data.series} previous={data.previousSeries}
            range={viewRange} showPrevious={showPrevious && data.hasPreviousSeries}
          />
          {!data.hasPreviousSeries && (
            <p className={styles.chartFootnote}>
              No dashed comparison line: the previous window ({data.previousLabel}) doesn&apos;t
              have enough measured {viewRange === '24h' ? 'hours' : 'days'} from either source to
              compare against.
            </p>
          )}
          {data.previousChartTotals && data.previousChartTotals.daysWithData < data.previousChartTotals.days && (
            <p className={styles.chartFootnote}>
              The previous window was only measured for {data.previousChartTotals.daysWithData} of{' '}
              {data.previousChartTotals.days} {viewRange === '24h' ? 'hours' : 'days'}, so its total
              ({n(data.previousChartTotals.pageviews)} pageviews) isn&apos;t a fair like-for-like
              number. The dashed line still shows the days that exist.
            </p>
          )}
          <details className={styles.dataTable}>
            <summary>Exact numbers, {viewRange === '24h' ? 'hour by hour' : 'day by day'}</summary>
            <div className={styles.tableScroll}>
              <table>
                <thead><tr><th>{viewRange === '24h' ? 'Hour' : 'Day'}</th><th>Pageviews</th><th>Visitors</th><th>Source</th><th>Previous</th></tr></thead>
                <tbody>
                  {data.series.map((point, i) => (
                    <tr key={point.t}>
                      <td>{formatBucket(point.t, viewRange)}{point.partial ? ' (partial)' : ''}</td>
                      <td>{point.pageviews === null ? '—' : n(point.pageviews)}</td>
                      <td>{point.visitors === null ? '—' : n(point.visitors)}</td>
                      <td>{point.source === 'vercel' ? 'Vercel (UTC)' : point.source === 'first-party' ? 'First-party (Central)' : 'Not measured'}</td>
                      <td>{data.previousSeries[i]?.pageviews === null || data.previousSeries[i] === undefined ? '—' : n(data.previousSeries[i].pageviews ?? 0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </Section>

      {/* ------------------------------------------------------------ KPIs */}
      <Section eyebrow="First-party window" title="What our own collection saw" note="DEC 19, 2026 ONWARD · BOTS AND DO-NOT-TRACK EXCLUDED">
        <div className={styles.kpiGrid}>
          <Kpi label="Visitors" value={n(totals.visitors)} note="Distinct visitor hashes with a pageview. Admin pages never count.">
            <Delta current={totals.visitors} previous={previousTotals?.visitors ?? null} />
          </Kpi>
          <Kpi label="Pageviews" value={n(totals.pageviews)} note="Heartbeats aren't pageviews; they only feed the live number.">
            <Delta current={totals.pageviews} previous={previousTotals?.pageviews ?? null} />
          </Kpi>
          <Kpi label="Sessions" value={n(totals.sessions)} note="One browser tab's visit. Closing the tab ends it.">
            <Delta current={totals.sessions} previous={previousTotals?.sessions ?? null} />
          </Kpi>
          <Kpi
            label="Pages per session"
            value={totals.pagesPerSession === null ? '—' : totals.pagesPerSession.toFixed(2)}
            note="Thin until sessions pile up; one long visit moves it a lot."
          >
            <Delta current={totals.pagesPerSession} previous={previousTotals?.pagesPerSession ?? null} />
          </Kpi>
          <Kpi
            label="Single-page sessions"
            value={totals.singlePageSessionsPct === null ? '—' : `${totals.singlePageSessionsPct}%`}
            note="The bounce number, said plainly: sessions that viewed exactly one page. A guide that answered the question looks the same as a bounce."
          >
            <Delta current={totals.singlePageSessionsPct} previous={previousTotals?.singlePageSessionsPct ?? null} suffix="%" />
          </Kpi>
          <Kpi
            label="New vs returning"
            value={`${n(totals.newVisitors)} / ${n(totals.returningVisitors)}`}
            note="Returning means we saw that visitor hash before this window started. Everybody reads as new until collection has some history."
          />
        </div>
        {data.comparisonNote && <p className={styles.chartFootnote}>{data.comparisonNote}</p>}

        <div className={styles.kpiGrid}>
          <Kpi label="Watches created" value={n(business.watches)} note={`From the alerts table, deleted watches included. ${n(data.allTime.activeWatches)} active now, ${n(data.allTime.watches)} all time.`}>
            <Delta current={business.watches} previous={previousBusiness.watches} />
          </Kpi>
          <Kpi label="Signups" value={n(business.signups)} note={`Accounts created, from the users table. ${n(data.allTime.users)} accounts all time.`}>
            <Delta current={business.signups} previous={previousBusiness.signups} />
          </Kpi>
          <Kpi label="Signals sent" value={n(business.signals)} note={`Fare alerts actually sent. ${n(data.allTime.signals)} all time.`}>
            <Delta current={business.signals} previous={previousBusiness.signals} />
          </Kpi>
          <Kpi label="Pro purchases" value={n(totals.proPurchased)} note={`pro_purchased events since Dec 19. ${n(data.allTime.proAccounts)} accounts are on Pro right now, lifetime grants included.`}>
            <Delta current={totals.proPurchased} previous={previousTotals?.proPurchased ?? null} />
          </Kpi>
          <Kpi label="Affiliate clicks" value={n(business.affiliateClicks)} note={`Tracked outbound clicks. ${n(data.allTime.affiliateClicks)} all time, no revenue assumed.`}>
            <Delta current={business.affiliateClicks} previous={previousBusiness.affiliateClicks} />
          </Kpi>
          <Kpi label="Tool uses" value={n(totals.toolUse)} note={`${n(totals.guideFilter)} guide-filter uses in the same window.`}>
            <Delta current={totals.toolUse} previous={previousTotals?.toolUse ?? null} />
          </Kpi>
        </div>
      </Section>

      {/* ---------------------------------------------------------- guides */}
      <Section eyebrow="Guides · the SEO bet" title="Are the small-airport guides earning traffic?" note="FIRST-PARTY · SEARCH = LANDED FROM A SEARCH ENGINE">
        <div className={styles.guideHero}>
          <div>
            <span className={styles.kpiLabel}>Small-airport guide pageviews</span>
            <strong>{n(guides.smallAirport.pageviews)}</strong>
            <p>
              {guides.smallAirport.pageviews === 0
                ? 'None recorded in this window yet. The guides went live Dec 18 and Google was still working through the indexing queue when collection started, so give this a few weeks before reading anything into it.'
                : `${n(guides.smallAirport.visitors)} visitors read ${n(guides.smallAirport.distinctGuides)} different guides. ${n(guides.smallAirport.searchPageviews)} of those views landed straight from a search engine${guideSearchShare === null ? '' : ` (${guideSearchShare}%)`}, which is the number the whole bet rests on.`}
            </p>
          </div>
          <dl className={styles.guideStats}>
            <div><dt>Different guides read</dt><dd>{n(guides.smallAirport.distinctGuides)}</dd></div>
            <div><dt>Landed from search</dt><dd>{n(guides.smallAirport.searchPageviews)}</dd></div>
            <div><dt>Watches started on a guide</dt><dd>{n(guides.smallAirport.watchCreatedOnGuide)}</dd></div>
            <div><dt>/airports/small index views</dt><dd>{n(guides.smallAirportIndexPageviews)}</dd></div>
            <div><dt>Layover guide views</dt><dd>{n(guides.layover.pageviews)}</dd></div>
            <div><dt>Layovers from search</dt><dd>{n(guides.layover.searchPageviews)}</dd></div>
          </dl>
        </div>
        <div className={styles.panelGrid2}>
          <Panel
            title="Top small-airport guides" unit="PAGEVIEWS" rows={panels.smallAirportGuides}
            note="Paths like /airports/MHK/guide. A guide with views but no search landings is being reached from inside the site, not from Google yet."
            empty="No guide views in this window. Once Google indexes more of them, the first search landings appear here."
            showSearch linkPaths
          />
          <Panel
            title="Top layover guides" unit="PAGEVIEWS" rows={panels.layoverGuides}
            note="Individual /layovers/CODE pages; the /layovers index sits in top pages instead."
            empty="No layover guide views in this window yet."
            showSearch linkPaths
          />
        </div>
      </Section>

      {/* ---------------------------------------------------------- funnel */}
      <Section eyebrow="Conversion" title="Visitor to Pro" note="EVENTS IN THE WINDOW · NOT A COHORT">
        <div className={styles.funnelCard}>
          {data.funnel.map((step, i) => {
            const top = Math.max(1, data.funnel[0]?.events ?? 1);
            const share = data.funnel[0]?.events ? (step.events / data.funnel[0].events) * 100 : null;
            return (
              <div className={styles.funnelStep} key={step.step}>
                <span className={styles.funnelIndex}>{i + 1}</span>
                <div className={styles.funnelBody}>
                  <div className={styles.funnelTop}>
                    <strong>{step.label}</strong>
                    <span>
                      <b>{n(step.events)}</b>
                      {step.visitors !== null && step.step !== 'visitors' && <small> · {n(step.visitors)} known visitors</small>}
                      {share !== null && i > 0 && <small> · {share < 0.1 && step.events ? '<0.1' : Math.round(share * 10) / 10}% of visitors</small>}
                    </span>
                  </div>
                  <div className={styles.funnelBar}>
                    <i style={{ width: `${step.events ? Math.max(1.5, Math.min(100, (step.events / top) * 100)) : 0}%` }} />
                  </div>
                  <small className={styles.funnelNote}>{step.note}</small>
                </div>
              </div>
            );
          })}
          <p className={styles.chartFootnote}>
            Read this as volume, not as the same people moving down a pipe. Watches, verifications,
            checkouts and purchases are recorded by the server, so they usually carry no visitor
            hash and can&apos;t be tied back to a browsing session. A watch created this week can
            also be verified next week. The alerts and users tables above stay the source of truth
            for how many watches and accounts really exist.
          </p>
        </div>
      </Section>

      {/* --------------------------------------------------------- sources */}
      <Section
        eyebrow="Acquisition" title="Where visits came from"
        note={entrySessions ? `${n(searchSessions)} OF ${n(entrySessions)} ENTRIES FROM SEARCH` : 'SESSION ENTRIES'}
      >
        <div className={styles.panelGrid3}>
          <Panel
            title="Referrers" unit="SESSION ENTRIES" rows={panels.referrers}
            note="Counted once per session, on the landing page. Direct means no referrer arrived — typed, bookmarked, from an app, or stripped by the browser."
            empty={EMPTY_FIRST_PARTY}
          />
          <Panel
            title="Search engines" unit="SESSION ENTRIES" rows={panels.searchEngines}
            note="The SEO scoreboard. Google's Android search app counts as Google even though it sends a package name instead of a hostname."
            empty="No search-engine entries in this window yet. Vercel saw google.com sending visitors before Dec 19, so this shouldn't stay empty long."
          />
          <Panel
            title="Campaigns (UTM)" unit="SESSION ENTRIES" rows={panels.utmSources}
            note="utm_source on the landing URL, with medium and campaign underneath."
            empty="No tagged campaign links have landed yet. Add ?utm_source=… to a post or pitch link and it'll show up here."
          />
        </div>
        <div className={styles.panelGrid2}>
          <Panel title="Top pages" unit="PAGEVIEWS" rows={panels.topPages} empty={EMPTY_FIRST_PARTY} showSearch linkPaths wide />
          <Panel
            title="Tools used" unit="USES" rows={panels.toolUse}
            note="tool_use events, by the tool the page reported."
            empty="No tool uses recorded in this window yet." pretty
          />
        </div>
        {panels.guideFilters.length > 0 && (
          <div className={styles.panelGrid2}>
            <Panel title="Guide filters" unit="USES" rows={panels.guideFilters} empty="" pretty note="Filters people actually picked on /airports/small." />
          </div>
        )}
      </Section>

      {/* ----------------------------------------------------------- place */}
      <Section eyebrow="Audience" title="Where they are, what they're on" note="PAGEVIEWS · COARSE VERCEL GEO ONLY">
        <div className={styles.panelGrid3}>
          <Panel title="Countries" unit="PAGEVIEWS" rows={panels.countries} empty={EMPTY_FIRST_PARTY} />
          <Panel title="Regions" unit="PAGEVIEWS" rows={panels.regions} note="State or province code from Vercel's headers." empty={EMPTY_FIRST_PARTY} />
          <Panel title="Cities" unit="PAGEVIEWS" rows={panels.cities} note="Approximate, IP-derived. No IP address itself is stored." empty={EMPTY_FIRST_PARTY} />
          <Panel title="Devices" unit="PAGEVIEWS" rows={panels.devices} empty={EMPTY_FIRST_PARTY} />
          <Panel title="Browsers" unit="PAGEVIEWS" rows={panels.browsers} empty={EMPTY_FIRST_PARTY} />
          <Panel title="Operating systems" unit="PAGEVIEWS" rows={panels.os} empty={EMPTY_FIRST_PARTY} />
        </div>
      </Section>

      {/* -------------------------------------------------------- business */}
      <Section eyebrow="Real tables · full history" title="Watches, signups and signals since day one" note="CENTRAL DAYS · NOT LIMITED BY THE RANGE PICKER">
        {data.businessSeries.length ? (
          <div className={styles.panelGrid3}>
            {([
              ['Watches created', 'watches', 'blue', data.allTime.watches, `${n(data.allTime.activeWatches)} still active`],
              ['Signups', 'signups', 'teal', data.allTime.users, `${n(data.allTime.proAccounts)} on Pro`],
              ['Signals sent', 'signals', 'amber', data.allTime.signals, 'fare alerts delivered'],
            ] as const).map(([label, key, color, total, note]) => (
              <section className={styles.panel} key={key}>
                <header><h3>{label}</h3><span>PER DAY</span></header>
                <strong className={styles.miniTotal}>{n(total)} <small>{note}</small></strong>
                <MiniBars label={label} color={color} points={data.businessSeries.map((d) => ({ date: d.date, value: d[key] }))} />
              </section>
            ))}
          </div>
        ) : <p className={styles.empty}>No watches, accounts or signals in the database yet.</p>}
        <div className={styles.panelGrid2}>
          <Panel
            title="Affiliate clicks by vertical" unit={`CLICKS · ${viewRange.toUpperCase()}`} rows={panels.affiliateVerticals}
            empty="No affiliate clicks in this window. The all-time count is in the KPI row above."
          />
          <Panel
            title="Affiliate clicks by provider" unit={`CLICKS · ${viewRange.toUpperCase()}`} rows={panels.affiliateProviders}
            note="Real outbound clicks. No revenue is assumed from them."
            empty="No provider clicks in this window yet."
          />
        </div>
      </Section>

      {/* --------------------------------------------------- Vercel before */}
      <Section eyebrow="Before first-party" title="What Vercel saw, Nov 19 – Dec 19" note="STANDALONE SNAPSHOT · NEVER ADDED TO THE NUMBERS ABOVE">
        <p className={styles.snapshotNote}>
          {data.vercelSnapshot.note} Vercel wouldn&apos;t let us subtract that partial Dec 19 back
          out of these totals, which is exactly why they sit down here on their own instead of
          feeding any panel above. Admin paths are left out of the page list. &ldquo;Others&rdquo;
          is Vercel&apos;s own rollup of the long tail, and it&apos;s big — a lot of the traffic
          already landed on deep pages.
        </p>
        <details className={styles.snapshot}>
          <summary>Show the Vercel snapshot</summary>
          <div className={styles.panelGrid3}>
            <Panel title="Pages" unit="PAGEVIEWS" rows={data.vercelSnapshot.panels.pages ?? []} empty="" linkPaths />
            <Panel title="Referrers" unit="PAGEVIEWS" rows={data.vercelSnapshot.panels.referrers ?? []} empty="" />
            <Panel title="Countries" unit="PAGEVIEWS" rows={data.vercelSnapshot.panels.countries ?? []} empty="" />
            <Panel title="Devices" unit="PAGEVIEWS" rows={data.vercelSnapshot.panels.devices ?? []} empty="" />
            <Panel title="Browsers" unit="PAGEVIEWS" rows={data.vercelSnapshot.panels.browsers ?? []} empty="" />
            <Panel title="Operating systems" unit="PAGEVIEWS" rows={data.vercelSnapshot.panels.os ?? []} empty="" />
          </div>
        </details>
      </Section>

      <footer className={styles.definitions}>
        <h3>How to read this page</h3>
        <ul>
          <li><b>Days are Central days</b> for everything we collect, so a day here matches Damian&apos;s day. Vercel&apos;s history is UTC days, which means a few late-evening Dec 18 pageviews fell into Vercel&apos;s Dec 19 bucket and got dropped rather than double-counted.</li>
          <li><b>A visitor</b> is a random id the browser invented, stored only as a hash. Clear the browser data or switch devices and you&apos;re a new visitor. Vercel&apos;s visitor estimate is a different identity, so the two never mix in one number.</li>
          <li><b>Bots, crawlers and Do Not Track</b> don&apos;t get collected at all. That makes our numbers smaller than Vercel&apos;s for the same traffic, and it&apos;s the right trade.</li>
          <li><b>Comparisons stay blank</b> until the whole previous window was being collected. Half a window against a full one would invent growth.</li>
          <li><b>Small numbers swing hard.</b> At a few dozen visits a day, one person researching a trip can double a panel. The exact counts are always on screen so a percentage can&apos;t oversell itself.</li>
        </ul>
      </footer>
    </div>
  );
}
