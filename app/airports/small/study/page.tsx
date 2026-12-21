import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { pageMetadata } from '@/lib/seo';
import '../../../small-airport.css';
import '../../../study.css';

export const metadata = pageMetadata({
  title: "Small airports: parking is free at 52 of 98, restaurants are scarce",
  description:
    'Parking is free at 52 of 98 small airports we could price, and not one one-airline airport has a verified restaurant past security. Every figure checked against the airport\'s own site in December 2026.',
  path: '/airports/small/study',
  type: 'article',
  image: { url: '/og/airports/small.jpg', width: 1200, height: 630, alt: 'Small airport parking, food and arrival times' },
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
        <nav className="sa-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/airports/small">Small airport guides</a><span aria-hidden="true">/</span><span>Parking and food</span></nav>
        <header className="study-hero">
          <p className="sa-hero-kicker">Small airport guides · December 2026</p>
          <h1>No one-airline airport we checked has a restaurant past security</h1>
          <p>
            We read the websites of 100 small airports in December 2026 and wrote down what parking costs,
            whether you can get a meal, and when the ticket counter closes. Parking is free at 52 of the 98 airports
            that publish a price. Food is harder to count on. At a lot of these airports, lunch needs to happen
            before you leave town.
          </p>
        </header>

        <section className="study-stats" aria-label="Headline findings">
          <div className="study-stat"><b>52</b><span>Parking is free at 52 of these airports.</span></div>
          <div className="study-stat"><b>0</b><span>No one-airline airport has a restaurant past security.</span></div>
          <div className="study-stat"><b>66</b><span>Sixty-six of the 100 airports have only one airline.</span></div>
          <div className="study-stat"><b>1 hour</b><span>At 26 airports, that&rsquo;s all the time they ask for before departure.</span></div>
        </section>

        <section className="study-card">
          <h2>Parking is usually free in one-airline towns</h2>
          <p>
            At the 46 airports that charge, the cheapest lot costs $9 a day at the median. Eighty-three airports charge $10 or less, including the free ones. <G code="MEI">Meridian, Mississippi</G> is the cheapest paid lot in the set at $2 a
            night, free by day, with an envelope on your windshield if you&rsquo;d rather pay by check. At the other
            end, <G code="DLH">Duluth</G> and <G code="FCA">Kalispell</G> have the most expensive cheapest lots, at $15 a day.
          </p>
          <div className="study-bars">
            <Bar label="One-airline airports with free parking " value={47} max={65} tone="good" />
            <Bar label="Multi-airline airports with free parking " value={5} max={65} />
            <Bar label="Parking costs $10 a day or less" value={83} max={98} tone="good" />
          </div>
          <p>
            Some free lots have time limits. <G code="OGS">Ogdensburg</G> is free only
            &ldquo;until further notice&rdquo; during its expansion, <G code="CDC">Cedar City</G> allows 90 days. Several airports ask for a form or a phone call if the car will stay more than two weeks.
          </p>
        </section>

        <section className="study-card">
          <h2>Eat before security</h2>
          <p>
            Our guides could confirm a restaurant past security at 23 airports and rule one out at 45. Smaller towns still have some good places to eat. <G code="GCK">Garden
            City&rsquo;s</G> Flight Deck, <G code="BFF">Scottsbluff&rsquo;s</G> ROMA Italian, and
            {' '}<G code="LEB">Lebanon&rsquo;s</G> brewpub all serve sit-down meals. You eat before you check in.
          </p>
          <div className="study-bars">
            <Bar label="Restaurant or café past security" value={23} max={100} tone="good" />
            <Bar label="Food in the terminal, location not stated" value={22} max={100} />
            <Bar label="Airport lists no food" value={14} max={100} tone="warm" />
            <Bar label="Vending only" value={13} max={100} tone="warm" />
            <Bar label="Food counter before security only" value={10} max={100} />
            <Bar label="Airport site doesn't say" value={10} max={100} />
            <Bar label="Grab-and-go only past security" value={5} max={100} />
          </div>
          <p className="study-note">
            The remaining three are Meridian&rsquo;s free coffee, slushies and donuts, snacks for purchase at Moab,
            and Escanaba, the only airport where the airport says there is no food for sale at all. At 22 airports, the website mentions food without saying which side of security it is on.
          </p>
          <p>
            Two airports have free parking and a restaurant past security:
            {' '}<G code="ATY">Watertown, South Dakota</G>, where Danger Von Dempsey&rsquo;s serves brick-oven pizza
            on both sides of the checkpoint, and <G code="BTM">Butte, Montana</G>, where The Ore Cart does the same.
          </p>
        </section>

        <section className="study-card">
          <h2>Watch the ticket-counter cutoff</h2>
          <div className="study-bars">
            <Bar label="Arrive 60 minutes before departure" value={26} max={71} tone="good" />
            <Bar label="Arrive 75 minutes before" value={2} max={71} />
            <Bar label="Arrive 90 minutes before" value={29} max={71} />
            <Bar label="Arrive two hours before" value={14} max={71} />
          </div>
          <p>
            No airport in the group recommends less than an hour. The two-hour airports are mostly the busier ones, with a few exceptions: at <G code="PQI">Presque Isle</G> a 140-seat JetBlue A220 boards
            through a small old terminal, and at <G code="OGS">Ogdensburg</G> the same agents work the counter and
            then boarding.
          </p>
          <p>
            Thirty-six airports publish a ticket-counter cutoff. It is 30 minutes before departure at 14 of them and 45 minutes at 21. Checked bags sometimes close before check-in does.
            {' '}<G code="HYS">Hays</G> and <G code="LBL">Liberal</G> in Kansas both run check-in to 30 minutes
            while checked bags close at 45. <G code="LBF">North Platte</G> publishes the most detailed schedule we found: counter and bag screening 90 to 45 minutes out, TSA opens 60 out and closes 15 out, boarding 25
            out from Gate 1.
          </p>
        </section>

        <section className="study-card">
          <h2>Six airports in Kansas</h2>
          <p>Each of the six has one airline. Five have free parking. Manhattan charges $5 a day at most.</p>
          <div className="study-table-wrap"><table className="study-table">
            <thead><tr><th>Airport</th><th>Nonstop flights</th><th>Parking</th><th>Food</th></tr></thead>
            <tbody>
              <tr><td><G code="MHK">Manhattan (MHK)</G></td><td>American to Dallas/Fort Worth, Chicago</td><td>$5 a day max, first hour free</td><td>Vending machines</td></tr>
              <tr><td><G code="HYS">Hays (HYS)</G></td><td>United to Denver</td><td>Free</td><td>None listed</td></tr>
              <tr><td><G code="GCK">Garden City (GCK)</G></td><td>American to Dallas/Fort Worth</td><td>Free</td><td>Sit-down restaurant overlooking the airfield</td></tr>
              <tr><td><G code="SLN">Salina (SLN)</G></td><td>United to Denver, Chicago, Houston</td><td>Free</td><td>None listed</td></tr>
              <tr><td><G code="DDC">Dodge City (DDC)</G></td><td>United to Denver</td><td>Free</td><td>None listed</td></tr>
              <tr><td><G code="LBL">Liberal (LBL)</G></td><td>United to Denver</td><td>Free</td><td>None listed</td></tr>
            </tbody>
          </table></div>
          <p>
            Salina has nonstop flights to three United hubs. Garden City is the only one of the six with a
            sit-down restaurant. Liberal has a $1 CityBus that stops at the terminal at 36 past the hour on weekdays.
          </p>
        </section>

        <section className="study-card">
          <h2>Things we didn't expect to find</h2>
          <div className="study-grid">
            <div className="study-mini"><h3><G code="MEI">Meridian</G></h3><p>Complimentary coffee, slushies and donuts, plus $2 overnight parking.</p></div>
            <div className="study-mini"><h3><G code="CID">Cedar Rapids</G></h3><p>A $10 coat check, so you can leave your winter coat in Iowa.</p></div>
            <div className="study-mini"><h3><G code="RST">Rochester</G></h3><p>Quiet rooms with a bed or recliner for Mayo Clinic travelers.</p></div>
            <div className="study-mini"><h3><G code="HLN">Helena</G></h3><p>Heated sidewalks outside the terminal.</p></div>
            <div className="study-mini"><h3><G code="ROW">Roswell</G></h3><p>The city runs the tavern itself after no private operator wanted the space, and it was turning a profit by October 2026.</p></div>
            <div className="study-mini"><h3><G code="EKO">Elko</G></h3><p>If nobody&rsquo;s at the ticket counter, the instruction is to ring the bell.</p></div>
          </div>
          <p>
            Rental cars are at the airport in 79 towns. At six airports the car has to be delivered, so reserve ahead: Parkersburg, Ogdensburg, Rutland, Alpena, Hattiesburg-Laurel and Riverton.
          </p>
        </section>

        <section className="study-card">
          <h2>Errors on other airport guide sites</h2>
          <p>
            We compared these pages with the airports&rsquo; own websites on December 21, 2026. Some guides call
            paid parking free. Others put a price on a free lot.
          </p>
          <div className="study-table-wrap"><table className="study-table">
            <thead><tr><th>Airport</th><th>What the guide site says</th><th>What the airport says</th></tr></thead>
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
            Several pages show 2026 publication dates. A traveler who skips lunch for a café that isn&rsquo;t
            there finds out at the airport. Airport staff get the phone calls.
          </p>
        </section>

        <section className="study-card">
          <h2>How we counted</h2>
          <p>
            We used the 100 airports in our guide library as of December 2026. Each guide was checked on
            December 18, 2026 against the airport&rsquo;s own site first, with sources under each section of each
            guide. We chose those airports ourselves. They aren't a random sample of every small airport in the country, so we didn't rank states or regions.
          </p>
          <p>
            When an airport site didn't answer a question, we left that airport out: Page has no parking section and Marquette publishes a rate table that contradicts
            itself, so neither got a parking price. Parking prices were available for 98 airports. We could confirm or rule out a restaurant past security at 68. Seventy-one airports give an arrival time based on departure, 36 publish a counter cutoff, and 77 had a complete nonstop count; 43 of those 77 have one nonstop destination. Airport sites don't report Wi-Fi, gate counts, or security wait times consistently enough for a percentage. Airlines are
            the brands listed in December 2026, seasonal flying included and flagged in the guides.
          </p>
          <p>
            These details change. Restaurant hours change often. DuBois and Bradford both
            change airlines in February 2027, and Joplin&rsquo;s Chicago service becomes Houston in early 2027. We
            recheck the guides quarterly. If you run one of these airports and we&rsquo;ve got something wrong,
            {' '}<a href="/contact">tell us</a> and we&rsquo;ll fix it.
          </p>
          <p><a href="/airports/small">Read the guides</a> or <a href="/alerts">set a fare watch</a> from your airport.</p>
        </section>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Small airport guides', path: '/airports/small' },
        { name: 'Small airport parking and food', path: '/airports/small/study' },
      ])} />
    </main>
  );
}
