import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import '../../legal.css';
import '../../article-hero.css';
import ArticleHero from '@/components/article-hero';
import { articleOgImage } from '@/lib/article-heroes';
import { pageMetadata } from '@/lib/seo';

const TITLE = 'Essential Air Service changes in December 2026';
const DESCRIPTION =
  'Two December federal actions touch subsidized flights to small towns. One is about grant money for airport projects. The other is airlines asking for more per flight.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/blog/essential-air-service-december-2026',
  type: 'article',
  image: articleOgImage('essential-air-service-december-2026'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE,
  description: DESCRIPTION,
  datePublished: '2026-12-22',
  dateModified: '2026-12-22',
  mainEntityOfPage: 'https://tripsignal.travel/blog/essential-air-service-december-2026',
  url: 'https://tripsignal.travel/blog/essential-air-service-december-2026',
  image: articleOgImage('essential-air-service-december-2026').url,
  author: { '@id': 'https://tripsignal.travel/#organization' },
  publisher: { '@id': 'https://tripsignal.travel/#organization' },
};
const breadcrumbJsonLdData = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: TITLE, path: '/blog/essential-air-service-december-2026' },
]);

const QUALIFYING: Array<[string, string]> = [
  ['ALO', 'Waterloo, Iowa'],
  ['APN', 'Alpena, Michigan'],
  ['BFD', 'Bradford, Pennsylvania'],
  ['BKW', 'Beckley, West Virginia'],
  ['CDC', 'Cedar City, Utah'],
  ['CGI', 'Cape Girardeau, Missouri'],
  ['CIU', 'Sault Ste. Marie, Michigan'],
  ['CMX', 'Houghton, Michigan'],
  ['DDC', 'Dodge City, Kansas'],
  ['DEC', 'Decatur, Illinois'],
  ['DUJ', 'DuBois, Pennsylvania'],
  ['ESC', 'Escanaba, Michigan'],
  ['GCK', 'Garden City, Kansas'],
  ['HYS', 'Hays, Kansas'],
  ['IRK', 'Kirksville, Missouri'],
  ['JLN', 'Joplin, Missouri'],
  ['JST', 'Johnstown, Pennsylvania'],
  ['LAR', 'Laramie, Wyoming'],
  ['MEI', 'Meridian, Mississippi'],
  ['MSS', 'Massena, New York'],
  ['MWA', 'Marion, Illinois'],
  ['OGS', 'Ogdensburg, New York'],
  ['PIB', 'Hattiesburg, Mississippi'],
  ['PLN', 'Pellston, Michigan'],
  ['SOW', 'Show Low, Arizona'],
  ['SUX', 'Sioux City, Iowa'],
  ['TBN', 'Fort Leonard Wood, Missouri'],
  ['TUP', 'Tupelo, Mississippi'],
  ['UIN', 'Quincy, Illinois'],
];

const CONTOUR: Array<[string, string]> = [
  ['AOO', 'Altoona, Pennsylvania'],
  ['BKW', 'Beckley, West Virginia'],
  ['CGI', 'Cape Girardeau, Missouri'],
  ['IRK', 'Kirksville, Missouri'],
  ['PGA', 'Page, Arizona'],
  ['PKB', 'Parkersburg, West Virginia'],
  ['SOW', 'Show Low, Arizona'],
  ['TBN', 'Fort Leonard Wood, Missouri'],
  ['TUP', 'Tupelo, Mississippi'],
  ['UIN', 'Quincy, Illinois'],
];

