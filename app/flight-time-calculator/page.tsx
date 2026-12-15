import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import FlightTimeForm, { type CalculatorAirport } from './form';
import { FLIGHT_TIME_AIRPORTS } from '@/lib/flight-time-airports';
import { findAirportByCode } from '@/lib/airports';
import '../legal.css';
import '../design-polish.css';
import { PhotoStrip } from '@/components/photo-strip';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Flight time and arrival calculator",
  description: "Work out how long a flight takes and what time you land in local time — departure time, time zones, and daylight saving handled for you.",
  path: "/flight-time-calculator",
});

// Airport names and coordinates come from the site's airport database;
// time zones are attached in lib/flight-time-airports.ts. The calculation
// itself runs entirely in the browser — no fare search involved.
export const revalidate = 86400;

export default async function FlightTimeCalculatorPage() {
  const resolved = await Promise.all(
    FLIGHT_TIME_AIRPORTS.map(async ({ code, timeZone }) => {
      const record = await findAirportByCode(code).catch(() => null);
      if (!record) return null;
      const airport: CalculatorAirport = {
        code,
        city: record.municipality || code,
        name: record.name,
        latitude: record.latitude,
        longitude: record.longitude,
        timeZone,
      };
      return airport;
    }),
  );
  const airports = resolved
    .filter((airport): airport is CalculatorAirport => airport !== null)
    .sort((a, b) => a.city.localeCompare(b.city) || a.code.localeCompare(b.code));

  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell tool-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Flight time and arrival calculator</h1>
          <p>
            Pick your airports and departure time, and see how long the flight takes and what time
            you land in local time. Time zones and daylight saving are handled for you.
          </p>
        </header>
        <div className="legal-body">
          <PhotoStrip codes={['JFK', 'LAX', 'SEA', 'ORD']} hrefFor={(code) => `/destinations/${code}`} />
          <FlightTimeForm airports={airports} defaultDate={tomorrow} />

          <div className="explain-grid">
          <details className="explain"><summary>How the estimate works</summary>
<p>
            The duration is estimated from the straight-line distance between the two airports at a
            typical jet cruising speed, plus an allowance for taxiing, climb, and descent. Real
            flights vary with the aircraft, winds, routing, and airport congestion — westbound
            flights into headwinds usually take longer than the same route eastbound. If your
            ticket shows an exact flight duration, enter it above and the arrival time becomes
            exact instead of estimated.
          </p>
          </details>
<details className="explain"><summary>Why you can land the next day — or the day before</summary>
<p>
            Arrival times on tickets are always local time at the destination. Fly east across
            several time zones and the clock jumps forward, so an evening departure can land the
            following morning or even the next calendar day. Fly west and the clock falls back,
            which is how a long flight can land only a few clock-hours after it left — and across
            the Pacific, you can land on an earlier calendar date than the day you departed. The
            calculator works in real elapsed time first, then converts to each airport&rsquo;s local
            clock, including daylight saving changes on your travel date.
          </p>
          </details>
          </div>
          <p className="tool-next">
            Planning the trip itself? <a href="/alerts">Create a fare watch</a> and we&rsquo;ll email
            you when the price drops, check <a href="/deals">this week&rsquo;s fare drops</a>, compare{' '}
            <a href="/baggage-fees">baggage fees</a>, or see{' '}
            <a href="/lounge-access">which lounges you can get into</a> at either end. Flying
            long-haul? Read <a href="/guides/cheap-flights-to-europe">how to find cheap flights
            to Europe</a>.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }, { name: 'Flight time calculator', path: '/flight-time-calculator' }])} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'TripSignal flight time and arrival calculator', url: 'https://tripsignal.travel/flight-time-calculator', applicationCategory: 'TravelApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }} />
      <style dangerouslySetInnerHTML={{ __html: `
        .dates-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:end;background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:26px;margin-bottom:26px}
        .dates-form label{display:flex;flex-direction:column;gap:8px;min-width:0}
        .dates-form label>span{font-size:12px;font-weight:600}
        .dates-form input,.dates-form select{width:100%;border:1px solid var(--line-strong);background:var(--bg);border-radius:11px;padding:13px 14px;color:var(--ink);outline:none;font-size:15px}
        .dates-form select{appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238a94a6' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;padding-right:44px}
        .dates-form input:focus,.dates-form select:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
        .dates-error{color:#a24f4f;font-size:13px;margin:0 0 18px}
        .dates-note{color:var(--muted);font-size:13px;line-height:1.7;margin:0 0 18px}
        .dates-results h2{font-family:'Space Grotesk',sans-serif;font-size:clamp(22px,3vw,30px);letter-spacing:-.03em;margin:34px 0 10px}
        .dates-list{display:flex;flex-direction:column;gap:12px}
        .dates-row{display:flex;align-items:center;justify-content:space-between;gap:16px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px 20px}
        .dates-row strong{font-size:17px;letter-spacing:-.02em}
        .dates-row small{display:block;color:var(--muted);font-size:13px;margin-top:4px}
        .dates-row-price{text-align:right;flex:none}
        .legal-body h2{font-size:22px;margin:28px 0 8px}
        @media(max-width:560px){.dates-form{grid-template-columns:1fr}}
      ` }} />
    </main>
  );
}
