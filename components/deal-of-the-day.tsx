import { getDealOfTheDay, type Deal } from '@/lib/deals';

function countryName(code: unknown) {
  const value = String(code ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(value)) return String(code ?? 'Not set');
  return new Intl.DisplayNames(['en'], { type: 'region' }).of(value) ?? value;
}

function destinationLabel(deal: Deal) {
  if (deal.destinationMode === 'country') return countryName(deal.destination);
  return String(deal.destination).toUpperCase();
}

function priceLabel(value: number) {
  return `$${Math.round(value).toLocaleString()}`;
}

// Travel dates as "Mar 12 – Mar 19" (round trip) or "Departing Mar 12"
// (one way). Parsed at local noon so the date never shifts a day.
function formatShortDate(value: string | null) {
  if (!value) return null;
  const d = new Date(`${value}T12:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', ...(d.getTime() - Date.now() > 150 * 86400000 ? { year: 'numeric' as const } : {}) });
}

function dateRangeLabel(deal: Deal) {
  const dep = formatShortDate(deal.departureDate);
  if (!dep) return null;
  const ret = formatShortDate(deal.returnDate);
  if (deal.tripType === 'one-way' || !ret) return `Departing ${dep}`;
  return `${dep} – ${ret}`;
}

// One-click watch: opens the alert form prefilled with this deal's route
// and price. Airport deals only — country deals have no airport code to
// prefill, so the card links to /deals instead.
function watchHref(deal: Deal) {
  if (deal.destinationMode !== 'airport' || !/^[A-Za-z]{3}$/.test(deal.destination)) return null;
  const params = new URLSearchParams({
    origin: deal.origin,
    destination: deal.destination.toUpperCase(),
    price: String(Math.round(deal.latestPrice)),
    trip: deal.tripType === 'one-way' ? 'one-way' : 'round-trip',
  });
  if (deal.cabin) params.set('cabin', deal.cabin);
  return `/alerts?${params.toString()}`;
}

// The biggest percentage fare drop recorded today (America/Chicago),
// shown in the homepage hero. When nothing qualifying was recorded
// today, the most recent drop shows instead, labeled with its date and
// never as today's deal. Renders nothing when there is no deal to
// show — the hero stands on its own. Any fetch failure also renders
// nothing, never an error.
export default async function DealOfTheDay() {
  let picked: { deal: Deal; isToday: boolean } | null = null;
  try {
    picked = await getDealOfTheDay();
  } catch {
    picked = null;
  }
  if (!picked) return null;
  const { deal, isToday } = picked;

  const watch = watchHref(deal);
  const dates = dateRangeLabel(deal);
  const spotted = new Date(deal.observedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Chicago' });

  return (
    <div className="deal-day">
      <p className="deal-day-kicker">{isToday ? 'Deal of the day' : 'Latest fare drop'}</p>
      <p className="deal-day-route">
        {deal.origin} → {destinationLabel(deal)} · {priceLabel(deal.latestPrice)}{' '}
        <s>{priceLabel(deal.previousPrice)}</s> <strong>−{deal.dropPercent}%</strong>
      </p>
      {dates ? <p className="deal-day-dates">Fly {dates} · {deal.tripType === 'one-way' ? 'One way' : 'Round trip'}{deal.airlines ? ` · ${deal.airlines}` : ''}{deal.stops != null ? (deal.stops === 0 ? ' · Nonstop' : ` · ${deal.stops} stop${deal.stops === 1 ? '' : 's'}`) : ''}</p> : null}
      <p className="deal-day-dates">{isToday ? `Spotted today, ${spotted}.` : `Most recent drop, spotted ${spotted}.`} A sighting, not a live quote, so it can be gone by the time you look.</p>
      <p className="deal-day-actions">
        {watch ? <a className="button button-primary" href={watch}>Watch this fare</a> : null}
        {deal.destinationMode === 'airport' ? <a className="text-link" href={`/routes/${deal.origin}/${deal.destination.toUpperCase()}`}>Price history</a> : null}
        <a className="text-link" href="/deals">See all fare drops</a>
      </p>
      <style dangerouslySetInnerHTML={{ __html: `
        .deal-day{margin-top:26px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px 20px;max-width:560px}
        .deal-day-kicker{margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
        .deal-day-route{margin:0;font-size:18px;font-weight:600;letter-spacing:-.02em}
        .deal-day-route s{color:var(--quiet);font-weight:400}
        .deal-day-route strong{color:#2e7d4f}
        .deal-day-dates{margin:6px 0 0;color:var(--muted);font-size:13px}
        .deal-day-actions{margin:14px 0 0;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center}
      ` }} />
    </div>
  );
}
