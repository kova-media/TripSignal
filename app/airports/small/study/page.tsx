import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { pageMetadata } from '@/lib/seo';
import '../../../small-airport.css';
import '../../../study.css';

export const metadata = pageMetadata({
  title: "Parking, food, and ticket counter hours at 100 small airports",
  description:
    'We checked 100 small airports in December 2026. Parking is free at 52 of the 98 that publish a price. Only 23 have a restaurant past security, and all 23 have more than one airline.',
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
          <h1>Parking, food, and ticket counter hours at 100 small airports</h1>
          <p>
            We read the websites of 100 small airports in December 2026. Parking is free at 52 of the 98
            that publish a price. Restaurants past security are rare: we could confirm one at 23 airports, and
            every one of those 23 has more than one airline.
          </p>
        </header>

        <section className="study-stats" aria-label="Headline findings">
          <div className="study-stat"><b>52</b><span>Parking is free at 52 of these airports.</span></div>
          <div className="study-stat"><b>0</b><span>None of the airports with a single airline has a restaurant past security.</span></div>
          <div className="study-stat"><b>66</b><span>Sixty-six of the 100 airports have only one airline.</span></div>
          <div className="study-stat"><b>1 hour</b><span>26 airports ask you to arrive an hour before your flight.</span></div>
        </section>

        <section className="study-card">
          <h2>Parking is usually free where one airline flies</h2>
          <p>
            The other 46 airports charge for parking. Half of them charge $9 a day or less for their cheapest
            lot. <G code="MEI">Meridian, Mississippi</G> charges the least: parking is free during the day and $2
            overnight, and they leave an envelope on your windshield if you want to pay by check.
            {' '}<G code="DLH">Duluth</G> and <G code="FCA">Kalispell</G> charge the most. Their cheapest lots are $15 a day.
          </p>
          <div className="study-bars">
            <Bar label="Free parking, one airline (47 of 65)" value={47} max={65} tone="good" />
            <Bar label="Free parking, more than one airline (5 of 33)" value={5} max={65} />
            <Bar label="$10 a day or less, free lots included (83 of 98)" value={83} max={98} tone="good" />
          </div>
          <p>
            Some free lots have time limits. <G code="CDC">Cedar City</G> allows 90 days.
            {' '}<G code="OGS">Ogdensburg</G> says parking is free &ldquo;until further notice&rdquo; while the airport is being expanded. Several airports want a form or a phone call if your car will stay more than two weeks.
          </p>
        </section>

        <section className="study-card">
          <h2>Eat before security</h2>
          <p>
            23 airports have a restaurant or café past security. 45 definitely don't. The rest either don't say, or they mention food without saying which side of security it's on. <G code="GCK">Garden
            City&rsquo;s</G> Flight Deck, <G code="BFF">Scottsbluff&rsquo;s</G> ROMA Italian, and
            {' '}<G code="LEB">Lebanon&rsquo;s</G> brewpub all serve sit-down meals. You eat before you check in.
          </p>
          <div className="study-bars">
            <Bar label="Restaurant or café past security" value={23} max={100} tone="good" />
            <Bar label="Food somewhere, side not stated" value={22} max={100} />
            <Bar label="No food listed" value={14} max={100} tone="warm" />
            <Bar label="Vending only" value={13} max={100} tone="warm" />
            <Bar label="Food counter, before security" value={10} max={100} />
            <Bar label="Website says nothing about food" value={10} max={100} />
            <Bar label="Grab-and-go past security, nothing else" value={5} max={100} />
          </div>
          <p className="study-note">
            That leaves three airports. Meridian gives away coffee, slushies and donuts. Moab sells snacks.
            Escanaba is the only airport that says outright that there's no food for sale.
          </p>
          <p>
            Two airports have free parking and a restaurant past security:
            {' '}<G code="ATY">Watertown, South Dakota</G>, where Danger Von Dempsey&rsquo;s serves brick-oven pizza
            on both sides of the checkpoint, and <G code="BTM">Butte, Montana</G>, where The Ore Cart does the same.
          </p>
        </section>

        <section className="study-card">
          <h2>Watch when the ticket counter closes</h2>
          <div className="study-bars">
            <Bar label="Arrive 60 minutes before departure" value={26} max={71} tone="good" />
            <Bar label="Arrive 75 minutes before" value={2} max={71} />
            <Bar label="Arrive 90 minutes before" value={29} max={71} />
            <Bar label="Arrive two hours before" value={14} max={71} />
          </div>
          <p>
            None of them suggests arriving less than an hour ahead. The airports that ask for two hours are
            mostly the busier ones. There are exceptions. <G code="PQI">Presque Isle</G> boards a 140-seat JetBlue
            A220 through a small old terminal. At <G code="OGS">Ogdensburg</G>, the same agents work the ticket
            counter and then move to the gate.
          </p>
          <p>
            36 airports say when the ticket counter closes. At 14 of them it closes 30 minutes before departure.
            At 21 it closes 45 minutes before. Checked bags sometimes stop earlier than check-in does.
            {' '}<G code="HYS">Hays</G> and <G code="LBL">Liberal</G> in Kansas will check you in until 30 minutes
            before the flight, but they stop taking bags at 45 minutes. <G code="LBF">North Platte</G> publishes
            the most detailed schedule we found. The counter and bag screening run from 90 to 45 minutes before
            departure. Security opens an hour ahead and closes 15 minutes ahead. Boarding starts 25 minutes ahead at Gate 1.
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
            You can pick up a rental car at 79 of these airports. At six of them the car has to be delivered to you, so reserve ahead: Parkersburg, Ogdensburg, Rutland, Alpena, Hattiesburg-Laurel and Riverton.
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
            When an airport's website didn't answer a question, we left that airport out of that count. Page,
            Arizona has no parking section at all. Marquette publishes a rate table that contradicts itself.
            Neither one got a parking price.
          </p>
          <p>
            That gives us parking prices for 98 airports. We could settle whether there's a restaurant past
            security at 68. 71 airports tell you how early to arrive, and 36 say when the ticket counter closes.
            For 77 airports we could count every nonstop destination, and 43 of those 77 have just one. Airport
            websites don't cover Wi-Fi, gate counts, or security waits often enough to turn into a percentage.
            We counted airlines by the brand name on the ticket in December 2026, seasonal flights included. The
            guides say which flights are seasonal.
          </p>
          <p>
            These details change. Restaurant hours change often. DuBois and Bradford both
            change airlines in February 2027, and Joplin&rsquo;s Chicago service becomes Houston in early 2027. We
            recheck the guides quarterly. If you run one of these airports and we&rsquo;ve got something wrong,
            {' '}<a href="/contact">tell us</a> and we&rsquo;ll fix it.
          </p>
          <p><a href="/airports/small">Read the guides</a> or <a href="/alerts">set a fare watch</a> from your airport.</p>
        </section>

        <section className="study-card">
          <h2>December 2026 subsidy news</h2>
          <p>
            Federal decisions in December 2026 changed airport grant shares for some of
            these towns and raised the per-flight subsidy question for others. Our
            explainer maps both to the guide towns they touch:{' '}
            <a href="/blog/essential-air-service-december-2026">
              Essential Air Service in December 2026
            </a>
            .
          </p>
          <h2>Download the data</h2>
          <p>
            The counts above come from one table, and you can have the table. Each of the 100 airports gets a
            row with its parking prices, what food is in the terminal, how early the airport asks you to arrive,
            when the ticket counter and checked bags close, its airlines and nonstop destinations, and its rental
            cars. The source pages we checked and the date we checked them are in the row too.
          </p>
          <p>
            <a href="/data/small-airports.csv">small-airports.csv</a>
            {' · '}<a href="/data/small-airports.json">small-airports.json</a>
            {' · '}<a href="/data/small-airports-README.txt">README and column definitions</a>
          </p>
          <p>
            A blank cell means the airport doesn&rsquo;t publish that detail. It doesn&rsquo;t mean zero, so leave blanks
            out of a count rather than counting them as no. The README says which counts each field can support.
          </p>
          <p>
            Use the data however you like, including commercially. Credit TripSignal and link back to this page.
            That&rsquo;s the <a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0</a> license.
          </p>
        </section>
      </article>
      <SiteFooter />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Dataset',
        name: 'Parking, food, and ticket counter hours at 100 small U.S. airports',
        description:
          "TripSignal read the websites of 100 small commercial airports in the United States in December 2026 and counted what they publish. The study covers daily parking prices and whether parking is free, food in the terminal and whether there's a restaurant past security, recommended arrival times, ticket counter and checked bag cutoffs, the number of airlines and nonstop destinations, and rental cars. Parking is free at 52 of the 98 airports that publish a price, 66 of the 100 have only one airline, and none of those single-airline airports has a restaurant past security that we could confirm. When an airport's website didn't answer a question, that airport stayed out of that count, so the denominators differ by field and the page states each one. The airports were chosen by TripSignal and aren't a random sample. Facts for each airport sit in its linked guide, with the date it was checked and sources under each section.",
        url: 'https://tripsignal.travel/airports/small/study',
        creator: { '@type': 'Organization', name: 'TripSignal', url: 'https://tripsignal.travel/' },
        publisher: { '@id': 'https://tripsignal.travel/#organization' },
        keywords: ['small airports', 'airport parking prices', 'Essential Air Service', 'regional airports', 'ticket counter hours', 'United States'],
        spatialCoverage: { '@type': 'Place', name: 'United States' },
        temporalCoverage: '2026-12',
        datePublished: '2026-12-21',
        isAccessibleForFree: true,
        measurementTechnique:
          "Each airport was checked against its own website first, on December 18, 2026, with sources recorded under each section of its guide. Fields an airport doesn't publish were left out of that field's count rather than estimated.",
        variableMeasured: [
          'Daily parking price and whether parking is free',
          'Food in the terminal, including restaurants past security',
          'Recommended arrival time before departure',
          'Ticket counter and checked bag cutoffs',
          'Number of airlines and nonstop destinations',
          'Rental cars at the terminal',
        ],
        license: 'https://creativecommons.org/licenses/by/4.0/',
        distribution: [
          {
            '@type': 'DataDownload',
            encodingFormat: 'text/csv',
            contentUrl: 'https://tripsignal.travel/data/small-airports.csv',
          },
          {
            '@type': 'DataDownload',
            encodingFormat: 'application/json',
            contentUrl: 'https://tripsignal.travel/data/small-airports.json',
          },
        ],
      }} />
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Small airport guides', path: '/airports/small' },
        { name: 'Small airport parking and food', path: '/airports/small/study' },
      ])} />
    </main>
  );
}
