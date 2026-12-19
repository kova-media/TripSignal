'use client';

import { FormEvent, useState } from 'react';
import AirportInput from '@/components/airport-input';
import { trackEvent } from '@/components/analytics-beacon';

type SampledDate = {
  date: string;
  price: number;
  returnDate: string;
  stops: number;
};

type ScanResult = {
  origin: string;
  destination: string;
  month: string;
  tripDays: number;
  sampled: SampledDate[];
  checkedDates: number;
  unavailable?: boolean;
  message?: string;
};

function monthOptions(): Array<{ value: string; label: string }> {
  const options: Array<{ value: string; label: string }> = [];
  const now = new Date();
  for (let i = 0; i < 3; i += 1) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + i, 1));
    const value = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
    options.push({ value, label: d.toLocaleDateString(undefined, { month: 'long', year: 'numeric', timeZone: 'UTC' }) });
  }
  return options;
}

function monthLabel(value: string) {
  const d = new Date(`${value}-01T12:00:00`);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

function dayLabel(iso: string) {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function watchHref(origin: string, destination: string, price: number) {
  const params = new URLSearchParams({
    origin,
    destination,
    price: String(Math.round(price)),
    trip: 'round-trip',
    cabin: 'economy',
  });
  return `/alerts?${params.toString()}`;
}

export default function CheapestDatesForm({ initialOrigin, initialDestination, initialMonth }: { initialOrigin: string; initialDestination: string; initialMonth: string }) {
  const options = monthOptions();
  const [origin, setOrigin] = useState(initialOrigin);
  const [destination, setDestination] = useState(initialDestination);
  const [month, setMonth] = useState(options.some((o) => o.value === initialMonth) ? initialMonth : options[0]!.value);
  const [tripDays, setTripDays] = useState('7');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ScanResult | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    // Codes only — the picker never carries typed text. Recorded on
    // submit rather than success, because a scan that times out was
    // still somebody trying to use the tool.
    trackEvent('tool_use', { tool: 'cheapest_dates', origin, destination, month, trip_days: Number(tripDays) });
    try {
      const response = await fetch('/api/cheapest-dates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ origin, destination, month, tripDays: Number(tripDays) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Scan failed. Try again.');
      setResult(data as ScanResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Scan failed. Try again.');
    } finally {
      setLoading(false);
    }
  }

  const priceByDate = new Map((result?.sampled ?? []).map((s) => [s.date, s]));
  const cheapest = result?.sampled?.[0] ?? null;
  let calendar: Array<{ day: number | null; sample?: SampledDate }> = [];
  if (result) {
    const [year, monthNum] = result.month.split('-').map(Number);
    const daysInMonth = new Date(Date.UTC(year!, monthNum!, 0)).getUTCDate();
    const firstWeekday = new Date(Date.UTC(year!, monthNum! - 1, 1)).getUTCDay();
    for (let i = 0; i < firstWeekday; i += 1) calendar.push({ day: null });
    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = `${result.month}-${String(day).padStart(2, '0')}`;
      calendar.push({ day, sample: priceByDate.get(iso) });
    }
  }

  return (
    <>
      <form onSubmit={submit} className="dates-form">
        <label>
          <span>From</span>
          <AirportInput value={origin} onChange={setOrigin} placeholder="Atlanta or ATL" required ariaLabel="From airport" />
        </label>
        <label>
          <span>To</span>
          <AirportInput value={destination} onChange={setDestination} placeholder="Barcelona or BCN" required ariaLabel="To airport" />
        </label>
        <label>
          <span>Month</span>
          <select value={month} onChange={(event) => setMonth(event.target.value)}>
            {options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Trip length</span>
          <select value={tripDays} onChange={(event) => setTripDays(event.target.value)}>
            {[3, 5, 7, 10, 14].map((n) => (
              <option key={n} value={String(n)}>{n} nights</option>
            ))}
          </select>
        </label>
        <button className="button button-primary" type="submit" disabled={loading}>
          {loading ? 'Scanning dates…' : 'Find cheapest dates'}
        </button>
      </form>

      {error && <p className="dates-error">{error}</p>}
      {loading && <p className="dates-note">Scanning dates across the month — this takes about a minute.</p>}

      {result && !loading && (
        <div className="dates-results">
          <h2>
            {result.unavailable
              ? `Couldn't check fares right now`
              : result.sampled.length
                ? `Cheapest ${result.tripDays}-night departures in ${monthLabel(result.month)}`
                : `No fares found for ${result.origin} → ${result.destination}`}
          </h2>
          {result.sampled.length ? (
            <>
              <p className="dates-note">
                We checked {result.checkedDates} dates across the month — a sample, not every day — and these are the cheapest round trips we found, economy, {result.tripDays} nights. Prices move; set a watch on a date you like.
              </p>
              <div className="dates-calendar">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                  <span key={d} className="dates-weekday">{d}</span>
                ))}
                {calendar.map((cell, i) => (
                  <span key={i} className={`dates-day${cell.sample ? ' dates-day-has' : ''}${cheapest && cell.sample?.date === cheapest.date ? ' dates-day-best' : ''}`}>
                    {cell.day !== null ? <b>{cell.day}</b> : null}
                    {cell.sample ? <span>${Math.round(cell.sample.price)}</span> : null}
                  </span>
                ))}
              </div>
              <div className="dates-list">
                {result.sampled.map((s) => (
                  <article className="dates-row" key={s.date}>
                    <span>
                      <strong>{dayLabel(s.date)} → {dayLabel(s.returnDate)}</strong>
                      <small>{s.stops === 0 ? 'Nonstop' : `${s.stops} stop${s.stops === 1 ? '' : 's'}`}{s.date === cheapest?.date ? ' · Cheapest we found' : ''}</small>
                    </span>
                    <span className="dates-row-price">
                      <strong>${Math.round(s.price).toLocaleString()}</strong>
                      <a className="text-link" href={watchHref(result.origin, result.destination, s.price)}>Watch this fare</a>
                    </span>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <p className="dates-note">{result.message ?? 'No fares could be loaded right now. Try again in a moment.'}</p>
          )}
        </div>
      )}
    </>
  );
}
