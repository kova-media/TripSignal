import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { BAGGAGE_FEES, BAGGAGE_FEES_CHECKED } from '@/lib/baggage-fees';
import '../legal.css';
import styles from './page.module.css';

export const metadata: Metadata = {
  alternates: { canonical: 'https://tripsignal.travel/baggage-fees' },
  title: 'Airline baggage fees compared',
  description:
    'Carry-on and checked bag fees for major U.S. airlines compared: American, Delta, United, Southwest, Alaska, Hawaiian, JetBlue, Frontier, Allegiant and Sun Country, with the conditions that change the price.',
};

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

export default function BaggageFeesPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className={`legal-content shell ${styles.wrap}`}>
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
          <p>
            The table assumes a standard domestic economy or basic-economy ticket with no elite
            status, no airline credit card and no premium cabin, and one standard-size checked
            bag. Prices are per person, each way, so a round trip with one checked bag usually
            means paying the fee twice. Bag fees change often, and several 2026 increases only
            apply to tickets issued on or after a specific date, so verify the fee with your
            airline before you book and again before you travel.
          </p>

          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <caption>
                Standard domestic economy/basic-economy pricing, checked {BAGGAGE_FEES_CHECKED}.
                Where an airline prices bags by route and date instead of publishing one fee, the
                row says so and gives dated examples. Source links for every row are in the last
                column.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Airline</th>
                  <th scope="col">Carry-on</th>
                  <th scope="col">1st checked bag</th>
                  <th scope="col">2nd checked bag</th>
                  <th scope="col">Standard checked limit</th>
                  <th scope="col">Conditions and notes</th>
                  <th scope="col">Sources</th>
                </tr>
              </thead>
              <tbody>
                {BAGGAGE_FEES.map((row) => (
                  <tr key={row.airline}>
                    <td data-label="Airline" className={styles.airlineCell}>
                      <span className={styles.airline}>{row.airline}</span>
                    </td>
                    <td data-label="Carry-on">{row.carryOn}</td>
                    <td data-label="1st checked bag">
                      <span className={styles.price}>{row.firstChecked}</span>
                    </td>
                    <td data-label="2nd checked bag">
                      <span className={styles.price}>{row.secondChecked}</span>
                    </td>
                    <td data-label="Standard checked limit">{row.checkedLimit}</td>
                    <td data-label="Conditions and notes">{row.notes}</td>
                    <td data-label="Sources">
                      <span className={styles.sources}>
                        {row.sources.map((source) => (
                          <a key={source.url} href={source.url} rel="noopener noreferrer">
                            {source.label}
                          </a>
                        ))}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.body}>
            <h2>Basic economy is where the traps are</h2>
            <p>
              “Basic” does not mean the same thing everywhere. American, Delta, Alaska, Hawaiian
              and JetBlue still include a full-size carry-on on their cheapest fares, though
              American charges Basic Economy $5 more per checked bag than Main Cabin. United is
              the outlier among the big carriers: domestic Basic Economy is personal-item only,
              and bringing a carry-on to the gate means paying to check it there. Frontier,
              Allegiant and Sun Country include only a personal item on the base fare and charge
              for the overhead bin as well as checked bags.
            </p>

            <h2>Southwest no longer flies bags free for most people</h2>
            <p>
              The old two-free-bags policy ended for most fares in 2025. On Basic, Choice and
              Choice Preferred fares Southwest now charges $45 for the first checked bag and $55
              for the second on U.S. mainland travel. Choice Extra fares and A-List Preferred
              members still get two free bags, and A-List members and Rapid Rewards credit
              cardmembers get the first bag free.
            </p>

            <h2>When the price is not a single number</h2>
            <p>
              Frontier, Allegiant and Sun Country price bags by route, travel date and how late
              you buy them, so any single figure would be false precision. The pattern is the
              same at all three: cheapest during booking, more at check-in, most at the airport
              or gate. JetBlue publishes fixed prices but splits them by peak and off-peak travel
              dates and by whether you add the bag more than 24 hours before departure. American
              and United give a $5 discount for paying online or prepaying.
            </p>

            <h2>Who still checks bags free</h2>
            <p>
              Elite status, an eligible airline credit card, a premium cabin and active-duty
              military travel waive some or all checked-bag fees at most of these airlines, and
              the waiver sometimes covers companions on the same reservation. If you fly one
              airline more than a couple of times a year with a checked bag, the card or status
              math is worth doing against the fees above. Long-haul international economy also
              often includes a first checked bag where domestic economy does not, with basic
              economy to Europe the common exception, so do not carry these domestic numbers
              onto an international ticket without checking.
            </p>

            <h2>Weight limits bite too</h2>
            <p>
              Most of these airlines cap a standard checked bag at 50 lb and 62 linear inches.
              Frontier caps it at 40 lb, so a bag that is fine elsewhere can draw an overweight
              fee there. Allegiant allows a larger bag by size, up to 80 linear inches, but still
              caps weight at 50 lb. Overweight and oversize charges stack on top of the bag fee.
            </p>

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

            <p style={{ marginTop: 40 }}>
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
