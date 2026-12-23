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
  title: "How to Find Last-Minute Flights",
  description: "Last-minute fares are usually the most expensive ones — but not always. When a late booking can work, and what helps.",
  path: "/guides/last-minute-flights",
  type: 'article',
  image: articleOgImage('last-minute-flights'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How to find last-minute flights',
  description: 'Last-minute fares are usually the most expensive ones — but not always. When a late booking can work, and what helps.',
  mainEntityOfPage: 'https://tripsignal.travel/guides/last-minute-flights',
  url: 'https://tripsignal.travel/guides/last-minute-flights',
  image: articleOgImage('last-minute-flights').url,
  author: { '@id': 'https://tripsignal.travel/#organization' },
  publisher: { '@id': 'https://tripsignal.travel/#organization' },
};
const breadcrumbJsonLdData = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Guides', path: '/guides' },
  { name: 'How to find last-minute flights', path: '/guides/last-minute-flights' },
]);

export default function LastMinuteFlightsGuidePage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal guides</p>
          <h1>How to find last-minute flights</h1>
          <p>Last-minute fares are usually the most expensive ones. Here&rsquo;s when a late booking can work — and what helps.</p>
        </header>
        <ArticleHero slug="last-minute-flights" />
        <div className="legal-body">
          <section>
            <h2>Why last-minute is usually expensive</h2>
            <p>
              Airlines price seats by demand, and the people buying days before departure
              are usually the ones who have to travel — business travelers and anyone
              with a fixed date. That&rsquo;s why the cheapest seats are normally gone
              weeks ahead, and what&rsquo;s left is priced for people with no choice.
              Counting on a last-minute drop is a gamble, not a plan.
            </p>
          </section>
          <section>
            <h2>When it can work</h2>
            <p>
              A late booking works best when you&rsquo;re flexible about where you go
              and when you leave. Off-peak days — Tuesday and Wednesday departures,
              early-morning or late-night flights — are where unsold seats show up.
              Leisure routes in the shoulder season are far more likely to drop than
              business-heavy routes on a Monday morning. If the destination is fixed
              and the date is fixed, don&rsquo;t wait.
            </p>
          </section>
          <section>
            <h2>What helps</h2>
            <p>
              Check nearby airports, not just your home one — a short drive can open
              up a different set of flights. Try one-way tickets in each direction
              instead of a round trip; sometimes two one-ways undercut the round-trip
              price. And compare the fare with bags included: a cheap base fare with
              a paid carry-on and a paid checked bag can end up costing more than the
              straightforward fare.
            </p>
          </section>
          <section>
            <h2>Let a watch do the waiting</h2>
            <p>
              If your dates are set but you haven&rsquo;t bought yet, set a fare watch
              with your target price and let it check for you. If the fare drops, you
              get an email when a check finds it — which beats refreshing the booking
              page every few hours. If it never drops, you&rsquo;ve lost nothing and
              you still book when you have to.
            </p>
          </section>
          <section>
            <h2>Flexibility is the discount</h2>
            <p>
              The late fares worth booking are almost always on routes and dates you did
              not start with. If the destination can move, scan <a href="/anywhere">anywhere
              fares</a> from your home airport and take the cheap seat that exists instead
              of the expensive one you wanted. The <a href="/deal-map">Deal Map</a> shows
              where fares just dropped, with the price and the date we saw it, which is
              the fastest way to see whether a late trip is worth taking at all.
            </p>
          </section>
          <section>
            <h2>Know when to stop waiting</h2>
            <p>
              A fare can look high and still be the best price that route is going to
              offer. Before you gamble on another day, run it through the
              <a href="/good-price-checker"> good price checker</a> to see how it compares
              with fares we have checked on that route. If it sits near the recent low,
              book it. Waiting past that point usually trades a known fare for a worse
              one, and the closer departure gets, the fewer seats are left to discount.
            </p>
          </section>
          <section>
            <h2>More guides</h2>
            <p>
              <a href="/guides/when-to-book">When to book flights for the lowest fare</a> · <a href="/guides/cheap-flights">How to find cheap flights</a> · <a href="/guides/mistake-fares">Mistake fares: how to spot one</a>
            </p>
          </section>
          <p style={{ marginTop: 48 }}>
            <a href="/alerts">Set up a fare watch</a>, scan <a href="/weekend-getaways">weekend getaways</a> and <a href="/deals">fare drops</a>, and compare the true total with <a href="/baggage-fees">baggage fees</a> included.
          </p>
        </div>
      </article>
            <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <JsonLd data={breadcrumbJsonLdData} />
    </main>
  );
}
