import Brand from '@/components/brand';
import FooterPlane from '@/components/footer-plane';

/**
 * The one shared footer. Every public and signed-in page renders this exact
 * footer: brand block, tagline, social links, one compact row of essential
 * links, and the copyright line.
 *
 * Condensed Dec 16, 2026: the four Product/Tools/Explore/Company columns
 * moved to the header Menu (lib/site-nav.ts), so the footer keeps only the
 * company/legal links that should stay discoverable at the bottom of every
 * page. Rebalanced the same day into a centered stack; the brand-left /
 * links-right version read as unbalanced across the wide shell. Do not
 * copy-paste a local footer variant into a page — use this. Layout lives
 * in app/footer.css (imported in app/layout.tsx so it wins over the older
 * single-row .footer rules in the patch-stack stylesheets).
 */

/* Damian, Dec 18, 2026: Fare data, Refunds, Credits, and About came out
 * of the footer. The pages stay live and in the sitemap; About, Refunds,
 * and Credits are still in the header Menu's Company section, and Fare
 * data is linked from the homepage, pricing, about, and route pages. */
const ESSENTIAL_LINKS: { href: string; label: string }[] = [
  { href: '/faq', label: 'FAQ' },
  { href: '/terms', label: 'Terms' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/contact', label: 'Contact' },
  { href: '/advertise', label: 'Advertise' },
];

export default function SiteFooter({ className = '' }: { className?: string }) {
  return (
    <footer className={`footer footer-v2 shell${className ? ` ${className}` : ''}`}>
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand-link" href="/" aria-label="TripSignal home">
            <Brand compact />
          </a>
          <p className="footer-tagline">
            Stop checking flight prices — get alerted when a fare drops under your target.
          </p>
        </div>
        <div className="footer-side">
          <nav className="footer-links" aria-label="Footer">
            {ESSENTIAL_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="footer-social">
            <a href="https://www.instagram.com/tripsignal.travel" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href="https://www.pinterest.com/tripsignaltravel/" target="_blank" rel="noopener noreferrer">
              Pinterest
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 TripSignal</span> <FooterPlane />
      </div>
    </footer>
  );
}
