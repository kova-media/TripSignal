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
import { isChristmasProWindow } from '@/lib/entitlements';

export const metadata: Metadata = pageMetadata({
  title: "Pricing: Free and Pro",
  description: "TripSignal is free to start: one new fare watch a month, checked weekly or monthly. TripSignal Pro is $19.99 a year for unlimited watches and daily checks.",
  path: "/pricing",
});


export default function PricingPage() {
  const christmasOffer = isChristmasProWindow();
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell listing-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Pricing</h1>
          <p>Free to start. Pro when you want every route watched.</p>
          {christmasOffer && (
            <p><strong>Christmas offer:</strong> sign up by December 31, 2026 and Pro is free for your first year. No card. It ends a year after you sign up, and nothing renews on its own. <a href="/signup">Create your account</a>.</p>
          )}
        </header>
        <div className="legal-body listing-body">
          <div className="info-grid info-grid-2">
          <section className="info-card plan-card">
            <h2>Free</h2>
            <div className="plan-price">$0</div>
            <p>
              One new watch each month, checked weekly or monthly. Set your route,
              travel window and target price, and we email you when a check finds a
              fare under your target. No card required.
            </p>
            <p className="plan-cta">
              <a className="button button-primary" href="/alerts">Start watching</a>
            </p>
          </section>
          <section className="info-card plan-card plan-card-pro">
            <h2>TripSignal Pro <span className="brand-pro-pill">PRO</span></h2>
            <div className="plan-price">$19.99 <small>a year</small></div>
            <p>
              Unlimited watches, and daily checks when you want them, so every trip
              you're considering gets watched at once instead of one route a month.
              No booking fees: TripSignal never books flights, it only watches fares.
            </p>
            <div className="plan-cta">
              <ProUpgrade />
            </div>
          </section>
          </div>
          <section className="info-card" style={{ marginTop: 18 }}>
            <h2>Free and Pro compared</h2>
            <p>Two things differ: how many watches you can start, and whether checks can run daily. Every search costs us real credits, so free checks run weekly at most. Everything else below works the same on both plans, and we&rsquo;d rather say that plainly than pad the table.</p>
            <div style={{ overflowX: 'auto' }}>
            <table className="plan-table">
              <thead><tr><th></th><th>Free</th><th>Pro, $19.99/year</th></tr></thead>
              <tbody>
                <tr><td>New fare watches</td><td>1 a month</td><td><strong>Unlimited</strong></td></tr>
                <tr><td>How often a watch checks</td><td>Weekly or monthly</td><td><strong>Daily</strong>, weekly or monthly</td></tr>
                <tr><td>Email alert when a check beats your target</td><td>Yes</td><td>Yes</td></tr>
                <tr><td>Rebooking alerts for booked flights</td><td>Yes, checked weekly</td><td>Yes, <strong>checked daily</strong></td></tr>
                <tr><td>Price history, deals, tools</td><td>All of it</td><td>All of it</td></tr>
                <tr><td>Booking fees</td><td>None, we don&rsquo;t sell tickets</td><td>None</td></tr>
              </tbody>
            </table>
            </div>
            <p style={{ marginTop: 12 }}>How the checks actually run, and what a sighting means, is on <a href="/fare-data">how our fare data works</a>.</p>
          </section>
          <style dangerouslySetInnerHTML={{ __html: `.plan-table{width:100%;border-collapse:collapse;font-size:14px}.plan-table th,.plan-table td{text-align:left;padding:11px 12px;border-bottom:1px solid var(--line);vertical-align:top}.plan-table th{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}.plan-table td:first-child{color:var(--muted)}@media(max-width:640px){.plan-table th,.plan-table td{padding:9px 8px;font-size:13px}}` }} />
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
