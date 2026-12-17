import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { tripSignalWebApplicationJsonLd } from '@/lib/structured-data';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import ProUpgrade from '@/components/pro-upgrade';
import '../legal.css';
import '../listing-cards.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Pricing: Free and Pro",
  description: "TripSignal is free to start: one new fare watch a month. TripSignal Pro is $19.99 a year for unlimited watches.",
  path: "/pricing",
});


export default function PricingPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell listing-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Pricing</h1>
          <p>Free to start. Pro when you want every route watched.</p>
        </header>
        <div className="legal-body listing-body">
          <div className="info-grid info-grid-2">
          <section className="info-card plan-card">
            <h2>Free</h2>
            <div className="plan-price">$0</div>
            <p>
              One new watch each month. Set your route, travel window, cabin and target
              price, and TripSignal emails you the moment a fare matches. No card required.
            </p>
            <p className="plan-cta">
              <a className="button button-primary" href="/alerts">Start watching</a>
            </p>
          </section>
          <section className="info-card plan-card plan-card-pro">
            <h2>TripSignal Pro <span className="brand-pro-pill">PRO</span></h2>
            <div className="plan-price">$19.99 <small>a year</small></div>
            <p>
              Unlimited watches, checked on the schedule you choose — daily or weekly
              instead of monthly. Same alerts, same email, no booking fees: TripSignal
              never books flights, it only watches fares.
            </p>
            <div className="plan-cta">
              <ProUpgrade />
            </div>
          </section>
          </div>
          <div className="info-grid info-grid-2" style={{ marginTop: 18 }}>
          <section className="info-card">
            <h2>What a watch is</h2>
            <p>
              One watch is one route, one travel window, one cabin and one target price.
              A watch stays active until you delete it or it hits its end date. Free
              gives you one new watch a month; Pro lets you add as many as you like. New to
              this? <a href="/guides/how-fare-alerts-work">How fare alerts work</a> explains the
              whole setup.
            </p>
          </section>
          <section className="info-card">
            <h2>Cancel anytime</h2>
            <p>
              Pro is billed yearly. Cancel from your account and it runs to the end of
              the year you paid for. Refunds work the way the <a href="/refunds">refunds page</a> says.
              Questions? <a href="/contact">Contact us</a> or read the <a href="/faq">FAQ</a>.
            </p>
          </section>
          </div>
        </div>
      </article>
            <SiteFooter />
      <JsonLd data={tripSignalWebApplicationJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }])} />
    </main>
  );
}
