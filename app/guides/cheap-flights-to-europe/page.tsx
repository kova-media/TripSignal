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
  title: "How to Find Cheap Flights to Europe",
  description: "Europe fares swing more than domestic ones. Shoulder season, booking windows, and routing choices that actually cut the price.",
  path: "/guides/cheap-flights-to-europe",
  type: 'article',
  image: articleOgImage('cheap-flights-to-europe'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How to find cheap flights to Europe',
  description: 'Europe fares swing more than domestic ones. Shoulder season, booking windows, and routing choices that actually cut the price.',
  mainEntityOfPage: 'https://tripsignal.travel/guides/cheap-flights-to-europe',
  url: 'https://tripsignal.travel/guides/cheap-flights-to-europe',
  image: articleOgImage('cheap-flights-to-europe').url,
  author: { '@id': 'https://tripsignal.travel/#organization' },
  publisher: { '@id': 'https://tripsignal.travel/#organization' },
};
const breadcrumbJsonLdData = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Guides', path: '/guides' },
  { name: 'How to find cheap flights to Europe', path: '/guides/cheap-flights-to-europe' },
]);

export default function CheapFlightsToEuropeGuidePage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal guides</p>
          <h1>How to find cheap flights to Europe</h1>
          <p>Europe fares swing more than domestic ones. Here&rsquo;s what actually moves the price — and how to catch it low.</p>
        </header>
        <ArticleHero slug="cheap-flights-to-europe" />
        <div className="legal-body">
          <section>
            <h2>Fly the shoulder season</h2>
            <p>
              Summer is the most expensive time to cross the Atlantic, and the
              December holidays aren&rsquo;t far behind. Late spring and early
              fall — roughly April to early June, and September to October — are
              when the same routes cost far less, with decent weather still on
              the table. If your dates can move by a few weeks, shifting into the
              shoulder season is usually the single biggest saving available.
            </p>
          </section>
          <section>
            <h2>Book two to five months out</h2>
            <p>
              International fares reward a longer booking window than domestic
              ones. Two to five months ahead is the usual sweet spot: early
              enough that the cheap seats are still there, late enough that the
              airline has started pricing competitively. Book a year out and
              you&rsquo;ll often pay the opening price; book three weeks out and
              you&rsquo;re paying for scarcity.
            </p>
          </section>
          <section>
            <h2>Connections are usually cheaper than nonstop</h2>
            <p>
              A nonstop flight is worth paying for on a short trip, but on a
              transatlantic route a connection often knocks a meaningful amount
              off the fare. Midweek departures help too — Tuesday and Wednesday
              crossings are typically cheaper than Friday and Sunday. And check
              the return separately: sometimes two one-way tickets, or a
              different return day, undercut the round trip.
            </p>
          </section>
          <section>
            <h2>Think gateway, then hop</h2>
            <p>
              The cheapest way into Europe is often a major gateway city, then a
              short hop to where you&rsquo;re actually going. Budget carriers
              inside Europe fly short routes for very little, so a cheap
              transatlantic fare to a big hub plus a separate short flight can
              beat a direct fare to a smaller city — just leave a generous gap
              between the two bookings, since separate tickets don&rsquo;t protect
              you if the first flight is late.
            </p>
          </section>
          <section>
            <h2>Europe fares move — watch them</h2>
            <p>
              Transatlantic fares move more, and more often, than domestic ones:
              sales come and go, and a route can drop hundreds in a week. That
              makes it the best case for a fare watch. Set your target price for
              the trip and let TripSignal check it — when the fare lands where
              you want it, you&rsquo;ll get the email the same day.
            </p>
          </section>
          <section>
            <h2>More guides</h2>
            <p>
              <a href="/guides/cheap-flights">How to find cheap flights</a> · <a href="/guides/when-to-book">When to book flights for the lowest fare</a> · <a href="/guides/points-vs-cash">Points vs. cash: how to decide</a>
            </p>
          </section>
          <p style={{ marginTop: 48 }}>
            <a href="/alerts">Set up a fare watch</a>, check arrival times across time zones with the <a href="/flight-time-calculator">flight time calculator</a>, and see <a href="/lounge-access">which lounges you can get into</a> on a long layover.
          </p>
        </div>
      </article>
            <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <JsonLd data={breadcrumbJsonLdData} />
    </main>
  );
}
