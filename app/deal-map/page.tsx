import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import DealMap, { type MapPin } from '@/components/deal-map';
import { getDealMapDeals, getDealOrigins } from '@/lib/deals';
import { findAirportByCode } from '@/lib/airports';
import { SEED_ORIGINS } from '@/lib/seed-routes';
import { pageMetadata } from '@/lib/seo';
import { formatDateCT } from '@/lib/format-date';
import '../legal.css';
import '../design-polish.css';
import './deal-map.css';

export const metadata: Metadata = pageMetadata({
  title: 'Deal Map: where flight fares just dropped',
  description: 'A map of real fare drops TripSignal spotted, pin by pin, with the price and the date we saw it. Tap a pin and watch the fare.',
  path: '/deal-map',
});
export const revalidate = 3600;

function project(lon: number, lat: number): [number, number] {
  // Alaska, Hawaii and Cancún get inset corners instead of stretching the map.
  if (lat > 51) return [70 + Math.max(0, Math.min(120, (lon + 170) * 2)), 470]; // AK
  if (lat < 23 && lon < -140) return [240 + (lon + 161) * 8, 505]; // HI
  if (lat < 23) return [690, 520]; // CUN area
  const x = ((lon + 125) / 58) * 1000;
  const y = ((50 - lat) / 26) * 560;
  return [Math.max(16, Math.min(984, x)), Math.max(16, Math.min(544, y))];
}
const short = (v: string | null) => v ? new Date(`${v}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : null;

export default async function DealMapPage({ searchParams }: { searchParams?: Promise<{ origin?: string }> }) {
  const params = (await searchParams) ?? {};
  const origin = /^[A-Za-z]{3}$/.test(params.origin ?? '') ? params.origin!.toUpperCase() : 'MCI';
  let pins: MapPin[] = []; let windowDays = 7; let origins: string[] = [];
  try {
    const [result, dealOrigins] = await Promise.all([getDealMapDeals(origin), getDealOrigins()]);
    windowDays = result.windowDays; origins = dealOrigins;
    const seen = new Set<string>();
    for (const d of result.deals) {
      if (d.destinationMode !== 'airport' || !/^[A-Za-z]{3}$/.test(d.destination)) continue;
      const code = d.destination.toUpperCase();
      if (seen.has(code)) continue; seen.add(code);
      const ap = await findAirportByCode(code);
      if (!ap) continue;
      const [x, y] = project(ap.longitude, ap.latitude);
      const dep = short(d.departureDate); const ret = short(d.returnDate);
      pins.push({
        key: `${d.origin}-${code}`, x, y, code, city: (ap.municipality || code).replace(/\b\w/g, (c) => c.toUpperCase()), origin: d.origin,
        price: d.latestPrice, previous: d.previousPrice, drop: d.dropPercent,
        observed: formatDateCT(d.observedAt), dates: dep ? (ret && d.tripType !== 'one-way' ? `${dep} – ${ret}` : dep) : null,
        watchHref: `/alerts?origin=${d.origin}&destination=${code}&price=${Math.round(d.latestPrice)}`,
        routeHref: `/routes/${d.origin}/${code}`,
      });
    }
  } catch { pins = []; }
  const picker = [...new Set(['MCI', ...SEED_ORIGINS, ...origins])].sort((a, b) => a === 'MCI' ? -1 : b === 'MCI' ? 1 : a.localeCompare(b));
  return (
    <>
      <SiteHeader />
      <main className="shell legal-page dealmap-page">
        <p className="section-kicker">Deal Map</p>
        <h1>Where fares just dropped</h1>
        <p>Every pin is a real drop TripSignal spotted from {origin} in the last {windowDays} days. Tap a pin for the price and the date we saw it. Fares move fast, so treat pins as sightings, not live quotes.</p>
        <nav className="dealmap-origins" aria-label="Choose origin airport">
          {picker.map((code) => <a key={code} href={`/deal-map?origin=${code}`} className={code === origin ? 'is-active' : ''} aria-current={code === origin ? 'page' : undefined}>{code}</a>)}
        </nav>
        <DealMap pins={pins} />
        <h2>Drops from {origin}</h2>
        {pins.length ? (
          <ul className="dealmap-list">
            {pins.map((pin) => (
              <li key={pin.key}>
                <a href={pin.routeHref}>{pin.origin} → {pin.city} ({pin.code})</a>
                <strong>${Math.round(pin.price).toLocaleString()}</strong>
                <span>was ${Math.round(pin.previous).toLocaleString()}, down {pin.drop}%{pin.dates ? `, fly ${pin.dates}` : ''}. Spotted {pin.observed}.</span>
                {pin.watchHref ? <a href={pin.watchHref}>Watch this fare</a> : null}
              </li>
            ))}
          </ul>
        ) : <p>No drops spotted from {origin} in the last {windowDays} days. <a href="/alerts">Set a watch</a> and we will email you when one lands, or check the <a href="/deals">full deals list</a>.</p>}
        <p>Want drops from everywhere? See <a href="/deals">all fare drops</a>, <a href="/destinations">cheap flights by destination</a>, or <a href="/layovers">layover guides</a> for 104 airports.</p>
      </main>
      <SiteFooter />
    </>
  );
}
