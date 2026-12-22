import type { MetadataRoute } from 'next';
import { TRACKED_AIRPORTS } from '@/lib/airport-hubs';
import { getRouteList, ROUTE_INDEX_MIN_OBSERVATIONS_90D } from '@/lib/route-history';
import {
  getCheapestMonthRoutes,
  CHEAPEST_MONTH_INDEX_MIN_RANKED_MONTHS,
} from '@/lib/cheapest-month';
import { LAYOVER_GUIDES } from '@/lib/layovers';
import { SMALL_AIRPORT_GUIDES } from '@/lib/small-airport-guides';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : null;

// Route entries depend on live observation counts (thin routes stay out),
// so refresh hourly instead of freezing the list at deploy time.
export const revalidate = 3600;

// lastmod for static/content pages: the date this content last shipped
// (SEO audit fix). Bump when page content materially changes; dynamic
// fare pages use their latest observation date instead.
const CONTENT_LASTMOD = '2026-12-14';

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
        lastModified: route.latestObservedAt
          ? new Date(route.latestObservedAt)
          : CONTENT_LASTMOD,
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
        lastModified: CONTENT_LASTMOD,
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      }));
  } catch {
    cheapestMonthEntries = [];
  }

  return [
    {
      url: base,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${base}/alerts`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${base}/terms`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${base}/privacy`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${base}/refunds`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${base}/contact`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${base}/advertise`,
      lastModified: '2026-12-15',
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/faq`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/about`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${base}/fare-data`,
      lastModified: '2026-12-17',
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${base}/kansas`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${base}/guides`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/guides/cheap-flights`,
      lastModified: '2026-12-22',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/when-to-book`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/mistake-fares`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/how-fare-alerts-work`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/cheap-southwest-flights`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/last-minute-flights`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/cheap-flights-to-europe`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/points-vs-cash`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/guides/flying-with-kids`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/blog`,
      lastModified: '2026-12-22',
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/essential-air-service-december-2026`,
      lastModified: '2026-12-22',
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/how-to-set-a-target-price`,
      lastModified: '2026-12-21',
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/why-flight-prices-change`,
      lastModified: '2026-12-15',
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/when-your-fare-alert-fires`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/before-you-book-that-cheap-fare`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/cheapest-flight-different-airport`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/cheapest-month-to-fly-to-las-vegas`,
      lastModified: '2026-12-15',
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/flight-price-dropped-after-booking`,
      lastModified: '2026-12-15',
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog/what-to-do-on-a-long-layover`,
      lastModified: '2026-12-15',
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/deal-map`,
      lastModified: '2026-12-15',
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${base}/deals`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${base}/routes`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // Route price-history pages with enough observed history to index.
    ...routeEntries,
    {
      url: `${base}/cheapest-dates`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/weekend-getaways`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${base}/pricing`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/anywhere`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/lounges`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/rebooking`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${base}/airports`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // One hub page per tracked airport — fare drops, cheapest
    // destinations and lounges.
    ...TRACKED_AIRPORTS.map((code) => ({
      url: `${base}/airports/${code}`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    {
      url: `${base}/airports/small`,
      lastModified: '2026-12-18',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${base}/airports/small/study`,
      lastModified: '2026-12-21',
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    // Practical small-airport guides (Dec 18, 2026 strategy).
    ...SMALL_AIRPORT_GUIDES.map((g) => ({
      url: `${base}/airports/${g.code}/guide`,
      lastModified: '2026-12-18',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: `${base}/destinations`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // Mirror pages: cheap flights into each tracked airport.
    ...TRACKED_AIRPORTS.map((code) => ({
      url: `${base}/destinations/${code}`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    {
      url: `${base}/good-price-checker`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/baggage-fees`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/lounge-access`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/flight-time-calculator`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/cheapest-month`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // Cheapest-month pages with enough ranked months to index.
    ...cheapestMonthEntries,
    {
      url: `${base}/layovers`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // One layover guide per tracked airport.
    ...LAYOVER_GUIDES.map((guide) => ({
      url: `${base}/layovers/${guide.code}`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    {
      url: `${base}/passport-checker`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/credits`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${base}/install`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${base}/feeds`,
      lastModified: '2026-12-16',
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${base}/embed`,
      lastModified: CONTENT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];
}
