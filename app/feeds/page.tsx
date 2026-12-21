import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import CollapsibleGrid from '@/components/collapsible-grid';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { COVERED_AIRPORTS } from '@/lib/covered-airports';
import { findAirportByCode } from '@/lib/airports';
import { pageMetadata } from '@/lib/seo';
import '../legal.css';

export const metadata: Metadata = pageMetadata({
  title: 'Per-airport deal feeds: fare drops by departure airport',
  description:
    'Subscribe to fare drops from your airport. One RSS feed per covered airport, real spotted fares with the date we saw them.',
  path: '/feeds',
});

export default async function FeedsPage() {
  const airports = await Promise.all(
    COVERED_AIRPORTS.map(async (code) => {
      const record = await findAirportByCode(code).catch(() => null);
      return { code, city: record?.municipality ?? code, name: record?.name ?? null };
    }),
  );
  const popular = ['ATL', 'DFW', 'DEN', 'ORD', 'LAX', 'JFK', 'CLT', 'LAS', 'MCO', 'MIA', 'PHX', 'SEA', 'SFO', 'EWR'];
  airports.sort((a, b) => {
    const ai = popular.indexOf(a.code);
    const bi = popular.indexOf(b.code);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
    return a.city.localeCompare(b.city);
  });

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal · Deal feeds</p>
          <h1>Deal feeds by airport</h1>
          <p>
            One RSS feed per airport: the fare drops we spotted from there, or the cheapest
            fares we have seen lately when nothing dropped. Every item is dated when we saw
            it. Sightings, not live quotes. Paste a feed into your reader, or pull it into
            your own site.
          </p>
        </header>
        <div className="legal-body">
          <CollapsibleGrid gridClassName="feed-grid" initial={15} noun="airports">
            {airports.map((airport) => (
              <div
                className="feed-card"
                key={airport.code}
                data-search={`${airport.city} ${airport.code} ${airport.name ?? ''}`}
              >
                <span className="feed-code">{airport.code}</span>
                <strong>
                  {airport.city} ({airport.code})
                </strong>
                <a href={`/feeds/${airport.code}.xml`}>tripsignal.travel/feeds/{airport.code}.xml</a>
                <a className="feed-hub" href={`/airports/${airport.code}`}>
                  {airport.code} airport page
                </a>
              </div>
            ))}
          </CollapsibleGrid>
          <p>
            Want every airport at once? The <a href="/rss.xml">main fare-drop feed</a> covers
            all of them. There's also a{' '}
            <a href="/blog/rss.xml">blog and airport guide feed</a> for new posts and guide
            updates, if you'd rather read than watch prices. Prefer email? <a href="/alerts">Create a watch</a> and we will email
            you when a fare drops under your target. Browse the{' '}
            <a href="/deals">full deals list</a> or the <a href="/deal-map">Deal Map</a>.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Deal feeds', path: '/feeds' },
        ])}
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .legal-body{max-width:none}
        .feed-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:8px 0 28px}
        @media(max-width:1000px){.feed-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:640px){.feed-grid{grid-template-columns:1fr}}
        .feed-card{display:flex;flex-direction:column;gap:5px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px}
        .feed-card:hover{border-color:var(--accent)}
        .feed-code{color:var(--accent);font-size:12px;font-weight:700;letter-spacing:.1em}
        .feed-card strong{font-size:18px;letter-spacing:-.01em}
        .feed-card a{font-size:14px;word-break:break-all}
        .feed-hub{color:var(--muted);font-size:13px}
      `,
        }}
      />
    </main>
  );
}
