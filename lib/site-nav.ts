/**
 * Single source of truth for the site's grouped navigation links.
 * Rendered by the footer columns (components/site-footer.tsx) and by the
 * header Menu accordion (components/header-menu.tsx) so the two can never
 * drift apart. Add or rename a link here only.
 */
export interface SiteNavColumn {
  heading: string;
  links: { href: string; label: string }[];
}

export const SITE_NAV_COLUMNS: SiteNavColumn[] = [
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
      { href: '/airports/small', label: 'Small airport guides' },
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
