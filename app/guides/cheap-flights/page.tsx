import type { Metadata } from 'next';
import Brand from '@/components/brand';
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
  title: "How to Find Cheap Flights",
  description: "A step-by-step way to find cheap flights: pick dates from fare history, compare airports, set a target price, and check the full trip cost before booking.",
  path: "/guides/cheap-flights",
  type: 'article',
  image: articleOgImage('cheap-flights'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How to find cheap flights',
  description: 'A step-by-step way to find cheap flights: pick dates from fare history, compare airports, set a target price, and check the full trip cost before booking.',
  mainEntityOfPage: 'https://tripsignal.travel/guides/cheap-flights',
  url: 'https://tripsignal.travel/guides/cheap-flights',
  image: articleOgImage('cheap-flights').url,
  dateModified: '2026-12-22',
  author: { '@id': 'https://tripsignal.travel/#organization' },
  publisher: { '@id': 'https://tripsignal.travel/#organization' },
};
const breadcrumbJsonLdData = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Guides', path: '/guides' },
  { name: 'How to find cheap flights', path: '/guides/cheap-flights' },
]);

export default function CheapFlightsGuidePage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal guides</p>
          <h1>How to find cheap flights</h1>
          <p>Start with the dates and airports. Then set a price and let the fare come to you.</p>
          <p>Updated December 22, 2026.</p>
        </header>
        <ArticleHero slug="cheap-flights" />
        <div className="legal-body">
          <section>
            <h2>Start with what the route usually costs</h2>
            <p>
              A fare is only cheap next to what the same route normally charges. Before you
              search dates, look at the route&rsquo;s <a href="/routes">price history</a>:
              TripSignal records the cheapest economy round trip it finds each time it checks
              a route, so the page shows the latest fare beside the recent low and the recent
              average. If today&rsquo;s price sits near the low, booking now is reasonable. If
              it sits well above the average, you have room to wait.
            </p>
            <p>
              No history for your route yet? Put a fare you found into the{' '}
              <a href="/good-price-checker">good price checker</a> and compare it with the
              fares TripSignal has recorded on similar routes. Either way, you start from a
              number instead of a feeling.
            </p>
          </section>
          <section>
            <h2>Be flexible with dates</h2>
            <p>
              Date flexibility moves the price more than any other choice you control. Friday
              evening and Sunday evening departures carry weekend demand, and the same seat a
              day or two away often costs less. Holidays work the same way: the days everyone
              wants are priced for it, and the days beside them are not.
            </p>
            <p>
              Work from the month inward. The <a href="/cheapest-month">cheapest month pages</a>{' '}
              rank departure months for a route once enough checks are recorded. Once a month
              looks right, <a href="/cheapest-dates">cheapest dates</a> narrows it to the
              departure days worth checking first. If your dates cannot move at all, read{' '}
              <a href="/guides/when-to-book">when to book flights for the lowest fare</a>{' '}
              and set an alert instead of refreshing search results.
            </p>
          </section>
          <section>
            <h2>Check alternate airports</h2>
            <p>
              Big metro areas often have two or three airports, and fares between them can
              differ by more than the cost of getting to the farther one. Price the whole
              trip, though: a cheaper ticket plus an expensive ride to the airport can lose
              to the convenient option. Parking belongs in that math too, especially on a
              long trip.
            </p>
            <p>
              The same logic works at the other end. Flying into a nearby city and driving
              the last stretch sometimes beats the direct airport by a wide margin. Browse{' '}
              <a href="/airports">airport hubs</a> for fare drops by departure airport and{' '}
              <a href="/destinations">destination pages</a> for the cheapest fares into each
              city TripSignal tracks.
            </p>
          </section>
          <section>
            <h2>Set a target price and wait</h2>
            <p>
              Fares move as seats sell and airlines reprice, so the price you see today is
              one sample, not a verdict. Pick a target from the route history: near the
              recent low if your dates are flexible, below the recent average if they are
              not. Then <a href="/alerts">set up a fare watch</a> with that price. TripSignal
              checks on a schedule, weekly on the free plan and daily on Pro, and emails you
              when a check finds a fare under your target.
            </p>
            <p>
              The target is a commitment, not a wish. Choose the number at which you would
              book today without checking three other sites first, because a fare under your
              target does not wait while you think it over. The{' '}
              <a href="/guides/how-fare-alerts-work">fare alerts guide</a> walks through
              setting one up.
            </p>
          </section>
          <section>
            <h2>Compare the full trip cost</h2>
            <p>
              The cheapest ticket is not always the cheapest trip. Basic economy fares can
              leave out seat selection and a full-size carry-on, and a checked bag can erase
              the gap between two airlines. Run the finalists through the{' '}
              <a href="/baggage-fees">baggage fee comparison</a> before you decide, and check
              what changing the ticket would cost if your plans move.
            </p>
            <p>
              Stops belong in the comparison as well. A one-stop itinerary that saves a
              little money and adds four hours is a trade, not a bargain. Price your time
              the way you price the bag.
            </p>
          </section>
          <section>
            <h2>Book directly with the airline when you can</h2>
            <p>
              Third-party sites occasionally undercut the airline, but booking direct usually
              means simpler changes, faster help when a flight is disrupted, and full
              frequent-flyer credit. Compare prices wherever you like, then check the
              airline&rsquo;s own site before you buy. TripSignal sends alerts and does not
              sell tickets, so the booking always happens with the airline or the seller
              showing the fare.
            </p>
          </section>
          <section>
            <h2>Skip the fare myths</h2>
            <p>
              Clearing cookies or searching in incognito mode does not reliably lower
              prices. There is no magic weekday to buy, either. What matters is the route,
              the season, and how full the flight already is. Watching the fare beats
              guessing at it, which is the whole reason the alert exists.
            </p>
          </section>
          <section>
            <h2>The short version</h2>
            <p>
              Check the route history so you know what cheap looks like. Move the dates if
              you can. Price the nearby airports with the ride and parking included. Set a
              target you would book at, and let the watch do the checking. When the alert
              fires, compare the full cost with bags included, then book.
            </p>
          </section>
          <p style={{ marginTop: 48 }}>
            <a href="/alerts">Set up a fare watch</a>, browse <a href="/deals">current fare drops</a>, or check a route&rsquo;s <a href="/routes">price history</a> before you book.
          </p>
        </div>
      </article>
            <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <JsonLd data={breadcrumbJsonLdData} />
    </main>
  );
}
