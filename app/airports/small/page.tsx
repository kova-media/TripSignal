import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import SmallAirportIndex from '@/components/small-airport-index';
import { GuideIcon } from '@/components/small-airport-visuals';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { SMALL_AIRPORT_GUIDES } from '@/lib/small-airport-guides';
import '../../small-airport.css';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Small airport guides: food, parking and when to arrive',
  description:
    'Practical guides to small US airports the big travel sites skip. Whether there is food, what parking costs, which airlines fly there, and how early you really need to arrive.',
  path: '/airports/small',
  image: {
    url: '/og/airports/small.jpg',
    width: 1200,
    height: 630,
    alt: 'Small airport guides: whether the airport has food, what parking costs, and how early to arrive',
  },
});

export default function SmallAirportsPage() {
  const guides = SMALL_AIRPORT_GUIDES;
  const slim = guides.map(({ code, name, city, state, quickFacts }) => ({ code, name, city, state, quickFacts }));
  return (
    <main>
      <SiteHeader />
      <article className="sa-page shell">
        <header className="sa-index-hero">
          <p className="sa-hero-kicker">TripSignal · Airports</p>
          <h1>Small airport guides</h1>
          <p>
            The big travel sites write about Atlanta and Denver. Nobody tells you whether
            Manhattan, Kansas has anything to eat after security, or what parking costs in
            Joplin. These guides do, checked against each airport&rsquo;s own site, with sources
            under every section.
          </p>
          <div className="sa-questions">
            <span><GuideIcon name="food" size={19} />Is there anything to eat?</span>
            <span><GuideIcon name="parking" size={19} />What does parking cost?</span>
            <span><GuideIcon name="clock" size={19} />How early should you arrive?</span>
            <span><GuideIcon name="plane" size={19} />Who actually flies there?</span>
          </div>
        </header>
        <p className="sa-footnote" style={{ marginTop: 18 }}>
          <strong>New:</strong> <a href="/airports/small/study">what we found when we checked them all</a> —
          free parking at most of them, an hour often plenty, and not one one-airline airport with a
          restaurant past security.
        </p>
        <SmallAirportIndex guides={slim} />
        <p className="sa-footnote">
          Flying from a bigger field? See <a href="/airports">every airport we track fares for</a>,
          or set a <a href="/alerts">fare watch</a> from any airport at all.
        </p>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Airports', path: '/airports' },
        { name: 'Small airport guides', path: '/airports/small' },
      ])} />
    </main>
  );
}
