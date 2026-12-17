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
  description: "Last-minute fares are usually the most expensive ones — but not always. When a late booking can work, and what actually helps.",
  path: "/guides/last-minute-flights",
  type: 'article',
  image: articleOgImage('last-minute-flights'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How to find last-minute flights',
  description: 'Last-minute fares are usually the most expensive ones — but not always. When a late booking can work, and what actually helps.',
  mainEntityOfPage: 'https://tripsignal.travel/guides/last-minute-flights',
  url: 'https://tripsignal.travel/guides/last-minute-flights',
  image: 'https://tripsignal.travel/og-image.png',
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
          <p>Last-minute fares are usually the most expensive ones. Here&rsquo;s when a late booking can work — and what actually helps.</p>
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
            <h2>What actually helps</h2>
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
