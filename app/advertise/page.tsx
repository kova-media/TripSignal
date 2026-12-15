import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { pageMetadata } from '@/lib/seo';
import { TRACKED_AIRPORTS } from '@/lib/airport-hubs';
import { findAirportByCode } from '@/lib/airports';
import { getSponsorCountsByAirport, countActiveSponsors } from '@/lib/sponsors';
import { PhotoStrip, PhotoCreditLine } from '@/components/photo-strip';
import AdvertiseForm, { type AdvertiseAirport } from './advertise-form';
import styles from './advertise.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Advertise at your airport',
  description:
    'Advertise your airport restaurant, lounge or shop on TripSignal layover guides, airport pages and lounge pages. Founding rate $49/month, first month free.',
  path: '/advertise',
});

export const dynamic = 'force-dynamic';

const FOUNDING_SLOTS = 10;

export default async function AdvertisePage({
  searchParams,
}: {
  searchParams: Promise<{ airport?: string }>;
}) {
  const params = await searchParams;
  const requested = String(params.airport ?? '').trim().toUpperCase();
  const [counts, activeCount] = await Promise.all([getSponsorCountsByAirport(), countActiveSponsors()]);
  const airports: AdvertiseAirport[] = await Promise.all(
    TRACKED_AIRPORTS.map(async (code) => {
      const record = await findAirportByCode(code).catch(() => null);
      return { code, city: record?.municipality || code, sponsorCount: counts.get(code) ?? 0 };
    }),
  );
  airports.sort((a, b) => a.city.localeCompare(b.city));
  const foundingLeft = Math.max(0, FOUNDING_SLOTS - activeCount);
  const initialAirport = airports.some((a) => a.code === requested) ? requested : '';

  return (
    <main>
      <SiteHeader />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Advertise', path: '/advertise' }])} />
      <div className={styles.page}>
        <header className={styles.hero}>
          <p className={styles.kicker}>TripSignal · Airport sponsors</p>
          <h1>Be where travelers look on their layover at your airport.</h1>
          <p className={styles.lede}>
            TripSignal publishes layover guides, airport pages and lounge guides for{' '}
            {TRACKED_AIRPORTS.length} airports. The people reading them are in your terminal,
            deciding where to eat, drink and sit for the next few hours. Sponsors at each airport
            are shown together at the top of those pages, in the order they signed up — early
            sponsors keep the front positions.
          </p>
        </header>

        <PhotoStrip codes={['ATL', 'DEN', 'LAS', 'ORD', 'DFW']} />
        <PhotoCreditLine codes={['ATL', 'DEN', 'LAS', 'ORD', 'DFW']} />

        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>Where you appear</h3>
            <p>
              Top of your airport&rsquo;s layover guide and airport page, plus its lounge guide
              and lounge-access results. Photo, terminal, hours, your offer, and a tracked link
              to your site or menu.
            </p>
          </div>
          <div className={styles.card}>
            <h3>Flat rate, not an auction</h3>
            <p>
              A flat monthly rate, with position set by signup order. No bidding against the place
              across the concourse, no per-click surprises. Clicks are counted and reported to you.
            </p>
          </div>
          <div className={styles.card}>
            <h3>Honest about size</h3>
            <p>
              TripSignal is growing, not huge — that is exactly why the founding rate exists.
              Early sponsors lock the low rate while traffic builds, instead of paying airport
              signage prices for a fraction of the intent.
            </p>
          </div>
        </div>

        <h2>What your placement looks like</h2>
        <div className={styles.mock} aria-hidden="true">
          <span className={styles.tag}>Sponsored · Your airport</span>
          <h3>Your restaurant or lounge</h3>
          <p>Your tagline, terminal and hours, right where a layover traveler is choosing.</p>
          <span className={styles.chip}>Show this for 10% off</span>
          <span className={styles.mockBtn}>Visit your business</span>
        </div>
        <p>Clearly labeled Sponsored, always. Travelers trust the guides because the ads do not pretend to be listings.</p>

        <h2>Pricing</h2>
        <div className={styles.grid}>
          <div className={`${styles.card} ${styles.featured}`}>
            <h3>Founding sponsor</h3>
            <p className={styles.price}>$49<small>/month</small></p>
            <p>
              First month free. Rate locked for as long as you stay. For the first {FOUNDING_SLOTS}{' '}
              sponsors{foundingLeft > 0 ? ` — ${foundingLeft} founding spot${foundingLeft === 1 ? '' : 's'} left` : ' — founding spots are gone'}.
            </p>
          </div>
          <div className={styles.card}>
            <h3>Standard</h3>
            <p className={styles.price}>$99<small>/month</small></p>
            <p>After the founding sponsors are in. Same placements, same pages, cancel anytime.</p>
          </div>
          <div className={styles.card}>
            <h3>Annual</h3>
            <p className={styles.price}>2 months free</p>
            <p>Pay for ten months, get twelve, at whichever rate you locked. One invoice, no monthly admin.</p>
          </div>
        </div>

        <div className={styles.split}>
          <div>
            <h2>Sponsors by airport</h2>
            <p>
              Every airport is open. Position goes by signup order, so the earlier you are in at
              your airport, the further front you sit.
            </p>
            <ul className={styles.avail}>
              {airports.map((airport) => (
                <li key={airport.code}>
                  {airport.city} ({airport.code}) — {airport.sponsorCount === 0 ? 'no sponsors yet' : `${airport.sponsorCount} sponsor${airport.sponsorCount === 1 ? '' : 's'}`}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Get your placement</h2>
            <AdvertiseForm airports={airports} initialAirport={initialAirport} />
          </div>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
