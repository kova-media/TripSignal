'use client';

import { useState } from 'react';
import styles from './advertise.module.css';

export type AdvertiseAirport = { code: string; city: string; sponsorCount: number };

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
        <p>We will reply to your email with next steps. Your position at your airport is set
        by signup order, so replying promptly keeps you in front.</p>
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
        <select name="airportCode" required value={airportCode} onChange={(e) => setAirportCode(e.target.value)}>
          <option value="" disabled>Pick your airport</option>
          {airports.map((airport) => (
            <option key={airport.code} value={airport.code}>
              {airport.city} ({airport.code}){airport.sponsorCount > 0 ? ` — ${airport.sponsorCount} sponsor${airport.sponsorCount === 1 ? '' : 's'} so far` : ' — no sponsors yet'}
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
        <select name="category" required defaultValue="restaurant">
          <option value="restaurant">Restaurant</option>
          <option value="lounge">Lounge</option>
          <option value="bar">Bar</option>
          <option value="shop">Shop</option>
          <option value="service">Service</option>
        </select>
      </label>
      <label>
        Your name
        <input name="contactName" maxLength={100} autoComplete="name" />
      </label>
      <label>
        Contact email
        <input name="contactEmail" type="email" required maxLength={254} autoComplete="email" />
      </label>
      <label>
        Anything we should know? (terminal, hours, offer you want to run)
        <textarea name="message" rows={4} maxLength={2000} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" className={styles.honeypot} aria-hidden="true" />
      {status === 'error' ? <p className={styles.error} role="alert">{error}</p> : null}
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Claim your placement'}
      </button>
      <p className={styles.fine}>No payment now. We reply by email, agree the listing, and your first month is free.</p>
    </form>
  );
}
