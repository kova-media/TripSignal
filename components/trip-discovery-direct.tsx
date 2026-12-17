'use client';

import { MouseEvent, ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import TripDiscovery from '@/components/trip-discovery';
import DestinationChooser from '@/components/destination-chooser';
import FarePreview from '@/components/fare-preview';
import PasteFlightsLink from '@/components/paste-flights-link';
import styles from './trip-discovery-direct.module.css';
import { specificDatesError } from '@/components/date-mode-toggle';
import { GUIDANCE_MIN_OBSERVATIONS, targetRead, type FareGuidance } from '@/lib/fare-guidance-shared';

type FirstCheck = { live: 'running' | 'after-verification'; guidance: FareGuidance | null; target: number; frequency: string };
const money = (value: number) => `$${Math.round(value).toLocaleString()}`;
const shortDate = (value: string | null) => { if (!value) return ''; const d = new Date(value); return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); };

function FirstCheckCard({ check }: { check: FirstCheck }) {
  const g = check.guidance;
  const cadence = check.frequency === 'Daily' ? 'every day' : check.frequency === 'Monthly' ? 'once a month' : 'once a week';
  return (
    <span className={styles.firstCheck}>
      {g?.available && g.lowest != null ? (
        <span>Cheapest we've observed on this route: <strong>{money(g.lowest)}</strong>{g.lowestAt ? ` on ${shortDate(g.lowestAt)}` : ''}{g.observations >= GUIDANCE_MIN_OBSERVATIONS && g.median != null ? <>, typically around {money(g.median)} across {g.observations} checks</> : <> ({g.observations} {g.observations === 1 ? 'sighting' : 'sightings'} so far)</>}. </span>
      ) : (
        <span>We haven't observed this route yet, so your watch starts the history. </span>
      )}
      {g && targetRead(g, check.target) ? <span>{targetRead(g, check.target)} </span> : null}
      <span>{check.live === 'running'
        ? `Your first live check is running now — if a fare's already under ${money(check.target)}, the email follows in a few minutes. After that we check ${cadence}.`
        : `Once you click the sign-in link, the first check runs within a day, then ${cadence}.`}</span>
    </span>
  );
}

type DiscoveryDirectProps = { children?: ReactNode; accountEmail?: string | null };
type TripType = 'round-trip' | 'one-way';

