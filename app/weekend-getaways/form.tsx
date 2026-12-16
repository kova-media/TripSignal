'use client';

import { FormEvent, useState } from 'react';
import DestinationWeather from '@/components/destination-weather';
import { CardThumb, PhotoCreditLine } from '@/components/photo-strip';
import { getCityPhoto } from '@/lib/city-photos';

type WeekendOffer = {
  id: string;
  price: number;
  currency: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  stops: number;
  source: string;
};

type WeekendResult = { destination: string; price: number; offer: WeekendOffer };

type ScanResult = {
  origin: string;
  friday: string;
  sunday: string;
  results: WeekendResult[];
  unavailable?: boolean;
  message?: string;
};

function dayLabel(iso: string) {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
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

export default function WeekendForm({ origins, weekends, initialOrigin }: {
  origins: Array<{ code: string; label: string }>;
  weekends: Array<{ value: string; label: string }>;
  initialOrigin: string;
}) {
  const [origin, setOrigin] = useState(origins.some((o) => o.code === initialOrigin) ? initialOrigin : 'ATL');
  const [weekend, setWeekend] = useState(weekends[0]!.value);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ScanResult | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const response = await fetch('/api/weekend-getaways', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ origin, weekend: Number(weekend) }),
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

  return (
    <>
      <form onSubmit={submit} className="weekend-form">
        <label>
          <span>From</span>
          <select value={origin} onChange={(event) => setOrigin(event.target.value)}>
            {origins.map((o) => (
              <option key={o.code} value={o.code}>{o.label}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Weekend</span>
          <select value={weekend} onChange={(event) => setWeekend(event.target.value)}>
            {weekends.map((w) => (
              <option key={w.value} value={w.value}>{w.label}</option>
            ))}
          </select>
        </label>
        <button className="button button-primary" type="submit" disabled={loading}>
          {loading ? 'Scanning weekends…' : 'Find weekend trips'}
        </button>
      </form>

      {error && <p className="weekend-error">{error}</p>}
      {loading && <p className="weekend-note">Scanning Friday-to-Sunday fares across every route we track from {origin} — this takes about a minute.</p>}

      {result && !loading && (
        <div className="weekend-results">
          <h2>
            {result.unavailable
              ? `Couldn't check fares right now`
              : result.results.length
                ? `Cheapest weekends from ${result.origin} · ${dayLabel(result.friday)} – ${dayLabel(result.sunday)}`
                : `Nothing found for ${dayLabel(result.friday)} – ${dayLabel(result.sunday)}`}
          </h2>
          {result.results.length ? (
            <>
              <p className="weekend-note">
                Friday-to-Sunday round trips, economy, cheapest fare per destination from live checks. Prices move — set a watch on a trip you like.
              </p>
              <div className="weekend-grid">
                {result.results.map((r) => (
                  <article className="weekend-card" key={r.destination}>
                    <CardThumb code={r.destination} caption={getCityPhoto(r.destination) ? `${getCityPhoto(r.destination)!.city} (${r.destination})` : null} />
                    <div className="weekend-card-body">
                    <div className="weekend-card-top">
                      <strong>{r.destination}</strong>
                      <span className="weekend-price">${Math.round(r.price).toLocaleString()}</span>
                    </div>
                    <small>
                      {dayLabel(r.offer.departureDate)} → {dayLabel(r.offer.returnDate)}
                      {' · '}{r.offer.stops === 0 ? 'Nonstop' : `${r.offer.stops} stop${r.offer.stops === 1 ? '' : 's'}`}
                    </small>
                    <DestinationWeather code={r.destination} />
                    <a className="text-link" href={watchHref(result.origin, r.destination, r.price)}>Watch this fare</a>
                    </div>
                  </article>
                ))}
              </div>
              <PhotoCreditLine codes={result.results.map((r) => r.destination)} />
            </>
          ) : (
            <p className="weekend-note">{result.message ?? 'No fares could be loaded right now. Try again in a moment.'}</p>
          )}
        </div>
      )}
    </>
  );
}
