import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';
import './brand.css';
import './tech.css';
import './color-fix.css';
import './mobile.css';
import './summary-fix.css';
import './ui-fixes.css';
import './selection-fix.css';
import './trip-extras.css';
import './discovery-layout-fix.css';
import './premium-ui.css';
import './flighty-ui.css';
import './destination-cleanup.css';
import './country-destination-fix.css';
import './design-system.css';
import './layout-width.css';
import './footer.css';
import './photos.css';
import './pwa.css';
import './mobile-app.css';
import './header-menu.css';
import PwaRegister from '@/components/pwa-register';
import MobileNav from '@/components/mobile-nav';
import EasterEggs from '@/components/easter-eggs';
import AnalyticsBeacon from '@/components/analytics-beacon';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
    : undefined;

const baseMetadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: 'TripSignal | Flight Price Alerts & Fare Monitoring', template: '%s | TripSignal' },
  description: 'TripSignal monitors flight fares and alerts you when prices match your target. Set route, dates, cabin and price once; we keep checking.',
  keywords: ['flight price alerts','flight fare alerts','flight price tracker','airfare price tracker','cheap flight alerts','flight fare monitoring','airfare alerts','track flight prices','flight deal alerts'],
  applicationName: 'TripSignal', category: 'travel', creator: 'TripSignal', publisher: 'TripSignal',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: { type: 'website', siteName: 'TripSignal', title: 'TripSignal | Flight Price Alerts & Fare Monitoring', description: 'Set your route, dates and target price. TripSignal keeps watching flight fares and alerts you when a fare matches.', locale: 'en_US', url: siteUrl?.toString(), images: [{ url: '/og-card.jpg', width: 1200, height: 630, alt: 'TripSignal: stop checking flight prices, get alerted when a fare drops under your target' }] },
  twitter: { card: 'summary_large_image', title: 'TripSignal | Flight Price Alerts & Fare Monitoring', description: 'Track flight prices and get alerted when fares match your criteria.', images: ['/og-card.jpg'] },
  manifest: '/manifest.webmanifest', themeColor: '#0B0F14',
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg', apple: '/apple-touch-icon.png' },
  appleWebApp: { capable: true, title: 'TripSignal', statusBarStyle: 'black-translucent' },
};

// Admin pages must carry ONLY the admin manifest in the initial HTML.
// Nested admin-layout metadata loses to the root manifest, and iOS reads
// start_url from that first manifest, so decide here by pathname
// (x-pathname set in middleware.ts).
export async function generateMetadata(): Promise<Metadata> {
  const pathname = (await headers()).get('x-pathname') ?? '';
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return {
      ...baseMetadata,
      applicationName: 'TripSignal Admin',
      manifest: '/admin-manifest-v3.webmanifest',
      icons: { icon: '/admin-icon-192.png', shortcut: '/admin-icon-192.png', apple: '/admin-apple-touch-icon.png' },
      appleWebApp: { capable: true, title: 'TripSignal Admin', statusBarStyle: 'black-translucent' },
      robots: { index: false, follow: false },
    };
  }
  return baseMetadata;
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': 'https://tripsignal.travel/#organization', name: 'TripSignal', description: 'Flight fare monitoring and price alert service.', url: 'https://tripsignal.travel/', logo: 'https://tripsignal.travel/icon-512.png', sameAs: ['https://www.instagram.com/tripsignal.travel/'] },
    { '@type': 'WebSite', '@id': 'https://tripsignal.travel/#website', name: 'TripSignal', url: 'https://tripsignal.travel/', description: 'Flight fare monitoring that alerts travelers when fares match their route, dates and target price.', publisher: { '@id': 'https://tripsignal.travel/#organization' }, inLanguage: 'en-US' },
    { '@type': 'Service', '@id': 'https://tripsignal.travel/#service', name: 'TripSignal Flight Fare Monitoring', serviceType: 'Flight fare monitoring and price alerts', provider: { '@id': 'https://tripsignal.travel/#organization' }, areaServed: 'Worldwide', description: 'A flight fare monitoring service that checks selected routes and alerts users when fares meet their criteria. TripSignal does not book flights.', offers: [{ '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD', description: 'One new watch each month.' }, { '@type': 'Offer', name: 'TripSignal Pro', price: '19.99', priceCurrency: 'USD', priceSpecification: { '@type': 'UnitPriceSpecification', price: '19.99', priceCurrency: 'USD', unitText: 'YEAR' }, description: 'Unlimited flight fare watches.' }] },
  ],
};

const themeScript = `(() => { try { const saved = localStorage.getItem('tripsignal-theme-v2'); document.documentElement.dataset.theme = saved === 'daylight' ? 'daylight' : 'redeye'; } catch { document.documentElement.dataset.theme = 'redeye'; } })();`;

// Travelpayouts Drive (installed Nov 24, Damian approved) — exact snippet from
// the Tripsignal project's Drive page (Manual installation). Loads
// https://tp-em.com/NTcyNTI3.js?t=572527, which monetizes pages.
const driveScript = `(function () { var script = document.createElement("script"); script.async = 1; script.setAttribute("data-cmp-ab","2"); script.src = 'https://tp-em.com/NTcyNTI3.js?t=572527'; document.head.appendChild(script); })();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="p:domain_verify" content="79c703205adfea57340a417993c142e9" />
        <meta name="toolfound-verify" content="35fd548e50873c65e8a68197fad21edd4eed91fb18a9a81e" />
        <meta name="toolfound-domain-verification" content="toolfound-verify=35fd548e50873c65e8a68197fad21edd4eed91fb18a9a81e" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <link rel="alternate" type="application/rss+xml" title="TripSignal fare drops" href="/rss.xml" />
        <link rel="alternate" type="application/rss+xml" title="TripSignal blog and airport guide updates" href="/blog/rss.xml" />
        {/* Google Analytics 4 (Dec 7, Damian approved) — Measurement ID G-V8SS8BQLME */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-V8SS8BQLME" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-V8SS8BQLME');`,
          }}
        />
        <script
          {...({
            nowprocket: '',
            'data-noptimize': '1',
            'data-cfasync': 'false',
            'data-wpfc-render': 'false',
            'seraph-accel-crit': '1',
            'data-no-defer': '1',
            'data-cmp-ab': '2',
          } as any)}
          dangerouslySetInnerHTML={{ __html: driveScript }}
        />
      </head>
      <body><script dangerouslySetInnerHTML={{ __html: themeScript }} />{children}<MobileNav /><EasterEggs /><Analytics /><AnalyticsBeacon /><PwaRegister /></body>
    </html>
  );
}
