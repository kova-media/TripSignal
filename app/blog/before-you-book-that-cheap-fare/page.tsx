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
  title: "Before you book that cheap fare: 5 checks",
  description: "A low fare is only a good deal if the ticket actually works for your trip. Five things worth checking before you pay.",
  path: "/blog/before-you-book-that-cheap-fare",
  type: 'article',
  image: articleOgImage('before-you-book-that-cheap-fare'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Before you book that cheap fare, check these five things',
  description: 'A low fare is only a good deal if the ticket actually works for your trip. Five things worth checking before you pay.',
  datePublished: '2026-12-07',
  mainEntityOfPage: 'https://tripsignal.travel/blog/before-you-book-that-cheap-fare',
  url: 'https://tripsignal.travel/blog/before-you-book-that-cheap-fare',
  image: articleOgImage('before-you-book-that-cheap-fare').url,
  author: { '@id': 'https://tripsignal.travel/#organization' },
  publisher: { '@id': 'https://tripsignal.travel/#organization' },
};
const breadcrumbJsonLdData = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: 'Before you book that cheap fare, check these five things', path: '/blog/before-you-book-that-cheap-fare' },
]);

export default function BeforeYouBookThatCheapFarePage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal blog</p>
          <h1>Before you book that cheap fare, check these five things</h1>
          <p>A low fare is only a good deal if the ticket actually works for your trip. Here are the five things worth checking before you pay.</p>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>December 7, 2026</p>
        </header>
        <ArticleHero slug="before-you-book-that-cheap-fare" />
        <div className="legal-body">
          <section>
            <h2>1. What kind of fare is it?</h2>
            <p>
              The cheapest price on a route is often the most restricted fare. On many
              airlines that means a basic economy ticket: you may not get to pick your
              seat in advance, you may board last, and on some airlines you cannot bring
              a full-size carry-on into the cabin. None of that is a deal-breaker on its
              own, but it matters if you are traveling with someone you want to sit next
              to, or if you need overhead bin space. Read the fare conditions on the
              booking page before you pay, not after.
            </p>
          </section>
          <section>
            <h2>2. What do the bags cost?</h2>
            <p>
              A fare that looks cheap can stop being cheap once bags are added. Check
              whether a carry-on is included, and what a checked bag costs on that airline
              and route. If you are traveling with checked luggage, add the bag fee to
              the fare and compare that total against the next-cheapest option &mdash; the
              slightly more expensive fare that includes a bag is sometimes the cheaper
              trip. The same goes for seat selection: if you will pay to choose a seat
              anyway, factor that in too.
            </p>
          </section>
          <section>
            <h2>3. Can you change it?</h2>
            <p>
              Plans change, and the cheapest fares are usually the hardest to change.
              Some cannot be changed at all; others can be changed for a fee, or only as
              a credit toward a future flight rather than a refund. If your dates are
              firm and you are certain you are going, that may be fine. If there is any
              chance you will need to move the trip, a fare that allows changes is worth
              more than the few dollars you save on one that does not. Know which kind
              you are buying.
            </p>
          </section>
          <section>
            <h2>4. What does the trip actually look like?</h2>
            <p>
              The price is only part of the trip. Look at the departure and arrival
              times, how long the layover is, and whether a connection is tight enough to
              be stressful. A fare that saves money but lands you at midnight, or leaves
              you with twenty minutes to change planes, may not be the bargain it seems.
              Total travel time and the shape of the day matter as much as the number on
              the booking page.
            </p>
          </section>
          <section>
            <h2>5. Who are you booking with?</h2>
            <p>
              When a fare shows up on a search site, it can be sold by the airline or by
              a third-party seller. Booking directly with the airline is usually simpler
              when something goes wrong &mdash; a cancellation, a schedule change, a refund
              &mdash; because you are dealing with the company operating the flight. A
              third-party seller can be fine, but check the price on the airline&rsquo;s own
              site first; it is often the same, and the booking is cleaner.
            </p>
          </section>
          <section>
            <h2>If it checks out, book it</h2>
            <p>
              None of this is a reason to pass up a genuinely good fare. It is a reason
              to spend two minutes confirming the fare is good for your trip, not just
              good on paper. If the fare, the bags, the change rules, the times, and the
              seller all work, book it &mdash; cheap fares do not sit around. If something
              does not work, do not force it: our guide on{' '}
              <a href="/guides/cheap-flights">finding cheap flights</a> covers how to keep
              looking, and you can{' '}
              <a href="/alerts">set a fare alert</a> so the next good fare on the route
              comes to you. Two tools help with the checks above: the{' '}
              <a href="/baggage-fees">baggage fee comparison</a> for the true total, and the{' '}
              <a href="/good-price-checker">good price checker</a> to see whether the fare is
              actually low for that route.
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
