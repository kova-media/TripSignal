'use client';

import { FormEvent, useState } from 'react';

export default function RebookingForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    setMessage('');

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch('/api/rebooking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origin: String(data.get('origin') ?? ''),
          destination: String(data.get('destination') ?? ''),
          departureDate: String(data.get('departureDate') ?? ''),
          returnDate: String(data.get('returnDate') ?? ''),
          cabin: String(data.get('cabin') ?? 'economy'),
          pricePaid: Number(data.get('pricePaid') ?? 0),
          email: String(data.get('email') ?? ''),
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Unable to create your rebooking watch.');

      form.reset();
      setStatus('success');
      setMessage(
        result.pendingVerification
          ? 'Almost done — check your email and click the sign-in link to activate your rebooking watch.'
          : 'Your rebooking watch is active. We check your flight once a day and email you if the fare drops at least $25 below what you paid.',
      );
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Unable to create your rebooking watch. Please try again.');
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-field-row">
        <label>
          Flying from (airport code)
          <input name="origin" type="text" autoComplete="off" maxLength={3} placeholder="MCI" required style={{ textTransform: 'uppercase' }} />
        </label>
        <label>
          Flying to (airport code)
          <input name="destination" type="text" autoComplete="off" maxLength={3} placeholder="LAS" required style={{ textTransform: 'uppercase' }} />
        </label>
      </div>

      <div className="contact-field-row">
        <label>
          Departure date
          <input name="departureDate" type="date" required />
        </label>
        <label>
          Return date (blank if one-way)
          <input name="returnDate" type="date" />
        </label>
      </div>

      <div className="contact-field-row">
        <label>
          Cabin
          <select name="cabin" defaultValue="economy">
            <option value="economy">Economy</option>
            <option value="premium_economy">Premium economy</option>
            <option value="business">Business</option>
            <option value="first">First class</option>
          </select>
        </label>
        <label>
          Price you paid (USD)
          <input name="pricePaid" type="number" min="1" step="0.01" placeholder="349" required />
        </label>
      </div>

      <label>
        Email
        <input name="email" type="email" autoComplete="email" maxLength={254} required />
      </label>

      <div className="contact-submit-row">
        <button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Creating…' : 'Watch my booked flight'}
        </button>
        {message && <p className={status === 'error' ? 'contact-status contact-error' : 'contact-status'}>{message}</p>}
      </div>
    </form>
  );
}
