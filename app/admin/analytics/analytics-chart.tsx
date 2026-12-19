'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { AnalyticsRange, SeriesPoint } from '@/lib/analytics-types';
import styles from './analytics.module.css';

// The traffic chart (Dec 19, 2026). Deliberately unglamorous math:
//
// Daily ranges get bars, because at this volume a smooth line would
// invent a shape between days that never happened. Pageviews are the
// wide bar, visitors the narrow one in front of it, since visitors can
// never exceed pageviews in a day. Vercel history is slate, our own
// collection is blue and teal, and days nobody measured are left as a
// gap with a baseline tick instead of a fake zero.
//
// The 24-hour view gets straight line segments between whole hours. No
// curve smoothing anywhere; every corner is a real bucket.

// The chart draws at the card's measured width rather than scaling a
// fixed 980px viewBox down, which shrank axis labels to about 5px on a
// phone. Small cards get fewer date labels, not smaller ones.
function useMeasuredWidth(fallback: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const w = Math.round(el.getBoundingClientRect().width);
      if (w > 0) setWidth((prev) => (Math.abs(prev - w) > 1 ? w : prev));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, width };
}

export function formatBucket(t: string, range: AnalyticsRange) {
  if (range === '24h' && t.includes(' ')) {
    const [day, time] = t.split(' ');
    const hour = Number(time.slice(0, 2));
    const label = hour === 0 ? '12 AM' : hour === 12 ? '12 PM' : hour < 12 ? `${hour} AM` : `${hour - 12} PM`;
    return `${formatDay(day)}, ${label} CT`;
  }
  return formatDay(t, true);
}

function formatDay(key: string, year = false) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString('en-US', {
    weekday: year ? 'short' : undefined, month: 'short', day: 'numeric',
    year: year ? 'numeric' : undefined, timeZone: 'UTC',
  });
}

function shortLabel(t: string, range: AnalyticsRange) {
  if (range === '24h') {
    const hour = Number(t.slice(11, 13));
    return hour === 0 ? '12a' : hour === 12 ? '12p' : hour < 12 ? `${hour}a` : `${hour - 12}p`;
  }
  const [, m, d] = t.split('-').map(Number);
  return `${m}/${d}`;
}

function niceMax(value: number) {
  if (value <= 5) return 5;
  const power = 10 ** Math.floor(Math.log10(value));
  for (const step of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) {
    if (value <= step * power) return step * power;
  }
  return 10 * power;
}

/** Straight segments, broken where data is missing. */
function segments(points: { x: number; y: number | null }[]) {
  const runs: { x: number; y: number }[][] = [];
  let run: { x: number; y: number }[] = [];
  for (const point of points) {
    if (point.y === null) {
      if (run.length) runs.push(run);
      run = [];
    } else {
      run.push({ x: point.x, y: point.y });
    }
  }
  if (run.length) runs.push(run);
  return runs;
}

const linePath = (run: { x: number; y: number }[]) =>
  run.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

const SOURCE_LABEL: Record<SeriesPoint['source'], string> = {
  vercel: 'Vercel history (UTC day)',
  'first-party': 'First-party (Central day)',
  none: 'Not measured',
};

