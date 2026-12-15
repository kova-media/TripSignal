'use client';

import { useRef, useState } from 'react';

// Origami paper plane, nose pointing right. Folded-paper facets with
// shaded undersides and fold lines — deliberately not the brand mark.
function PaperPlane({ size = 104 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 120 90" fill="none" aria-hidden="true">
      {/* top wing */}
      <polygon points="116,8 4,46 50,56" fill="#ffffff" />
      {/* inner fold */}
      <polygon points="116,8 50,56 62,62" fill="#cfe2ff" />
      {/* lower wing */}
      <polygon points="116,8 62,62 42,86" fill="#9db9e8" />
      {/* keel */}
      <polygon points="50,56 62,62 42,86" fill="#6f93cf" />
      {/* fold lines */}
      <path d="M116 8 50 56M116 8 62 62M50 56 42 86M4 46 50 56" stroke="rgba(30,60,110,.4)" strokeWidth="1.6" strokeLinejoin="round" />
      {/* outline */}
      <path d="M116 8 4 46 50 56 42 86 62 62Z" stroke="rgba(30,60,110,.55)" strokeWidth="2" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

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
    window.setTimeout(() => setFlight(null), 2050);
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
          <span className="egg-paper-trail" aria-hidden="true" />
          <PaperPlane size={104} />
        </span>
      )}
    </>
  );
}
