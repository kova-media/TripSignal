import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { getSmallAirportGuide, SMALL_AIRPORT_GUIDES } from '@/lib/small-airport-guides';
import { COVERED_AIRPORTS } from '@/lib/covered-airports';
import '../../../legal.css';
import { pageMetadata } from '@/lib/seo';

type Params = { code: string };

export function generateStaticParams() {
  return SMALL_AIRPORT_GUIDES.map((g) => ({ code: g.code }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { code } = await params;
  const guide = getSmallAirportGuide(code);
  if (!guide) return { title: 'Airport guide not found', robots: { index: false } };
  const food = guide.quickFacts.find((f) => /food/i.test(f.label));
  const parking = guide.quickFacts.find((f) => /parking/i.test(f.label));
  const hooks = [food ? `Food: ${food.value}.` : '', parking ? `Parking: ${parking.value}.` : '']
    .filter(Boolean)
    .join(' ');
  return pageMetadata({
    title: `${guide.name} (${guide.code}): food, parking, airlines and when to arrive`,
    description: `${hooks} What ${guide.code} in ${guide.city}, ${guide.state} actually has, checked against the airport's own site.`.trim(),
    path: `/airports/${guide.code}/guide`,
  });
}

export default async function SmallAirportGuidePage({ params }: { params: Promise<Params> }) {
  const { code } = await params;
  const guide = getSmallAirportGuide(code);
  if (!guide) notFound();
  const covered = COVERED_AIRPORTS.includes(guide.code);
  // Link to the guides a traveler might actually compare: same state
  // first, then neighboring states, never the same first six everywhere.
  const NEIGHBORS: Record<string, string[]> = {
    Kansas: ['Nebraska', 'Missouri', 'Oklahoma', 'Colorado'],
    Nebraska: ['Kansas', 'South Dakota', 'Iowa', 'Wyoming', 'Missouri'],
    Missouri: ['Kansas', 'Iowa', 'Illinois', 'Nebraska'],
    Iowa: ['Missouri', 'Nebraska', 'Minnesota', 'Wisconsin', 'South Dakota'],
    Minnesota: ['Iowa', 'Wisconsin', 'North Dakota', 'South Dakota'],
    'South Dakota': ['North Dakota', 'Nebraska', 'Minnesota', 'Iowa', 'Wyoming', 'Montana'],
    'North Dakota': ['South Dakota', 'Minnesota', 'Montana'],
    Montana: ['North Dakota', 'South Dakota', 'Wyoming', 'Idaho'],
    Wyoming: ['Montana', 'South Dakota', 'Nebraska', 'Idaho', 'Utah'],
    Idaho: ['Montana', 'Wyoming', 'Utah', 'Washington', 'Oregon'],
    Wisconsin: ['Michigan', 'Minnesota', 'Iowa', 'Illinois'],
    Michigan: ['Wisconsin', 'Ohio', 'Indiana'],
    Maine: ['New Hampshire', 'Vermont'],
    Mississippi: ['Alabama', 'Tennessee', 'Louisiana'],
    Kentucky: ['Ohio', 'Indiana', 'Tennessee', 'Missouri'],
    'South Carolina': ['North Carolina', 'Georgia'],
    Pennsylvania: ['Ohio', 'New York', 'Maryland'],
    Texas: ['Oklahoma', 'New Mexico', 'Kansas'],
  };
  const nearbyStates = NEIGHBORS[guide.state] ?? [];
  const rank = (g: (typeof SMALL_AIRPORT_GUIDES)[number]) =>
    g.state === guide.state ? 0 : nearbyStates.indexOf(g.state) >= 0 ? 1 + nearbyStates.indexOf(g.state) : 99;
  const others = SMALL_AIRPORT_GUIDES.filter((g) => g.code !== guide.code)
    .sort((a, b) => rank(a) - rank(b) || a.city.localeCompare(b.city))
    .slice(0, 8);

  const faqJsonLd = guide.faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
    : null;

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal · Small airport guide</p>
          <h1>{guide.name} ({guide.code})</h1>
          <p>{guide.tagline}</p>
          <p className="guide-checked">
            {guide.address ? `${guide.address}. ` : ''}
            Checked against the airport&rsquo;s own site, {guide.checked}. Prices and hours can
            change; the sources under each section are where they came from.
          </p>
        </header>

        <div className="legal-body">
          {guide.quickFacts.length > 0 ? (
            <div className="guide-facts" aria-label={`${guide.code} quick facts`}>
              {guide.quickFacts.map((fact) => (
                <div className="guide-fact" key={fact.label}>
                  <span>{fact.label}</span>
                  <strong>{fact.value}</strong>
                </div>
              ))}
            </div>
          ) : null}

          <nav className="guide-toc" aria-label="On this page">
            {guide.sections.map((s) => (
              <a key={s.id} href={`#${s.id}`}>{s.id.replace(/-/g, ' ')}</a>
            ))}
          </nav>

          {guide.sections.map((section) => (
            <section key={section.id} id={section.id} className="guide-section">
              <h2>{section.heading}</h2>
              <p className="guide-answer">{section.shortAnswer}</p>
              {section.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              {section.bullets.length > 0 ? (
                <ul>
                  {section.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              ) : null}
              {section.sources.length > 0 ? (
                <p className="guide-sources">
                  Sources:{' '}
                  {section.sources.map((s, i) => (
                    <span key={s.url}>
                      {i > 0 ? ' · ' : ''}
                      <a href={s.url} rel="noopener noreferrer" target="_blank">{s.label}</a>
                    </span>
                  ))}
                </p>
              ) : null}
            </section>
          ))}

          <section className="guide-watch">
            <h2>Fares from {guide.code}</h2>
            <p>
              Small airports mean fewer flights and prices that move quietly. Set a watch and
              TripSignal checks fares from {guide.code} on a schedule, then emails you when one
              drops under your target. We don&rsquo;t sell tickets, so the email just tells you
              when to book.
            </p>
            <div className="hub-actions">
              <a className="button button-primary" href={`/alerts?origin=${guide.code}`}>Watch fares from {guide.code}</a>
              {covered ? <a className="text-link" href={`/airports/${guide.code}`}>Fare drops from {guide.code}</a> : null}
              {covered ? <a className="text-link" href={`/destinations/${guide.code}`}>Cheap flights into {guide.code}</a> : null}
              {covered ? <a className="text-link" href={`/layovers/${guide.code}`}>Layover guide</a> : null}
              <a className="text-link" href="/airports/small">More small airport guides</a>
            </div>
          </section>

          {guide.faqs.length > 0 ? (
            <section>
              <h2>Quick answers</h2>
              {guide.faqs.map((f) => (
                <div key={f.q} className="guide-faq">
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </section>
          ) : null}

          <section>
            <h2>Other small airports</h2>
            <div className="guide-others">
              {others.map((g) => (
                <a key={g.code} href={`/airports/${g.code}/guide`}>
                  {g.city} ({g.code})
                </a>
              ))}
            </div>
          </section>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Airports', path: '/airports' },
        { name: 'Small airport guides', path: '/airports/small' },
        { name: `${guide.city} (${guide.code})`, path: `/airports/${guide.code}/guide` },
      ])} />
      {faqJsonLd ? <JsonLd data={faqJsonLd} /> : null}
      <style dangerouslySetInnerHTML={{ __html: `
        .guide-checked{color:var(--muted);font-size:13px}
        .guide-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:4px 0 20px}
        .guide-fact{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px 16px}
        .guide-fact span{display:block;color:var(--muted);font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
        .guide-fact strong{display:block;margin-top:4px;font-size:15px;line-height:1.4}
        .guide-toc{display:flex;flex-wrap:wrap;gap:8px 16px;margin:0 0 8px;text-transform:capitalize}
        .guide-section{scroll-margin-top:90px}
        .guide-answer{font-size:17px;line-height:1.6}
        .guide-sources{color:var(--muted);font-size:12.5px}
        .guide-watch{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:20px 22px;margin:32px 0}
        .guide-watch h2{margin-top:0}
        .hub-actions{display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin:12px 0 0}
        .guide-faq h3{font-size:16px;margin:18px 0 4px}
        .guide-others{display:flex;flex-wrap:wrap;gap:10px 20px}
        .legal-body h2{font-size:22px;margin:30px 0 8px}
      ` }} />
    </main>
  );
}