export default function AnalyticsChart({
  series, previous, range, showPrevious,
}: {
  series: SeriesPoint[];
  previous: SeriesPoint[];
  range: AnalyticsRange;
  showPrevious: boolean;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const hourly = range === '24h';
  const { ref: wrapRef, width: measured } = useMeasuredWidth(980);
  const W = Math.max(260, measured);
  const small = W < 520;
  const H = small ? 292 : 330;

  const { max, ticks } = useMemo(() => {
    const values = [
      ...series.map((p) => p.pageviews ?? 0),
      ...(showPrevious ? previous.map((p) => p.pageviews ?? 0) : []),
    ];
    const top = niceMax(Math.max(1, ...values));
    return { max: top, ticks: [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(top * f)) };
  }, [series, previous, showPrevious]);

  // Left padding fits the widest tick label at its real 11px size.
  const PAD = {
    top: 18, right: 12, bottom: 32,
    left: Math.max(...ticks.map((t) => t.toLocaleString().length)) * 7 + 16,
  };
  const PLOT_W = W - PAD.left - PAD.right;
  const PLOT_H = H - PAD.top - PAD.bottom;
  const slot = PLOT_W / Math.max(1, series.length);

  const x = (i: number) => PAD.left + slot * i + slot / 2;
  const y = (value: number) => PAD.top + PLOT_H - (value / max) * PLOT_H;
  // Date labels need about 40px each. Walk back from the last bucket so
  // today always keeps its label and neighbours never collide.
  const labelled = useMemo(() => {
    const step = Math.max(1, Math.ceil(40 / Math.max(1, slot)));
    const keep = new Set<number>();
    for (let i = series.length - 1; i >= 0; i -= step) keep.add(i);
    return keep;
  }, [series.length, slot]);
  const active = hover === null ? null : series[hover];
  const activePrevious = hover === null ? null : previous[hover];

  const previousRuns = showPrevious
    ? segments(previous.map((p, i) => ({ x: x(i), y: p.pageviews === null ? null : y(p.pageviews) })))
    : [];

  return (
    <div ref={wrapRef} className={styles.chartWrap} onMouseLeave={() => setHover(null)}>
      <svg
        className={styles.chart}
        viewBox={`0 0 ${W} ${H}`} width={W} height={H}
        role="img"
        aria-label={hourly ? 'Hourly pageviews and visitors, last 24 hours' : 'Daily pageviews and visitors'}
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(tick)} y2={y(tick)} className={styles.gridLine} />
            <text x={PAD.left - 9} y={y(tick) + 3.5} textAnchor="end" className={styles.axisText}>
              {tick.toLocaleString()}
            </text>
          </g>
        ))}

        {!hourly && series.map((point, i) => {
          if (point.pageviews === null || point.visitors === null) {
            return (
              <line
                key={point.t} x1={x(i) - slot * 0.22} x2={x(i) + slot * 0.22}
                y1={y(0) - 1} y2={y(0) - 1} className={styles.noDataTick}
              />
            );
          }
          const vercel = point.source === 'vercel';
          const pvWidth = Math.max(1.5, Math.min(46, slot * 0.7));
          const visitorWidth = Math.max(1, pvWidth * 0.46);
          return (
            <g key={point.t} className={hover === i ? styles.barActive : undefined}>
              <rect
                x={x(i) - pvWidth / 2} y={y(point.pageviews)} width={pvWidth}
                height={Math.max(point.pageviews ? 2 : 0, y(0) - y(point.pageviews))}
                className={vercel ? styles.barVercelPageviews : styles.barPageviews}
                strokeDasharray={point.partial ? '3 2' : undefined}
              />
              <rect
                x={x(i) - visitorWidth / 2} y={y(point.visitors)} width={visitorWidth}
                height={Math.max(point.visitors ? 2 : 0, y(0) - y(point.visitors))}
                className={vercel ? styles.barVercelVisitors : styles.barVisitors}
              />
              {point.pageviews === 0 && (
                <circle cx={x(i)} cy={y(0) - 2} r={1.6} className={styles.zeroDot} />
              )}
            </g>
          );
        })}

        {hourly && (
          <>
            {segments(series.map((p, i) => ({ x: x(i), y: p.pageviews === null ? null : y(p.pageviews) })))
              .map((run, i) => (
                <g key={`pv-${i}`}>
                  {run.length > 1 && (
                    <path
                      d={`${linePath(run)} L${run[run.length - 1].x.toFixed(1)},${y(0)} L${run[0].x.toFixed(1)},${y(0)} Z`}
                      className={styles.areaPageviews}
                    />
                  )}
                  <path d={linePath(run)} className={styles.linePageviews} />
                </g>
              ))}
            {segments(series.map((p, i) => ({ x: x(i), y: p.visitors === null ? null : y(p.visitors) })))
              .map((run, i) => <path key={`v-${i}`} d={linePath(run)} className={styles.lineVisitors} />)}
            {series.map((p, i) => (p.pageviews === null ? null : (
              <g key={p.t}>
                <circle cx={x(i)} cy={y(p.pageviews)} r={hover === i ? 4.5 : 2.6} className={styles.dotPageviews} />
                <circle cx={x(i)} cy={y(p.visitors ?? 0)} r={hover === i ? 4.5 : 2.6} className={styles.dotVisitors} />
              </g>
            )))}
          </>
        )}

        {previousRuns.map((run, i) => (
          run.length > 1
            ? <path key={`prev-${i}`} d={linePath(run)} className={styles.linePrevious} />
            : <circle key={`prev-${i}`} cx={run[0].x} cy={run[0].y} r={3} className={styles.dotPrevious} />
        ))}

        {/* The Dec 19 seam, marked where the source actually changes. */}
        {!hourly && series.map((point, i) => (
          point.source === 'first-party' && i > 0 && series[i - 1].source !== 'first-party' ? (
            <g key={`seam-${point.t}`}>
              <line
                x1={PAD.left + slot * i} x2={PAD.left + slot * i}
                y1={PAD.top - 6} y2={y(0)} className={styles.seamLine}
              />
              {/* Dec 19 is the last bar for a while, so the label sits
                  left of the seam until there's room for it on the right. */}
              <text
                x={W - (PAD.left + slot * i) < (small ? 96 : 150) ? PAD.left + slot * i - 6 : PAD.left + slot * i + 6}
                y={PAD.top + 2}
                textAnchor={W - (PAD.left + slot * i) < (small ? 96 : 150) ? 'end' : 'start'}
                className={styles.seamText}
              >
                {small ? 'OUR DATA →' : 'OUR COLLECTION →'}
              </text>
            </g>
          ) : null
        ))}

        {hover !== null && (
          <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={y(0)} className={styles.hoverLine} />
        )}

        <line x1={PAD.left} x2={W - PAD.right} y1={y(0)} y2={y(0)} className={styles.baseline} />
        {series.map((point, i) => (
          labelled.has(i) ? (
            <text key={`x-${point.t}`} x={Math.min(Math.max(x(i), 20), W - 20)} y={H - 10} textAnchor="middle" className={styles.axisText}>
              {shortLabel(point.t, range)}
            </text>
          ) : null
        ))}

        {series.map((point, i) => (
          <rect
            key={`hit-${point.t}`}
            x={PAD.left + slot * i} y={0} width={slot} height={H}
            fill="transparent"
            tabIndex={0}
            role="button"
            aria-label={`${formatBucket(point.t, range)}: ${point.pageviews === null ? 'not measured' : `${point.pageviews} pageviews, ${point.visitors} visitors, ${SOURCE_LABEL[point.source]}`}`}
            onMouseEnter={() => setHover(i)}
            onClick={() => setHover(i)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
          />
        ))}
      </svg>

      {active && hover !== null && (
        <div
          className={styles.tooltip}
          style={{
            left: Math.min(Math.max(x(hover), small ? 118 : 146), Math.max(small ? 118 : 146, W - (small ? 118 : 146))),
          }}
        >
          <strong>{formatBucket(active.t, range)}</strong>
          {active.pageviews === null ? (
            <span className={styles.tooltipMuted}>
              {range === '24h'
                ? 'Not measured. This hour ended before our collection started on Dec 19, 2026.'
                : 'Not measured. Vercel\'s Hobby window only reached back to Nov 19, 2026, and our own collection started Dec 19.'}
            </span>
          ) : (
            <>
              <span><i className={styles.swatchPageviews} />{active.pageviews.toLocaleString()} pageviews</span>
              <span><i className={styles.swatchVisitors} />{(active.visitors ?? 0).toLocaleString()} visitors</span>
              <span className={styles.tooltipMuted}>
                {SOURCE_LABEL[active.source]}{active.partial ? ' · still filling up' : ''}
              </span>
            </>
          )}
          {showPrevious && activePrevious && (
            <span className={styles.tooltipPrevious}>
              Previous {hourly ? 'day, same hour' : 'period, same position'}:{' '}
              {activePrevious.pageviews === null
                ? 'not measured'
                : `${activePrevious.pageviews.toLocaleString()} pageviews · ${(activePrevious.visitors ?? 0).toLocaleString()} visitors (${formatBucket(activePrevious.t, range)})`}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/** Tiny daily bars for the full-history business series. */
export function MiniBars({
  points, label, color,
}: {
  points: { date: string; value: number }[];
  label: string;
  color: 'blue' | 'teal' | 'amber';
}) {
  const { ref, width: measured } = useMeasuredWidth(460);
  const width = Math.max(200, measured);
  const height = 96;
  const max = Math.max(1, ...points.map((p) => p.value));
  const slot = width / Math.max(1, points.length);
  return (
    <div ref={ref}>
    <svg className={styles.miniChart} viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={`${label} per day, full history`}>
      <line x1={0} x2={width} y1={height - 16} y2={height - 16} className={styles.baseline} />
      {points.map((point, i) => {
        const barHeight = (point.value / max) * (height - 30);
        return (
          <rect
            key={point.date}
            x={slot * i + Math.min(1, slot * 0.15)}
            y={height - 16 - Math.max(point.value ? 2 : 0, barHeight)}
            width={Math.max(1, slot - Math.min(2, slot * 0.3))}
            height={Math.max(point.value ? 2 : 0, barHeight)}
            className={styles[`miniBar_${color}`]}
          >
            <title>{`${formatDay(point.date, true)} — ${point.value} ${label.toLowerCase()}`}</title>
          </rect>
        );
      })}
      <text x={0} y={height - 3} className={styles.axisText}>
        {points[0] ? shortLabel(points[0].date, '90d') : ''}
      </text>
      <text x={width} y={height - 3} textAnchor="end" className={styles.axisText}>
        {points.length ? shortLabel(points[points.length - 1].date, '90d') : ''}
      </text>
      <text x={width} y={10} textAnchor="end" className={styles.axisText}>peak {max}/day</text>
    </svg>
    </div>
  );
}
