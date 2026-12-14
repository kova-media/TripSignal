import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import ProUpgrade from '@/components/pro-upgrade';
import '../legal.css';

export const metadata: Metadata = {
  alternates: { canonical: 'https://tripsignal.travel/pricing' },
  title: 'Pricing — Free and Pro | TripSignal',
  description: 'TripSignal is free to start: one new fare watch a month. TripSignal Pro is $19.99 a year for unlimited watches.',
};

const pricingJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'TripSignal',
  description: 'Flight fare monitoring that alerts travelers when fares match their route, dates and target price.',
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
      description: 'Unlimited watches, checked daily or weekly.',
    },
  ],
};

export default function PricingPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Pricing</h1>
          <p>Free to start. Pro when you want every route watched.</p>
        </header>
        <div className="legal-body">
          <section>
            <h2>Free — $0</h2>
            <p>
              One new watch each month. Set your route, travel window, cabin and target
              price, and TripSignal emails you the moment a fare matches. No card required.
            </p>
            <p>
              <a className="button button-primary" href="/alerts">Start watching</a>
            </p>
          </section>
          <section>
            <h2>TripSignal Pro — $19.99 a year</h2>
            <p>
              Unlimited watches, checked on the schedule you choose — daily or weekly
              instead of monthly. Same alerts, same email, no booking fees: TripSignal
              never books flights, it only watches fares.
            </p>
            <p>
              <ProUpgrade />
            </p>
          </section>
          <section>
            <h2>What a watch is</h2>
            <p>
              One watch is one route, one travel window, one cabin and one target price.
              A watch stays active until you delete it or it hits its end date. Free
              gives you one new watch a month; Pro lets you add as many as you like.
            </p>
          </section>
          <section>
            <h2>Cancel anytime</h2>
            <p>
              Pro is billed yearly. Cancel from your account and it runs to the end of
              the year you paid for. Refunds work the way the <a href="/refunds">refunds page</a> says.
              Questions? <a href="/contact">Contact us</a>.
            </p>
          </section>
        </div>
      </article>
            <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }} />
    </main>
  );
}
