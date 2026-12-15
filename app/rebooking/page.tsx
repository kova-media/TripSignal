import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import RebookingForm from './form';
import '../legal.css';
import '../design-polish.css';
import { PhotoStrip } from '@/components/photo-strip';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Rebooking alerts for booked flights",
  description: "Already booked? TripSignal checks your route, dates and cabin daily and emails you if the fare drops at least $25 below what you paid.",
  path: "/rebooking",
});

export default function RebookingPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell tool-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Rebooking alerts</h1>
          <p>
            Already booked? Enter your flight below and TripSignal checks the same route, dates and
            cabin once a day. If the fare drops at least $25 below what you paid, you get an email —
            so you can rebook the same flight and pocket the difference as credit.
          </p>
        </header>
        <div className="legal-body">
          <PhotoStrip codes={['MCI', 'DEN', 'ORD', 'ATL']} hrefFor={(code) => `/airports/${code}`} />
          <h2>Watch your booked flight</h2>
          <p>
            Use the airport codes, dates and cabin from your booking confirmation, and the total
            price you paid for the ticket.
          </p>
          <RebookingForm />

          <h2>How it works</h2>
          <ul className="quick-lines">
            <li><strong>Daily check</strong><span>We check your exact route, dates and cabin once a day until you fly.</span></li>
            <li><strong>$25 drop = email</strong><span>If the fare falls at least $25 below what you paid, we email you the new price and the difference.</span></li>
            <li><strong>Quiet otherwise</strong><span>If it drops another $25 after that, we email you again. Otherwise we stay quiet. The watch stops on its own once your departure date passes.</span></li>
          </ul>

          <details className="explain"><summary>Before you rebook</summary>
<p>
            Whether you get the difference back as credit or a refund depends on your
            airline&rsquo;s change policy — some airlines credit the difference when you rebook the
            same flight at a lower fare, others charge a change fee or don&rsquo;t allow it on the
            cheapest tickets. Check your airline&rsquo;s policy first, and never cancel a ticket
            you still need until the new booking is confirmed. Our checklist,{' '}
            <a href="/blog/before-you-book-that-cheap-fare">before you book that cheap fare</a>,
            covers the change rules and bag costs to confirm.
          </p>
          <p>
            Looking for a flight you haven&rsquo;t booked yet? Set a{' '}
            <a href="/alerts">fare watch</a> instead, or browse this week&rsquo;s{' '}
            <a href="/deals">fare drops</a>.
          </p>
        </details>
</div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Rebooking alerts', path: '/rebooking' }])} />
      <style dangerouslySetInnerHTML={{ __html: `
        .contact-form select{width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit;font-size:14px;line-height:1.5;padding:12px 13px;outline:none;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238a94a6' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;padding-right:44px}
        .contact-form select:focus{border-color:var(--accent);box-shadow:0 0 0 3px rgba(91,141,239,.12)}
      ` }} />
    </main>
  );
}
