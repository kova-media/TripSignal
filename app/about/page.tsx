import type { Metadata } from 'next';
import Brand from '@/components/brand';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import '../legal.css';
import '../listing-cards.css';
import Image from 'next/image';
import { TOPIC_PHOTOS, topicPhotoUrl } from '@/lib/topic-photos';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "TripSignal monitors flight fares on the schedule you pick and emails you when a fare matches your criteria.",
  path: "/about",
});

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About TripSignal',
  url: 'https://tripsignal.travel/about',
  description: 'TripSignal is a flight fare monitoring service. Set up a watch and get an email when a fare matches your criteria.',
  publisher: {
    '@type': 'Organization',
    name: 'TripSignal',
  },
};

export default function AboutPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell listing-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>About TripSignal</h1>
          <p>Flight fares move constantly. TripSignal watches them so you don&rsquo;t have to.</p>
        </header>
        <div className="legal-body listing-body">
          <figure className="listing-banner" style={{ margin: '0 0 18px' }}>
            <Image src={topicPhotoUrl(TOPIC_PHOTOS['mistake-fares'], 1440)} alt={TOPIC_PHOTOS['mistake-fares'].alt} width={1440} height={810} sizes="(max-width: 1240px) 100vw, 1240px" loading="lazy" />
            <figcaption>Stop checking flight prices. We&rsquo;ll tell you when they drop.</figcaption>
          </figure>
          <div className="info-grid info-grid-3">
          <section className="info-card">
            <h2>What TripSignal does</h2>
            <p>
              TripSignal is a flight price alert service. You tell it where you want to go, when,
              in which cabin, and what you want to pay. It then keeps checking fares and emails
              you when a fare matches your criteria. You book wherever you like — TripSignal
              doesn&rsquo;t sell tickets.
            </p>
          </section>
          <section className="info-card">
            <h2>How it works</h2>
            <p>
              Create a watch with your route, travel window or dates, cabin, stops, and target
              price. Each watch runs on the check frequency you choose — weekly or monthly
              on free, daily too on Pro — and you get an email when a check finds a fare under
              your target. The free plan includes one new watch each month; TripSignal Pro is
              $19.99 per year with unlimited watches.
            </p>
          </section>
          <section className="info-card">
            <h2>Why it exists</h2>
            <p>
              TripSignal started as a simple, honest fare monitor with no ads, no upsells,
              and no booking markup.
            </p>
          </section>
          </div>
          <p style={{ marginTop: 36 }}>
            <a href="/fare-data">How our fare data works</a> covers where fares come from and how often routes get checked. <a href="/faq">Read the FAQ</a> for the rest, or <a href="/contact">contact us</a> with questions.
          </p>
        </div>
      </article>
            <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
    </main>
  );
}
