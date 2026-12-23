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
  title: "What to do when your fare alert fires",
  description: "Your alert just fired and the fare is under your target. Here\\u2019s how to turn that email into a booked ticket \\u2014 fast.",
  path: "/blog/when-your-fare-alert-fires",
  type: 'article',
  image: articleOgImage('when-your-fare-alert-fires'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'What to do when your fare alert fires',
  description: 'Your alert just fired and the fare is under your target. Here\u2019s how to turn that email into a booked ticket \u2014 fast.',
  datePublished: '2026-11-30',
  mainEntityOfPage: 'https://tripsignal.travel/blog/when-your-fare-alert-fires',
  url: 'https://tripsignal.travel/blog/when-your-fare-alert-fires',
  image: articleOgImage('when-your-fare-alert-fires').url,
  author: { '@id': 'https://tripsignal.travel/#organization' },
  publisher: { '@id': 'https://tripsignal.travel/#organization' },
};
const breadcrumbJsonLdData = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: 'What to do when your fare alert fires', path: '/blog/when-your-fare-alert-fires' },
]);

export default function WhenYourFareAlertFiresPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal blog</p>
          <h1>What to do when your fare alert fires</h1>
          <p>Your alert just fired and the fare is under your target. Here&rsquo;s how to turn that email into a booked ticket &mdash; fast.</p>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>November 30, 2026</p>
        </header>
        <ArticleHero slug="when-your-fare-alert-fires" />
        <div className="legal-body">
          <section>
            <h2>Don&rsquo;t wait</h2>
            <p>
              A fare under your target does not stay there. The price you were emailed is
              the price right now, and the same forces that pushed it down can push it back
              up &mdash; another buyer takes the last cheap seat, or the airline adjusts its
              fares. Check it now, not tonight. The whole point of the alert is that you
              catch the move while it is still there.
            </p>
          </section>
          <section>
            <h2>Check the trip, not just the price</h2>
            <p>
              The alert fires on price. Before you book, make sure the rest of the trip still
              works: the dates, the airports, the number of stops, the departure and arrival
              times, and what is included &mdash; bags, seat selection, and change rules vary
              by airline and fare. A cheap fare on a flight you cannot actually take is not
              a deal. If everything checks out, book it.
            </p>
          </section>
          <section>
            <h2>Book it where the fare lives</h2>
            <p>
              TripSignal watches fares and alerts you; it does not sell tickets. Follow the
              link in the alert email and book where the fare is shown &mdash; usually the
              airline itself. Booking direct also makes changes and cancellations simpler
              later, since you are dealing with the airline rather than a middleman.
            </p>
          </section>
          <section>
            <h2>If the fare is gone</h2>
            <p>
              Sometimes you open the email and the price has already moved back up. That is
              normal &mdash; fares move both ways. Do not chase it by raising your target in
              frustration; leave the alert running. It will fire again the next time the
              price drops under your target, and the next drop may be lower than the one you
              missed. Read our guide on{' '}
              <a href="/guides/how-fare-alerts-work">how fare alerts work</a> for more on
              setting targets that actually catch the dips. Before you pay, run the fare
              through the <a href="/good-price-checker">good price checker</a> and add the{' '}
              <a href="/baggage-fees">baggage fees</a> so the total is the real total.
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
