import { getCheapestObserved, getDeals, getRecentDeals, type Deal } from '@/lib/deals';
import { COVERED_AIRPORTS } from '@/lib/covered-airports';
import { findAirportByCode } from '@/lib/airports';

export const dynamic = 'force-dynamic';

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shortDate(value: string | null) {
  if (!value) return null;
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

// Per-airport RSS deal feed: /feeds/MCI.xml. Same honest data as the
// Deal Map — real fare drops from that origin when we have them, else
// the cheapest fares spotted from there in the last 30 days, labeled as
// sightings with the date spotted. Never a live quote.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code: raw } = await params;
  const code = raw.replace(/\.xml$/i, '').toUpperCase();
  if (!/^[A-Z]{3}$/.test(code) || !COVERED_AIRPORTS.includes(code)) {
    return new Response('Unknown airport feed. See https://tripsignal.travel/feeds', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tripsignal.travel').replace(/\/$/, '');
  const record = await findAirportByCode(code).catch(() => null);
  const city = record?.municipality ?? code;

  let deals: Deal[] = [];
  let cheapestMode = false;
  try {
    deals = await getDeals({ origin: code });
    if (!deals.length) deals = await getRecentDeals({ origin: code });
    if (!deals.length) {
      deals = await getCheapestObserved(code);
      cheapestMode = deals.length > 0;
    }
  } catch {
    deals = [];
  }

  // One item per destination: biggest drop wins, cheapest wins in
  // cheapest-spotted mode.
  const best = new Map<string, Deal>();
  for (const deal of deals) {
    const dest = deal.destination.toUpperCase();
    const current = best.get(dest);
    if (
      !current ||
      (cheapestMode
        ? deal.latestPrice < current.latestPrice
        : deal.dropPercent > current.dropPercent)
    ) {
      best.set(dest, deal);
    }
  }
  const items = [...best.values()]
    .sort((a, b) =>
      cheapestMode ? a.latestPrice - b.latestPrice : b.dropPercent - a.dropPercent,
    )
    .slice(0, 20);

  const itemXml = items
    .map((deal) => {
      const dest = deal.destination.toUpperCase();
      const price = Math.round(deal.latestPrice);
      const spotted = new Date(deal.observedAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'America/Chicago',
      });
      const dep = shortDate(deal.departureDate);
      const ret = shortDate(deal.returnDate);
      const flyDates = dep
        ? deal.tripType === 'one-way' || !ret
          ? `Fly ${dep}. `
          : `Fly ${dep} to ${ret}. `
        : '';
      const title = cheapestMode
        ? `${code} → ${dest}: $${price} (cheapest spotted)`
        : `${code} → ${dest}: $${price} (was $${Math.round(deal.previousPrice)}, down ${deal.dropPercent}%)`;
      const routeUrl =
        deal.destinationMode === 'airport' && /^[A-Z]{3}$/.test(dest)
          ? `${base}/routes/${code}/${dest}`
          : `${base}/deals?origin=${code}`;
      const watchUrl = `${base}/alerts?origin=${code}&destination=${dest}&price=${price}`;
      const description = `${title}. ${flyDates}Spotted ${spotted} — a sighting, not a live quote; fares move. Route history: ${routeUrl} Watch this fare: ${watchUrl}`;
      const guid = `${code}-${dest}-${deal.cabin ?? 'any'}-${deal.tripType ?? 'round-trip'}-${new Date(deal.observedAt).toISOString()}`;
      return `<item><title>${escapeXml(title)}</title><link>${escapeXml(routeUrl)}</link><guid isPermaLink="false">${escapeXml(guid)}</guid><pubDate>${new Date(deal.observedAt).toUTCString()}</pubDate><description>${escapeXml(description)}</description></item>`;
    })
    .join('\n');

  const channelDescription = items.length
    ? cheapestMode
      ? `The cheapest fares TripSignal spotted from ${city} (${code}) in the last 30 days, dated when we saw them. Sightings, not live quotes.`
      : `Real fare drops TripSignal spotted from ${city} (${code}), dated when we saw them. Sightings, not live quotes.`
    : `No fares spotted from ${city} (${code}) in the last 30 days yet. Set a watch at ${base}/alerts?origin=${code} and we will email you when one lands.`;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>TripSignal deals from ${escapeXml(city)} (${code})</title><link>${base}/airports/${code}</link><description>${escapeXml(channelDescription)}</description>${itemXml}</channel></rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
