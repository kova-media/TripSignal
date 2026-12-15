import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import PassportCheckerForm from './form';
import { PASSPORT_COUNTRIES } from '@/lib/passport-rules';
import '../legal.css';
import '../design-polish.css';
import { PhotoStrip } from '@/components/photo-strip';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Passport validity checker for US travelers",
  description: "Will your passport get you in? Check expiry rules including the 6-month rule, blank-page requirements, and visa basics before you book.",
  path: "/passport-checker",
});

export const revalidate = 86400;

export default function PassportCheckerPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell tool-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Passport and entry checker</h1>
          <p>
            A passport that has not expired can still get you turned away. Many countries require
            months of validity beyond your trip, and airlines enforce the rule at boarding. Pick
            your destination, enter your passport expiry and travel dates, and see where you stand.
            Covers {PASSPORT_COUNTRIES.length} popular destinations for US passport holders.
          </p>
        </header>
        <div className="legal-body">
          <PhotoStrip codes={['CUN', 'MIA', 'JFK', 'SFO']} hrefFor={(code) => `/destinations/${code}`} />
          <PassportCheckerForm />

          <div className="explain-grid">
          <details className="explain"><summary>The 6-month rule, explained</summary>
<p>
            A long list of countries requires your passport to be valid for at least six months
            beyond your arrival — or beyond your departure from that country. The rule exists so
            your passport cannot expire while you are there, even if you overstay or get delayed.
            It catches people out because the passport looks fine: four months left feels like
            plenty for a one-week trip, but at the check-in counter it is a denied boarding. Other
            countries ask for three months, some only require validity for your stay, and a few
            just require a valid passport at entry. The checker above applies each
            country&rsquo;s actual rule to your dates.
          </p>

          </details>
<details className="explain"><summary>What airlines check at boarding</summary>
<p>
            Airlines are fined for carrying passengers who get refused entry, so check-in agents
            verify passport validity and visa or travel authorization requirements before they hand
            you a boarding pass — using the same rule databases border officers use. That means the
            decision happens at your departure airport, not when you land, and &ldquo;the border
            probably would not have minded&rdquo; does not help. If the checker says you are short,
            believe it and renew.
          </p>

          </details>
<details className="explain"><summary>Renewal timing basics</summary>
<p>
            US passport renewal by mail is the normal route for adults whose passport is undamaged
            and was issued within the last 15 years; processing times vary, and expedited service
            costs extra. The practical rule: if your passport expires within a year and you travel
            internationally at all, renew it before booking the next trip rather than after. Some
            countries also require blank pages for stamps, and a passport full of stamps can need
            renewal even with years of validity left.
          </p>

          </details>
          </div>
          <p className="dates-note">
            This checker is general guidance for US passport holders traveling for tourism, built
            from US State Department country information checked in December 2026. Entry rules
            change, and they can differ for dual nationals, residents, and non-tourist travel.
            Always confirm with the State Department and your airline before you travel.
          </p>

          <p className="tool-next">
            Passport sorted? <a href="/alerts">Create a fare watch</a> for the trip, browse{' '}
            <a href="/deals">this week&rsquo;s fare drops</a>, or check{' '}
            <a href="/baggage-fees">baggage fees</a> and{' '}
            <a href="/lounge-access">lounge access</a> before you fly. Long layover on the way? See
            the <a href="/layovers">layover guides</a>.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/guides' },
          { name: 'Passport checker', path: '/passport-checker' },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'TripSignal passport and entry checker',
          url: 'https://tripsignal.travel/passport-checker',
          applicationCategory: 'TravelApplication',
          operatingSystem: 'Web',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        }}
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .dates-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:end;background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:26px;margin-bottom:26px}
        .dates-form label{display:flex;flex-direction:column;gap:8px;min-width:0}
        .dates-form label>span{font-size:12px;font-weight:600}
        .dates-form input,.dates-form select{width:100%;border:1px solid var(--line-strong);background:var(--bg);border-radius:11px;padding:13px 14px;color:var(--ink);outline:none;font-size:15px}
        .dates-form select{appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238a94a6' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;padding-right:44px}
        .dates-form input:focus,.dates-form select:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
        .dates-error{color:#a24f4f;font-size:13px;margin:0 0 18px}
        .dates-note{color:var(--muted);font-size:13px;line-height:1.7;margin:0 0 18px}
        .dates-results h2{font-family:'Space Grotesk',sans-serif;font-size:clamp(22px,3vw,30px);letter-spacing:-.03em;margin:34px 0 10px}
        .dates-list{display:flex;flex-direction:column;gap:12px}
        .dates-row{display:flex;align-items:center;justify-content:space-between;gap:16px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px 20px}
        .dates-row strong{font-size:17px;letter-spacing:-.02em}
        .dates-row small{display:block;color:var(--muted);font-size:13px;margin-top:4px;line-height:1.6}
        .passport-result{border:1px solid var(--line);border-radius:16px;padding:18px 20px;margin-bottom:18px}
        .passport-result strong{font-size:17px;letter-spacing:-.02em}
        .passport-result p{margin:8px 0 0;line-height:1.7}
        .passport-ok{border-color:var(--success,#4c7a57)}
        .passport-fail{border-color:#a24f4f}
        .legal-body h2{font-size:22px;margin:28px 0 8px}
        @media(max-width:560px){.dates-form{grid-template-columns:1fr}}
      `,
        }}
      />
    </main>
  );
}
