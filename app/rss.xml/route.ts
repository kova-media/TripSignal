import { getDeals, getRecentDeals, type Deal } from '@/lib/deals';

export const dynamic = 'force-dynamic';

function countryName(code: unknown) {
  const value = String(code ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(value)) return String(code ?? 'Not set');
  return new Intl.DisplayNames(['en'], { type: 'region' }).of(value) ?? value;
}

function destinationLabel(deal: Deal) {
  if (deal.destinationMode === 'country') return countryName(deal.destination);
  return String(deal.destination).toUpperCase();
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Public RSS 2.0 feed of the fare drops on /deals, so deal sites and
// readers can pick them up. Same data as the deals page: the biggest
// drops from the last 7 days, falling back to the last 30.
export async function GET() {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tripsignal.travel').replace(/\/$/, '');
  let deals: Deal[] = [];
  try {
    deals = await getDeals();
    if (!deals.length) deals = await getRecentDeals();
  } catch {
    deals = [];
  }

  const items = deals
    .map((deal) => {
      const title = `${deal.origin} → ${destinationLabel(deal)}: $${Math.round(deal.latestPrice)} (was $${Math.round(deal.previousPrice)}, down ${deal.dropPercent}%)`;
      const guid = `${deal.origin}-${deal.destination}-${deal.cabin ?? 'any'}-${deal.tripType ?? 'round-trip'}-${new Date(deal.observedAt).toISOString()}`;
      const pubDate = new Date(deal.observedAt).toUTCString();
      return `<item><title>${escapeXml(title)}</title><link>${base}/deals</link><guid isPermaLink="false">${escapeXml(guid)}</guid><pubDate>${pubDate}</pubDate><description>${escapeXml(title)}</description></item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/css" href="/rss.css"?>\n<rss version="2.0"><channel><title>TripSignal fare drops</title><link>${base}/deals</link><description>The biggest flight fare drops TripSignal spotted — real fares from live checks, updated daily.</description>${items}</channel></rss>`;

  // application/xml, not application/rss+xml: Chrome renders an
  // application/rss+xml document as raw text no matter what stylesheet
  // it references, while application/xml gets the XML document view
  // and the CSS stylesheet below applies. Feed readers accept
  // application/xml fine — they parse the XML, not the MIME type.
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
