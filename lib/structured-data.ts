// Shared JSON-LD builders. Only mark up facts that are visible on the page:
// pricing here mirrors /pricing and the homepage pricing preview exactly
// (Free $0, Pro $19.99/year). No ratings or reviews — TripSignal has none
// to claim.

const SITE = 'https://tripsignal.travel';

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE}/` : `${SITE}${item.path}`,
    })),
  };
}

export function tripSignalWebApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${SITE}/#service`,
    name: 'TripSignal Flight Fare Monitoring',
    url: `${SITE}/`,
    applicationCategory: 'TravelApplication',
    operatingSystem: 'Web',
    description:
      'Flight fare monitoring that alerts travelers when fares match their route, dates and target price. TripSignal does not book flights.',
    provider: { '@id': `${SITE}/#organization` },
    offers: [
      {
        '@type': 'Offer',
        name: 'Free',
        price: '0',
        priceCurrency: 'USD',
        description: 'One new watch each month.',
      },
      {
        '@type': 'Offer',
        name: 'TripSignal Pro',
        price: '19.99',
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: '19.99',
          priceCurrency: 'USD',
          unitText: 'YEAR',
        },
        description: 'Unlimited watches, checked daily or weekly.',
      },
    ],
  };
}
