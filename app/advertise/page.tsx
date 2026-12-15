import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { pageMetadata } from '@/lib/seo';
import { TRACKED_AIRPORTS } from '@/lib/airport-hubs';
import { findAirportByCode } from '@/lib/airports';
import { getTakenSponsorAirports, countActiveSponsors } from '@/lib/sponsors';
import { PhotoStrip, PhotoCreditLine } from '@/components/photo-strip';
import AdvertiseForm, { type AdvertiseAirport } from './advertise-form';
import styles from './advertise.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Advertise at your airport',
  description:
    'One exclusive sponsor per airport on TripSignal layover guides, airport pages and lounge pages. Founding rate $49/month, first month free.',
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
  const [taken, activeCount] = await Promise.all([getTakenSponsorAirports(), countActiveSponsors()]);
  const airports: AdvertiseAirport[] = await Promise.all(
    TRACKED_AIRPORTS.map(async (code) => {
      const record = await findAirportByCode(code).catch(() => null);
      return { code, city: record?.municipality || code, taken: taken.has(code) };
    }),
  );
  airports.sort((a, b) => a.city.localeCompare(b.city));
  const foundingLeft = Math.max(0, FOUNDING_SLOTS - activeCount);
  const initialAirport = airports.some((a) => a.code === requested && !a.taken) ? requested : '';

  return (
    <main>
      <SiteHeader />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Advertise', path: '/advertise' }])} />
      <div className={styles.page}>
        <header className={styles.hero}>
          <p className={styles.kicker}>TripSignal · Airport sponsors</p>
          <h1>Be the one place travelers see on their layover at your airport.</h1>
          <p className={styles.lede}>
            TripSignal publishes layover guides, airport pages and lounge guides for{' '}
            {TRACKED_AIRPORTS.length} airports. The people reading them are in your terminal,
            deciding where to eat, drink and sit for the next few hours. Each airport has exactly
            one sponsor slot — when it is yours, no competitor at your airport can buy it.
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
            <h3>Exclusive, not an auction</h3>
            <p>
              One sponsor per airport, flat monthly rate. No bidding against the place across the
              concourse, no per-click surprises. Clicks are counted and reported to you.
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

        <h2>What your slot looks like</h2>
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
              airports claimed{foundingLeft > 0 ? ` — ${foundingLeft} founding slot${foundingLeft === 1 ? '' : 's'} left` : ' — founding slots are gone'}.
            </p>
          </div>
          <div className={styles.card}>
            <h3>Standard</h3>
            <p className={styles.price}>$99<small>/month</small></p>
            <p>After the founding airports are claimed. Same exclusive slot, same placements, cancel anytime.</p>
          </div>
          <div className={styles.card}>
            <h3>Annual</h3>
            <p className={styles.price}>2 months free</p>
            <p>Pay for ten months, get twelve, at whichever rate you locked. One invoice, no monthly admin.</p>
          </div>
        </div>

        <div className={styles.split}>
          <div>
            <h2>Airport availability</h2>
            <p>
              {airports.filter((a) => !a.taken).length} of {airports.length} airports are open.
              Taken slots stay taken until that sponsor leaves.
            </p>
            <ul className={styles.avail}>
              {airports.map((airport) => (
                <li key={airport.code}>
                  {airport.city} ({airport.code}) — {airport.taken ? 'taken' : 'available'}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Claim your airport</h2>
            <AdvertiseForm airports={airports} initialAirport={initialAirport} />
          </div>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
