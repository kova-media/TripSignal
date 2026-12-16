import Brand from '@/components/brand';
import FooterPlane from '@/components/footer-plane';

/**
 * The one shared footer. Every public and signed-in page renders this exact
 * footer: brand block, grouped link columns, and the copyright line.
 *
 * Do not copy-paste a local footer variant into a page — use this. The old
 * per-page footers (slim legal-footer, tagline footer, brand-only footer, and
 * pages with no footer at all) were the reason the site looked inconsistent.
 * Layout lives in app/footer.css (imported last in app/layout.tsx so it wins
 * over the older single-row .footer rules in the patch-stack stylesheets).
 */

const COLUMNS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: 'Product',
    links: [
      { href: '/deals', label: 'Deals' },
      { href: '/deal-map', label: 'Deal Map' },
      { href: '/feeds', label: 'Deal feeds' },
      { href: '/rebooking', label: 'Rebooking' },
      { href: '/routes', label: 'Routes' },
      { href: '/cheapest-month', label: 'Cheapest month' },
      { href: '/cheapest-dates', label: 'Cheapest dates' },
      { href: '/weekend-getaways', label: 'Weekend getaways' },
      { href: '/anywhere', label: 'Anywhere' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/install', label: 'Install the app' },
    ],
  },
  {
    heading: 'Tools',
    links: [
      { href: '/good-price-checker', label: 'Good price checker' },
      { href: '/baggage-fees', label: 'Baggage fees' },
      { href: '/lounge-access', label: 'Lounge access' },
      { href: '/flight-time-calculator', label: 'Flight time calculator' },
      { href: '/passport-checker', label: 'Passport checker' },
      { href: '/embed', label: 'Embed deals' },
    ],
  },
  {
    heading: 'Explore',
    links: [
      { href: '/airports', label: 'Airports' },
      { href: '/destinations', label: 'Destinations' },
      { href: '/lounges', label: 'Lounges' },
      { href: '/layovers', label: 'Layover guides' },
      { href: '/guides', label: 'Guides' },
      { href: '/blog', label: 'Blog' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/faq', label: 'FAQ' },
      { href: '/terms', label: 'Terms' },
      { href: '/privacy', label: 'Privacy' },
      { href: '/refunds', label: 'Refunds' },
      { href: '/contact', label: 'Contact' },
      { href: '/advertise', label: 'Advertise' },
      { href: '/credits', label: 'Credits' },
    ],
  },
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
          <div className="footer-social">
            <a href="https://www.instagram.com/tripsignal.travel" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href="https://www.pinterest.com/tripsignaltravel/" target="_blank" rel="noopener noreferrer">
              Pinterest
            </a>
          </div>
        </div>
        <nav className="footer-columns" aria-label="Footer">
          {COLUMNS.map((column) => (
            <div className="footer-column" key={column.heading}>
              <h3>{column.heading}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© 2026 TripSignal</span> <FooterPlane />
      </div>
    </footer>
  );
}
