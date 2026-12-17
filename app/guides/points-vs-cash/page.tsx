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
  title: "Points vs. Cash: How to Decide",
  description: "Should you pay with points or cash? Work out what a point is actually worth, and when each one wins.",
  path: "/guides/points-vs-cash",
  type: 'article',
  image: articleOgImage('points-vs-cash'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Points vs. cash: how to decide',
  description: 'Should you pay with points or cash? Work out what a point is actually worth, and when each one wins.',
  mainEntityOfPage: 'https://tripsignal.travel/guides/points-vs-cash',
  url: 'https://tripsignal.travel/guides/points-vs-cash',
  image: 'https://tripsignal.travel/og-image.png',
  author: { '@id': 'https://tripsignal.travel/#organization' },
  publisher: { '@id': 'https://tripsignal.travel/#organization' },
};
const breadcrumbJsonLdData = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Guides', path: '/guides' },
  { name: 'Points vs. cash: how to decide', path: '/guides/points-vs-cash' },
]);

export default function PointsVsCashGuidePage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal guides</p>
          <h1>Points vs. cash: how to decide</h1>
          <p>Points feel free, but they aren&rsquo;t. Here&rsquo;s how to work out what a point is actually worth — and when each way of paying wins.</p>
        </header>
        <ArticleHero slug="points-vs-cash" />
        <div className="legal-body">
          <section>
            <h2>Work out the value of a point</h2>
            <p>
              Take the cash price of the flight and divide it by the points price.
              A $300 flight that costs 25,000 points values each point at 1.2 cents
              (300 divided by 25,000). Do the same math for the return or the
              alternative dates you&rsquo;re considering — the value changes
              flight by flight. There&rsquo;s no single right answer; there&rsquo;s
              only the value on the flight in front of you.
            </p>
          </section>
          <section>
            <h2>When points win</h2>
            <p>
              Points usually win when the cash price is high: last-minute fares,
              peak holiday dates, and one-way tickets, where the cash price spikes
              but the award price often stays flat. If the cash fare is painful and
              the award price is reasonable, that&rsquo;s the trip to spend points
              on — you&rsquo;re getting more value out of every point.
            </p>
          </section>
          <section>
            <h2>When cash wins</h2>
            <p>
              Cash usually wins when the fare is cheap. A $120 flight that costs
              15,000 points values each point at 0.8 cents — a poor use of points
              you could spend later on a $600 flight. Cash also earns miles and
              counts toward airline status, which award tickets usually don&rsquo;t.
              And watch the fees: award tickets still charge taxes and carrier fees,
              so a &ldquo;free&rdquo; flight can still cost real money.
            </p>
          </section>
          <section>
            <h2>The hybrid move</h2>
            <p>
              You don&rsquo;t have to decide in advance. Set a fare watch on the
              cash price even if you plan to use points: if the cash fare drops
              below what the points are worth to you, pay cash and save the points
              for a trip where they&rsquo;re worth more. Watching the cash fare is
              what makes the comparison honest — without it, you&rsquo;re guessing
              at both prices.
            </p>
          </section>
          <p style={{ marginTop: 48 }}>
            <a href="/alerts">Set up a fare watch</a> on the cash price, and check whether that cash fare is actually good with the <a href="/good-price-checker">good price checker</a>.
          </p>
        </div>
      </article>
            <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <JsonLd data={breadcrumbJsonLdData} />
    </main>
  );
}
