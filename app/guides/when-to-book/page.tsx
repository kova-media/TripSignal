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
  title: "When to Book Flights for the Lowest Fare",
  description: "What matters when timing a flight booking: booking windows, seasonality, and why fare monitoring beats guessing.",
  path: "/guides/when-to-book",
  type: 'article',
  image: articleOgImage('when-to-book'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'When to book flights for the lowest fare',
  description: 'What matters when timing a flight booking: booking windows, seasonality, and why fare monitoring beats guessing.',
  mainEntityOfPage: 'https://tripsignal.travel/guides/when-to-book',
  url: 'https://tripsignal.travel/guides/when-to-book',
  image: articleOgImage('when-to-book').url,
  author: { '@id': 'https://tripsignal.travel/#organization' },
  publisher: { '@id': 'https://tripsignal.travel/#organization' },
};
const breadcrumbJsonLdData = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Guides', path: '/guides' },
  { name: 'When to book flights for the lowest fare', path: '/guides/when-to-book' },
]);

export default function WhenToBookGuidePage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal guides</p>
          <h1>When to book flights for the lowest fare</h1>
          <p>There&rsquo;s no magic day. But there are patterns that show up in fare data.</p>
        </header>
        <ArticleHero slug="when-to-book" />
        <div className="legal-body">
          <section>
            <h2>The booking window matters more than the weekday</h2>
            <p>
              Studies consistently find that how far in advance you book matters far more than
              which day of the week you buy. For domestic trips, the sweet spot is typically a
              few weeks to a couple of months out; for international travel, it&rsquo;s often
              two to five months. Book too early and you miss later price drops; book too late
              and you pay for scarcity.
            </p>
          </section>
          <section>
            <h2>Seasonality drives prices</h2>
            <p>
              Summer, spring break, and the December holidays are the most expensive times to
              fly. Shoulder seasons — late spring and early fall — usually bring the lowest
              fares. If your schedule allows, shifting a trip by a few weeks into the shoulder
              season is one of the cheapest moves available.
            </p>
          </section>
          <section>
            <h2>Last-minute deals are unreliable</h2>
            <p>
              Airlines do occasionally drop unsold seats at the last minute, but counting on it
              is a gamble. Last-minute fares are more often the most expensive ones, especially
              on business-heavy routes. If you can&rsquo;t be flexible, book when you see a
              good price rather than hoping for a better one.
            </p>
          </section>
          <section>
            <h2>Why watching beats guessing</h2>
            <p>
              Every route has its own rhythm, and general rules can be wrong for your specific
              trip. That&rsquo;s what fare monitoring is for: set your target price, and get
              an email when a fare on your route hits it. TripSignal checks fares weekly
              or monthly on free, daily on Pro — so instead of wondering whether today is the
              right day to buy, you&rsquo;ll hear when a check finds your price.
            </p>
          </section>
          <section>
            <h2>Use your route&rsquo;s own history</h2>
            <p>
              General windows are a starting point. Your route has its own pattern, and
              TripSignal&rsquo;s checked fares show it: the <a href="/cheapest-month">cheapest
              month</a> page ranks months by average fare for routes we track, the
              <a href="/cheapest-dates"> cheapest dates</a> tool compares departure days inside
              a month, and each <a href="/routes">route price history</a> shows the low, the
              average, and how many checks those numbers rest on. If your route&rsquo;s low
              sits well under its average, waiting for a drop is a reasonable bet. If the
              fare barely moves, booking early costs you little.
            </p>
          </section>
          <section>
            <h2>Holidays and events break the pattern</h2>
            <p>
              Thanksgiving, Christmas, spring break, and a big event in the destination
              city all pull the booking window earlier. Seats on those dates sell to
              people with fixed plans, so the cheap inventory goes first and rarely comes
              back. For a holiday trip, set the watch as soon as your dates are firm and
              book when a fare lands near the route&rsquo;s recent low instead of holding
              out for a drop that may not come.
            </p>
          </section>
          <section>
            <h2>More guides</h2>
            <p>
              <a href="/guides/cheap-flights">How to find cheap flights</a> · <a href="/guides/last-minute-flights">How to find last-minute flights</a> · <a href="/guides/points-vs-cash">Points vs. cash: how to decide</a>
            </p>
          </section>
          <p style={{ marginTop: 48 }}>
            <a href="/alerts">Set up a fare watch</a>, check a route&rsquo;s <a href="/routes">price history</a> to see its own rhythm, or browse <a href="/deals">current fare drops</a>.
          </p>
        </div>
      </article>
            <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <JsonLd data={breadcrumbJsonLdData} />
    </main>
  );
}
