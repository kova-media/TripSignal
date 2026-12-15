'use client';

import { useState } from 'react';
import styles from './advertise.module.css';

export type AdvertiseAirport = { code: string; city: string; sponsorCount: number; capacity: number; spotsLeft: number };

export default function AdvertiseForm({
  airports,
  initialAirport,
}: {
  airports: AdvertiseAirport[];
  initialAirport: string;
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const [airportCode, setAirportCode] = useState(initialAirport);
  const [airportQuery, setAirportQuery] = useState('');
  const aq = airportQuery.trim().toLowerCase();
  const selected = airports.find((a) => a.code === airportCode);
  const shownAirports = airports.filter(
    (a) => !aq || a.code === airportCode || a.city.toLowerCase().includes(aq) || a.code.toLowerCase().includes(aq),
  );

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    setError('');
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/advertise', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          businessName: data.get('businessName'),
          airportCode: data.get('airportCode'),
          category: data.get('category'),
          contactName: data.get('contactName'),
          contactEmail: data.get('contactEmail'),
          message: data.get('message'),
          website: data.get('website'),
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'Something went wrong. Try again.');
      setStatus('done');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong. Try again.');
    }
  }

  if (status === 'done') {
    return (
      <div className={styles.success} role="status">
        <strong>Inquiry sent.</strong>
        <p>{selected && selected.spotsLeft === 0
          ? 'Your airport is full right now, so this puts you on the waitlist. We will reply when a spot opens.'
          : 'We will reply to your email with next steps. Your position at your airport is set by signup order, so replying promptly keeps you in front.'}</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label>
        Business name
        <input name="businessName" required maxLength={120} placeholder="e.g. Boulevard Brewing Co. Taproom" />
      </label>
      <label>
        Airport
        <input
          type="search"
          value={airportQuery}
          onChange={(e) => setAirportQuery(e.target.value)}
          placeholder="Search by city or code"
          aria-label="Search airports"
        />
        <select name="airportCode" required value={airportCode} onChange={(e) => setAirportCode(e.target.value)}>
          <option value="" disabled>Pick your airport</option>
          {shownAirports.map((airport) => (
            <option key={airport.code} value={airport.code}>
              {airport.city} ({airport.code}) — {airport.spotsLeft > 0 ? `${airport.sponsorCount}/${airport.capacity} sponsors, ${airport.spotsLeft} spot${airport.spotsLeft === 1 ? '' : 's'} left` : 'FULL, waitlist'}
            </option>
          ))}
        </select>
      </label>
      {airportCode ? (
        <p className={styles.preview}>
          <a href={`/layovers/${airportCode}`} target="_blank" rel="noopener noreferrer">
            Preview your airport page →
          </a>
        </p>
      ) : null}
      <label>
        Category
        <select name="category" required defaultValue="">
          <option value="" disabled>Pick a category</option>
          <option value="restaurant">Restaurant</option>
          <option value="lounge">Lounge</option>
          <option value="bar">Bar</option>
          <option value="shop">Shop</option>
          <option value="service">Service</option>
        </select>
      </label>
      <label>
        Your name
        <input name="contactName" required maxLength={100} autoComplete="name" />
      </label>
      <label>
        Contact email
        <input name="contactEmail" type="email" required maxLength={254} autoComplete="email" />
      </label>
      <label>
        Anything we should know? (terminal, hours, offer you want to run)
        <textarea name="message" required rows={4} maxLength={2000} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" className={styles.honeypot} aria-hidden="true" />
      {status === 'error' ? <p className={styles.error} role="alert">{error}</p> : null}
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Claim your placement'}
      </button>
      <p className={styles.fine}>{selected && selected.spotsLeft === 0 ? 'This airport is full. Sending this joins the waitlist, no payment.' : 'No payment now. We reply by email and agree the listing. $49/month.'}</p>
    </form>
  );
}
