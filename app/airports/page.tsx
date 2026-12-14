import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import { TRACKED_AIRPORTS, getLoungeCount } from '@/lib/airport-hubs';
import { findAirportByCode } from '@/lib/airports';
import { CardPhoto } from '@/components/city-photo';
import '../legal.css';

export const metadata: Metadata = {
  alternates: { canonical: 'https://tripsignal.travel/airports' },
  title: 'Airports TripSignal tracks — fare drops, cheapest fares and lounges',
  description:
    'Every airport TripSignal tracks, with current fare drops, the cheapest destinations we have actually checked, and lounge counts. Pick your airport.',
};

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
          <div className="airport-grid">
            {airports.map((airport) => (
              <a className="airport-card" href={`/airports/${airport.code}`} key={airport.code}>
                <CardPhoto code={airport.code} />
                <span className="airport-code">{airport.code}</span>
                <strong>{airport.city}</strong>
                {airport.name ? <span className="airport-name">{airport.name}</span> : null}
                {airport.lounges > 0 ? (
                  <span className="airport-meta">
                    {airport.lounges} lounge{airport.lounges === 1 ? '' : 's'}
                  </span>
                ) : null}
              </a>
            ))}

            <a className="cta-card" href="/alerts">
              <span className="cta-kicker">Any route</span>
              <strong>Watch any route</strong>
              <span className="cta-sub">Set a target price to any airport. We check fares daily and email you when one drops under it.</span>
            </a>
            <a className="cta-card" href="/deals">
              <span className="cta-kicker">This week</span>
              <strong>Today&rsquo;s fare drops</strong>
              <span className="cta-sub">The biggest price drops we have actually checked in the last seven days.</span>
            </a>
          </div>
          <p>
            Flying from somewhere else? Set a <a href="/alerts">fare watch</a> from any airport,
            browse this week&rsquo;s <a href="/deals">fare drops</a>, or flip it around and see
            the cheapest ways into a place on the <a href="/destinations">destination pages</a>.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Airports', path: '/airports' }])} />
      <style dangerouslySetInnerHTML={{ __html: `
        .legal-body{max-width:none}.airport-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin:8px 0 28px}@media(max-width:1150px){.airport-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:700px){.airport-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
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
