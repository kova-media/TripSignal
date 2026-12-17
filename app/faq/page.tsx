import type { Metadata } from 'next';
import Brand from '@/components/brand';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import '../legal.css';
import '../listing-cards.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Flight price alert FAQ",
  description: "Frequently asked questions about TripSignal flight price alerts: how fare monitoring works, pricing, and how to get the most out of your watches.",
  path: "/faq",
});

const faqs: Array<{ q: string; a: string }> = [
  {
    q: 'What is TripSignal?',
    a: 'TripSignal is a flight fare monitoring service. You tell it where you want to go, when, in which cabin, and what you want to pay — then it keeps checking fares and emails you when a fare matches your criteria.',
  },
  {
    q: 'How do flight price alerts work?',
    a: 'Create a watch with your route, travel window or dates, cabin, stops, and target price. TripSignal checks fares on the schedule you choose — weekly or monthly on free, daily too on Pro — and sends you an email when a qualifying fare appears. You decide where to book.',
  },
  {
    q: 'Does TripSignal book my flights?',
    a: 'No. TripSignal monitors fares and alerts you; it does not sell tickets or complete bookings. When you get an alert, you book directly with the airline or travel site of your choice.',
  },
  {
    q: 'How much does TripSignal cost?',
    a: 'The free plan includes one new watch each month, checked weekly or monthly. TripSignal Pro is $19.99 per year and includes unlimited watches plus daily checks. Rebooking alerts follow the same rule, weekly on free and daily on Pro, because every search costs us credits. Email alerts and price history work the same on both plans.',
  },
  {
    q: 'How often are fares checked?',
    a: 'Free watches check weekly or monthly; Pro adds daily. New watches default to weekly either way. A daily watch gets one fare search a day, not a live feed, so the email comes when a check finds a fare under your target. You can change the frequency any time from your account, within what your plan allows. Rebooking alerts have no frequency setting: they check weekly on free and daily on Pro.',
  },
  {
    q: 'Which routes and airlines are covered?',
    a: 'TripSignal monitors fares worldwide. You can narrow a watch to a specific airline, a maximum number of stops, and a cabin class — or leave it open to catch the cheapest qualifying fare.',
  },
  {
    q: 'Why haven\u2019t I received an alert yet?',
    a: 'You only get an alert when a fare meets all of your criteria. If nothing has matched yet, try widening your travel window, raising your target price, or allowing more stops. Fares move constantly, so a watch that is quiet today can trigger tomorrow.',
  },
  {
    q: 'How do I cancel TripSignal Pro?',
    a: 'You can manage your subscription from your account billing page. Refunds follow the refund policy published on this site.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

export default function FaqPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell listing-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Frequently asked questions</h1>
          <p>How flight price alerts work, what TripSignal costs, and how to get the most out of your watches.</p>
        </header>
        <div className="legal-body listing-body">
          <div className="info-grid info-grid-2">
          {faqs.map((faq, i) => (
            <section className="info-card" key={faq.q}>
              <span className="info-num" aria-hidden="true">{i + 1}</span>
              <h2>{faq.q}</h2>
              <p>{faq.a}</p>
            </section>
          ))}
          </div>
          <p style={{ marginTop: 48 }}>
            Still stuck? <a href="/contact">Contact us</a> and we&rsquo;ll help. New here? Start with <a href="/guides/how-fare-alerts-work">how fare alerts work</a> or <a href="/pricing">pricing</a>.
          </p>
        </div>
      </article>
            <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq' }])} />
    </main>
  );
}
