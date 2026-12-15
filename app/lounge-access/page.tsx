import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import {
  getLoungeAccess,
  isLoungeAccessAirport,
  isLoungeAccessMethodId,
  loungeAccessMethod,
  LOUNGE_ACCESS_AIRPORTS,
  LOUNGE_ACCESS_TOTAL,
  LOUNGE_ACCESS_LAST_VERIFIED,
  LOUNGE_ACCESS_METHODS,
  type LoungeAccessResult,
} from '@/lib/lounge-access';
import '../legal.css';
import '../design-polish.css';
import { PhotoStrip } from '@/components/photo-strip';
import { CityHero } from '@/components/city-photo';
import { getCityPhoto } from '@/lib/city-photos';
import { findAirportByCode } from '@/lib/airports';
import { pageMetadata } from '@/lib/seo';
import SponsorSlot from '@/components/sponsor-slot';

export const metadata: Metadata = pageMetadata({
  title: "Lounge access checker",
  description: "Pick an airport and how you get into lounges (Priority Pass, club membership, premium cabin, day pass or card) and see which lounges list that access.",
  path: "/lounge-access",
});

function dateLabel(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export default async function LoungeAccessPage({
  searchParams,
}: {
  searchParams: Promise<{ airport?: string; method?: string }>;
}) {
  const params = await searchParams;
  // The picker is a searchable input ("MCI — Kansas City"); accept that
  // label, a bare code, or a city name typed on its own.
  const rawAirportInput = String(params.airport ?? '').trim();
  const codeMatch = rawAirportInput.toUpperCase().match(/\b[A-Z]{3}\b/);
  const rawAirport = codeMatch ? codeMatch[0] : rawAirportInput.toUpperCase();
  const rawMethod = String(params.method ?? '').trim();
  const submitted = Boolean(rawAirport || rawMethod);

  const airport = isLoungeAccessAirport(rawAirport) ? rawAirport : '';
  const methodId = isLoungeAccessMethodId(rawMethod) ? rawMethod : null;

  let error = '';
  if (submitted) {
    if (!airport) error = 'Pick one of the airports we track — those are the ones with verified lounge records.';
    else if (!methodId) error = 'Pick how you get into lounges.';
  }

  // Stored seed records only — no live Priority Pass lookup, no database.
  const result: LoungeAccessResult | null =
    !error && airport && methodId ? getLoungeAccess(airport, methodId) : null;
  const method = methodId ? loungeAccessMethod(methodId) : null;
  const airportCodes = LOUNGE_ACCESS_AIRPORTS.map((a) => a.code).join(', ');
  // City names for the picker, resolved per airport in the seed data —
  // a newly seeded airport labels itself with no code change here.
  const airportLabels = new Map<string, string>();
  await Promise.all(
    LOUNGE_ACCESS_AIRPORTS.map(async (a) => {
      const record = await findAirportByCode(a.code).catch(() => null);
      const city = record?.municipality || getCityPhoto(a.code)?.city || a.code;
      airportLabels.set(a.code, `${a.code} — ${city}`);
    }),
  );
  const heroCodes = LOUNGE_ACCESS_AIRPORTS.map((a) => a.code).filter((code) => getCityPhoto(code));

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell tool-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Lounge access checker</h1>
          <p>
            Pick an airport and how you get into lounges, and we&rsquo;ll show which lounges in
            our verified records list that way in — with the exact conditions our records carry.
          </p>
        </header>
        <div className="legal-body">
          {airport && getCityPhoto(airport) ? (
            <>
              <CityHero code={airport} label={`${airportLabels.get(airport) ?? airport} lounges`} />
              <div style={{ height: 18 }} />
            </>
          ) : (
            <PhotoStrip codes={heroCodes} hrefFor={(code) => `/lounges?airport=${code}`} subFor={(code) => `${LOUNGE_ACCESS_AIRPORTS.find((a) => a.code === code)?.loungeCount ?? 0} lounges · ${code}`} />
          )}
          <ul className="quick-lines">
            <li><strong>{LOUNGE_ACCESS_AIRPORTS.length} airports</strong><span>Every airport with verified lounge records — type to search the picker.</span></li>
            <li><strong>{LOUNGE_ACCESS_TOTAL} lounge records</strong><span>Checked against operator, airline, Priority Pass or airport sources.</span></li>
            <li><strong>No guessing</strong><span>A lounge appears only when its record actually lists the access you picked.</span></li>
          </ul>
          <form className="la-form" action="/lounge-access" method="get">
            <label>
              <span>Airport (type a city or code)</span>
              <input
                name="airport"
                list="la-airports"
                defaultValue={airport ? (airportLabels.get(airport) ?? airport) : ''}
                placeholder="Search airports — try Kansas City or MCI"
                autoComplete="off"
              />
              <datalist id="la-airports">
                {LOUNGE_ACCESS_AIRPORTS.map((a) => (
                  <option
                    key={a.code}
                    value={airportLabels.get(a.code) ?? a.code}
                    label={`${a.loungeCount} ${a.loungeCount === 1 ? 'lounge' : 'lounges'} in our records`}
                  />
                ))}
              </datalist>
            </label>
            <label>
              <span>Your access</span>
              <select name="method" defaultValue={methodId ?? ''}>
                <option value="">Choose your access</option>
                {LOUNGE_ACCESS_METHODS.map((m) => (
                  <option key={m.id} value={m.id}>{m.label}</option>
                ))}
              </select>
            </label>
            <button className="button button-primary" type="submit">Check lounge access</button>
          </form>

          {error && <p className="la-error" role="alert">{error}</p>}
          {method && !error && <p className="la-note">{method.hint}</p>}

          {result && (
            <section aria-live="polite">
              <SponsorSlot code={result.airport} />
              <h2 className="la-heading">
                {result.matches.length === 0
                  ? `No lounge in our ${result.airport} records lists ${result.method.label}.`
                  : `${result.matches.length} of the ${result.totalAtAirport} lounges in our ${result.airport} records list ${result.method.label}.`}
              </h2>
              {result.matches.length === 0 && (
                <p>
                  That is about our records, not the airport: a lounge may accept{' '}
                  {result.method.label} without our verified record saying so. See{' '}
                  <a href={`/lounges?airport=${result.airport}`}>every lounge we have for {result.airport}</a>{' '}
                  or try another access method above.
                </p>
              )}
              <div className="la-list card-grid-2">
                {result.matches.map(({ lounge, matchedAccess }) => {
                  const otherAccess = lounge.access_methods.filter((a) => !matchedAccess.includes(a));
                  return (
                    <article className="la-lounge" key={`${lounge.airport}-${lounge.name}`}>
                      <div className="la-lounge-top">
                        <span className="la-icon" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4" /><path d="M3 13a2 2 0 0 1 4 0v1h10v-1a2 2 0 0 1 4 0v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3Z" /><path d="M5 20v1M19 20v1" /></svg>
                        </span>
                        <h3>{lounge.name}</h3>
                        {lounge.airside != null && <b>{lounge.airside ? 'Airside' : 'Landside'}</b>}
                      </div>
                      {lounge.terminal && <p className="la-where">{lounge.terminal}{lounge.location ? ` · ${lounge.location}` : ''}</p>}
                      {!lounge.terminal && lounge.location && <p className="la-where">{lounge.location}</p>}
                      <p className="la-access">
                        <span>Access in our records:</span> {matchedAccess.join(' · ')}
                      </p>

                      <div className="la-facts">
                        {lounge.hours && <span>Hours: {lounge.hours}</span>}
                        {result.method.id === 'day-pass' && lounge.day_pass_price && (
                          <span>Price in our records: {lounge.day_pass_price}</span>
                        )}
                        {result.method.id === 'day-pass' && lounge.hourly_price && (
                          <span>Hourly: {lounge.hourly_price}</span>
                        )}
                        {lounge.max_stay && <span>Max stay: {lounge.max_stay}</span>}
                        {lounge.membership_required != null && (
                          <span>{lounge.membership_required ? 'Membership required' : 'No membership required'}</span>
                        )}
                      </div>
                      {(otherAccess.length > 0 || lounge.guest_policy || lounge.amenities.length > 0) && (
                        <details className="la-more">
                          <summary>Guests, amenities &amp; other access</summary>
                          {otherAccess.length > 0 && <p className="la-other">Also listed: {otherAccess.join(' · ')}</p>}
                          {lounge.guest_policy && <p>Guests: {lounge.guest_policy}</p>}
                          {lounge.amenities.length > 0 && (
                            <div className="chip-row" style={{ marginTop: 10 }}>
                              {lounge.amenities.map((amenity) => <span className="chip" key={amenity}>{amenity}</span>)}
                            </div>
                          )}
                        </details>
                      )}
                      {lounge.source_url && (
                        <p className="la-source">
                          <a href={lounge.source_url} target="_blank" rel="noreferrer">
                            Verify current details{lounge.source_name ? ` (${lounge.source_name})` : ''}
                          </a>
                          {lounge.last_verified_at && <> · record checked {dateLabel(lounge.last_verified_at)}</>}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
              {result.matches.length > 0 && (
                <p>
                  Want the full picture at {result.airport}?{' '}
                  <a href={`/lounges?airport=${result.airport}`}>See every lounge in our {result.airport} records</a>.
                </p>
              )}
            </section>
          )}

          <div className="explain-grid">
          <details className="explain">
            <summary>What this covers — and what it doesn&rsquo;t</summary>
          <p>
            This checker covers the {LOUNGE_ACCESS_AIRPORTS.length} airports TripSignal tracks
            ({airportCodes}) — {LOUNGE_ACCESS_TOTAL} lounge records in all — and only the lounge records we have verified
            {LOUNGE_ACCESS_LAST_VERIFIED ? ` — most recently checked ${dateLabel(LOUNGE_ACCESS_LAST_VERIFIED)}` : ''}.
            A lounge appears only when its record actually lists the access you picked; we
            don&rsquo;t guess at access a record doesn&rsquo;t name, and details we don&rsquo;t
            have (hours, prices, guest rules) are left out rather than filled in.
          </p>
          </details>
          <details className="explain">
            <summary>Before you rely on it</summary>
          <p>
            Lounge access rules change — visit caps, guest fees, same-day-flight requirements,
            and which cards count are all set by the lounge operator and your card issuer, and
            a lounge can turn away eligible guests when it is full. Treat this as a starting
            point and confirm with the lounge or your card before you rely on it, especially
            the conditions shown on each lounge above.
          </p>
          </details>
          </div>
          <p className="tool-next">
            Still deciding on the flight itself?{' '}
            <a href="/good-price-checker">Check whether the fare you found is a good price</a>, or
            browse <a href="/deals">this week&rsquo;s fare drops</a>.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }, { name: 'Lounge access checker', path: '/lounge-access' }])} />
      <style dangerouslySetInnerHTML={{ __html: `
        .la-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:end;background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:26px;margin-bottom:18px}
        .la-form label{display:flex;flex-direction:column;gap:8px;min-width:0}
        .la-form label>span{font-size:12px;font-weight:600}
        .la-form select,.la-form input{width:100%;box-sizing:border-box;border:1px solid var(--line-strong);background:var(--bg);border-radius:11px;padding:13px 14px;color:var(--ink);outline:none;font-size:15px;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238a94a6' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;padding-right:44px}
        .la-form select:focus,.la-form input:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
        .la-form button{padding:14px 18px;white-space:nowrap;grid-column:1 / -1}
        .la-error{color:#a24f4f;font-size:13px;margin:0 0 18px}
        .la-note{color:var(--muted);font-size:13px;line-height:1.7;margin:0 0 18px}
        .legal-body .la-heading{margin-top:8px}
        .la-list{margin:18px 0 22px}
        .la-lounge{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:20px;display:flex;flex-direction:column}.la-icon{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:11px;background:linear-gradient(150deg,#123a7d,#2f6fff);color:#fff}.la-lounge-top h3{flex:1}.la-more{margin-top:14px;border-top:1px solid var(--line);padding-top:12px}.la-more summary{cursor:pointer;font-size:13px;font-weight:600;color:var(--ink)}.la-more summary::marker{color:var(--accent)}.la-source{margin-top:auto;padding-top:14px}
        .la-lounge-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
        .legal-body .la-lounge h3{margin:0;font-size:17px}
        .la-lounge-top b{flex:none;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--accent)}
        .la-lounge p{margin:8px 0 0}
        .la-where{font-weight:600;color:var(--ink)}
        .la-access span{font-weight:700;color:var(--ink)}
        .la-other{font-size:13px}
        .la-facts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
        .la-facts span{border:1px solid var(--line);border-radius:999px;padding:6px 11px;font-size:12px;color:var(--muted)}
        .la-source{font-size:13px}
        @media(max-width:640px){.la-form{grid-template-columns:1fr}}
      ` }} />
    </main>
  );
}
