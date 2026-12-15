import { getActiveSponsor } from '@/lib/sponsors';
import styles from './sponsor-slot.module.css';

const CATEGORY_LABELS: Record<string, string> = {
  restaurant: 'Restaurant',
  lounge: 'Lounge',
  bar: 'Bar',
  shop: 'Shop',
  service: 'Service',
};

/**
 * The one exclusive sponsor slot for an airport. Renders the active
 * sponsor, or (on layover/hub pages only) a tasteful empty state that
 * sells the slot. Clicks go through /api/sponsor-click for counting.
 */
export default async function SponsorSlot({
  code,
  showEmptyState = false,
}: {
  code: string;
  showEmptyState?: boolean;
}) {
  const airport = code.trim().toUpperCase();
  const sponsor = await getActiveSponsor(airport);

  if (!sponsor) {
    if (!showEmptyState) return null;
    return (
      <aside className={styles.empty}>
        Run a restaurant, lounge or shop at {airport}?{' '}
        <a href={`/advertise?airport=${airport}`}>
          Advertise here — reach travelers laying over at {airport}
        </a>
        . One sponsor per airport.
      </aside>
    );
  }

  const meta = [
    CATEGORY_LABELS[sponsor.category] ?? sponsor.category,
    sponsor.terminal,
    sponsor.hours,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <aside className={styles.slot} aria-label={`Sponsored: ${sponsor.business_name}`}>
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
    </aside>
  );
}
