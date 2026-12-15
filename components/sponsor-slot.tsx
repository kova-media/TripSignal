import { getActiveSponsors, type Sponsor } from '@/lib/sponsors';
import { sponsorCapacity } from '@/lib/sponsor-capacity';
import styles from './sponsor-slot.module.css';

const CATEGORY_LABELS: Record<string, string> = {
  restaurant: 'Restaurant',
  lounge: 'Lounge',
  bar: 'Bar',
  shop: 'Shop',
  service: 'Service',
};


function SponsorCard({ sponsor, airport }: { sponsor: Sponsor; airport: string }) {
  const meta = [
    CATEGORY_LABELS[sponsor.category] ?? sponsor.category,
    sponsor.terminal,
    sponsor.hours,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <article className={styles.slot} aria-label={`Sponsored: ${sponsor.business_name}`}>
      <div
        className={styles.thumb}
        style={
          sponsor.image_url
            ? { backgroundImage: `url(${JSON.stringify(sponsor.image_url).slice(1, -1)})` }
            : undefined
        }
        aria-hidden="true"
      >
        {sponsor.image_url ? '' : airport}
      </div>
      <div className={styles.body}>
        <span className={styles.kicker}>Sponsored · {airport}</span>
        <h2 className={styles.name}>{sponsor.business_name}</h2>
        {sponsor.tagline ? <p className={styles.tagline}>{sponsor.tagline}</p> : null}
        {sponsor.description ? <p className={styles.tagline}>{sponsor.description}</p> : null}
        {meta ? <p className={styles.meta}>{meta}</p> : null}
        <div className={styles.row}>
          {sponsor.coupon_text ? <span className={styles.coupon}>{sponsor.coupon_text}</span> : null}
          {sponsor.link_url ? (
            <a
              className={styles.cta}
              href={`/api/sponsor-click?id=${sponsor.id}`}
              target="_blank"
              rel="sponsored noopener noreferrer"
            >
              Visit {sponsor.business_name}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/**
 * Sponsor placements for an airport: every active sponsor shown together
 * in signup order, capped at MAX_SHOWN with daily rotation past that.
 * With none active, layover/hub pages get a tasteful empty state that
 * sells the placement. Clicks go through /api/sponsor-click for counting.
 */
export default async function SponsorSlot({
  code,
  showEmptyState = false,
}: {
  code: string;
  showEmptyState?: boolean;
}) {
  const airport = code.trim().toUpperCase();
  const sponsors = await getActiveSponsors(airport);

  const capacity = sponsorCapacity(airport);
  if (!sponsors.length) {
    if (!showEmptyState || capacity === 0) return null;
    return (
      <aside className={styles.empty}>
        Run a restaurant, lounge or shop at {airport}?{' '}
        <a href={`/advertise?airport=${airport}`}>
          Advertise here for $49/month — reach travelers laying over at {airport}
        </a>
        .
      </aside>
    );
  }

  // Grid respects the airport-size cap; legacy overflow rotates by day.
  const cap = Math.max(1, capacity);
  let shown = sponsors;
  if (sponsors.length > cap) {
    const start = Math.floor(Date.now() / 86_400_000) % sponsors.length;
    shown = Array.from({ length: cap }, (_, i) => sponsors[(start + i) % sponsors.length]);
  }

  return (
    <section aria-label={`Sponsors at ${airport}`}>
      <div className={`${styles.grid} ${shown.length === 1 ? styles.single : ''}`}>
        {shown.map((sponsor) => (
          <SponsorCard key={sponsor.id} sponsor={sponsor} airport={airport} />
        ))}
      </div>
      {sponsors.length < capacity ? (
        <p className={styles.advertiseHere}>
          Run a restaurant, lounge or shop at {airport}?{' '}
          <a href={`/advertise?airport=${airport}`}>Advertise here, {capacity - sponsors.length} spot{capacity - sponsors.length === 1 ? '' : 's'} left</a>
        </p>
      ) : null}
    </section>
  );
}
