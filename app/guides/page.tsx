import type { Metadata } from 'next';
import Brand from '@/components/brand';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import '../legal.css';
import '../listing-cards.css';
import Image from 'next/image';
import { TOPIC_PHOTOS, topicPhotoUrl } from '@/lib/topic-photos';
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
    tag: 'Basics',
    photo: 'cheap-flights',
    title: 'How to find cheap flights',
    description: 'Honest, practical advice on finding lower fares: flexible dates, fare alerts, alternate airports, and more.',
  },
  {
    href: '/guides/when-to-book',
    tag: 'Timing',
    photo: 'when-to-book',
    title: 'When to book flights for the lowest fare',
    description: 'What the research actually says about booking windows — and why watching beats guessing.',
  },
  {
    href: '/guides/mistake-fares',
    tag: 'Deals',
    photo: 'mistake-fares',
    title: 'Mistake fares: how they happen and how to catch one',
    description: 'What a mistake fare is, why it disappears fast, and what to do when you find one.',
  },
  {
    href: '/guides/how-fare-alerts-work',
    tag: 'Alerts',
    photo: 'how-fare-alerts-work',
    title: 'How fare alerts work',
    description: 'How a fare alert watches a route for you, what makes it fire, and how to set one up.',
  },
  {
    href: '/guides/cheap-southwest-flights',
    tag: 'Airlines',
    photo: 'cheap-southwest-flights',
    title: 'How to find cheap Southwest flights',
    description: 'Southwest changed its fares, bags, and seating in 2025–2026. How the new system works and where the cheap seats are.',
  },
  {
    href: '/guides/last-minute-flights',
    tag: 'Timing',
    photo: 'last-minute-flights',
    title: 'How to find last-minute flights',
    description: 'Last-minute fares are usually the most expensive ones — but not always. When a late booking can work, and what actually helps.',
  },
  {
    href: '/guides/cheap-flights-to-europe',
    tag: 'Europe',
    photo: 'cheap-flights-to-europe',
    title: 'How to find cheap flights to Europe',
    description: 'Europe fares swing more than domestic ones. Shoulder season, booking windows, and routing choices that actually cut the price.',
  },
  {
    href: '/guides/points-vs-cash',
    tag: 'Points',
    photo: 'points-vs-cash',
    title: 'Points vs. cash: how to decide',
    description: 'Should you pay with points or cash? Work out what a point is actually worth, and when each one wins.',
  },
  {
    href: '/guides/flying-with-kids',
    tag: 'Families',
    photo: 'flying-with-kids',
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
      <article className="legal-content shell listing-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Flight deal guides</h1>
          <p>Practical advice on finding cheap flights and booking at the right time. No hype — just what works.</p>
        </header>
        <div className="legal-body listing-body">
          <div className="article-grid">
            {guides.map((guide) => {
              const photo = TOPIC_PHOTOS[guide.photo];
              return (
                <a className="article-card" key={guide.href} href={guide.href}>
                  <span className="article-card-photo">
                    <Image src={topicPhotoUrl(photo, 720)} alt={photo.alt} width={720} height={405} sizes="(max-width: 640px) 112px, (max-width: 980px) 50vw, 400px" loading="lazy" style={{ objectPosition: photo.focal }} />
                    <span className="article-chip">{guide.tag}</span>
                  </span>
                  <span className="article-card-body">
                    <h2>{guide.title}</h2>
                    <p>{guide.description}</p>
                    <span className="article-meta"><b>Read the guide →</b></span>
                  </span>
                </a>
              );
            })}
          </div>
          <section className="listing-links">
            <h2>Tools behind the advice</h2>
            <p>Real fares we checked, not estimates. Is a fare actually low for its route? Check it before you book.</p>
            <div className="chip-row">
              <a href="/good-price-checker">Good price checker</a>
              <a href="/baggage-fees">Baggage fees</a>
              <a href="/lounge-access">Lounge access checker</a>
              <a href="/flight-time-calculator">Flight time calculator</a>
              <a href="/passport-checker">Passport checker</a>
              <a href="/cheapest-dates">Cheapest dates</a>
              <a href="/weekend-getaways">Weekend getaways</a>
              <a href="/rebooking">Rebooking alerts</a>
              <a href="/cheapest-month">Cheapest month by route</a>
              <a href="/layovers">Layover guides</a>
              <a href="/embed">Embeddable deals widget</a>
              <a href="/airports">Airport hubs</a>
              <a href="/destinations">Destinations</a>
              <a href="/routes">Route price histories</a>
            </div>
          </section>
          <p style={{ marginTop: 28 }}>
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
