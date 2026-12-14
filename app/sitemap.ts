import type { MetadataRoute } from 'next';
import { SEED_ROUTES, EXTRA_SEED_ROUTES } from '@/lib/seed-routes';
import { TRACKED_AIRPORTS } from '@/lib/airport-hubs';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : null;

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const base = siteUrl.replace(/\/$/, '');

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
    // One page per route TripSignal tracks — the price-history pages.
    ...[...SEED_ROUTES, ...EXTRA_SEED_ROUTES].map((route) => ({
      url: `${base}/routes/${route.origin}/${route.destination}`,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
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
      url: `${base}/flight-time-calculator`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/embed`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];
}