function valueOf(root: HTMLElement, id: string) { const element = root.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`); return element?.value.trim() ?? ''; }
function selectedCabin(root: HTMLElement) { const active = root.querySelector<HTMLButtonElement>('.discovery-cabin-options button.active'); return active?.textContent?.trim() ?? 'Premium economy'; }
function airportCode(inputValue: string) {
  const trimmed = inputValue.trim();
  // Accept a bare three-letter code typed on its own ("BNA") as well as
  // the "City (BNA)" form a dropdown selection produces.
  if (/^[A-Za-z]{3}$/.test(trimmed)) return trimmed.toUpperCase();
  const match = trimmed.match(/\(([A-Za-z]{3})\)$/);
  return match?.[1]?.toUpperCase() ?? '';
}
function cabinParam(cabin: string) { if (cabin === 'Premium economy') return 'premium_economy'; if (cabin === 'First class') return 'first'; return cabin.toLowerCase(); }

export default function TripDiscoveryDirect({ children, accountEmail }: DiscoveryDirectProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [firstCheck, setFirstCheck] = useState<FirstCheck | null>(null);
  const [error, setError] = useState('');
  const [tripType, setTripType] = useState<TripType>('round-trip');
  const [controlsHost, setControlsHost] = useState<HTMLElement | null>(null);

  // Prefill the flight type from a deal link (?trip=one-way).
  useEffect(() => {
    const trip = new URLSearchParams(window.location.search).get('trip');
    if (trip === 'one-way' || trip === 'round-trip') setTripType(trip);
  }, []);

  // Prefill the destination field from a deal link (?destination=ORD).
  // On this page the destination input belongs to DestinationChooser, not
  // TripDiscovery, so the URL prefill has to set it directly — TripDiscovery
  // state alone leaves the field empty and the fare preview never appears.
  useEffect(() => {
    const code = (new URLSearchParams(window.location.search).get('destination') ?? '').toUpperCase();
    if (!/^[A-Z]{3}$/.test(code)) return;
    const fill = () => {
      const input = document.querySelector<HTMLInputElement>('#airport-destination');
      if (!input) return;
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      setter?.call(input, code);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    };
    const firstFrame = requestAnimationFrame(fill);
    const timer = window.setTimeout(fill, 100);
    return () => { cancelAnimationFrame(firstFrame); window.clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (!accountEmail) return;
    const syncAccountEmail = () => {
      const input = document.querySelector<HTMLInputElement>('#discovery-email');
      const button = document.querySelector<HTMLButtonElement>('.discovery-cta');
      if (!input) return;
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      setter?.call(input, accountEmail);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      if (button) button.disabled = false;
    };
    const firstFrame = requestAnimationFrame(syncAccountEmail);
    const timer = window.setTimeout(syncAccountEmail, 100);
    return () => { cancelAnimationFrame(firstFrame); window.clearTimeout(timer); };
  }, [accountEmail]);

  useEffect(() => {
    const findControls = () => {
      const host = document.querySelector<HTMLElement>('[data-trip-discovery-direct] .discovery-advanced-fields');
      if (host) setControlsHost(host);
    };
    const firstFrame = requestAnimationFrame(findControls);
    const timer = window.setTimeout(findControls, 50);
    return () => { cancelAnimationFrame(firstFrame); window.clearTimeout(timer); };
  }, []);

  async function handleClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement | null;
    const button = target?.closest<HTMLButtonElement>('button.discovery-cta');
    if (!button) return;
    event.preventDefault(); event.stopPropagation();
    if (submitting) return;
    const root = event.currentTarget;
    const origin = airportCode(valueOf(root, 'airport-from'));
    const destinationInput = valueOf(root, 'airport-destination');
    const destination = airportCode(destinationInput) || airportCode(valueOf(root, 'airport-to'));
    // The travel window toggle renders either the flexible dropdown or
    // the specific date pickers, never both, so which fields exist in
    // the DOM is the mode.
    const specific = Boolean(root.querySelector('#discovery-date'));
    const specificDate = valueOf(root, 'discovery-date');
    const returnDate = valueOf(root, 'discovery-return-date');
    const dateRange = specific ? 'Custom dates' : valueOf(root, 'discovery-window');
    if (specific) { const problem = specificDatesError(specificDate, returnDate, tripType); if (problem) { setError(problem); root.querySelector<HTMLInputElement>(problem.includes('return') ? '#discovery-return-date' : '#discovery-date')?.focus(); return; } }
    const email = accountEmail ?? valueOf(root, 'discovery-email');
    if (!(Number(valueOf(root, 'discovery-budget')) > 0)) { setError('Set a target price first — the fare you would actually book.'); root.querySelector<HTMLInputElement>('#discovery-budget')?.focus(); return; }
    const cabin = selectedCabin(root);
    const payload = { origin, destinationMode: 'airport', destination, tripType, maxPrice: Number(valueOf(root, 'discovery-budget')), airlineMode: valueOf(root, 'discovery-airline'), maxStops: valueOf(root, 'discovery-stops'), tripLength: valueOf(root, 'discovery-trip-length') || '1–3 weeks', dateRange, ...(specific ? { dateStart: specificDate, dateEnd: tripType === 'one-way' ? specificDate : returnDate } : {}), frequency: valueOf(root, 'discovery-frequency'), cabin: cabinParam(cabin), passengers: Number(valueOf(root, 'discovery-passengers')), email };
    setSubmitting(true); setSuccess(''); setFirstCheck(null); setError('');
    try {
      const response = await fetch('/api/alerts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not create alert.');
      // Surface the API warning (confirmation email or initial search
      // failed) instead of reporting plain success regardless.
      let message = data.pendingVerification
        ? 'Alert created. Check your email for your TripSignal sign-in link — your alert activates once you sign in.'
        : data.signInEmailSent ? 'Alert created. Check your email for your TripSignal sign-in link.' : 'Alert created. TripSignal is now watching this fare.';
      if (data.warning) message += ` Warning: ${data.warning}`;
      setSuccess(message);
      if (data.firstCheck) setFirstCheck(data.firstCheck as FirstCheck);
      router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : 'Could not create alert.'); }
    finally { setSubmitting(false); }
  }

  const tripTypeSelector = (
    <div className={styles.tripType} role="group" aria-label="Flight type">
      <span>Flight type</span>
      <div className={styles.tripTypeOptions}>
        <button type="button" data-flight-type="round-trip" className={tripType === 'round-trip' ? styles.tripTypeActive : ''} onClick={() => setTripType('round-trip')}>Round trip</button>
        <button type="button" data-flight-type="one-way" className={tripType === 'one-way' ? styles.tripTypeActive : ''} onClick={() => setTripType('one-way')}>One way</button>
      </div>
    </div>
  );

  return (
    <div className={`${styles.wrapper}${accountEmail ? ' account-bound' : ''}${tripType === 'one-way' ? ` ${styles.oneWay}` : ''}`} data-trip-discovery-direct onClickCapture={handleClick} aria-busy={submitting}>
      <PasteFlightsLink />
      <TripDiscovery hideDestinationSearch tripType={tripType} />
      {controlsHost && createPortal(<>{tripTypeSelector}</>, controlsHost)}
      <DestinationChooser />
      <FarePreview />
      {success && <p className={`${styles.message} ${styles.successCard} discovery-direct-success`} role="status">{success}{firstCheck && <FirstCheckCard check={firstCheck} />}</p>}
      {error && <p className={`${styles.message} ${styles.error} discovery-direct-error`} role="alert">{error}</p>}
      {submitting && <p className={`${styles.message} ${styles.status} discovery-direct-status`} role="status">Creating your alert…</p>}
      {children}
    </div>
  );
}
