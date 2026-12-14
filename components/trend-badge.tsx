import type { FareTrend } from '@/lib/fare-trends';

// Small trend pill shown on deal cards, hub rows, and route pages.
// Wording stays plain — Falling / Rising / Flat — and the title carries
// the actual 14-day comparison so the badge never overclaims.
const LABELS: Record<FareTrend['direction'], { text: string; glyph: string; color: string; background: string }> = {
  falling: { text: 'Falling', glyph: '↓', color: '#2e7d4f', background: 'rgba(46, 125, 79, 0.12)' },
  rising: { text: 'Rising', glyph: '↑', color: '#b3261e', background: 'rgba(179, 38, 30, 0.10)' },
  flat: { text: 'Flat', glyph: '→', color: 'var(--muted)', background: 'var(--surface-2)' },
};

export default function TrendBadge({ trend }: { trend: FareTrend }) {
  const label = LABELS[trend.direction];
  const checks = trend.recentCount + trend.priorCount;
  const title = `14-day trend: average fare $${trend.recentAvg.toLocaleString()} in the last 7 days vs $${trend.priorAvg.toLocaleString()} the week before (${checks} checks)`;
  return (
    <span
      title={title}
      style={{
        display: 'inline-block',
        marginLeft: 10,
        background: label.background,
        color: label.color,
        fontSize: 12,
        fontWeight: 600,
        borderRadius: 999,
        padding: '3px 9px',
        verticalAlign: 'middle',
        whiteSpace: 'nowrap',
      }}
    >
      {label.glyph} {label.text}
    </span>
  );
}
