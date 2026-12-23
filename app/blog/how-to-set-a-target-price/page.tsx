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
  title: "How to set a target price for your fare alert",
  description: "A fare alert is only as good as the target price you give it. How to pick a number that is ambitious but reachable, using your route's own price history.",
  path: "/blog/how-to-set-a-target-price",
  type: 'article',
  image: articleOgImage('how-to-set-a-target-price'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How to set a target price for your fare alert',
  description: 'A fare alert is only as good as the target price you give it. How to pick a number that is ambitious but reachable, using your route\'s own price history.',
  datePublished: '2026-12-21',
  mainEntityOfPage: 'https://tripsignal.travel/blog/how-to-set-a-target-price',
  url: 'https://tripsignal.travel/blog/how-to-set-a-target-price',
  image: articleOgImage('how-to-set-a-target-price').url,
  author: { '@id': 'https://tripsignal.travel/#organization' },
  publisher: { '@id': 'https://tripsignal.travel/#organization' },
};
const breadcrumbJsonLdData = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: 'How to set a target price for your fare alert', path: '/blog/how-to-set-a-target-price' },
]);

export default function HowToSetATargetPricePage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal blog</p>
          <h1>How to set a target price for your fare alert</h1>
          <p>Set the target too low and the alert never fires. Set it too high and it fires on a fare you could have had any day. Here is how to land in between.</p>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>December 21, 2026</p>
        </header>
        <ArticleHero slug="how-to-set-a-target-price" />
        <div className="legal-body">
          <section>
            <h2>Start with what the route actually costs</h2>
            <p>
              Most people pick a target from hope: the price they once saw, or the
              price they wish flights cost. A better starting point is the
              route&rsquo;s own recent history. TripSignal records the cheapest
              economy round trip it finds each time it checks a route, and the{' '}
              <a href="/routes">route price histories</a> show the latest fare, the
              recent low, and the recent average side by side. That spread tells you
              what is normal for your route and what counts as a genuinely low fare.
            </p>
            <p>
              If you are not sure whether a fare you are looking at is low or just
              looks low, run it through the{' '}
              <a href="/good-price-checker">good price checker</a> before you set
              anything. It compares the fare against the same recorded history.
            </p>
          </section>
          <section>
            <h2>Pick a number you would book without hesitating</h2>
            <p>
              The target is a commitment device, not a wish. Ask yourself: at what
              price would I book this trip today, without checking three other sites
              first? That number, or a little under it, is your target. If the honest
              answer is a price the route has never come close to in its recorded
              history, the alert will sit silent and you will end up booking late at
              whatever is left. Ambitious is fine. Fantasy is not.
            </p>
            <ul>
              <li><strong>Near the recent low:</strong> a fair target if your dates are flexible and departure is still weeks away.</li>
              <li><strong>Below the recent average:</strong> reasonable when you must travel on set dates and cannot risk waiting.</li>
              <li><strong>Far below anything recorded:</strong> only sensible if you genuinely will not take the trip unless the fare is exceptional.</li>
            </ul>
          </section>
          <section>
            <h2>Let your flexibility do the work</h2>
            <p>
              A target price cannot fix rigid dates. If you can shift departure by a
              day or two, or fly from a nearby airport, the same target becomes much
              easier to hit, because more flights get a chance to drop under it. Our
              post on{' '}
              <a href="/blog/cheapest-flight-different-airport">checking a different airport</a>{' '}
              covers how to do that without fooling yourself on driving time and
              parking. And if your month is flexible too, the{' '}
              <a href="/cheapest-month">cheapest month pages</a> show which departure
              month has averaged lowest on each route we check.
            </p>
          </section>
          <section>
            <h2>Adjust as departure gets closer</h2>
            <p>
              A target that made sense two months out may be unrealistic two weeks
              out, because fares usually climb as the plane fills. If your alert has
              not fired and departure is approaching, raise the target to a price you
              would still happily pay rather than holding out for a drop that may
              never come. The opposite also works: if the alert fires early and you
              have time, you can book, or lower the target and keep watching. Just
              know that a fare under your target today is not promised tomorrow.
              Our guide on{' '}
              <a href="/guides/when-to-book">when to book</a> covers that timing
              trade-off in more depth.
            </p>
          </section>
          <section>
            <h2>The bottom line</h2>
            <p>
              Look at what your route has actually cost, pick the price at which you
              would book without hesitating, and give the alert enough flexibility
              and time to find it. Then{' '}
              <a href="/alerts">set the alert</a> and stop refreshing. When it
              fires, our post on{' '}
              <a href="/blog/when-your-fare-alert-fires">what to do when your fare alert fires</a>{' '}
              walks through turning that email into a booked ticket.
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
