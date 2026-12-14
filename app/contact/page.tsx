import type { Metadata } from 'next';
import Brand from '@/components/brand';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import ContactForm from './contact-form';
import '../legal.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Contact TripSignal about your account, flight watches, billing, refunds, privacy or service questions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Contact</h1>
          <p>Have a question about your account, flight watches, billing, refunds, privacy or the TripSignal service? Send us a message and we’ll get back to you.</p>
        </header>
        <div className="legal-body">
          <h2>Send a message</h2>
          <p>Use the form below. Your message is sent directly to the TripSignal team. The automated address used for flight alerts is not monitored for incoming mail.</p>
          <ContactForm />

          <h2>Support topics</h2>
          <ul>
            <li>Account access and flight price watches</li>
            <li>Alert delivery and service issues</li>
            <li>TripSignal Pro billing</li>
            <li>Refund requests</li>
            <li>Privacy and personal-data requests</li>
          </ul>
        </div>
      </article>
            <SiteFooter />
    </main>
  );
}
