import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { SMALL_AIRPORT_GUIDES } from '@/lib/small-airport-guides';
import '../../legal.css';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Small airport guides: food, parking and when to arrive',
  description:
    'Practical guides to small US airports the big travel sites skip. Whether there is food, what parking costs, which airlines fly there, and how early you really need to arrive.',
  path: '/airports/small',
});

export default function SmallAirportsPage() {
  const guides = [...SMALL_AIRPORT_GUIDES].sort((a, b) => a.city.localeCompare(b.city));
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal · Airports</p>
          <h1>Small airport guides</h1>
          <p>
            The big travel sites write about Atlanta and Denver. Nobody tells you whether
            Manhattan, Kansas has anything to eat after security, or what parking costs in
            Joplin. These guides do, checked against each airport&rsquo;s own site, with sources
            under every section.
          </p>
        </header>
        <div className="legal-body">
          <div className="small-grid">
            {guides.map((g) => {
              const food = g.quickFacts.find((f) => /food/i.test(f.label));
              const parking = g.quickFacts.find((f) => /parking/i.test(f.label));
              return (
                <a className="small-card" href={`/airports/${g.code}/guide`} key={g.code}>
                  <span className="small-code">{g.code}</span>
                  <strong>{g.city}, {g.state}</strong>
                  <span className="small-name">{g.name}</span>
                  {food ? <span className="small-fact">Food: {food.value}</span> : null}
                  {parking ? <span className="small-fact">Parking: {parking.value}</span> : null}
                </a>
              );
            })}
          </div>
          <p>
            Flying from a bigger field? See <a href="/airports">every airport we track fares for</a>,
            or set a <a href="/alerts">fare watch</a> from any airport at all.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Airports', path: '/airports' },
        { name: 'Small airport guides', path: '/airports/small' },
      ])} />
      <style dangerouslySetInnerHTML={{ __html: `
        .legal-body{max-width:none}
        .small-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;margin:8px 0 28px}
        .small-card{display:flex;flex-direction:column;gap:4px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px;text-decoration:none;color:var(--ink)}
        .small-card:hover{border-color:var(--accent)}
        .small-code{color:var(--accent);font-size:12px;font-weight:700;letter-spacing:.1em}
        .small-card strong{font-size:18px}
        .small-name{color:var(--muted);font-size:13px}
        .small-fact{color:var(--muted);font-size:13px;margin-top:6px;line-height:1.45}
      ` }} />
    </main>
  );
}
