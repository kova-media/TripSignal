import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import '../legal.css';
import '../listing-cards.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "How our fare data works",
  description: "Where TripSignal fares come from, how often routes get checked, what a sighting means, and why a fare can disappear before you book it.",
  path: "/fare-data",
});

export default function FareDataPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell listing-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>How our fare data works</h1>
          <p>Real fares from real searches, checked on a schedule. Here is exactly what that means, including the parts that are less magical than they sound.</p>
        </header>
        <div className="legal-body listing-body">
          <div className="info-grid info-grid-2">
            <section className="info-card">
              <h2>Where fares come from</h2>
              <p>Every fare on this site came from a live search of public flight results, the same prices airlines and booking sites show anyone who searches that route and those dates. We don&rsquo;t have a private inventory feed, and we won&rsquo;t pretend we do. Prices include taxes and mandatory fees as the source shows them; optional bags and seats cost extra, which is why the <a href="/baggage-fees">baggage fees page</a> exists.</p>
            </section>
            <section className="info-card">
              <h2>How often we check</h2>
              <p>Your watches run on the schedule you pick: weekly or monthly on free, daily too on Pro, with weekly the default. A daily watch gets one fare search a day, sampling departure dates across your window over time. It isn&rsquo;t a live feed, so &ldquo;the moment it drops&rdquo; would be a lie; the email comes when a check finds it. Rebooking watches follow the same rule, weekly on free and daily on Pro, because every search costs credits. The public deal pages come from popular routes we check on a rotation, some every few days, so a pin can sit unchanged between checks.</p>
            </section>
            <section className="info-card">
              <h2>What a sighting is</h2>
              <p>When a check finds a fare, we record the price, route, travel dates and the date we saw it. Deal cards show that sighting date because it matters: a fare spotted yesterday is evidence, not a quote. We only put fares on deal surfaces while their departure is still in the future, and headline drops are sightings from the last 7 days.</p>
            </section>
            <section className="info-card">
              <h2>Why a fare can disappear</h2>
              <p>Airlines reprice constantly and cheap seats are limited. A fare we saw at 7am can be gone by lunch, and mistake fares sometimes get pulled or not honored at all. That&rsquo;s the nature of the thing, not a bait and switch: we don&rsquo;t sell tickets, take booking fees, or earn more when you pay more. When an alert lands, book directly with the airline while the fare is still there.</p>
            </section>
          </div>
          <p style={{ marginTop: 36 }}>
            The <a href="/good-price-checker">good price checker</a> and <a href="/routes">route price histories</a> show their sample sizes for the same reason. Thin data says so instead of dressing up two sightings as a trend. Questions? <a href="/contact">Contact us</a>.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'How our fare data works', path: '/fare-data' }])} />
    </main>
  );
}
