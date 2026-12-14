import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { getLoungeCount } from '@/lib/airport-hubs';
import { getDestinationSummaries } from '@/lib/destinations';
import { findAirportByCode } from '@/lib/airports';
import { CardPhoto } from '@/components/city-photo';
import '../legal.css';

export const metadata: Metadata = {
  alternates: { canonical: 'https://tripsignal.travel/destinations' },
  title: 'Cheap flights to popular destinations — fare drops and cheapest origins',
  description:
    'Cheap flights to every destination TripSignal tracks, with the cheapest economy round-trip fares we have actually checked, fare drops, and lounge counts. Pick where you want to go.',
};

function priceLabel(value: number) {
  return `$${Math.round(value).toLocaleString()}`;
}

function shortDate(value: string | null) {
  if (!value) return null;
  const d = new Date(`${value}T12:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function seenDate(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export default async function DestinationsPage() {
  const summaries = await getDestinationSummaries().catch(() => []);
  const destinations = await Promise.all(
    summaries.map(async (summary) => {
      const [record, lounges] = await Promise.all([
        findAirportByCode(summary.code).catch(() => null),
        getLoungeCount(summary.code).catch(() => 0),
      ]);
      return {
        ...summary,
        city: record?.municipality ?? summary.code,
        name: record?.name ?? null,
        lounges,
      };
    }),
  );
  // Cheapest observed fare in first; destinations with no recent fare
  // last, alphabetical. The fare is the latest check per origin in the
  // last 30 days — the cheapest of those, with its origin and date.
  destinations.sort((a, b) => {
    if (a.cheapest && b.cheapest) return a.cheapest.price - b.cheapest.price;
    if (a.cheapest) return -1;
    if (b.cheapest) return 1;
    return a.city.localeCompare(b.city);
  });

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal · Destinations</p>
          <h1>Cheap flights to…</h1>
          <p>
            Every destination TripSignal tracks, cheapest observed fare first. Fares are economy
            round trips we actually checked in the last 30 days — no estimates, and we don&rsquo;t
            sell tickets; set a watch and we&rsquo;ll email you when the fare drops.
          </p>
        </header>
        <div className="legal-body">
          <div className="dest-grid">
            {destinations.map((destination) => {
              const cheapest = destination.cheapest;
              const dep = cheapest ? shortDate(cheapest.departureDate) : null;
              const ret = cheapest ? shortDate(cheapest.returnDate) : null;
              return (
                <a className="dest-card" href={`/destinations/${destination.code}`} key={destination.code}>
                  <CardPhoto code={destination.code} />
                  <span className="dest-code">{destination.code}</span>
                  <strong>{destination.city}</strong>
                  {destination.name ? <span className="dest-name">{destination.name}</span> : null}
                  {cheapest ? (
                    <span className="dest-fare">
                      from <strong>{priceLabel(cheapest.price)}</strong> round trip from {cheapest.origin}
                      <span className="dest-meta">
                        {dep ? `flying ${dep}${ret ? ` – ${ret}` : ''} · ` : ''}
                        seen {seenDate(cheapest.observedAt)}
                        {destination.originCount > 1
                          ? ` · ${destination.originCount} origins checked`
                          : ''}
                      </span>
                    </span>
                  ) : (
                    <span className="dest-meta">No fares checked into {destination.code} in the last 30 days yet.</span>
                  )}
                  {destination.lounges > 0 ? (
                    <span className="dest-meta">
                      {destination.lounges} lounge{destination.lounges === 1 ? '' : 's'}
                    </span>
                  ) : null}
                </a>
              );
            })}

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
            Going somewhere else? Set a <a href="/alerts">fare watch</a> to any airport, browse
            this week&rsquo;s <a href="/deals">fare drops</a>, or start from your{' '}
            <a href="/airports">home airport</a>.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Destinations', path: '/destinations' }])} />
      <style dangerouslySetInnerHTML={{ __html: `
        .legal-body{max-width:none}.dest-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin:8px 0 28px}@media(max-width:1150px){.dest-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:700px){.dest-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
        .dest-card{display:flex;flex-direction:column;gap:4px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px;text-decoration:none;color:var(--ink)}
        .dest-card:hover{border-color:var(--accent)}
        .dest-code{color:var(--accent);font-size:12px;font-weight:700;letter-spacing:.1em}
        .dest-card>strong{font-size:19px;letter-spacing:-.01em}
        .dest-name{color:var(--muted);font-size:13px;line-height:1.45}
        .dest-fare{font-size:14px;margin-top:6px}
        .dest-fare strong{font-size:17px}
        .dest-meta{display:block;color:var(--muted);font-size:12px;margin-top:4px;line-height:1.5}
      ` }} />
    </main>
  );
}
