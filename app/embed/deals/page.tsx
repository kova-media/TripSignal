import type { Metadata } from 'next';
import { unstable_cache } from 'next/cache';
import { getDeals, getRecentDeals, type Deal } from '@/lib/deals';
import { pageMetadata } from '@/lib/seo';

// Embeddable deals widget (Dec 14, 2026): a compact, frameable list of
// current fare drops for other sites to iframe. The "Powered by
// TripSignal" link is the point — every embed is a backlink. Data comes
// from fare_observations only, cached an hour so embeds never hammer the
// database, and no flight search ever runs for this page.
export const metadata: Metadata = pageMetadata({
  title: "Fare drops",
  description: "Current flight fare drops spotted by TripSignal.",
  path: "/embed/deals",
  robots: { index: false, follow: false },
});

const getEmbedDeals = unstable_cache(
  async (): Promise<{ deals: Deal[]; recent: boolean }> => {
    const deals = await getDeals();
    if (deals.length) return { deals: deals.slice(0, 5), recent: false };
    const recentDeals = await getRecentDeals();
    return { deals: recentDeals.slice(0, 5), recent: true };
  },
  ['embed-deals'],
  { revalidate: 3600 },
);

function priceLabel(value: number) {
  return `$${Math.round(value).toLocaleString()}`;
}

function destinationLabel(deal: Deal) {
  if (deal.destinationMode === 'country') {
    const code = String(deal.destination ?? '').trim().toUpperCase();
    if (/^[A-Z]{2}$/.test(code)) return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code;
    return String(deal.destination);
  }
  return String(deal.destination).toUpperCase();
}

function dealHref(deal: Deal) {
  const params = 'utm_source=embed&utm_medium=widget';
  if (deal.destinationMode === 'airport' && /^[A-Za-z]{3}$/.test(deal.destination)) {
    return `https://tripsignal.travel/routes/${deal.origin}/${deal.destination.toUpperCase()}?${params}`;
  }
  return `https://tripsignal.travel/deals?${params}`;
}

export default async function EmbedDealsPage({
  searchParams,
}: {
  searchParams?: Promise<{ theme?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const light = params.theme === 'light';

  let deals: Deal[] = [];
  let recent = false;
  try {
    ({ deals, recent } = await getEmbedDeals());
  } catch {
    deals = [];
  }

  const colors = light
    ? { bg: '#ffffff', surface: '#f6f5f1', ink: '#151817', muted: '#6f7471', line: '#dedfda', accent: '#2f6fff', drop: '#2e7d4f' }
    : { bg: '#101516', surface: '#171c1d', ink: '#f1f0ea', muted: '#a4aaa7', line: '#2a3131', accent: '#3f86ff', drop: '#4caf7d' };

  return (
    <div
      style={{
        background: colors.bg,
        color: colors.ink,
        fontFamily: "'Space Grotesk', system-ui, sans-serif",
        minHeight: '100vh',
        boxSizing: 'border-box',
        padding: 14,
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 10 }}>
        Flight fare drops{recent ? ' · recent' : ' · this week'}
      </div>
      {deals.length ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {deals.map((deal) => (
            <a
              key={`${deal.origin}-${deal.destination}-${deal.cabin}-${deal.tripType}`}
              href={dealHref(deal)}
              target="_blank"
              rel="noopener"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                background: colors.surface,
                border: `1px solid ${colors.line}`,
                borderRadius: 12,
                padding: '10px 12px',
                color: colors.ink,
                textDecoration: 'none',
              }}
            >
              <span style={{ minWidth: 0 }}>
                <strong style={{ fontSize: 15, letterSpacing: '-0.02em' }}>
                  {deal.origin} → {destinationLabel(deal)}
                </strong>
                <span style={{ display: 'block', color: colors.muted, fontSize: 12, marginTop: 2 }}>
                  {deal.tripType === 'one-way' ? 'One way' : 'Round trip'}
                  {deal.lowest30d ? ' · lowest in 30 days' : ''}
                </span>
              </span>
              <span style={{ textAlign: 'right', flex: 'none' }}>
                <strong style={{ color: colors.drop, fontSize: 16 }}>−{deal.dropPercent}%</strong>
                <span style={{ display: 'block', color: colors.muted, fontSize: 12, marginTop: 2 }}>
                  {priceLabel(deal.latestPrice)} <s>{priceLabel(deal.previousPrice)}</s>
                </span>
              </span>
            </a>
          ))}
        </div>
      ) : (
        <p style={{ color: colors.muted, fontSize: 13, margin: 0 }}>
          No fresh fare drops right now — check back soon.
        </p>
      )}
      <div style={{ marginTop: 12, fontSize: 12 }}>
        <a
          href="https://tripsignal.travel?utm_source=embed&utm_medium=widget"
          target="_blank"
          rel="noopener"
          style={{ color: colors.accent, textDecoration: 'none', fontWeight: 600 }}
        >
          Powered by TripSignal
        </a>
        <span style={{ color: colors.muted }}> · flight price alerts</span>
      </div>
    </div>
  );
}
