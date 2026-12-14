import Brand from '@/components/brand';

/**
 * The one shared footer. Every public and signed-in page renders this exact
 * footer: brand, the full nav, and the copyright line.
 *
 * Do not copy-paste a local footer variant into a page — use this. The old
 * per-page footers (slim legal-footer, tagline footer, brand-only footer, and
 * pages with no footer at all) were the reason the site looked inconsistent.
 */
export default function SiteFooter({ className = '' }: { className?: string }) {
  return (
    <footer className={`footer shell${className ? ` ${className}` : ''}`}>
      <a className="brand-link" href="/" aria-label="TripSignal home"><Brand compact /></a>
      <div className="footer-links">
        <a href="/about">About</a>
        <a href="/deals">Deals</a>
        <a href="/rebooking">Rebooking</a>
        <a href="/routes">Routes</a>
        <a href="/cheapest-month">Cheapest month</a>
        <a href="/cheapest-dates">Cheapest dates</a>
        <a href="/weekend-getaways">Weekend getaways</a>
        <a href="/pricing">Pricing</a>
        <a href="/anywhere">Anywhere</a>
        <a href="/lounges">Lounges</a>
        <a href="/airports">Airports</a>
        <a href="/destinations">Destinations</a>
        <a href="/good-price-checker">Good price checker</a>
        <a href="/baggage-fees">Baggage fees</a>
        <a href="/lounge-access">Lounge access</a>
        <a href="/flight-time-calculator">Flight time calculator</a>
        <a href="/layovers">Layover guides</a>
        <a href="/passport-checker">Passport checker</a>
        <a href="/embed">Embed deals</a>
        <a href="/guides">Guides</a>
        <a href="/blog">Blog</a>
        <a href="/faq">FAQ</a>
        <a href="/terms">Terms</a>
        <a href="/privacy">Privacy</a>
        <a href="/refunds">Refunds</a>
        <a href="/contact">Contact</a>
      </div>
      <span>© 2026 TripSignal</span>
    </footer>
  );
}
