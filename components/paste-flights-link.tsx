'use client';

import { useState } from 'react';
import { parseGoogleFlightsLink, type ParsedFlightLink } from '@/lib/google-flights-link';
import styles from './paste-flights-link.module.css';

// Paste a Google Flights link (Dec 17, 2026). People do their searching
// on Google; this reads the trip out of the address itself — no fetching
// Google, no search credits — and hands it to the watch form through the
// same URL prefill deal links use. Collapsed by default so the four-field
// form stays four fields.

// Metro codes aren't airports, and guessing one would watch a narrower
// trip than the person asked for.
const METROS: Record<string, string> = {
  NYC: 'New York (JFK, EWR or LGA)', CHI: 'Chicago (ORD or MDW)', WAS: 'Washington (DCA, IAD or BWI)',
  LON: 'London', PAR: 'Paris', TYO: 'Tokyo', YTO: 'Toronto', QSF: 'the Bay Area', QLA: 'Los Angeles',
};

type Trip = { origin: string; destination: string; departDate: string | null; returnDate: string | null; tripType: 'one-way' | 'round-trip'; cabin: string | null; passengers: number | null; price: number | null; priceNote: string | null; warnings: string[] };

export default function PasteFlightsLink() {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [trip, setTrip] = useState<Trip | null>(null);

  function read() {
    setError(''); setTrip(null);
    const result: ParsedFlightLink = parseGoogleFlightsLink(value);
    const today = new Date().toISOString().slice(0, 10);
    if (!result.ok) {
      // Multi-city and dateless links still hold a first leg worth watching.
      const leg = result.legs?.[0];
      if ((result.reason === 'multi-city' || result.reason === 'no-dates') && leg?.origin && leg?.destination) {
        setError(`${result.message} We can watch the first part, ${leg.origin} → ${leg.destination}, if that helps.`);
        setTrip({ origin: leg.origin, destination: leg.destination, departDate: leg.date && leg.date >= today ? leg.date : null, returnDate: null, tripType: leg.date ? 'one-way' : 'round-trip', cabin: null, passengers: null, price: null, priceNote: null, warnings: [] });
        return;
      }
      setError(result.message);
      return;
    }
    const metro = [result.origin, result.destination].find((code) => METROS[code]);
    if (metro) {
      setError(`That link searches all of ${METROS[metro]} rather than one airport. Pick the airport you'd actually use in the form below — guessing would watch a narrower trip than you asked for.`);
      return;
    }
    const warnings = [...result.warnings];
    let departDate: string | null = result.departDate;
    let returnDate: string | null = result.returnDate;
    if (departDate < today) {
      warnings.push('Those dates have already passed, so the form will start flexible. The route still carries over.');
      departDate = null; returnDate = null;
    }
    let price: number | null = null;
    let priceNote: string | null = null;
    if (result.price && result.price.currency === 'USD') {
      // They pasted it because that fare wasn't good enough yet.
      price = Math.max(5, Math.round((result.price.amount * 0.9) / 5) * 5);
      priceNote = `Google showed $${Math.round(result.price.amount).toLocaleString()} when that link was made, so the target starts at $${price.toLocaleString()}. Change it to whatever you'd actually book.`;
    } else if (result.price) {
      warnings.push(`That link's price is in ${result.price.currency}, and TripSignal watches in dollars, so set the target yourself.`);
    } else {
      priceNote = "Search links don't carry a price — Google keeps the answer out of the address — so the target is yours to set. The form will show what we've seen on the route.";
    }
    setTrip({
      origin: result.origin, destination: result.destination, departDate, returnDate,
      tripType: departDate ? result.tripType : 'round-trip',
      cabin: result.cabin === 'premium-economy' ? 'premium_economy' : result.cabin,
      passengers: result.passengers?.total ?? null,
      price, priceNote, warnings,
    });
  }

  function fill() {
    if (!trip) return;
    const params = new URLSearchParams({ origin: trip.origin, destination: trip.destination, trip: trip.tripType });
    if (trip.departDate) params.set('dateStart', trip.departDate);
    if (trip.departDate && trip.returnDate) params.set('dateEnd', trip.returnDate);
    if (trip.price) params.set('price', String(trip.price));
    if (trip.cabin) params.set('cabin', trip.cabin);
    if (trip.passengers && trip.passengers > 1) params.set('passengers', String(Math.min(9, trip.passengers)));
    window.location.href = `/alerts?${params.toString()}`;
  }

  return (
    <details className={styles.paste}>
      <summary><span>Already searching on Google Flights? <small>paste the link instead</small></span></summary>
      <div className={styles.body}>
        <p>Copy the address from your Google Flights search or booking page. We&rsquo;ll read the route and dates out of it and fill the form — nothing gets searched, and we don&rsquo;t fetch Google.</p>
        <div className={styles.row}>
          <input type="url" inputMode="url" value={value} onChange={(event) => setValue(event.target.value)} placeholder="https://www.google.com/travel/flights/search?tfs=…" aria-label="Google Flights link" onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); read(); } }} />
          <button type="button" onClick={read} disabled={!value.trim()}>Read the link</button>
        </div>
        {error && <p className={styles.error} role="alert">{error}</p>}
        {trip && (
          <div className={styles.result} role="status">
            <p><strong>{trip.origin} → {trip.destination}</strong>{trip.departDate ? ` · ${trip.departDate}${trip.returnDate ? ` to ${trip.returnDate}` : ' · one way'}` : ' · flexible dates'}{trip.passengers && trip.passengers > 1 ? ` · ${trip.passengers} passengers` : ''}</p>
            {trip.priceNote && <p>{trip.priceNote}</p>}
            {trip.warnings.map((warning) => <p key={warning} className={styles.warning}>{warning}</p>)}
            <button type="button" className={styles.fill} onClick={fill}>Fill the form with this trip</button>
          </div>
        )}
      </div>
    </details>
  );
}
