import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import DealMap, { type MapPin } from '@/components/deal-map';
import { getDealMapDeals, getDealOrigins, getCheapestObserved } from '@/lib/deals';
import { findAirportByCode } from '@/lib/airports';
import { SEED_ORIGINS } from '@/lib/seed-routes';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import { compareAirportPopularity } from '@/lib/airport-popularity';
import { formatDateCT } from '@/lib/format-date';
import { projectDealMap } from '@/lib/deal-map-projection';
import '../legal.css';
import '../design-polish.css';
import './deal-map.css';

export const metadata: Metadata = pageMetadata({
  title: 'Deal Map: where flight fares just dropped',
  description: 'A map of real fare drops TripSignal spotted, pin by pin, with the price and the date we saw it. Tap a pin and watch the fare.',
  path: '/deal-map',
});
export const revalidate = 900;

const short = (v: string | null) => { if (!v) return null; const d = new Date(`${v}T12:00:00`); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(d.getTime() - Date.now() > 150 * 86400000 ? { year: 'numeric' as const } : {}) }); };

export default async function DealMapPage({ searchParams }: { searchParams?: Promise<{ origin?: string }> }) {
  const params = (await searchParams) ?? {};
  const origin = /^[A-Za-z]{3}$/.test(params.origin ?? '') ? params.origin!.toUpperCase() : 'ATL';
  let pins: MapPin[] = []; let windowDays = 7; let origins: string[] = []; let cheapestMode = false; let mixedMode = false;
  try {
    const [result, dealOrigins] = await Promise.all([getDealMapDeals(origin === 'ALL' ? undefined : origin), getDealOrigins()]);
    windowDays = result.windowDays; origins = dealOrigins;
    // Top up thin origins with cheapest-spotted fares (Dec 17, 2026:
    // ATL had exactly one qualifying drop, so the old all-or-nothing
    // fallback left the map with one pin). Drops keep their drop
    // labels; topped-up pins say "cheapest spotted" with their date.
    if (origin !== 'ALL' && result.deals.length < 6) {
      const cheapest = await getCheapestObserved(origin);
      const have = new Set(result.deals.map((d) => d.destination.toUpperCase()));
      const extra = cheapest.filter((d) => !have.has(d.destination.toUpperCase()));
      cheapestMode = result.deals.length === 0 && extra.length > 0;
      mixedMode = result.deals.length > 0 && extra.length > 0;
      result.deals = [...result.deals, ...extra];
    }
    const best = new Map<string, typeof result.deals[number]>();
    for (const d of result.deals) { const c = d.destination.toUpperCase(); const cur = best.get(c); if (!cur || d.dropPercent > cur.dropPercent) best.set(c, d); }
    const deals = [...best.values()].sort((a,b)=>b.dropPercent-a.dropPercent).slice(0,18);
    const seen = new Set<string>();
    for (const d of deals) {
      if (d.destinationMode !== 'airport' || !/^[A-Za-z]{3}$/.test(d.destination)) continue;
      const code = d.destination.toUpperCase();
      if (seen.has(code)) continue; seen.add(code);
      const ap = await findAirportByCode(code);
      if (!ap) continue;
      const [x, y] = projectDealMap(ap.longitude, ap.latitude);
      const dep = short(d.departureDate); const ret = short(d.returnDate);
      pins.push({
        key: `${d.origin}-${code}`, x, y, code, city: (ap.municipality || code).replace(/\b\w/g, (c) => c.toUpperCase()), origin: d.origin,
        price: d.latestPrice, previous: d.previousPrice, drop: d.dropPercent,
        observed: formatDateCT(d.observedAt), ageDays: Math.max(0, Math.floor((Date.now()-new Date(d.observedAt).getTime())/86400000)), dates: dep ? (ret && d.tripType !== 'one-way' ? `${dep} – ${ret}` : dep) : null,
        watchHref: `/alerts?origin=${d.origin}&destination=${code}&price=${Math.round(d.latestPrice)}`,
        routeHref: `/routes/${d.origin}/${code}`,
      });
    }
  } catch { pins = []; }
  const picker = [...new Set([...SEED_ORIGINS, ...origins])].sort(compareAirportPopularity);
  const originLabel = origin === 'ALL' ? 'all origins' : origin;
  return (
    <>
      <SiteHeader />
      <main className="shell legal-page dealmap-page">
        <p className="section-kicker">Deal Map</p>
        <h1>Where fares just dropped</h1>
        <p className="dealmap-lede">{cheapestMode ? `No qualifying drops from ${origin} lately, so these pins are the cheapest fares we have spotted from ${origin} lately, dated when we saw them. All of them still fly in the future.` : mixedMode ? `Real drops from ${origin} in the last ${windowDays} days, plus the cheapest fares we have spotted to other destinations so the map is not nearly empty. Every pin says which it is and when we saw it.` : `Every pin is a real drop TripSignal spotted from ${originLabel} in the last ${windowDays} days, dated when we saw it.`} Bright pins are fresh, faded pins are older sightings. Prices only change when we spot a new fare, so a pin can sit unchanged for a few days.</p>
        <div className="dealmap-picker">
          <span className="dealmap-picker-label">Flying from</span>
          <nav className="dealmap-origins" aria-label="Choose origin airport">
            <a href="/deal-map?origin=ALL" className={origin === 'ALL' ? 'is-active' : ''} aria-current={origin === 'ALL' ? 'page' : undefined}>All origins</a>
            {picker.map((code) => <a key={code} href={`/deal-map?origin=${code}`} className={code === origin ? 'is-active' : ''} aria-current={code === origin ? 'page' : undefined}>{code}</a>)}
          </nav>
        </div>
        <DealMap pins={pins} showOrigin={origin === 'ALL'} />
        <h2>{cheapestMode ? `Cheapest fares spotted from ${origin}` : `Drops from ${originLabel}`}</h2>
        {pins.length ? (
          <ul className="dealmap-list">
            {pins.map((pin) => (
              <li key={pin.key}>
                <a href={pin.routeHref}>{pin.origin} → {pin.city} ({pin.code})</a>
                <strong>${Math.round(pin.price).toLocaleString()}</strong>
                <span>{pin.drop > 0 ? `was $${Math.round(pin.previous).toLocaleString()}, down ${pin.drop}%` : 'cheapest spotted'}{pin.dates ? `, fly ${pin.dates}` : ''}. Spotted {pin.observed}{pin.ageDays === 0 ? ' (today)' : pin.ageDays === 1 ? ' (yesterday)' : ` (${pin.ageDays} days ago)`}.</span>
                {pin.watchHref ? <a href={pin.watchHref}>Watch this fare</a> : null}
              </li>
            ))}
          </ul>
        ) : <p>No drops spotted from {originLabel} in the last {windowDays} days. <a href="/alerts">Set a watch</a> and we will email you when one lands, or check the <a href="/deals">full deals list</a>.</p>}
        <p>Want drops from everywhere? See <a href="/deals">all fare drops</a>, <a href="/destinations">cheap flights by destination</a>, or <a href="/layovers">layover guides</a> for 104 airports.</p>
      </main>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Deal Map', path: '/deal-map' }])} />
      <SiteFooter />
    </>
  );
}
