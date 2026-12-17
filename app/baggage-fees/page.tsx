import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { BAGGAGE_FEES, BAGGAGE_FEES_CHECKED } from '@/lib/baggage-fees';
import '../legal.css';
import '../design-polish.css';
import { PhotoStrip } from '@/components/photo-strip';
import styles from './page.module.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Airline baggage fees compared",
  description: "Carry-on and checked bag fees for 10 major U.S. airlines compared, with the fare, route and timing conditions that change the price.",
  path: "/baggage-fees",
});

export const revalidate = 86400;

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Airline baggage fees compared',
  description:
    'Carry-on and first and second checked bag fees for major U.S. airlines, with fare, route and purchase-timing conditions.',
  author: { '@type': 'Organization', name: 'TripSignal' },
  publisher: { '@type': 'Organization', name: 'TripSignal' },
};

// Price-forward display: the first dollar figure (or "Free") big, the
// full published string kept underneath so no condition is lost.
function headlinePrice(value: string): string {
  const match = value.match(/\$\d+/);
  if (match) return match[0];
  if (/^free/i.test(value.trim())) return 'Free';
  return value.split(/[.;]/)[0];
}

function airlineInitials(name: string): string {
  const words = name.replace(/[^A-Za-z ]/g, '').split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export default function BaggageFeesPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className={`legal-content shell tool-wide ${styles.wrap}`}>
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Airline baggage fees, compared</h1>
          <p>
            What a carry-on and your first two checked bags cost on the major U.S. airlines, and
            the conditions that quietly change the number: basic economy rules, peak dates, and
            whether you pay online or at the airport.
          </p>
          <span className={styles.checked}>Fees checked {BAGGAGE_FEES_CHECKED}</span>
        </header>

        <div className="legal-body" style={{ maxWidth: 'none' }}>
          <ul className="quick-lines">
            <li><strong>Per person, each way</strong><span>A round trip with one checked bag usually means paying the fee twice.</span></li>
            <li><strong>Standard domestic ticket</strong><span>Economy or basic economy, no premium cabin. Status and card free bags expand in each row.</span></li>
            <li><strong>Verify before you fly</strong><span>Fees change often, and several 2026 increases only apply to tickets issued on or after a specific date.</span></li>
          </ul>
          <details className="explain" style={{ marginBottom: 22 }}>
            <summary>How to read this table</summary>
            <p>
              The table assumes a standard domestic economy or basic-economy ticket with no elite
              status, no airline credit card and no premium cabin, and one standard-size checked
              bag. Prices are per person, each way (Allegiant charges per segment), so a round trip with one checked bag usually means paying the fee twice. Each row also expands to show who checks bags free through elite status, an airline credit card, or military travel. Where an airline doesn't publish a fixed price, sample prices are labeled as third-party samples, not official fees. Bag fees change often, and several 2026 increases only
              apply to tickets issued on or after a specific date, so verify the fee with your
              airline before you book and again before you travel.
            </p>
          </details>
          <PhotoStrip codes={['LAS', 'MIA', 'DEN', 'JFK']} hrefFor={(code) => `/destinations/${code}`} />

          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <caption>
                Standard domestic economy/basic-economy pricing, checked {BAGGAGE_FEES_CHECKED}.
                Where an airline prices bags by route and date instead of publishing one fee, the
                row says so and gives dated examples. Conditions and source links for every row
                expand from the last column.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Airline</th>
                  <th scope="col">Carry-on</th>
                  <th scope="col">1st checked bag</th>
                  <th scope="col">2nd checked bag</th>
                  <th scope="col">Standard checked limit</th>
                  <th scope="col">Free bags, conditions &amp; sources</th>
                </tr>
              </thead>
              <tbody>
                {BAGGAGE_FEES.map((row) => (
                  <tr key={row.airline}>
                    <td data-label="Airline" className={styles.airlineCell}>
                      <span className={styles.airlineBadge} aria-hidden="true">{airlineInitials(row.airline)}</span>
                      <span className={styles.airline}>{row.airline}</span>
                    </td>
                    <td data-label="Carry-on">
                      <span className={styles.priceBig}>{headlinePrice(row.carryOn)}</span>
                      <span className={styles.priceDetail}>{row.carryOn}</span>
                    </td>
                    <td data-label="1st checked bag">
                      <span className={styles.priceBig}>{headlinePrice(row.firstChecked)}</span>
                      <span className={styles.priceDetail}>{row.firstChecked}</span>
                    </td>
                    <td data-label="2nd checked bag">
                      <span className={styles.priceBig}>{headlinePrice(row.secondChecked)}</span>
                      <span className={styles.priceDetail}>{row.secondChecked}</span>
                    </td>
                    <td data-label="Standard checked limit">
                      <span className={styles.limit}>{row.checkedLimit}</span>
                    </td>
                    <td data-label="Conditions and sources">
                      <details className={styles.conditions}>
                        <summary>Free with status or card</summary>
                        <p>{row.freeBags}</p>
                      </details>
                      <details className={styles.conditions}>
                        <summary>Conditions &amp; sources</summary>
                        <p>{row.notes}</p>
                        <span className={styles.sources}>
                          {row.sources.map((source) => (
                            <a key={source.url} href={source.url} rel="noopener noreferrer">
                              {source.label}
                            </a>
                          ))}
                        </span>
                      </details>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.body}>
            <div className="explain-grid">
            <details className="explain"><summary>Basic economy is where the traps are</summary>
<p>
              “Basic” does not mean the same thing everywhere. American, Delta, Alaska, Hawaiian
              and JetBlue still include a full-size carry-on on their cheapest fares, though
              American charges Basic Economy $5 more per checked bag than Main Cabin. United is
              the outlier among the big carriers: domestic Basic Economy is personal-item only,
              and bringing a carry-on to the gate means paying to check it there. Frontier,
              Allegiant and Sun Country include only a personal item on the base fare and charge
              for the overhead bin as well as checked bags.
            </p>
</details>
<details className="explain"><summary>Southwest no longer flies bags free for most people</summary>
<p>
              The old two-free-bags policy ended for most fares in 2025. On Basic, Choice and
              Choice Preferred fares Southwest now reportedly charges $45 for the first checked bag and $55 for the second on U.S. mainland travel. Choice Extra fares and A-List Preferred
              members still get two free bags, and A-List members and Rapid Rewards credit
              cardmembers get the first bag free.
            </p>
</details>
<details className="explain"><summary>When the price is not a single number</summary>
<p>
              Frontier, Allegiant and Sun Country price bags by route, travel date and how late
              you buy them, so any single figure would be false precision. The pattern is the
              same at all three: cheapest during booking, more at check-in, most at the airport
              or gate. JetBlue publishes fixed prices but splits them by peak and off-peak travel
              dates and by whether you add the bag more than 24 hours before departure. American
              and United give a $5 discount for paying online or prepaying.
            </p>
</details>
<details className="explain"><summary>Who still checks bags free</summary>
<p>
              Each row above expands with the per-airline answer. The pattern: elite status and mid-tier airline cards waive at least the first bag at the big carriers, companions often included, while Allegiant and Sun Country give status and card holders no free checked bag at all. Payment rules differ too. United, Alaska and Frontier cards require buying the ticket with the card; American, Delta and Southwest just need your loyalty number in the reservation. If you fly one
              airline more than a couple of times a year with a checked bag, the card or status
              math is worth doing against the fees above. Long-haul international economy also
              often includes a first checked bag where domestic economy does not, with basic
              economy to Europe the common exception, so do not carry these domestic numbers
              onto an international ticket without checking.
            </p>
</details>
<details className="explain"><summary>Weight limits bite too</summary>
<p>
              Most of these airlines cap a standard checked bag at 50 lb and 62 linear inches.
              Frontier caps it at 40 lb, so a bag that is fine elsewhere can draw an overweight
              fee there. Allegiant allows a larger bag by size, up to 80 linear inches, but still
              caps weight at 50 lb. Overweight and oversize charges stack on top of the bag fee.
            </p>
</details>
            </div>
            <p>
              Spirit Airlines is not in the table: it ceased operations and cancelled all flights
              on May 2, 2026 (
              <a
                href="https://www.wcmu.org/national-world-news/2026-05-02/spirit-airlines-ceases-operations-after-escalating-financial-struggles"
                rel="noopener noreferrer"
              >
                AP report via WCMU
              </a>
              ).
            </p>

            <p className="tool-next">
              Bag fees are part of the real price of a ticket. <a href="/alerts">Create a fare
              watch</a> and we&rsquo;ll email you when the fare drops, check whether a fare you
              found is actually low with the <a href="/good-price-checker">good price checker</a>,
              or browse <a href="/deals">this week&rsquo;s fare drops</a>.
            </p>
          </div>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }, { name: 'Baggage fees', path: '/baggage-fees' }])} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </main>
  );
}
