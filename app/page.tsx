import './home-refine.css';
import './home-align.css';
import './home-product.css';
import './home-next.css';
import './home-final.css';
import './premium-ui.css';
import './flighty-ui.css';
import './home-wide.css';
import Brand from '@/components/brand';
import SiteFooter from '@/components/site-footer';
import { tripSignalWebApplicationJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import SiteHeaderAuth from '@/components/site-header-auth';
import DiscoveryWithEmail from '@/components/discovery-with-email';
import HomeDashboard from '@/components/home-dashboard';
import ProUpgrade from '@/components/pro-upgrade';
import SampleAlert from '@/components/sample-alert';
import Testimonials from '@/components/testimonials';
import DealOfTheDay from '@/components/deal-of-the-day';
import InstallApp from '@/components/install-app';
import HomeDestinations from '@/components/home-destinations';

import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

// Regenerate every 15 minutes so the Deal of the Day hero picks up
// drops recorded today instead of freezing at build time.
export const revalidate = 900;

export const metadata: Metadata = pageMetadata({
  title: "TripSignal | Flight Price Alerts & Fare Monitoring",
  description: "TripSignal monitors flight fares and alerts you when prices match your target. Set route, dates, cabin and price once; we keep checking.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <main className="home-page">
      <SiteHeaderAuth />
      <section className="home-hero shell">
        <div className="home-hero-copy">
          <h1>Stop checking flight prices.</h1>
          <p className="lede">Set your destination and the price you&rsquo;re willing to pay. We&rsquo;ll watch the fares on the schedule you choose and let you know when it&rsquo;s time to book.</p>
          <div className="hero-actions"><a className="button button-primary" href="#explore">Start watching</a><a className="text-link" href="#how-it-works">How it works</a></div>
          <p className="hero-note">Free to start · No booking fees · We don&rsquo;t sell tickets</p>
          <DealOfTheDay />
        </div>
      </section>
      <InstallApp />
      <DiscoveryWithEmail />
      <section className="home-difference shell" id="how-it-works"><div className="home-difference-copy"><p className="section-kicker">How it works</p><h2>Set it once. We do the checking.</h2><p><a href="/guides/how-fare-alerts-work">How fare alerts work</a> · <a href="/guides/cheap-flights">How to find cheap flights</a> · <a href="/airports">Start from your airport</a> · <a href="/destinations">Cheap flights to popular destinations</a> · <a href="/guides">All guides</a></p></div><div className="home-steps"><article><span>1</span><h3>Set your watch</h3><p>Choose your route, travel window, cabin and target price.</p></article><article><span>2</span><h3>We keep watching</h3><p>Weekly checks by default, daily on Pro. <a href="/fare-data">How the data works</a>.</p></article><article><span>3</span><h3>Get alerted</h3><p>When a check finds a fare under your target, one email with the price and dates.</p></article></div></section>
      <HomeDestinations />
      <section className="product-preview shell"><HomeDashboard /></section>
      <section className="pricing-preview shell" aria-label="TripSignal pricing"><div className="pricing-preview-card"><div className="pricing-tier"><span>Free</span><strong>$0</strong><small>1 new watch each month</small><a className="button button-light" href="#explore">Start watching</a></div><div className="pricing-tier pricing-tier-pro"><span>TripSignal Pro</span><strong>$19.99</strong><small>per year · unlimited watches</small><ProUpgrade /></div></div><p style={{ textAlign: 'center', marginTop: 16 }}><a href="/pricing">See full pricing</a></p></section>
      <section className="sample-section shell" aria-label="Sample alert"><div className="sample-head"><h2>This is the whole email.</h2><p>One email when a check finds a fare under your target. No noise, no spam. This one&rsquo;s a sample.</p></div><SampleAlert /></section>
      <Testimonials />
      <section className="home-cta shell"><div><h2>See where fares just dropped.</h2><p>Pins pulse where TripSignal spotted a real fare drop. Tap one, see the price and when we saw it.</p></div><a className="button button-primary" href="/deal-map">Open the Deal Map</a></section>
      <section className="home-cta shell"><div><p className="section-kicker">Rebooking alerts</p><h2>Already booked your flight? You might not be done saving.</h2><p>Tell us the flight and what you paid. We check the same route, dates and cabin weekly on free, daily on Pro, and email you if the fare drops at least $25 below your price. Whether you can rebook and keep the difference as credit depends on your airline and fare type, so check your ticket rules before counting on it.</p></div><a className="button button-primary" href="/rebooking">Watch my booked flight</a></section>
            <SiteFooter />
      <JsonLd data={tripSignalWebApplicationJsonLd()} />
    </main>
  );
}
