import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { isTrackedAirport } from '@/lib/airport-hubs';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import { getDb, ensureSchema } from '@/lib/db';
import { loungeDirectoryLinks, normalizeAirportCode } from '@/lib/lounges';
import { lookupAndStoreLiveLounges } from '@/lib/lounges-live';
import { findAirportsByQuery, findAirportByCode } from '@/lib/airports';

function displayAirport(record: { municipality: string; name: string }) {
  return record.municipality || record.name;
}
import styles from './lounges.module.css';
import SponsorSlot from '@/components/sponsor-slot';
import AirportInput from '@/components/airport-input';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Airport lounge guide",
  description: "See which airport lounges can work for a departure or layover, how to get in, what they cost and what is included.",
  path: "/lounges",
});

export const dynamic = 'force-dynamic';

export default async function LoungesPage({ searchParams }: { searchParams: Promise<{ airport?: string }> }) {
  const params = await searchParams;
  const rawQuery = String(params.airport ?? '').trim();
  let airport = normalizeAirportCode(rawQuery);
  let airportLabel: string | null = null;
  let candidates: Array<{ code: string; name: string; city: string }> = [];
  let noMatch = false;
  let lookupFailed = false;
  let liveLookup = false;
  let lounges: Array<{ id: string; name: string; terminal: string | null; location: string | null; airside: boolean | null; access_methods: string[]; membership_required: boolean | null; day_pass_price: string | null; hourly_price: string | null; max_stay: string | null; amenities: string[]; guest_policy: string | null; hours: string | null; source_name: string | null; source_url: string | null; last_verified_at: string | null }> = [];

  if (!airport && rawQuery) {
    // A city or airport name, not a code: resolve it the same way the
    // site's airport search does. A clear winner goes straight to its
    // lounges; close calls ask which airport was meant.
    try {
      const matches = await findAirportsByQuery(rawQuery, 5);
      if (matches.length === 0) {
        noMatch = true;
      } else if (matches[0].score >= 4000 && (matches.length === 1 || matches[0].score > matches[1].score)) {
        airport = matches[0].airport.iata_code;
        airportLabel = displayAirport(matches[0].airport);
      } else {
        candidates = matches.map(({ airport: match }) => ({
          code: match.iata_code,
          name: match.name,
          city: match.municipality || match.name,
        }));
      }
    } catch {
      lookupFailed = true;
    }
  }

  if (airport) {
    await ensureSchema();
    const db = getDb();
    const result = await db.query<typeof lounges[number]>(
      `select id, name, terminal, location, airside, access_methods, membership_required,
              day_pass_price, hourly_price, max_stay, amenities, guest_policy, hours,
              source_name, source_url, last_verified_at
       from airport_lounges where airport = $1 order by name`,
      [airport],
    );
    lounges = result.rows;
    if (lounges.length === 0) {
      // No stored records: check Priority Pass live, then store what it
      // returns so the next search for this airport is instant.
      const live = await lookupAndStoreLiveLounges(airport);
      if (live && live.length > 0) {
        lounges = live;
        liveLookup = true;
      }
    }
    if (!airportLabel) {
      try {
        const record = await findAirportByCode(airport);
        if (record) airportLabel = displayAirport(record);
      } catch {}
    }
  }

  const directories = loungeDirectoryLinks(airport);

  return (
    <main className="shell">
      <SiteHeader backHref="/" backLabel="Home" />
      <section className={styles.page}>
        <p className="eyebrow">TripSignal</p>
        <h1>Airport lounge guide.</h1>
        <p className={styles.intro}>See which lounges can work for a departure or layover, how you can get in, what they cost and what is included. Know your access method already? Use the <a href="/lounge-access">lounge access checker</a>. Planning around a hub? See the <a href="/airports">airport pages</a> and <a href="/destinations">destination pages</a>.</p>

        <form className={styles.search} action="/lounges">
          <label htmlFor="airport">Airport</label>
          <div><AirportInput name="airport" value={airport ?? ''} placeholder="Atlanta, Kansas City, or ATL" ariaLabel="Airport" /><button type="submit">View lounges</button></div>
        </form>

        {airport ? (
          <>
            <div className={styles.heading}><div><span>Airport</span><strong>{airportLabel ? `${airportLabel} (${airport})` : airport}</strong></div><small>Data is shown only when it has a current source.</small>{liveLookup && <small>Live lookup · Priority Pass lounges — saved for next time.</small>}{isTrackedAirport(airport) && <small><a href={`/airports/${airport}`}>Cheap flights from {airport}</a> · <a href={`/destinations/${airport}`}>Cheap flights into {airport}</a> · <a href={`/lounge-access?airport=${airport}`}>Lounge access checker</a></small>}</div>
            <SponsorSlot code={airport} />
            {lounges.length > 0 ? lounges.map((lounge) => (
              <article className={styles.lounge} key={lounge.id}>
                <div className={styles.loungeTop}><div><h2>{lounge.name}</h2>{lounge.terminal && <span>{lounge.terminal}</span>}</div>{lounge.airside != null && <b>{lounge.airside ? 'Airside' : 'Landside'}</b>}</div>
                <div className={styles.facts}>
                  {lounge.membership_required != null && <span>{lounge.membership_required ? 'Membership required' : 'No membership required'}</span>}
                  {lounge.day_pass_price && <span>Day pass {lounge.day_pass_price}</span>}
                  {lounge.hourly_price && <span>Hourly {lounge.hourly_price}</span>}
                  {lounge.max_stay && <span>Up to {lounge.max_stay}</span>}
                </div>
                {lounge.amenities.length > 0 && <p>{lounge.amenities.join(' · ')}</p>}
                {lounge.hours && <p>Hours: {lounge.hours}</p>}
                {lounge.guest_policy && <p>Guests: {lounge.guest_policy}</p>}
                {lounge.source_url && <a href={lounge.source_url} target="_blank" rel="noreferrer">Verify current details</a>}
              </article>
            )) : (
              <div className={styles.empty}><strong>TripSignal does not have verified lounge records for {airport} yet.</strong><p>The guide is tied to actual flight itineraries, so layover airports can be surfaced automatically. For now, these are the live directories TripSignal uses as source references.</p><div>{directories.map((directory) => <a key={directory.name} href={directory.url} target="_blank" rel="noreferrer">{directory.name}</a>)}</div></div>
            )}

            <section className={styles.access}><span>ACCESS OVERVIEW</span><h2>Ways to get into a lounge</h2><div className={styles.accessGrid}><article><strong>Priority Pass</strong><p>The biggest lounge network — 1,700+ lounges worldwide. Buy direct: Standard $99 a year plus $35 a visit, Standard Plus $329 a year with 10 visits included, Prestige $469 a year with unlimited member visits. Every tier charges $35 per guest, per visit. Many premium credit cards include a Priority Pass membership instead — check your card before paying direct. Prices are set to rise in January 2027, so check current plans before joining.</p><a href="https://www.prioritypass.com/en-GB/join-prioritypass" target="_blank" rel="noreferrer">Check current plans</a></article><article><strong>American Express Centurion Lounges</strong><p>Amex&rsquo;s own lounges, for American Express Platinum cardholders. Food and drinks are included, and the lounges are usually a step up from a typical contract lounge — which is why they&rsquo;re often crowded at peak times. Guest access is limited, typically one guest traveling on the same flight.</p></article><article><strong>Capital One Lounges</strong><p>Capital One&rsquo;s own lounges, for Venture X cardholders. Guests cost $45 per adult and $25 per child; complimentary guest access only opens up after $75,000 of annual card spend. The food is a real draw — several locations run full kitchens rather than a buffet line.</p></article><article><strong>Chase Sapphire Lounges</strong><p>Chase runs its own Sapphire Lounges, and the Sapphire Reserve card also includes a Priority Pass Select membership — so one card opens two networks. Guest rules vary by card, and the Priority Pass side charges per guest beyond the complimentary allowance, so check your card&rsquo;s terms before bringing anyone.</p></article><article><strong>Airline clubs</strong><p>Delta Sky Club, United Club and American Admirals Club are the airlines&rsquo; own lounges. Access comes with a premium ticket, airline status, or a club membership — and day passes where they&rsquo;re sold. Rules and prices are lounge-specific, and some clubs restrict access during busy hours.</p></article><article><strong>Paid entry</strong><p>Some lounge operators sell day passes or timed access. Availability and pricing vary by airport and lounge.</p><a href="https://www.plazapremiumlounge.com/passes" target="_blank" rel="noreferrer">Check lounge passes</a></article></div></section>
          </>
        ) : candidates.length > 0 ? (
          <div className={styles.empty}><strong>Which airport did you mean?</strong><p>“{rawQuery}” matches more than one airport.</p><div>{candidates.map((candidate) => <a key={candidate.code} href={`/lounges?airport=${candidate.code}`}>{candidate.city} — {candidate.name} ({candidate.code})</a>)}</div></div>
        ) : noMatch ? (
          <div className={styles.empty}><strong>No airport found for “{rawQuery}”.</strong><p>Try a city or airport name, or a 3-letter code like ATL.</p></div>
        ) : lookupFailed ? (
          <div className={styles.empty}><strong>Airport lookup is temporarily unavailable.</strong><p>Try a 3-letter code like ATL instead.</p></div>
        ) : (
          <div className={styles.empty}><strong>Enter a city, airport, or code to start.</strong><p>When a watch has an observed itinerary, TripSignal can also surface the actual layover airport automatically.</p></div>
        )}
      </section>
        <SiteFooter />
        <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Lounges', path: '/lounges' }])} />
</main>
  );
}
