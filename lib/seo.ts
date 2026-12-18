import type { Metadata } from 'next';

// Per-page metadata helper (SEO audit fix, Dec 14, 2026). Every page gets
// Open Graph / Twitter tags matching its own title, description and
// canonical instead of inheriting the homepage values from the root
// layout, a single "| TripSignal" brand suffix, and a description trimmed
// to search-result length.
const SITE = 'https://tripsignal.travel';

function trimDescription(description: string, max = 155): string {
  if (description.length <= max) return description;
  const cut = description.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : cut.length).replace(/[,;:—-]$/, '')}…`;
}

export function pageMetadata({
  title,
  description,
  path,
  robots,
  type = 'website',
  absoluteTitle = false,
  image,
}: {
  /** Page title without the brand suffix; the layout template adds it. */
  title: string;
  description: string;
  /** Canonical path, e.g. '/deals' or '/airports/MCI'. */
  path: string;
  robots?: Metadata['robots'];
  type?: 'website' | 'article';
  /** True when title already carries the brand (homepage). */
  absoluteTitle?: boolean;
  /** Optional page photo for OG/Twitter; defaults to the brand image. */
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const cleanTitle = title
    .replace(/\s*\|\s*TripSignal( Blog)?\s*$/, '')
    .replace(/\s*[—-]\s*TripSignal\s*$/, '');
  const fullTitle = absoluteTitle ? title : `${cleanTitle} | TripSignal`;
  const desc = trimDescription(description);
  const url = `${SITE}${path === '/' ? '/' : path}`;
  return {
    title: absoluteTitle ? { absolute: title } : cleanTitle,
    description: desc,
    alternates: { canonical: url },
    ...(robots ? { robots } : {}),
    openGraph: {
      type,
      siteName: 'TripSignal',
      title: fullTitle,
      description: desc,
      locale: 'en_US',
      url,
      images: [
        image ?? {
          url: '/og-card.jpg',
          width: 1200,
          height: 630,
          alt: 'TripSignal: stop checking flight prices, get alerted when a fare drops under your target',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      images: [image?.url ?? '/og-card.jpg'],
    },
  };
}