export default function EssentialAirServiceDecember2026Page() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal blog</p>
          <h1>{TITLE}</h1>
          <p>
            Two federal actions in December touch subsidized flights to small towns.
            They are easy to mix up, and they do different things. One changes how
            much of an airport project the federal government pays for. The other is
            two airlines asking to be paid more for each flight they already operate.
          </p>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>December 22, 2026</p>
        </header>
        <ArticleHero slug="essential-air-service-december-2026" />
        <div className="legal-body">
          <section>
            <h2>December 16: grant money for airport projects</h2>
            <p>
              On December 16, 2026, the Federal Aviation Administration issued its
              fiscal year 2027 determinations under the Special Rule for Economically
              Distressed Communities, 49 U.S.C. § 47109(f). Airports that qualify get
              a 95 percent federal share on Airport Improvement Program grants in
              fiscal year 2027, instead of the usual 90 percent. The airport puts up
              5 percent of a project instead of 10 percent.
            </p>
            <p>
              To qualify, a town has to be on the Department of Transportation list
              of Essential Air Service communities and meet an economic test based on
              Bureau of Labor Statistics unemployment data and Bureau of Economic
              Analysis income data. The memo names 110 qualifying airports for fiscal
              year 2027, including 10 new ones. It also names 7 airports that
              qualified in fiscal year 2026 and do not qualify in fiscal year 2027.
            </p>
            <p>
              This is the part worth getting right. Losing a place on this list does
              not end a town&apos;s subsidized flights. It changes the local share on
              airport construction grants. Flight subsidies run through the
              Department of Transportation under a separate law, with separate
              eligibility rules.
            </p>
          </section>

          <section>
            <h2>Towns with a TripSignal guide that qualify for fiscal year 2027</h2>
            <p>
              We cross-checked the memo against the towns where we publish an airport
              guide. These 29 guide towns qualify for the 95 percent federal share in
              fiscal year 2027. Hays, Kansas is new on the list this year.
            </p>
            <ul>
              {QUALIFYING.map(([code, place]) => (
                <li key={code}>
                  <a href={`/airports/${code}/guide`}>{place} ({code})</a>
                  {code === 'HYS' ? ' — new for fiscal year 2027' : ''}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>The 7 airports that drop off the grant list</h2>
            <p>
              The memo&apos;s Table 2 names 7 airports. Two of them are towns where we
              publish a guide.
            </p>
            <ul>
              <li>Port Alexander, Alaska (AHP)</li>
              <li>Kake, Alaska (KAE)</li>
              <li>Petersburg, Alaska (PSG)</li>
              <li>Wrangell, Alaska (WRG)</li>
              <li><a href="/airports/PQI/guide">Presque Isle, Maine (PQI)</a></li>
              <li><a href="/airports/RHI/guide">Rhinelander, Wisconsin (RHI)</a></li>
              <li>Lewisburg, West Virginia (LWB)</li>
            </ul>
            <p>
              For Presque Isle and Rhinelander, the practical effect is narrow. An
              Airport Improvement Program project there now needs a 10 percent local
              share instead of 5 percent. The memo says nothing about their flights,
              their airlines, or their flight subsidies.
            </p>
          </section>

          <section>
            <h2>December 15: two airlines ask for more per flight</h2>
            <p>
              A day earlier, on December 15, 2026, Reuters reported that Contour
              Airlines and Surf Air Mobility had asked the Department of
              Transportation for additional Essential Air Service compensation because
              of fuel costs. The department confirmed to Reuters that it had received
              outreach from some subsidized carriers about fuel prices and was
              evaluating the requests. We found no public filing for either request in
              the Federal Register or on regulations.gov, so the numbers below are
              what the airlines told Reuters, not figures from a federal docket.
            </p>
            <ul>
              <li>
                Contour said it is seeking roughly 15 percent more subsidy per
                flight, after fuel added more than $17 million to its costs between
                March and October 2026. Contour serves 20 subsidized communities.
              </li>
              <li>
                Surf Air said its average fuel cost per gallon in the first half of
                2026 was 35 percent higher than in the final quarter of 2025. Its
                request covers the first half of the year.
              </li>
              <li>
                SkyWest, Cape Air, and Alaska Seaplanes told Reuters they were not
                seeking additional compensation under their existing contracts.
              </li>
            </ul>
            <p>
              Essential Air Service pays a carrier a fixed amount for each completed
              flight under its contract. A request like this does not change a
              town&apos;s contract by itself. The department has to agree, and the
              money has to be there.
            </p>
          </section>

          <section>
            <h2>Guide towns where the asking airlines fly</h2>
            <p>
              Contour is the only airline at these 10 guide towns, based on the
              carrier information in our guides, checked in December 2026. If the
              department pays Contour more per flight, these are the guide towns
              where that money lands.
            </p>
            <ul>
              {CONTOUR.map(([code, place]) => (
                <li key={code}>
                  <a href={`/airports/${code}/guide`}>{place} ({code})</a>
                </li>
              ))}
            </ul>
            <p>
              Surf Air Mobility owns Southern Airways Express. Southern flies to two
              guide towns, <a href="/airports/BFD/guide">Bradford, Pennsylvania (BFD)</a>{' '}
              and <a href="/airports/DUJ/guide">DuBois, Pennsylvania (DUJ)</a>. Both
              towns also qualify for the 95 percent grant share above. Their carrier
              arrangements change in early 2027 under separate Department of
              Transportation selections, so a fuel payment for the first half of 2026
              is about flights already flown, not about who flies there next.
            </p>
          </section>

          <section>
            <h2>What could change, and what is speculation</h2>
            <p>
              What the documents say is limited. The FAA memo sets grant shares for
              fiscal year 2027 and keeps that status for the whole fiscal year. The
              December 15 reporting says two airlines asked for more money and the
              department is evaluating the requests. Neither document changes a
              flight schedule.
            </p>
            <p>
              Speculation, labeled as such: extra per-flight money would make it
              easier for Contour to keep its current frequencies in the towns above
              without asking for cuts at the next contract renewal. It would not by
              itself add flights, because frequency is set in each town&apos;s
              contract. If the department says no, the pressure shows up later, in
              renewal bids, where a carrier can ask for more subsidy, fewer flights,
              or both. That is a guess about incentives, not a finding from a filing.
            </p>
            <p>
              The downside is plain either way. These towns have one airline. When
              that airline&apos;s costs rise, the town has no second carrier to fall
              back on while Washington decides.
            </p>
          </section>

          <section>
            <h2>Sources</h2>
            <ul>
              <li>
                Federal Aviation Administration, FY 2027 EAS/EDA Determinations
                memorandum, December 16, 2026.{' '}
                <a href="https://www.faa.gov/airports/aip/eas_eda/arp-FY2027-EAS-EDA-Determinations.pdf">
                  Read the memo
                </a>
                . The memo text describes the 7 airports as eligible in fiscal year
                2026 and not qualifying in fiscal year 2027. Its Table 2 heading
                carries older year labels. We followed the memo text and date.
              </li>
              <li>
                U.S. Department of Transportation, Essential Air Service program page
                and November 2026 subsidized communities report.{' '}
                <a href="https://www.transportation.gov/policy/aviation-policy/small-community-rural-airservice/essential-air-service">
                  Read the program page
                </a>
                .
              </li>
              <li>
                Reuters, December 15, 2026, reporting on Contour Airlines and Surf
                Air Mobility requests for additional compensation, with the
                department confirming it received outreach and was evaluating it.
              </li>
              <li>
                TripSignal airport guides, carrier information checked December 2026.
                Town lists on this page only include towns that appear in both a
                federal record above and our guide list.
              </li>
            </ul>
          </section>
          <section>
            <h2>What these airports are like to use</h2>
            <p>
              Our study of parking, food, and ticket counter hours at these airports is
              at <a href="/airports/small/study">the small airport study</a>, and each
              town named above has a guide with parking prices, food, airlines, and when
              to arrive. Start from <a href="/airports/small">the airport guides index</a>.
            </p>
          </section>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={[articleJsonLd, breadcrumbJsonLdData]} />
    </main>
  );
}
