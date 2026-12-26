import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import { LAYOVER_GUIDES, LAYOVER_GUIDES_CHECKED } from '@/lib/layovers';
import { seedLoungeCount } from '@/lib/airport-hubs';
import { LayoverThumb } from '@/components/city-photo';
import CollapsibleGrid from '@/components/collapsible-grid';
import '../legal.css';
import '../design-polish.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Airport layover guides",
  description: "How much layover you need to leave the airport and see the city at the airports TripSignal tracks: trains, ride times, and 4, 8 or 12-hour plans.",
  path: "/layovers",
});

export const revalidate = 86400;

export default function LayoversIndexPage() {
  const popular = ['ATL','DFW','DEN','ORD','LAX','JFK','CLT','LAS','MCO','MIA','PHX','SEA','SFO','EWR','IAH','BOS','MSP','FLL','LGA'];
  const guides = [...LAYOVER_GUIDES].sort((a, b) => {
    const ai = popular.indexOf(a.code), bi = popular.indexOf(b.code);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
    return a.city.localeCompare(b.city);
  });
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell tool-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Airport layover guides</h1>
          <p>
            A long layover can be a free city visit or an expensive mistake. These guides cover the
            airports TripSignal tracks: how to get into the city, what fits in 4, 8, or 12 hours,
            and the minimum layover we would risk leaving on. Minimums are conservative — they
            assume you exit security, travel both ways, and re-clear security with time to spare.
            Transit facts checked {LAYOVER_GUIDES_CHECKED}.
          </p>
        </header>
        <div className="legal-body">
          <CollapsibleGrid gridClassName="route-list card-grid-2" initial={12} noun="layover guides">
            {guides.map((guide) => (
              <a className="route-row-card" key={guide.code} href={`/layovers/${guide.code}`} data-search={`${guide.city} ${guide.code}`}>
                <LayoverThumb code={guide.code} />
                <span className="route-row-main">
                  <strong>
                    {guide.city} ({guide.code})
                  </strong>
                  <small>{guide.verdict}</small>
                </span>
                <span className="route-row-prices">
                  <strong>{guide.minLayover}</strong>
                  <small>
                    minimum to leave · {seedLoungeCount(guide.code)} lounges if you stay
                  </small>
                </span>
              </a>
            ))}
          </CollapsibleGrid>
          <p className="tool-next">
            Staying airside instead? See <a href="/lounges">airport lounges</a> and{' '}
            <a href="/lounge-access">which ones you can get into</a>, check{' '}
            <a href="/baggage-fees">baggage fees</a> before you fly, or{' '}
            <a href="/alerts">set a fare watch</a> for the trip itself. Already booked and hoping
            the fare drops? <a href="/rebooking">Rebooking alerts</a> watch it for you.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Layover guides', path: '/layovers' },
        ])}
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .route-list{margin-top:8px}
        .route-row-card{display:flex;align-items:center;justify-content:space-between;gap:16px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:14px 18px 14px 14px;text-decoration:none;color:var(--ink);min-width:0;overflow:hidden}
        .route-row-card:hover{border-color:var(--accent)}
        .route-row-card strong{font-size:17px;letter-spacing:-.02em}
        .route-row-card small{display:block;color:var(--muted);font-size:13px;margin-top:4px}
        .route-row-main{flex:1 1 auto;min-width:0}
        .route-row-prices{text-align:right;flex:0 1 auto;min-width:0}
        .route-row-prices small{color:var(--muted);overflow-wrap:break-word}
        @media(max-width:700px){
          .route-row-card{flex-wrap:wrap;align-items:flex-start;gap:10px 12px;padding:12px 14px}
          .route-row-prices{flex:1 1 100%;text-align:left}
          .route-row-prices strong{display:inline}
          .route-row-prices small{display:inline;margin:0 0 0 6px}
        }
      `,
        }}
      />
    </main>
  );
}
