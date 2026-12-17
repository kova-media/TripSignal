'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { GUIDANCE_MIN_OBSERVATIONS, targetRead, type FareGuidance } from '@/lib/fare-guidance-shared';
import styles from './fare-preview.module.css';

// Target-price guidance, right under the target field (Dec 17, 2026).
// Replaces the big fare-history card that sat above the button: one or
// two plain lines from fares we've actually observed, plus a live read
// on the number being typed. History only — the API no longer runs a
// live search for routes with no data.

function read(root: HTMLElement, id: string) {
  return root.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`)?.value.trim() ?? '';
}

function airportCode(value: string) {
  const trimmed = value.trim();
  if (/^[A-Za-z]{3}$/.test(trimmed)) return trimmed.toUpperCase();
  return trimmed.match(/\(([A-Za-z]{3})\)$/)?.[1]?.toUpperCase() ?? '';
}

function cabin(root: HTMLElement) {
  const active = root.querySelector<HTMLButtonElement>('.discovery-cabin-options button.active');
  const value = active?.textContent?.trim() ?? 'Economy';
  if (value === 'Premium economy') return 'premium_economy';
  if (value === 'First class') return 'first';
  return value.toLowerCase();
}

const money = (value: number) => `$${Math.round(value).toLocaleString()}`;
const shortDate = (value: string | null) => {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};

export default function FarePreview() {
  const [guidance, setGuidance] = useState<FareGuidance | null>(null);
  const [route, setRoute] = useState('');
  const [target, setTarget] = useState(0);
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-trip-discovery-direct]');
    const field = root?.querySelector<HTMLInputElement>('#discovery-budget')?.closest('.discovery-field');
    if (!root || !field) return;
    const existing = root.querySelector<HTMLElement>('.fare-guidance-host');
    if (existing) { setHost(existing); return; }
    const element = document.createElement('div');
    element.className = 'fare-guidance-host';
    field.appendChild(element);
    setHost(element);
    return () => element.remove();
  }, []);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-trip-discovery-direct]');
    if (!root) return;
    let timer = 0;
    let controller: AbortController | null = null;
    let lastKey = '';

    const update = () => {
      // The typing hint is instant: it only needs the number.
      setTarget(Number(read(root, 'discovery-budget')) || 0);
      window.clearTimeout(timer);
      timer = window.setTimeout(async () => {
        const origin = airportCode(read(root, 'airport-from'));
        const countryCode = read(root, 'discovery-country-code').toUpperCase();
        const destinationMode = countryCode ? 'country' : 'airport';
        const destination = destinationMode === 'country' ? countryCode : airportCode(read(root, 'airport-destination')) || airportCode(read(root, 'airport-to'));
        if (!origin || !destination) { setGuidance(null); setRoute(''); lastKey = ''; return; }
        const oneWay = root.querySelector('[data-flight-type="one-way"]')?.className.includes('Active') ?? false;
        const params = new URLSearchParams({
          origin, destination, destinationMode,
          tripType: oneWay ? 'one-way' : 'round-trip',
          cabin: cabin(root),
        });
        const key = params.toString();
        if (key === lastKey) return;
        lastKey = key;
        setRoute(`${origin} → ${destination}`);
        controller?.abort();
        controller = new AbortController();
        try {
          const response = await fetch(`/api/fare-preview?${key}`, { signal: controller.signal, cache: 'no-store' });
          const data = (await response.json()) as FareGuidance;
          if (!controller.signal.aborted) setGuidance(data);
        } catch {
          if (!controller.signal.aborted) setGuidance(null);
        }
      }, 350);
    };

    root.addEventListener('input', update);
    root.addEventListener('change', update);
    root.addEventListener('click', update);
    update();
    return () => {
      window.clearTimeout(timer);
      controller?.abort();
      root.removeEventListener('input', update);
      root.removeEventListener('change', update);
      root.removeEventListener('click', update);
    };
  }, []);

  if (!host || !route) return null;

  let body: React.ReactNode = null;
  if (guidance?.available && guidance.observations >= GUIDANCE_MIN_OBSERVATIONS && guidance.median != null) {
    const read_ = targetRead(guidance, target);
    body = (
      <>
        <p>
          We&rsquo;ve seen <strong>{route}</strong> {guidance.observations} times in the last {guidance.windowDays} days.
          Usually <strong>{money(guidance.typicalLow!)}–{money(guidance.typicalHigh!)}</strong>, low of {money(guidance.lowest!)}
          {guidance.lowestAt ? ` on ${shortDate(guidance.lowestAt)}` : ''}.
          {guidance.dealUnder ? <> Under <strong>{money(guidance.dealUnder)}</strong> is a real deal.</> : null}
        </p>
        {read_ && <p className={styles.hint}>{read_}</p>}
        {guidance.matchLevel === 'route' && <p className={styles.thin}>That&rsquo;s the whole route, across cabins and trip types, because your exact settings don&rsquo;t have enough history yet.</p>}
      </>
    );
  } else if (guidance?.available) {
    body = (
      <p>
        We&rsquo;ve only seen <strong>{route}</strong> {guidance.observations} {guidance.observations === 1 ? 'time' : 'times'} lately
        {' '}({guidance.prices.map(money).join(', ')}), too thin to call a typical fare. Your watch builds the history from here.
      </p>
    );
  } else if (guidance) {
    body = <p>We haven&rsquo;t observed <strong>{route}</strong> yet, so there&rsquo;s no honest benchmark to show. Set the fare you&rsquo;d actually book.</p>;
  }

  if (!body) return null;
  return createPortal(<div className={styles.guidance} aria-live="polite">{body}</div>, host);
}
