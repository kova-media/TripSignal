import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import SmallAirportIndex from '@/components/small-airport-index';
import { foodState, parkingIsFree } from '@/components/small-airport-visuals';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { SMALL_AIRPORT_GUIDES } from '@/lib/small-airport-guides';
import '../../small-airport.css';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Small airport guides: food, parking and when to arrive',
  description:
    'Practical guides to small US airports the big travel sites skip. Whether there is food, what parking costs, which airlines fly there, and how early you really need to arrive.',
  path: '/airports/small',
});

export default function SmallAirportsPage() {
  const guides = SMALL_AIRPORT_GUIDES;
  const slim = guides.map(({ code, name, city, state, quickFacts }) => ({ code, name, city, state, quickFacts }));
  const freeParking = guides.filter(parkingIsFree).length;
  const noRestaurant = guides.filter((g) => foodState(g) === 'none').length;
  return (
    <main>
      <SiteHeader />
      <article className="sa-page shell">
        <header className="sa-index-hero">
          <svg className="sa-watch-arc" viewBox="0 0 420 200" aria-hidden="true">
            <path d="M0 190 Q 190 0 420 70" fill="none" stroke="rgba(136,173,167,.55)" strokeWidth="1.6" strokeDasharray="3 6" />
            <path d="M0 215 Q 230 30 420 130" fill="none" stroke="rgba(136,173,167,.24)" strokeWidth="1.4" />
            <circle cx="330" cy="48" r="4" fill="#88ada7" />
            <circle cx="120" cy="108" r="3" fill="rgba(244,243,237,.8)" />
          </svg>
          <p className="sa-hero-kicker">TripSignal · Airports</p>
          <h1>Small airport guides</h1>
          <p>
            The big travel sites write about Atlanta and Denver. Nobody tells you whether
            Manhattan, Kansas has anything to eat after security, or what parking costs in
            Joplin. These guides do, checked against each airport&rsquo;s own site, with sources
            under every section.
          </p>
          <div className="sa-stats">
            <span className="sa-stat"><b>{guides.length}</b><span>Guides</span></span>
            <span className="sa-stat"><b>{new Set(guides.map((g) => g.state)).size}</b><span>States</span></span>
            <span className="sa-stat"><b>{freeParking}</b><span>Free parking</span></span>
            <span className="sa-stat"><b>{noRestaurant}</b><span>No restaurant</span></span>
          </div>
        </header>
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
