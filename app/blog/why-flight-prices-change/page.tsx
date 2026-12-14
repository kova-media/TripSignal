import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import '../../legal.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Why flight prices change every day",
  description: "The same seat can cost three different prices in a week. Here\\u2019s what moves a fare \\u2014 and what you can actually do about it.",
  path: "/blog/why-flight-prices-change",
  type: 'article',
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Why flight prices change every day',
  description: 'The same seat can cost three different prices in a week. Here\u2019s what moves a fare \u2014 and what you can actually do about it.',
  datePublished: '2026-11-30',
  mainEntityOfPage: 'https://tripsignal.travel/blog/why-flight-prices-change',
  url: 'https://tripsignal.travel/blog/why-flight-prices-change',
  image: 'https://tripsignal.travel/og-image.png',
  author: { '@id': 'https://tripsignal.travel/#organization' },
  publisher: { '@id': 'https://tripsignal.travel/#organization' },
};
const breadcrumbJsonLdData = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: 'Why flight prices change every day', path: '/blog/why-flight-prices-change' },
]);

export default function WhyFlightPricesChangePage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal blog</p>
          <h1>Why flight prices change every day</h1>
          <p>The same seat can cost three different prices in a week. Here&rsquo;s what&rsquo;s moving it &mdash; and what you can actually do about it.</p>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>November 30, 2026</p>
        </header>
        <div className="legal-body">
          <section>
            <h2>Airlines don&rsquo;t price seats like products on a shelf</h2>
            <p>
              A seat on a flight is priced by demand, not by what it costs the airline to fly
              it. Each flight has a limited number of seats at each price. When the cheapest
              seats sell out, the next price up is what you see. When demand is soft, the
              airline lowers the price to fill the plane. The fare you see is a snapshot of
              that moment &mdash; not a fixed price for the route.
            </p>
          </section>
          <section>
            <h2>What actually moves the price</h2>
            <p>
              How full the flight is matters most. A flight that is nearly sold out has no
              reason to discount, and a flight with seats to fill does. How close departure
              is matters too: prices usually climb as the date approaches, because the people
              booking late are often the ones who have to travel. The season, the day of the
              week, and whether another airline flies the same route all push the price
              around as well. Sales and promotions come and go on top of all of that.
            </p>
          </section>
          <section>
            <h2>Why the price you saw yesterday is gone</h2>
            <p>
              Usually because someone bought the last seat at that price, or because the
              airline adjusted its fares overnight. It is not personal, and it is not a trick
              aimed at you &mdash; the same thing happens to everyone watching the same flight.
              That is also why refreshing the price every hour does not help much: you are
              watching a number that moves for reasons you cannot see, and the move you are
              waiting for can happen while you are asleep.
            </p>
          </section>
          <section>
            <h2>What to do about it</h2>
            <p>
              Stop trying to guess the perfect day to book &mdash; there is no single cheapest
              day, and the booking window matters far more than the weekday. Instead, decide
              the price you would actually be happy paying, and let something watch for it.
              A fare alert checks the route on a schedule and emails you the moment the price
              drops under your target, so you catch the move even when you are not looking.
              Flexibility helps too: shifting your trip by a day or two can matter more than
              anything else you do. Read our guide on{' '}
              <a href="/guides/when-to-book">when to book flights for the lowest fare</a>{' '}
              for more on timing, look at your route&rsquo;s{' '}
              <a href="/routes">price history</a> to see how much it actually moves, and{' '}
              <a href="/alerts">set an alert</a> on the route you care about.
            </p>
          </section>
        </div>
      </article>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <JsonLd data={breadcrumbJsonLdData} />
    </main>
  );
}
