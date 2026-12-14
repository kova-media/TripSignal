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
  LOUNGE_ACCESS_LAST_VERIFIED,
  LOUNGE_ACCESS_METHODS,
  type LoungeAccessResult,
} from '@/lib/lounge-access';
import '../legal.css';

export const metadata: Metadata = {
  alternates: { canonical: 'https://tripsignal.travel/lounge-access' },
  title: 'Lounge access checker',
  description:
    'Pick an airport and how you get into lounges — Priority Pass, a club membership, a premium-cabin ticket, a day pass, or a card — and see which lounges in our verified records list that access.',
};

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
  const rawAirport = String(params.airport ?? '').trim().toUpperCase();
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

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Lounge access checker</h1>
          <p>
            Pick an airport and how you get into lounges, and we&rsquo;ll show which lounges in
            our verified records list that way in — with the exact conditions our records carry.
          </p>
        </header>
        <div className="legal-body">
          <form className="la-form" action="/lounge-access" method="get">
            <label>
              <span>Airport</span>
              <select name="airport" defaultValue={airport}>
                <option value="">Choose an airport</option>
                {LOUNGE_ACCESS_AIRPORTS.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.code} — {a.loungeCount} {a.loungeCount === 1 ? 'lounge' : 'lounges'} in our records
                  </option>
                ))}
              </select>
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
              <div className="la-list">
                {result.matches.map(({ lounge, matchedAccess }) => {
                  const otherAccess = lounge.access_methods.filter((a) => !matchedAccess.includes(a));
                  return (
                    <article className="la-lounge" key={`${lounge.airport}-${lounge.name}`}>
                      <div className="la-lounge-top">
                        <h3>{lounge.name}</h3>
                        {lounge.airside != null && <b>{lounge.airside ? 'Airside' : 'Landside'}</b>}
                      </div>
                      {lounge.terminal && <p className="la-where">{lounge.terminal}{lounge.location ? ` · ${lounge.location}` : ''}</p>}
                      {!lounge.terminal && lounge.location && <p className="la-where">{lounge.location}</p>}
                      <p className="la-access">
                        <span>Access in our records:</span> {matchedAccess.join(' · ')}
                      </p>
                      {otherAccess.length > 0 && (
                        <p className="la-other">Also listed: {otherAccess.join(' · ')}</p>
                      )}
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
                      {lounge.guest_policy && <p>Guests: {lounge.guest_policy}</p>}
                      {lounge.amenities.length > 0 && <p>{lounge.amenities.join(' · ')}</p>}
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

          <h2>What this covers — and what it doesn&rsquo;t</h2>
          <p>
            This checker covers the {LOUNGE_ACCESS_AIRPORTS.length} airports TripSignal tracks
            ({airportCodes}) and only the lounge records we have verified
            {LOUNGE_ACCESS_LAST_VERIFIED ? ` — most recently checked ${dateLabel(LOUNGE_ACCESS_LAST_VERIFIED)}` : ''}.
            A lounge appears only when its record actually lists the access you picked; we
            don&rsquo;t guess at access a record doesn&rsquo;t name, and details we don&rsquo;t
            have (hours, prices, guest rules) are left out rather than filled in.
          </p>
          <p>
            Lounge access rules change — visit caps, guest fees, same-day-flight requirements,
            and which cards count are all set by the lounge operator and your card issuer, and
            a lounge can turn away eligible guests when it is full. Treat this as a starting
            point and confirm with the lounge or your card before you rely on it, especially
            the conditions shown on each lounge above.
          </p>
          <p style={{ marginTop: 40 }}>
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
        .la-form select{width:100%;border:1px solid var(--line-strong);background:var(--bg);border-radius:11px;padding:13px 14px;color:var(--ink);outline:none;font-size:15px;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238a94a6' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;padding-right:44px}
        .la-form select:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
        .la-form button{padding:14px 18px;white-space:nowrap;grid-column:1 / -1}
        .la-error{color:#a24f4f;font-size:13px;margin:0 0 18px}
        .la-note{color:var(--muted);font-size:13px;line-height:1.7;margin:0 0 18px}
        .legal-body .la-heading{margin-top:8px}
        .la-list{display:flex;flex-direction:column;gap:12px;margin:18px 0 22px}
        .la-lounge{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:20px}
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
