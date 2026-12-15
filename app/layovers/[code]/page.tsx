import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import { getLayoverGuide, LAYOVER_GUIDES, LAYOVER_GUIDES_CHECKED } from '@/lib/layovers';
import { seedLoungeCount } from '@/lib/airport-hubs';
import { CityHero } from '@/components/city-photo';
import SponsorSlot from '@/components/sponsor-slot';
import '../../legal.css';
import { pageMetadata } from '@/lib/seo';

type Params = { code: string };

// Hourly so a newly activated airport sponsor appears the same day.
export const revalidate = 3600;

export function generateStaticParams() {
  return LAYOVER_GUIDES.map((guide) => ({ code: guide.code }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { code } = await params;
  const guide = getLayoverGuide(code);
  if (!guide) {
    return {
      alternates: { canonical: `https://tripsignal.travel/layovers/${code.toUpperCase()}` },
      robots: { index: false, follow: true },
      title: 'Layover guide not found',
    };
  }
  return pageMetadata({
    title: `${guide.city} (${guide.code}) layover guide`,
    description: `Can you leave ${guide.airportName} on a layover? Minimum ${guide.minLayover}, getting into ${guide.city}, 4, 8 or 12-hour plans, and when to head back.`,
    path: `/layovers/${guide.code}`,
  });
}

export default async function LayoverGuidePage({ params }: { params: Promise<Params> }) {
  const { code } = await params;
  const guide = getLayoverGuide(code);
  if (!guide) notFound();
  const lounges = seedLoungeCount(guide.code);

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal · Layover guide</p>
          <h1>
            {guide.city} ({guide.code}) layover guide
          </h1>
          <p>
            {guide.airportName}. {guide.verdict} We would not leave the airport on less than a{' '}
            {guide.minLayover} layover here. Transit facts checked {LAYOVER_GUIDES_CHECKED}; ride
            times are typical scheduled times, not door-to-door.
          </p>
        </header>
        <CityHero code={guide.code} label={`${guide.city} (${guide.code})`} />
        <SponsorSlot code={guide.code} showEmptyState />
        <div className="legal-body">
          <h2>Getting into {guide.city}</h2>
          {guide.gettingIn.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}

          <h2>What fits in your layover</h2>
          <div className="window-list">
            {guide.windows.map((window) => (
              <div className="window-row" key={window.hours}>
                <strong>{window.hours}</strong>
                <p>{window.plan}</p>
              </div>
            ))}
          </div>

          <h2>Getting back</h2>
          <p>{guide.gettingBack}</p>

          <h2>Watch out</h2>
          <ul>
            {guide.watchOut.map((item) => (
              <li key={item.slice(0, 40)}>{item}</li>
            ))}
            <li>
              Leaving means re-clearing security, and on international connections it can mean
              immigration and customs too. If your bags are not checked through, add baggage claim
              and re-check time — or do not leave.
            </li>
          </ul>

          <h2>Staying at the airport instead</h2>
          <p>
            {guide.code} has {lounges} lounges in our records.{' '}
            <a href={`/lounges?airport=${guide.code}`}>See {guide.code} lounges</a>, or check{' '}
            <a href={`/lounge-access?airport=${guide.code}`}>which ones you can get into</a> with
            your card or membership.
          </p>

          <div className="route-actions">
            <a className="button button-primary" href={`/alerts?origin=${guide.code}`}>
              Watch fares from {guide.code}
            </a>
            <a className="text-link" href={`/airports/${guide.code}`}>
              {guide.code} airport hub
            </a>
            <a className="text-link" href={`/destinations/${guide.code}`}>
              Cheap flights into {guide.code}
            </a>
            <a className="text-link" href="/layovers">
              All layover guides
            </a>
          </div>

          <p className="source-note">
            Sources:{' '}
            {guide.sources.map((source, index) => (
              <span key={source.url}>
                {index > 0 ? ' · ' : ''}
                <a href={source.url} rel="noopener noreferrer" target="_blank">
                  {source.label}
                </a>
              </span>
            ))}
            . Transit routes and times change; check the agency or airport before you rely on a
            tight connection.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Layover guides', path: '/layovers' },
          { name: `${guide.city} (${guide.code})`, path: `/layovers/${guide.code}` },
        ])}
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .window-list{display:flex;flex-direction:column;gap:12px;margin-top:8px}
        .window-row{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px 20px}
        .window-row strong{font-size:17px;letter-spacing:-.02em}
        .window-row p{margin:6px 0 0}
        .route-actions{display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin-top:28px}
        .source-note{color:var(--muted);font-size:13px;line-height:1.7;margin-top:28px}
        .legal-body h2{font-size:22px;margin:28px 0 8px}
      `,
        }}
      />
    </main>
  );
}
