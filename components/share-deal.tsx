'use client';

import { useRef, useState } from 'react';
import { PlaneMark } from './easter-eggs';

// Share a deal card. Uses the native share sheet where the browser has
// one (phones), otherwise copies the deal text + link to the clipboard.
// The paper-plane flight fires on click itself, before either path, so
// it shows even when the share sheet opens or the clipboard is blocked.
export default function ShareDeal({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const [flight, setFlight] = useState<{ x: number; y: number; key: number } | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  function launchPlane() {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = btnRef.current?.getBoundingClientRect();
    setFlight({ x: r ? r.left : window.innerWidth / 2, y: r ? r.top : window.innerHeight / 2, key: Date.now() });
    window.setTimeout(() => setFlight(null), 1600);
  }

  async function share() {
    launchPlane();
    const url = 'https://tripsignal.travel/deals';
    const fullText = `${text} — found by TripSignal`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: 'TripSignal fare drop', text: fullText, url });
        return;
      } catch {
        return; // User closed the share sheet; plane already flew.
      }
    }
    try {
      await navigator.clipboard.writeText(`${fullText} ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable; the plane still flew as click feedback.
    }
  }

  return (
    <>
      <button ref={btnRef} type="button" className="text-link deal-share" onClick={share}>
        {copied ? 'Copied' : 'Share'}
      </button>
      {flight && (
        <span
          key={flight.key}
          className="egg-paper-flight"
          style={{ left: `${flight.x}px`, top: `${flight.y - 60}px` }}
          aria-hidden="true"
        >
          <span style={{ display: 'block', transform: 'rotate(90deg)' }}>
            <PlaneMark size={110} />
          </span>
        </span>
      )}
    </>
  );
}
