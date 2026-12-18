import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { getSmallAirportGuide, SMALL_AIRPORT_GUIDES } from '@/lib/small-airport-guides';
import { COVERED_AIRPORTS } from '@/lib/covered-airports';
import '../../../small-airport.css';
import { AirportArt, GuideIcon, factBadge, factIcon, nonstopChips, parkingIsFree, sectionIcon } from '@/components/small-airport-visuals';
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
    image: {
      url: `/og/airports/${guide.code}.jpg`,
      width: 1200,
      height: 630,
      alt: `${guide.name} (${guide.code}) in ${guide.city}, ${guide.state}. ${hooks}`.trim(),
    },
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
    Wyoming: ['Montana', 'South Dakota', 'Nebraska', 'Utah', 'Idaho'],
    Idaho: ['Montana', 'Wyoming', 'Utah', 'Washington', 'Oregon'],
    Wisconsin: ['Michigan', 'Minnesota', 'Iowa', 'Illinois'],
    Michigan: ['Wisconsin', 'Illinois', 'Ohio', 'Indiana'],
    Maine: ['New Hampshire', 'Vermont'],
    Mississippi: ['Alabama', 'Tennessee', 'Louisiana'],
    Kentucky: ['Ohio', 'Indiana', 'Tennessee', 'Missouri'],
    'South Carolina': ['North Carolina', 'Georgia'],
    Pennsylvania: ['West Virginia', 'Ohio', 'New York', 'Maryland'],
    Texas: ['Oklahoma', 'New Mexico', 'Arkansas', 'Kansas'],
    'West Virginia': ['Pennsylvania', 'Ohio', 'Kentucky', 'Virginia'],
    'New Hampshire': ['Maine', 'Vermont'],
    Vermont: ['New Hampshire', 'Maine', 'New York'],
    'New York': ['Vermont', 'Pennsylvania'],
    Illinois: ['Wisconsin', 'Iowa', 'Missouri', 'Michigan', 'Kentucky'],
    Alabama: ['Mississippi', 'Georgia', 'Tennessee'],
    Georgia: ['Alabama', 'South Carolina', 'Tennessee'],
    Arkansas: ['Texas', 'Oklahoma', 'Missouri', 'Mississippi'],
    Oklahoma: ['Texas', 'Kansas', 'Arkansas', 'New Mexico'],
    Nevada: ['Utah', 'Idaho', 'Arizona'],
    Utah: ['Nevada', 'Arizona', 'Wyoming', 'Idaho'],
    Arizona: ['Utah', 'New Mexico', 'Nevada'],
    'New Mexico': ['Texas', 'Arizona', 'Oklahoma'],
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

  const chips = nonstopChips(guide);
  const foodSection = guide.sections.find((x) => x.id === 'food');
  const jump = foodSection ?? guide.sections[0];

  return (
    <main>
      <SiteHeader />
      <article className="sa-page shell">
        <nav className="sa-crumbs" aria-label="Breadcrumb">
          <a href="/airports">Airports</a><span aria-hidden="true">/</span>
          <a href="/airports/small">Small airport guides</a><span aria-hidden="true">/</span>
          <span>{guide.city} ({guide.code})</span>
        </nav>

        <header className="sa-hero">
          <div className="sa-hero-text">
            <p className="sa-hero-kicker"><b>{guide.code}</b> Small airport guide</p>
            <h1>{guide.name}</h1>
            <p className="sa-hero-place">{guide.city}, {guide.state}{guide.address ? ` · ${guide.address}` : ''}</p>
            <p className="sa-hero-tag">{guide.tagline}</p>
            <div className="sa-hero-actions">
              <a className="button button-light" href={`/alerts?origin=${guide.code}`}>Watch fares from {guide.code}</a>
              {jump ? <a className="sa-hero-jump" href={`#${jump.id}`}>{jump.id === 'food' ? 'Food and parking, answered' : 'Start with the basics'}</a> : null}
            </div>
            <p className="sa-hero-checked">
              Checked against the airport&rsquo;s own site, {guide.checked}. Prices and hours can
              change; the sources under each section are where they came from.
            </p>
          </div>
          <AirportArt guide={guide} variant="hero" />
        </header>

        {guide.quickFacts.length > 0 ? (
          <section className="sa-board" aria-label={`${guide.code} quick facts`}>
            <div className="sa-board-head">
              <h2>The short version</h2>
              <p>Verified {guide.checked}</p>
            </div>
            <div className="sa-facts">
              {guide.quickFacts.map((fact) => {
                const badge = factBadge(fact.label, fact.value);
                const free = /parking/i.test(fact.label) && parkingIsFree(guide);
                return (
                  <div className={`sa-fact${free ? ' sa-fact-free' : ''}`} key={fact.label}>
                    <span className="sa-fact-icon"><GuideIcon name={factIcon(fact.label)} size={21} /></span>
                    <span className="sa-fact-body">
                      <span className="sa-fact-label">{fact.label}{badge ? <span className={`sa-badge sa-badge-${badge.tone}`}>{badge.text}</span> : null}</span>
                      <span className="sa-fact-value">{fact.value}</span>
                    </span>
                  </div>
                );
              })}
            </div>
            {chips.length > 0 ? (
              <div className="sa-routes" aria-label={`Nonstop destinations from ${guide.code}`}>
                <span className="sa-routes-origin"><b>{guide.code}</b><span>Nonstop to</span></span>
                <span className="sa-routes-list">
                  {chips.map((c) => <span className="sa-route-chip" key={c}><GuideIcon name="plane" size={15} />{c}</span>)}
                </span>
              </div>
            ) : null}
          </section>
        ) : null}

        <nav className="sa-toc" aria-label="On this page">
          {guide.sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}><GuideIcon name={sectionIcon(s.id)} size={15} />{s.id.replace(/-/g, ' ')}</a>
          ))}
        </nav>

        <div className="sa-sections">
          {guide.sections.map((section) => (
            <section key={section.id} id={section.id} className={`sa-section${['food','parking'].includes(section.id) ? ' sa-section-key' : ''}`}>
              <div className="sa-section-side">
                <span className="sa-section-icon"><GuideIcon name={sectionIcon(section.id)} size={24} /></span>
                <h2>{section.heading}</h2>
              </div>
              <div className="sa-section-main">
                <p className="sa-answer">{section.shortAnswer}</p>
                {section.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                {section.bullets.length > 0 ? (
                  <ul className="sa-bullets">
                    {section.bullets.map((b, i) => <li key={i}><GuideIcon name="check" size={16} /><span>{b}</span></li>)}
                  </ul>
                ) : null}
                {section.sources.length > 0 ? (
                  <p className="sa-sources">
                    Sources:{' '}
                    {section.sources.map((s, i) => (
                      <span key={s.url}>
                        {i > 0 ? ' · ' : ''}
                        <a href={s.url} rel="noopener noreferrer" target="_blank">{s.label}</a>
                      </span>
                    ))}
                  </p>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        <section className="sa-watch">
          <div className="sa-watch-text">
            <p className="sa-watch-kicker">Fare watch</p>
            <h2>Fares from {guide.code}</h2>
            <p>
              Small airports mean fewer flights and prices that move quietly. Set a watch and
              TripSignal checks fares from {guide.code} on a schedule, then emails you when one
              drops under your target. We don&rsquo;t sell tickets, so the email just tells you
              when to book.
            </p>
            <div className="sa-watch-actions">
              <a className="button button-primary" href={`/alerts?origin=${guide.code}`}>Watch fares from {guide.code}</a>
              {covered ? <a className="sa-watch-link" href={`/airports/${guide.code}`}>Fare drops from {guide.code}</a> : null}
              {covered ? <a className="sa-watch-link" href={`/destinations/${guide.code}`}>Cheap flights into {guide.code}</a> : null}
              {covered ? <a className="sa-watch-link" href={`/layovers/${guide.code}`}>Layover guide</a> : null}
              <a className="sa-watch-link" href="/airports/small">More small airport guides</a>
            </div>
          </div>
          <div className="sa-watch-visual">
            <AirportArt guide={guide} variant="card" />
            <div className="sa-alert-mock" aria-label={`Example of a TripSignal fare alert from ${guide.code}`}>
              <span className="sa-alert-head"><span className="sa-alert-dot" />TripSignal fare alert<span>Example</span></span>
              <strong>{guide.code} &rarr; {chips[0] ?? 'wherever you set'}</strong>
              <span className="sa-alert-line">A fare dropped under your target.</span>
              <span className="sa-alert-foot">We email you the flight. You book it direct.</span>
            </div>
          </div>
        </section>

        {guide.faqs.length > 0 ? (
          <section>
            <h2 className="sa-subhead">Quick answers</h2>
            <div className="sa-faqs">
              {guide.faqs.map((f) => (
                <details key={f.q} className="sa-faq">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        <section>
          <h2 className="sa-subhead">Other small airports</h2>
          <div className="sa-others">
            {others.map((g) => {
              const parking = g.quickFacts.find((f) => /parking/i.test(f.label));
              return (
                <a className="sa-card" href={`/airports/${g.code}/guide`} key={g.code}>
                  <AirportArt guide={g} variant="card" />
                  <span className="sa-card-body">
                    <strong>{g.city}, {g.state}</strong>
                    <span className="sa-card-name">{g.name} ({g.code})</span>
                    {parking ? <span className="sa-card-facts"><span className="sa-card-fact"><GuideIcon name="parking" size={15} /><span>{parkingIsFree(g) ? <b>Free parking. </b> : null}{parking.value}</span></span></span> : null}
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Airports', path: '/airports' },
        { name: 'Small airport guides', path: '/airports/small' },
        { name: `${guide.city} (${guide.code})`, path: `/airports/${guide.code}/guide` },
      ])} />
      {faqJsonLd ? <JsonLd data={faqJsonLd} /> : null}
    </main>
  );
}
