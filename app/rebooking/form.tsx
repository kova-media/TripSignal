'use client';

import { FormEvent, useState } from 'react';
import AirportInput from '@/components/airport-input';

type FoundFlight = {
  flightNumber: string;
  airlineName: string | null;
  origin: { code: string; city: string; name: string };
  destination: { code: string; city: string; name: string };
};

function prettyDate(iso: string) {
  if (!iso) return '';
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

export default function RebookingForm() {
  const [mode, setMode] = useState<'flight' | 'manual'>('flight');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const [flightNumber, setFlightNumber] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [lookupState, setLookupState] = useState<'idle' | 'looking' | 'found' | 'missed'>('idle');
  const [found, setFound] = useState<FoundFlight | null>(null);
  const [lookupMessage, setLookupMessage] = useState('');

  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');

  async function handleLookup() {
    if (!flightNumber.trim()) {
      setLookupState('missed');
      setLookupMessage('Enter your flight number, like AA100.');
      return;
    }
    if (!departureDate) {
      setLookupState('missed');
      setLookupMessage('Pick your departure date too.');
      return;
    }
    setLookupState('looking');
    setLookupMessage('');
    setFound(null);
    try {
      const response = await fetch(`/api/flight-lookup?flight=${encodeURIComponent(flightNumber.trim())}`);
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.flight) {
        setLookupState('missed');
        setLookupMessage(result.error || 'We could not find that flight. Enter the route manually instead.');
        return;
      }
      setFound(result.flight as FoundFlight);
      setOrigin(result.flight.origin.code);
      setDestination(result.flight.destination.code);
      setLookupState('found');
    } catch {
      setLookupState('missed');
      setLookupMessage('Lookup failed. Enter the route manually instead.');
    }
  }

  function switchToManual() {
    setMode('manual');
    setLookupMessage('');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === 'flight' && !found) {
      setStatus('error');
      setMessage('Find your flight first, or switch to entering the route manually.');
      return;
    }
    setStatus('sending');
    setMessage('');

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch('/api/rebooking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origin,
          destination,
          departureDate,
          returnDate: String(data.get('returnDate') ?? ''),
          cabin: String(data.get('cabin') ?? 'economy'),
          pricePaid: Number(data.get('pricePaid') ?? 0),
          email: String(data.get('email') ?? ''),
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Unable to create your rebooking watch.');

      form.reset();
      setFound(null);
      setLookupState('idle');
      setFlightNumber('');
      setDepartureDate('');
      setOrigin('');
      setDestination('');
      setStatus('success');
      setMessage(
        result.pendingVerification
          ? 'Almost done — check your email and click the sign-in link to activate your rebooking watch.'
          : `Your rebooking watch is active. We check your flight ${result.checkFrequency === 'daily' ? 'once a day' : 'once a week'} and email you if the fare drops at least $25 below what you paid.${result.checkFrequency === 'daily' ? '' : ' Daily checks come with Pro.'}`,
      );
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Unable to create your rebooking watch. Please try again.');
    }
  }

  return (
    <form className="contact-form rebooking-form" onSubmit={handleSubmit}>
      <div className="rebooking-mode" role="tablist" aria-label="How to enter your flight">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'flight'}
          className={mode === 'flight' ? 'rebooking-mode-btn is-active' : 'rebooking-mode-btn'}
          onClick={() => setMode('flight')}
        >
          Flight number
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'manual'}
          className={mode === 'manual' ? 'rebooking-mode-btn is-active' : 'rebooking-mode-btn'}
          onClick={switchToManual}
        >
          Enter route manually
        </button>
      </div>

      {mode === 'flight' ? (
        <>
          <div className="contact-field-row">
            <label>
              Flight number
              <input
                value={flightNumber}
                onChange={(event) => {
                  setFlightNumber(event.target.value.toUpperCase());
                  setFound(null);
                  setLookupState('idle');
                }}
                placeholder="AA100"
                autoComplete="off"
                maxLength={10}
              />
            </label>
            <label>
              Departure date
              <input
                type="date"
                value={departureDate}
                onChange={(event) => setDepartureDate(event.target.value)}
                required
              />
            </label>
          </div>

          <div className="rebooking-lookup-row">
            <button type="button" className="rebooking-lookup-btn" onClick={handleLookup} disabled={lookupState === 'looking'}>
              {lookupState === 'looking' ? 'Finding…' : 'Find my flight'}
            </button>
            {lookupMessage && <p className="contact-status contact-error">{lookupMessage}</p>}
          </div>

          {found && (
            <div className="rebooking-confirm" role="status">
              <p className="rebooking-confirm-flight">
                {found.airlineName ? `${found.airlineName} ` : ''}{found.flightNumber}
                {departureDate ? ` · ${prettyDate(departureDate)}` : ''}
              </p>
              <p className="rebooking-confirm-route">
                {found.origin.city} ({found.origin.code}) → {found.destination.city} ({found.destination.code})
              </p>
              <p className="rebooking-confirm-note">
                Is that your flight? Flight numbers sometimes change routes by season, so check it
                against your confirmation. Wrong route?{' '}
                <button type="button" className="rebooking-inline-link" onClick={switchToManual}>
                  Enter it manually
                </button>
              </p>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="contact-field-row">
            <label>
              Flying from
              <AirportInput value={origin} onChange={setOrigin} placeholder="Atlanta or ATL" required ariaLabel="Flying from" />
            </label>
            <label>
              Flying to
              <AirportInput value={destination} onChange={setDestination} placeholder="Las Vegas or LAS" required ariaLabel="Flying to" />
            </label>
          </div>
          <div className="contact-field-row">
            <label>
              Departure date
              <input
                type="date"
                value={departureDate}
                onChange={(event) => setDepartureDate(event.target.value)}
                required
              />
            </label>
            <span />
          </div>
        </>
      )}

      <div className="contact-field-row">
        <label>
          Return date (blank if one-way)
          <input name="returnDate" type="date" />
        </label>
        <label>
          Cabin
          <select name="cabin" defaultValue="economy">
            <option value="economy">Economy</option>
            <option value="premium_economy">Premium economy</option>
            <option value="business">Business</option>
            <option value="first">First class</option>
          </select>
        </label>
      </div>

      <div className="contact-field-row">
        <label>
          Price you paid (USD)
          <input name="pricePaid" type="number" min="1" step="0.01" placeholder="349" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
      </div>

      <p className="rebooking-field-note">
        We can&apos;t see your booking or what you paid, so this one number has to come from
        you. It&apos;s how we know whether a lower fare is actually a drop.
      </p>

      <div className="contact-submit-row rebooking-submit-row">
        <button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Creating…' : 'Watch my booked flight'}
        </button>
        {message && <p className={status === 'error' ? 'contact-status contact-error' : 'contact-status'}>{message}</p>}
      </div>
    </form>
  );
}
