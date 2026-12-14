import type { Metadata } from 'next';
import Brand from '@/components/brand';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import '../legal.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Flight Deal Guides",
  description: "Practical guides from TripSignal on finding cheap flights and booking at the right time.",
  path: "/guides",
  type: 'article',
});

const guides = [
  {
    href: '/guides/cheap-flights',
    title: 'How to find cheap flights',
    description: 'Honest, practical advice on finding lower fares: flexible dates, fare alerts, alternate airports, and more.',
  },
  {
    href: '/guides/when-to-book',
    title: 'When to book flights for the lowest fare',
    description: 'What the research actually says about booking windows — and why watching beats guessing.',
  },
  {
    href: '/guides/mistake-fares',
    title: 'Mistake fares: how they happen and how to catch one',
    description: 'What a mistake fare is, why it disappears fast, and what to do when you find one.',
  },
  {
    href: '/guides/how-fare-alerts-work',
    title: 'How fare alerts work',
    description: 'How a fare alert watches a route for you, what makes it fire, and how to set one up.',
  },
  {
    href: '/guides/cheap-southwest-flights',
    title: 'How to find cheap Southwest flights',
    description: 'Southwest changed its fares, bags, and seating in 2025–2026. How the new system works and where the cheap seats are.',
  },
  {
    href: '/guides/last-minute-flights',
    title: 'How to find last-minute flights',
    description: 'Last-minute fares are usually the most expensive ones — but not always. When a late booking can work, and what actually helps.',
  },
  {
    href: '/guides/cheap-flights-to-europe',
    title: 'How to find cheap flights to Europe',
    description: 'Europe fares swing more than domestic ones. Shoulder season, booking windows, and routing choices that actually cut the price.',
  },
  {
    href: '/guides/points-vs-cash',
    title: 'Points vs. cash: how to decide',
    description: 'Should you pay with points or cash? Work out what a point is actually worth, and when each one wins.',
  },
  {
    href: '/guides/flying-with-kids',
    title: 'Flying with kids without overpaying',
    description: 'Family flights cost more than the fare: seats together, bags, and school-break prices. How to keep a family trip affordable.',
  },
];

const guidesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Flight Deal Guides',
  url: 'https://tripsignal.travel/guides',
  description: 'Practical guides from TripSignal on finding cheap flights and booking at the right time.',
  hasPart: guides.map((guide) => ({
    '@type': 'Article',
    headline: guide.title,
    url: `https://tripsignal.travel${guide.href}`,
  })),
};

export default function GuidesPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Flight deal guides</h1>
          <p>Practical advice on finding cheap flights and booking at the right time. No hype — just what works.</p>
        </header>
        <div className="legal-body">
          {guides.map((guide) => (
            <section key={guide.href}>
              <h2><a href={guide.href}>{guide.title}</a></h2>
              <p>{guide.description}</p>
            </section>
          ))}
          <p style={{ marginTop: 48 }}>
            Tools: <a href="/good-price-checker">good price checker</a> (is a fare actually
            low for its route?), <a href="/baggage-fees">baggage fee comparison</a>,{' '}
            <a href="/lounge-access">lounge access checker</a>, the{' '}
            <a href="/flight-time-calculator">flight time and arrival calculator</a>, and the{' '}
            <a href="/passport-checker">passport and entry checker</a>. Browse{' '}
            <a href="/airports">airport hubs</a>, <a href="/destinations">destinations</a>, and{' '}
            <a href="/routes">route price histories</a> for the fares behind the advice. Also:{' '}
            <a href="/cheapest-dates">cheapest dates</a>,{' '}
            <a href="/weekend-getaways">weekend getaways</a>,{' '}
            <a href="/rebooking">rebooking alerts</a>,{' '}
            <a href="/cheapest-month">cheapest month by route</a>,{' '}
            <a href="/layovers">layover guides</a>, and the{' '}
            <a href="/embed">embeddable deals widget</a>.
          </p>
          <p>
            Questions? <a href="/faq">Read the FAQ</a> or <a href="/contact">contact us</a>.
          </p>
        </div>
      </article>
            <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guidesJsonLd) }} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }])} />
    </main>
  );
}
