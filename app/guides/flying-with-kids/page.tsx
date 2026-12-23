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
  title: "Flying With Kids Without Overpaying",
  description: "Family flights cost more than the fare: seats together, bags, and school-break prices. How to keep a family trip affordable.",
  path: "/guides/flying-with-kids",
  type: 'article',
  image: articleOgImage('flying-with-kids'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Flying with kids without overpaying',
  description: 'Family flights cost more than the fare: seats together, bags, and school-break prices. How to keep a family trip affordable.',
  mainEntityOfPage: 'https://tripsignal.travel/guides/flying-with-kids',
  url: 'https://tripsignal.travel/guides/flying-with-kids',
  image: articleOgImage('flying-with-kids').url,
  author: { '@id': 'https://tripsignal.travel/#organization' },
  publisher: { '@id': 'https://tripsignal.travel/#organization' },
};
const breadcrumbJsonLdData = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Guides', path: '/guides' },
  { name: 'Flying with kids without overpaying', path: '/guides/flying-with-kids' },
]);

export default function FlyingWithKidsGuidePage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal guides</p>
          <h1>Flying with kids without overpaying</h1>
          <p>Family flights cost more than the fare. Seats together, bags, and school-break prices add up fast — here&rsquo;s how to keep them down.</p>
        </header>
        <ArticleHero slug="flying-with-kids" />
        <div className="legal-body">
          <section>
            <h2>Book early if you need seats together</h2>
            <p>
              The cheapest fares are usually the ones where seat selection costs extra
              — or isn&rsquo;t available at all. If sitting together matters, the
              cheapest ticket on the page is often not the cheapest trip. Book early
              enough to pick seats, or check what the airline charges for seat
              selection before you compare fares. A fare that looks $40 cheaper per
              person stops being cheaper once four seat fees are added.
            </p>
          </section>
          <section>
            <h2>School breaks are the most expensive weeks</h2>
            <p>
              Fares spike around school holidays because every family is traveling
              the same week. If you can, fly the edges: leave a day or two before
              the break starts, or come home a day after it ends. Shifting by even
              one day can change the price more than any other trick, because
              you&rsquo;re moving off the peak day everyone else picked.
            </p>
          </section>
          <section>
            <h2>Know the under-2 rule — and the bag math</h2>
            <p>
              On most US airlines, children under 2 can fly free on a lap on domestic
              flights — you don&rsquo;t need a seat for them, though you&rsquo;ll
              still want to check the airline&rsquo;s exact rule before you book.
              For everyone else, do the bag math before you buy: a family of four
              with a checked bag each can add hundreds to the trip, and some fares
              include bags while others charge for every one. Add it up on the
              airline&rsquo;s own site before you decide which fare is actually
              cheapest.
            </p>
          </section>
          <section>
            <h2>Watch the fare for the whole family</h2>
            <p>
              A $30 drop per person is $120 for a family of four — which is why fare
              alerts pay off faster on family trips. Set a watch for your dates with
              a target price per person, and you&rsquo;ll get an email when a check finds
              the fare there. It costs nothing to watch while you&rsquo;re
              still deciding.
            </p>
          </section>
          <section>
            <h2>More guides</h2>
            <p>
              <a href="/guides/cheap-flights">How to find cheap flights</a> · <a href="/guides/cheap-southwest-flights">Cheap Southwest flights</a> · <a href="/guides/last-minute-flights">How to find last-minute flights</a>
            </p>
          </section>
          <p style={{ marginTop: 48 }}>
            <a href="/alerts">Set up a fare watch</a>, do the bag math with the <a href="/baggage-fees">baggage fee comparison</a>, and check landing times with the <a href="/flight-time-calculator">flight time calculator</a>.
          </p>
        </div>
      </article>
            <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <JsonLd data={breadcrumbJsonLdData} />
    </main>
  );
}
