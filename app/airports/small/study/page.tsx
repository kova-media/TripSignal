import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { pageMetadata } from '@/lib/seo';
import '../../../small-airport.css';
import '../../../study.css';

export const metadata = pageMetadata({
  title: "America's small airports, actually checked: parking, food and the real deadline",
  description:
    'Parking is free at 52 of 98 small airports we could price, and not one one-airline airport has a verified restaurant past security. Every figure checked against the airport\'s own site in December 2026.',
  path: '/airports/small/study',
  type: 'article',
  image: { url: '/og/airports/small.jpg', width: 1200, height: 630, alt: 'Small airport study: parking, food and when to arrive' },
});

function Bar({ label, value, max, tone = '' }: { label: string; value: number; max: number; tone?: string }) {
  return (
    <div className="study-bar">
      <span>{label}</span>
      <div className="study-track" aria-hidden="true"><div className={`study-fill ${tone}`} style={{ width: `${Math.max(2, (value / max) * 100)}%` }} /></div>
      <b>{value}</b>
    </div>
  );
}
const G = ({ code, children }: { code: string; children: React.ReactNode }) => <a href={`/airports/${code}/guide`}>{children}</a>;

export default function SmallAirportStudyPage() {
  return (
    <main>
      <SiteHeader />
      <article className="sa-page shell">
        <nav className="sa-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/airports/small">Small airport guides</a><span aria-hidden="true">/</span><span>The study</span></nav>
        <header className="study-hero">
          <p className="sa-hero-kicker">TripSignal research · December 2026</p>
          <h1>America&rsquo;s small airports, actually checked</h1>
          <p>
            We checked the small airports in our guide library against each airport&rsquo;s own site: what parking
            costs, whether there&rsquo;s anything to eat, and how early you really need to show up. The good stuff
            is real. Most of these fields park you free, an hour is often plenty, and some of them feed you
            beautifully. You just want to know which kind you&rsquo;re flying from before you skip lunch.
          </p>
        </header>

        <section className="study-stats" aria-label="Headline findings">
          <div className="study-stat"><b>52 of 98</b><span>airports where we could settle the price charge nothing to park for a normal trip</span></div>
          <div className="study-stat"><b>Zero</b><span>one-airline airports have a verified restaurant past security. Every one of the 23 that do has two airlines or more</span></div>
          <div className="study-stat"><b>66 of 100</b><span>towns have exactly one airline, and 43 of 77 with a complete count have exactly one nonstop destination</span></div>
          <div className="study-stat"><b>60 min</b><span>is the arrival recommendation at 26 of the 71 airports that give a departure-based number</span></div>
        </section>

        <section className="study-card">
          <h2>Free parking is a one-airline-town trait</h2>
          <p>
            Among the 46 airports that do charge, the median cheapest lot is $9 a day, and 83 of 98 let you park
            for $10 or less. <G code="MEI">Meridian, Mississippi</G> is the cheapest paid lot in the set at $2 a
            night, free by day, with an envelope on your windshield if you&rsquo;d rather pay by check. At the other
            end, <G code="DLH">Duluth</G> and <G code="FCA">Kalispell</G> top the cheapest-lot list at $15, which
            still wouldn&rsquo;t buy you an afternoon at a big hub.
          </p>
          <div className="study-bars">
            <Bar label="One-airline airports with free parking (of 65 priced)" value={47} max={65} tone="good" />
            <Bar label="Multi-airline airports with free parking (of 33 priced)" value={5} max={65} />
            <Bar label="Park for $10 a day or less (of 98)" value={83} max={98} tone="good" />
          </div>
          <p>
            Free comes with fine print worth reading rather than hiding. <G code="OGS">Ogdensburg</G> is free only
            &ldquo;until further notice&rdquo; during its expansion, <G code="CDC">Cedar City</G> allows 90 days,
            and several fields just want a form or a phone call past two weeks. That&rsquo;s a fine trade.
          </p>
        </section>

        <section className="study-card">
          <h2>The meal is part of the town</h2>
          <p>
            Of the 68 airports where our guide settles whether there&rsquo;s a restaurant past security, 23 have one
            and 45 don&rsquo;t. That doesn&rsquo;t mean the smaller towns can&rsquo;t feed you. <G code="GCK">Garden
            City&rsquo;s</G> Flight Deck, <G code="BFF">Scottsbluff&rsquo;s</G> ROMA Italian, and
            {' '}<G code="LEB">Lebanon&rsquo;s</G> brewpub are real sit-down places. The meal simply happens before
            you check in, and it&rsquo;s often the better for it.
          </p>
          <div className="study-bars">
            <Bar label="Restaurant or café past security" value={23} max={100} tone="good" />
            <Bar label="Food in the terminal, side not stated by the airport" value={22} max={100} />
            <Bar label="No dining listed by the airport" value={14} max={100} tone="warm" />
            <Bar label="Vending only" value={13} max={100} tone="warm" />
            <Bar label="Staffed food only before security" value={10} max={100} />
            <Bar label="Not verified" value={10} max={100} />
            <Bar label="Grab-and-go only past security" value={5} max={100} />
          </div>
          <p className="study-note">
            The remaining three are Meridian&rsquo;s free coffee, slushies and donuts, snacks for purchase at Moab,
            and Escanaba, the only airport where we verified there are no dining concessions at all. We didn&rsquo;t
            turn silence into a percentage, because 22 airports have food in the building and their own pages
            don&rsquo;t say which side of the checkpoint the tables are on.
          </p>
          <p>
            Free parking plus a real restaurant past security turns out to be exactly two airports:
            {' '}<G code="ATY">Watertown, South Dakota</G>, where Danger Von Dempsey&rsquo;s serves brick-oven pizza
            on both sides of the checkpoint, and <G code="BTM">Butte, Montana</G>, where The Ore Cart does the same.
          </p>
        </section>

        <section className="study-card">
          <h2>An hour is often plenty. The cutoff is the real deadline.</h2>
          <div className="study-bars">
            <Bar label="Arrive 60 minutes before departure" value={26} max={71} tone="good" />
            <Bar label="Arrive 75 minutes before" value={2} max={71} />
            <Bar label="Arrive 90 minutes before" value={29} max={71} />
            <Bar label="Arrive two hours before" value={14} max={71} />
          </div>
          <p>
            Nothing in the set recommends less than an hour, and the two-hour airports are mostly the busier ones.
            The exceptions teach you something: at <G code="PQI">Presque Isle</G> a 140-seat JetBlue A220 boards
            through a small old terminal, and at <G code="OGS">Ogdensburg</G> the same agents work the counter and
            then boarding.
          </p>
          <p>
            Where a guide states a ticket-counter cutoff (36 of 100), it&rsquo;s 30 minutes at 14 airports and 45
            at 21. Bags can close earlier than check-in, which is exactly the detail that bites people.
            {' '}<G code="HYS">Hays</G> and <G code="LBL">Liberal</G> in Kansas both run check-in to 30 minutes
            while checked bags close at 45. <G code="LBF">North Platte</G> publishes the most precise clock in the
            set: counter and bag screening 90 to 45 minutes out, TSA opens 60 out and closes 15 out, boarding 25
            out from Gate 1.
          </p>
        </section>

        <section className="study-card">
          <h2>Kansas, in six airports</h2>
          <p>Six airports, six single airlines, five free lots. The sixth, Manhattan, tops out at $5 a day.</p>
          <div className="study-table-wrap"><table className="study-table">
            <thead><tr><th>Airport</th><th>Airline and nonstop</th><th>Parking</th><th>Food</th></tr></thead>
            <tbody>
              <tr><td><G code="MHK">Manhattan (MHK)</G></td><td>American to Dallas/Fort Worth, Chicago</td><td>$5 a day max, first hour free</td><td>Vending both sides</td></tr>
              <tr><td><G code="HYS">Hays (HYS)</G></td><td>United to Denver</td><td>Free</td><td>No dining listed</td></tr>
              <tr><td><G code="GCK">Garden City (GCK)</G></td><td>American to Dallas/Fort Worth</td><td>Free</td><td>Sit-down restaurant overlooking the airfield</td></tr>
              <tr><td><G code="SLN">Salina (SLN)</G></td><td>United to Denver, Chicago, Houston</td><td>Free</td><td>No dining listed</td></tr>
              <tr><td><G code="DDC">Dodge City (DDC)</G></td><td>United to Denver</td><td>Free</td><td>No dining listed</td></tr>
              <tr><td><G code="LBL">Liberal (LBL)</G></td><td>United to Denver</td><td>Free</td><td>No dining listed</td></tr>
            </tbody>
          </table></div>
          <p>
            Salina is the quiet standout on the map, with three United hubs from a town this size. Garden City is
            the standout at the table. Liberal even has a $1 CityBus that stops at the terminal at 36 past the hour
            on weekdays, which is the kind of specific detail no generic guide will ever give you.
          </p>
        </section>

        <section className="study-card">
          <h2>The kindest small touches</h2>
          <div className="study-grid">
            <div className="study-mini"><h3><G code="MEI">Meridian</G></h3><p>Complimentary coffee, slushies and donuts, plus $2 overnight parking.</p></div>
            <div className="study-mini"><h3><G code="CID">Cedar Rapids</G></h3><p>A $10 coat check, so you don&rsquo;t haul an Iowa parka around Florida.</p></div>
            <div className="study-mini"><h3><G code="RST">Rochester</G></h3><p>Quiet rooms with a bed or recliner for Mayo Clinic travelers.</p></div>
            <div className="study-mini"><h3><G code="HLN">Helena</G></h3><p>Heated sidewalks. Montana understands the assignment.</p></div>
            <div className="study-mini"><h3><G code="ROW">Roswell</G></h3><p>The city runs the tavern itself after no private operator wanted the space, and it was turning a profit by October 2026.</p></div>
            <div className="study-mini"><h3><G code="EKO">Elko</G></h3><p>If nobody&rsquo;s at the ticket counter, the instruction is to ring the bell.</p></div>
          </div>
          <p>
            Rental cars are on site at 79 of the 94 airports where our guide says. Six fields are delivery-only and
            worth planning around: Parkersburg, Ogdensburg, Rutland, Alpena, Hattiesburg-Laurel and Riverton.
          </p>
        </section>

        <section className="study-card">
          <h2>How wrong the generic guides are</h2>
          <p>
            We checked these ourselves on December 21, 2026, opening both the guide and the airport&rsquo;s own
            page. Parking errors split both ways, which tells you nobody checked rather than anybody leaning a
            particular direction.
          </p>
          <div className="study-table-wrap"><table className="study-table">
            <thead><tr><th>Airport</th><th>What a generic guide says</th><th>What the airport says</th></tr></thead>
            <tbody>
              <tr><td><G code="JLN">Joplin</G></td><td>EmergentOne lists &ldquo;The Runway Café,&rdquo; $6 daily parking, and American Eagle to Dallas.</td><td>The airport FAQ says there&rsquo;s no restaurant, parking is totally free, and United flies to Denver and Chicago.</td></tr>
              <tr><td><G code="SUX">Sioux City</G></td><td>About Airports says parking is free and abundant.</td><td>The city lists the first 60 minutes free and a $9 daily maximum. A week is $63.</td></tr>
              <tr><td><G code="ALO">Waterloo</G></td><td>Kupi calls completely free parking the airport&rsquo;s main advantage.</td><td>The airport charges $8 for 6 to 24 hours, $56 a week at most.</td></tr>
              <tr><td><G code="CIU">Chippewa County</G></td><td>FlightQueue puts on-site parking at $20 to $50 a day and suggests booking ahead.</td><td>The airport provides free parking whether you&rsquo;re gone a few weeks or a long weekend.</td></tr>
              <tr><td><G code="RHI">Rhinelander</G></td><td>EaseMyTrip lists lounges, duty-free and restaurants past security.</td><td>The airport FAQ says food and drink are limited to vending machines.</td></tr>
              <tr><td><G code="TXK">Texarkana</G></td><td>EmergentOne gives a $3 economy lot, a gate café, and seasonal Atlanta service.</td><td>Two lots at $12 and $14, vending as the only food, and daily American to Dallas.</td></tr>
              <tr><td><G code="PQI">Presque Isle</G></td><td>EmergentOne lists United, American, Delta and Boutique Air, with aircraft and frequencies.</td><td>JetBlue flies daily nonstop to Boston on an A220. JetBlue isn&rsquo;t in that guide at all.</td></tr>
            </tbody>
          </table></div>
          <p>
            Several of those pages carry 2026 publication dates, so staleness doesn&rsquo;t explain them. The cost
            lands on travelers who skip lunch for a café that isn&rsquo;t there, and on airport staff who field the
            calls about it.
          </p>
        </section>

        <section className="study-card">
          <h2>Method, plainly</h2>
          <p>
            The sample is the 100 airports in our guide library as of December 2026, every guide checked on
            December 18, 2026 against the airport&rsquo;s own site first, with sources under each section of each
            guide. It&rsquo;s our editorial choice of small airports, not a designed sample of every small airport
            in America, so we didn&rsquo;t rank states or regions.
          </p>
          <p>
            Every figure shows its denominator. A field a guide doesn&rsquo;t settle stays out of the count rather
            than becoming a zero: Page has no parking section and Marquette publishes a rate table that contradicts
            itself, so neither got a parking price. Wi-Fi, gate counts and security wait times weren&rsquo;t checked
            uniformly enough to support a percentage, and this page doesn&rsquo;t pretend otherwise. Airlines are
            the brands listed in December 2026, seasonal flying included and flagged in the guides, so the top of
            that table is softer than the bottom.
          </p>
          <p>
            Small airports change fast. Restaurant hours move constantly at this size, DuBois and Bradford both
            change airlines in February 2027, and Joplin&rsquo;s Chicago service becomes Houston in early 2027. We
            recheck the guides quarterly. If you run one of these airports and we&rsquo;ve got something wrong,
            {' '}<a href="/contact">tell us</a> and we&rsquo;ll fix it.
          </p>
          <p><a href="/airports/small">Read the guides</a> or <a href="/alerts">set a fare watch</a> from any airport at all.</p>
        </section>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Small airport guides', path: '/airports/small' },
        { name: 'The small-airport study', path: '/airports/small/study' },
      ])} />
    </main>
  );
}
