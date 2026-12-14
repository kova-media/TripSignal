import type { MetadataRoute } from 'next';
import { TRACKED_AIRPORTS } from '@/lib/airport-hubs';
import { getRouteList, ROUTE_INDEX_MIN_OBSERVATIONS_90D } from '@/lib/route-history';
import {
  getCheapestMonthRoutes,
  CHEAPEST_MONTH_INDEX_MIN_RANKED_MONTHS,
} from '@/lib/cheapest-month';
import { LAYOVER_GUIDES } from '@/lib/layovers';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : null;

// Route entries depend on live observation counts (thin routes stay out),
// so refresh hourly instead of freezing the list at deploy time.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return [];

  const base = siteUrl.replace(/\/$/, '');

  // Only routes with real history are sitemap-listed: at least
  // ROUTE_INDEX_MIN_OBSERVATIONS_90D economy round-trip observations in
  // 90 days. Thin route pages are noindex (see the route page metadata)
  // and stay out until their history builds up. If the database is
  // unreachable, omit route pages rather than listing thin ones blind.
  let routeEntries: MetadataRoute.Sitemap = [];
  try {
    const routes = await getRouteList();
    routeEntries = routes
      .filter((route) => route.count90d >= ROUTE_INDEX_MIN_OBSERVATIONS_90D)
      .map((route) => ({
        url: `${base}/routes/${route.origin}/${route.destination}`,
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      }));
  } catch {
    routeEntries = [];
  }

  // Cheapest-month pages follow the same thin-data rule: only routes
  // with at least two ranked months are listed; the rest are noindex.
  let cheapestMonthEntries: MetadataRoute.Sitemap = [];
  try {
    const monthRoutes = await getCheapestMonthRoutes();
    cheapestMonthEntries = monthRoutes
      .filter((route) => route.rankedMonths >= CHEAPEST_MONTH_INDEX_MIN_RANKED_MONTHS)
      .map((route) => ({
        url: `${base}/cheapest-month/${route.origin}/${route.destination}`,
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      }));
  } catch {
    cheapestMonthEntries = [];
  }

  return [
    {
      url: base,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${base}/alerts`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${base}/terms`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${base}/privacy`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${base}/refunds`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${base}/contact`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${base}/faq`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/about`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${base}/kansas`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${base}/guides`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/guides/cheap-flights`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/when-to-book`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/mistake-fares`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/how-fare-alerts-work`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/cheap-southwest-flights`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/last-minute-flights`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/cheap-flights-to-europe`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/points-vs-cash`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/flying-with-kids`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/blog`,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/why-flight-prices-change`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/when-your-fare-alert-fires`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/before-you-book-that-cheap-fare`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/cheapest-flight-different-airport`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/deals`,
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${base}/routes`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // Route price-history pages with enough observed history to index.
    ...routeEntries,
    {
      url: `${base}/cheapest-dates`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/weekend-getaways`,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${base}/pricing`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/anywhere`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/lounges`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/rebooking`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${base}/airports`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // One hub page per tracked airport — fare drops, cheapest
    // destinations and lounges.
    ...TRACKED_AIRPORTS.map((code) => ({
      url: `${base}/airports/${code}`,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    {
      url: `${base}/destinations`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // Mirror pages: cheap flights into each tracked airport.
    ...TRACKED_AIRPORTS.map((code) => ({
      url: `${base}/destinations/${code}`,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    {
      url: `${base}/good-price-checker`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/baggage-fees`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/lounge-access`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/flight-time-calculator`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/cheapest-month`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // Cheapest-month pages with enough ranked months to index.
    ...cheapestMonthEntries,
    {
      url: `${base}/layovers`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // One layover guide per tracked airport.
    ...LAYOVER_GUIDES.map((guide) => ({
      url: `${base}/layovers/${guide.code}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    {
      url: `${base}/passport-checker`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/credits`,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${base}/embed`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];
}
