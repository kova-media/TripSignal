import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import CheapestDatesForm from './form';
import '../legal.css';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';

export const metadata: Metadata = pageMetadata({
  title: "Cheapest dates to fly",
  description: "Pick a route and a month, and see which departure dates are cheapest — real fares from live checks, sampled across the month.",
  path: "/cheapest-dates",
});

export default async function CheapestDatesPage({ searchParams }: { searchParams?: Promise<{ origin?: string; destination?: string; month?: string }> }) {
  const params = (await searchParams) ?? {};
  const origin = /^[A-Za-z]{3}$/.test(params.origin ?? '') ? params.origin!.toUpperCase() : 'ATL';
  const destination = /^[A-Za-z]{3}$/.test(params.destination ?? '') ? params.destination!.toUpperCase() : '';
  const now = new Date();
  const thisMonth = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
  const month = /^\d{4}-\d{2}$/.test(params.month ?? '') ? params.month! : thisMonth;

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Cheapest dates to fly</h1>
          <p>Flexible on dates? Pick a route and a month and we&rsquo;ll check fares across it, then show you which departures are cheapest. Every price is a real fare from a live check.</p>
        </header>
        <div className="legal-body">
          <CheapestDatesForm initialOrigin={origin} initialDestination={destination} initialMonth={month} />
          <p style={{ marginTop: 40 }}>
            Found a date you like? Set a watch and we&rsquo;ll email you if it drops further. Already know your dates? <a href="/alerts">Create a watch</a> for the exact trip.
          </p>
        </div>
      </article>
      <SiteFooter />
      <style dangerouslySetInnerHTML={{ __html: `
        .dates-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:end;background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:26px;margin-bottom:26px}
        .dates-form label{display:flex;flex-direction:column;gap:8px;min-width:0}
        .dates-form label>span{font-size:12px;font-weight:600}
        .dates-form input,.dates-form select{width:100%;border:1px solid var(--line-strong);background:var(--bg);border-radius:11px;padding:13px 14px;color:var(--ink);outline:none;font-size:15px}
        .dates-form select{appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238a94a6' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;padding-right:44px}
        .dates-form input:focus,.dates-form select:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
        .dates-form button{padding:14px 18px;white-space:nowrap;grid-column:1 / -1}
        .dates-error{color:#a24f4f;font-size:13px;margin:0 0 18px}
        .dates-note{color:var(--muted);font-size:13px;line-height:1.7;margin:0 0 18px}
        .dates-results h2{font-family:'Space Grotesk',sans-serif;font-size:clamp(22px,3vw,30px);letter-spacing:-.03em;margin:34px 0 10px}
        .dates-calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;margin:18px 0 26px}
        .dates-weekday{font-size:11px;font-weight:600;color:var(--muted);text-align:center;padding:4px 0}
        .dates-day{background:var(--surface);border:1px solid var(--line);border-radius:10px;min-height:56px;padding:8px 10px;display:flex;flex-direction:column;gap:2px}
        .dates-day b{font-size:13px;color:var(--muted)}
        .dates-day span{font-size:14px;font-weight:700}
        .dates-day-has{border-color:var(--line-strong)}
        .dates-day-best{border-color:var(--accent);background:var(--accent-soft)}
        .dates-list{display:flex;flex-direction:column;gap:12px}
        .dates-row{display:flex;align-items:center;justify-content:space-between;gap:16px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px 20px}
        .dates-row strong{font-size:17px;letter-spacing:-.02em}
        .dates-row small{display:block;color:var(--muted);font-size:13px;margin-top:4px}
        .dates-row-price{text-align:right;flex:none}
        .dates-row-price .text-link{display:block;font-size:13px;margin-top:4px}
        @media(max-width:560px){.dates-form{grid-template-columns:repeat(2,minmax(0,1fr))}.dates-day{min-height:48px;padding:6px 8px}.dates-day span{font-size:12px}}
      ` }} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Cheapest dates to fly', path: '/cheapest-dates' }])} />
    </main>
  );
}
