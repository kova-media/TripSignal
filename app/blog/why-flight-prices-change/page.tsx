import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import '../../legal.css';
import '../../article-hero.css';
import ArticleHero from '@/components/article-hero';
import { articleOgImage } from '@/lib/article-heroes';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Why flight prices change every day",
  description: "Why flight prices change every day: seats sell, fare buckets close, and airlines reprice. What moves a fare, and how to catch the drop.",
  path: "/blog/why-flight-prices-change",
  type: 'article',
  image: articleOgImage('why-flight-prices-change'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Why flight prices change every day',
  description: 'Why flight prices change every day: seats sell, fare buckets close, and airlines reprice. What moves a fare, and how to catch the drop.',
  datePublished: '2026-11-30',
  dateModified: '2026-12-15',
  mainEntityOfPage: 'https://tripsignal.travel/blog/why-flight-prices-change',
  url: 'https://tripsignal.travel/blog/why-flight-prices-change',
  image: articleOgImage('why-flight-prices-change').url,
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
          <p>The same seat can cost three different prices in a week. Here is what is moving it, and what you can actually do about it.</p>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>November 30, 2026 · Updated December 15, 2026</p>
        </header>
        <ArticleHero slug="why-flight-prices-change" />
        <div className="legal-body">
          <section>
            <h2>Why flight prices change every day, in short</h2>
            <p>
              Flight prices change every day because the number of cheap seats on each
              flight changes every day. Airlines sell a limited block of seats at each
              price. When that block sells out, the next price up is what you see. When
              bookings are slow, the airline can open cheaper seats again to fill the
              plane. Nothing about the flight changed. The inventory did.
            </p>
            <ul>
              <li><strong>Cheap seats sell out.</strong> The lowest fare is a limited block, not the price of every seat.</li>
              <li><strong>Departure gets closer.</strong> Late bookers often have to travel, so fares usually climb.</li>
              <li><strong>Demand shifts.</strong> Weekends, holidays, events, and school breaks fill planes faster.</li>
              <li><strong>Airlines reprice.</strong> Sales start and end, and competitors match or undercut each other.</li>
              <li><strong>Your dates move.</strong> Shifting a trip by a day can land on a flight with cheaper seats left.</li>
            </ul>
            <p>
              That is the whole answer. The rest of this post is what it means for
              booking, with real routes you can check.
            </p>
          </section>
          <section>
            <h2>Airlines do not price seats like products on a shelf</h2>
            <p>
              A seat is priced by demand, not by what it costs the airline to fly it.
              Each flight has a limited number of seats at each price. When the cheapest
              seats sell out, the next price up is what you see. When demand is soft, the
              airline lowers the price to fill the plane. The fare you see is a snapshot
              of that moment, not a fixed price for the route.
            </p>
          </section>
          <section>
            <h2>What actually moves the price</h2>
            <ul>
              <li><strong>How full the flight is.</strong> This matters most. A nearly sold out flight has no reason to discount.</li>
              <li><strong>How close departure is.</strong> Prices usually climb as the date approaches.</li>
              <li><strong>Season and day of week.</strong> Peak dates fill first and cost more.</li>
              <li><strong>Competition.</strong> Another airline on the same route keeps fares honest.</li>
              <li><strong>Sales.</strong> Promotions come and go on top of all of that.</li>
            </ul>
          </section>
          <section>
            <h2>Why the price you saw yesterday is gone</h2>
            <p>
              Usually because someone bought the last seat at that price, or because the
              airline adjusted its fares overnight. It is not personal, and it is not a
              trick aimed at you. The same thing happens to everyone watching the same
              flight. Refreshing the price every hour does not help much either: you are
              watching a number that moves for reasons you cannot see, and the move you
              are waiting for can happen while you are asleep.
            </p>
          </section>
          <section>
            <h2>See it on real routes</h2>
            <p>
              TripSignal records the cheapest economy round trip it finds each time it
              checks a route, so the movement is visible instead of guessed at. A few
              route histories worth a look:
            </p>
            <ul>
              <li><a href="/routes/LAX/PHX">Los Angeles to Phoenix price history</a></li>
              <li><a href="/routes/ORD/LAS">Chicago to Las Vegas price history</a></li>
              <li><a href="/routes/LAX/LAS">Los Angeles to Las Vegas price history</a></li>
              <li><a href="/routes/ATL/LAS">Atlanta to Las Vegas price history</a></li>
              <li><a href="/routes/DFW/LAS">Dallas-Fort Worth to Las Vegas price history</a></li>
            </ul>
            <p>
              Each page shows the latest fare, the 30-day low and average, and every
              recent check behind those numbers. If a fare looks high or low and you are
              not sure which, run it through the{' '}
              <a href="/good-price-checker">good price checker</a>. If your dates can
              move by a month, the <a href="/cheapest-month">cheapest month pages</a>{' '}
              show which departure month has averaged lowest on each route we check.
            </p>
          </section>
          <section>
            <h2>What to do about it</h2>
            <ul>
              <li>Stop guessing the perfect booking day. There is no single cheapest day.</li>
              <li>Pick the price you would happily pay, then let an alert watch for it.</li>
              <li>Stay flexible by a day or two if you can. It often beats every other trick.</li>
              <li>Already booked? Prices can drop after you pay too. See <a href="/rebooking">rebooking alerts</a>.</li>
            </ul>
            <p>
              Read our guide on{' '}
              <a href="/guides/when-to-book">when to book flights for the lowest fare</a>{' '}
              for more on timing, look at your route in the{' '}
              <a href="/routes">price history index</a>, and{' '}
              <a href="/alerts">set an alert</a> on the route you care about. The alert
              checks on a schedule and emails you when the fare drops under your target,
              so you catch the move even when you are not looking.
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
