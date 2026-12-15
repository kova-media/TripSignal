import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { pageMetadata } from '@/lib/seo';
import { TRACKED_AIRPORTS } from '@/lib/airport-hubs';
import { findAirportByCode } from '@/lib/airports';
import { getSponsorCountsByAirport, countActiveSponsors } from '@/lib/sponsors';
import { getCityPhoto, cityPhotoUrl } from '@/lib/city-photos';
import AdvertiseForm, { type AdvertiseAirport } from './advertise-form';
import styles from './advertise.module.css';
import slotStyles from '@/components/sponsor-slot.module.css';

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
  const previewPhoto = getCityPhoto('ATL');

  return (
    <main>
      <SiteHeader />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Advertise', path: '/advertise' }])} />
      <div className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>TripSignal · Airport sponsors</p>
            <h1>Show travelers a stop worth making</h1>
            <p className={styles.lede}>Reach travelers on layovers at your terminal.</p>
            <p className={styles.heroPrice}>
              <strong>$49/month. First month free.</strong> Founding rate, first {FOUNDING_SLOTS} sponsors
              {foundingLeft > 0 ? `, ${foundingLeft} left` : ' (gone)'}. Then $99/month.
            </p>
            <a className={styles.heroCta} href="#get-placement">
              Get your placement
            </a>
          </div>
          <figure className={styles.previewWrap}>
            <article className={`${slotStyles.slot} ${styles.previewCard}`} aria-label="Preview of a sponsored placement">
              <div
                className={`${slotStyles.thumb} ${styles.previewThumb}`}
                style={
                  previewPhoto
                    ? {
                        backgroundImage: `url(${cityPhotoUrl(previewPhoto, 900)})`,
                        backgroundPosition: previewPhoto.focal,
                      }
                    : undefined
                }
                aria-hidden="true"
              />
              <div className={slotStyles.body}>
                <span className={slotStyles.kicker}>Sponsored · ATL</span>
                <h2 className={slotStyles.name}>Your restaurant or lounge</h2>
                <p className={slotStyles.tagline}>Your tagline, right where layover travelers decide.</p>
                <p className={slotStyles.meta}>Restaurant · Concourse B · Open 6 AM to 10 PM</p>
                <div className={slotStyles.row}>
                  <span className={slotStyles.coupon}>Show this for 10% off</span>
                  <span className={slotStyles.cta}>Visit your business</span>
                </div>
              </div>
            </article>
            <figcaption className={styles.previewCaption}>
              Preview. This card sits at the top of your airport&rsquo;s layover, airport and lounge pages.
              {previewPhoto ? ` Photo: ${previewPhoto.photographer} via Pexels.` : ''}
            </figcaption>
          </figure>
        </header>

        <h2>How it works</h2>
        <ul>
          <li>Travelers read our layover and lounge guides for {TRACKED_AIRPORTS.length} airports.</li>
          <li>Your ad sits at the top of your airport&rsquo;s pages.</li>
          <li>Photo, terminal, hours, offer, link to your site or menu.</li>
          <li>Labeled Sponsored. Clicks counted and reported.</li>
          <li>Sponsors show in signup order. Early in, front spot.</li>
        </ul>

        <h2>Pricing</h2>
        <div className={styles.grid}>
          <div className={`${styles.card} ${styles.featured}`}>
            <h3>Founding</h3>
            <p className={styles.price}>$49<small>/month</small></p>
            <p>First month free. Rate locked while you stay.</p>
          </div>
          <div className={styles.card}>
            <h3>Standard</h3>
            <p className={styles.price}>$99<small>/month</small></p>
            <p>After the founding spots. Cancel anytime.</p>
          </div>
          <div className={styles.card}>
            <h3>Annual</h3>
            <p className={styles.price}>2 months free</p>
            <p>Pay 10 months, get 12.</p>
          </div>
        </div>
        <p>We are growing, not huge. That is why the founding rate is cheap.</p>

        <div className={styles.split}>
          <div>
            <h2>Sponsors by airport</h2>
            <p>Every airport is open. Tap an airport to see its layover page, where the ads run.</p>
            <ul className={styles.avail}>
              {airports.map((airport) => (
                <li key={airport.code}>
                  <a href={`/layovers/${airport.code}`} className={styles.availLink}>
                    <span>{airport.city} ({airport.code}): {airport.sponsorCount === 0 ? 'no sponsors yet' : `${airport.sponsorCount} sponsor${airport.sponsorCount === 1 ? '' : 's'}`}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div id="get-placement">
            <h2>Get your placement</h2>
            <AdvertiseForm airports={airports} initialAirport={initialAirport} />
          </div>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
