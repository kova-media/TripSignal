import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import { TRACKED_AIRPORTS, getLoungeCount } from '@/lib/airport-hubs';
import { findAirportByCode } from '@/lib/airports';
import { CardPhoto } from '@/components/city-photo';
import CollapsibleGrid from '@/components/collapsible-grid';
import '../legal.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Airports we track: fares and lounges",
  description: "Every airport TripSignal tracks, with current fare drops, the cheapest destinations we have actually checked, and lounge counts. Pick your airport.",
  path: "/airports",
});

export default async function AirportsPage() {
  const airports = await Promise.all(
    TRACKED_AIRPORTS.map(async (code) => {
      const [record, lounges] = await Promise.all([
        findAirportByCode(code).catch(() => null),
        getLoungeCount(code).catch(() => 0),
      ]);
      return { code, city: record?.municipality ?? code, name: record?.name ?? null, lounges };
    }),
  );
  const popular = ['ATL','DFW','DEN','ORD','LAX','JFK','CLT','LAS','MCO','MIA','PHX','SEA','SFO','EWR','IAH','BOS','MSP','FLL','LGA'];
  airports.sort((a, b) => {
    const ai = popular.indexOf(a.code), bi = popular.indexOf(b.code);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
    return a.city.localeCompare(b.city);
  });

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal · Airports</p>
          <h1>Airports we track</h1>
          <p>
            Fare drops, cheapest destinations and lounges for every airport TripSignal watches.
            Every fare is one we actually checked — no estimates.
          </p>
        </header>
        <div className="legal-body">
          <CollapsibleGrid gridClassName="airport-grid" initial={15} noun="airports">
            {airports.map((airport) => (
              <a className="airport-card" href={`/airports/${airport.code}`} key={airport.code} data-search={`${airport.city} ${airport.code} ${airport.name ?? ''}`}>
                <CardPhoto code={airport.code} label={airport.city} />
                {airport.name ? <span className="airport-name">{airport.name}</span> : null}
                {airport.lounges > 0 ? (
                  <span className="airport-meta">
                    {airport.lounges} lounge{airport.lounges === 1 ? '' : 's'}
                  </span>
                ) : null}
              </a>
            ))}
          </CollapsibleGrid>
          <p>
            Flying from a small field instead? Our <a href="/airports/small">small airport guides</a> cover
            food, parking prices and how early you really need to arrive. Flying from somewhere else? Set a <a href="/alerts">fare watch</a> from any airport,
            browse this week&rsquo;s <a href="/deals">fare drops</a>, or flip it around and see
            the cheapest ways into a place on the <a href="/destinations">destination pages</a>.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Airports', path: '/airports' }])} />
      <style dangerouslySetInnerHTML={{ __html: `
        .legal-body{max-width:none}.airport-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:18px;margin:8px 0 28px}@media(max-width:1150px){.airport-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:700px){.airport-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
        .airport-card{display:flex;flex-direction:column;gap:4px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px;text-decoration:none;color:var(--ink)}
        .airport-card:hover{border-color:var(--accent)}
        .airport-code{color:var(--accent);font-size:12px;font-weight:700;letter-spacing:.1em}
        .airport-card strong{font-size:19px;letter-spacing:-.01em}
        .airport-name{color:var(--muted);font-size:13px;line-height:1.45}
        .airport-meta{color:var(--muted);font-size:12px;margin-top:6px}
      ` }} />
    </main>
  );
}
