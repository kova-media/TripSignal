'use client';

import { useEffect, useRef, useState } from 'react';

// Origami paper plane, nose pointing right. Folded-paper facets with
// shaded undersides and fold lines — deliberately not the brand mark.
function PaperPlane({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 120 90" fill="none" aria-hidden="true">
      <polygon points="118,45 6,10 34,45" fill="#ffffff" />
      <polygon points="118,45 34,45 48,58" fill="#dbeafe" />
      <polygon points="118,45 48,58 22,82" fill="#93b4e6" />
      <polygon points="34,45 48,58 22,82" fill="#6f93cf" />
      <path d="M118 45 34 45M118 45 48 58M34 45 22 82" stroke="rgba(30,60,110,.28)" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M118 45 6 10 34 45 22 82 48 58Z" stroke="rgba(30,60,110,.42)" strokeWidth="1.8" strokeLinejoin="round" fill="none" />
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
  const flightRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = flightRef.current;
    if (!flight || !el) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const travel = Math.min(vw * 0.62, 760);
    const rise = Math.min(vh * 0.42, 380);
    // One gentle cubic Bezier: lift, shallow crest, then away. Rotation is
    // sampled from the curve tangent at every step, so the nose never snaps.
    const p0 = { x: 0, y: 0 };
    const p1 = { x: travel * 0.28, y: -rise * 0.72 };
    const p2 = { x: travel * 0.68, y: -rise * 1.04 };
    const p3 = { x: travel, y: -rise * 0.88 };
    const frames: Keyframe[] = [];
    const steps = 72;
    for (let i = 0; i <= steps; i++) {
      const raw = i / steps;
      const t = raw * raw * (3 - 2 * raw); // smoothstep pacing
      const mt = 1 - t;
      const x = mt ** 3 * p0.x + 3 * mt ** 2 * t * p1.x + 3 * mt * t ** 2 * p2.x + t ** 3 * p3.x;
      const y = mt ** 3 * p0.y + 3 * mt ** 2 * t * p1.y + 3 * mt * t ** 2 * p2.y + t ** 3 * p3.y;
      const dx = 3 * mt ** 2 * (p1.x - p0.x) + 6 * mt * t * (p2.x - p1.x) + 3 * t ** 2 * (p3.x - p2.x);
      const dy = 3 * mt ** 2 * (p1.y - p0.y) + 6 * mt * t * (p2.y - p1.y) + 3 * t ** 2 * (p3.y - p2.y);
      const tangent = Math.atan2(dy, dx) * 180 / Math.PI;
      const wobble = Math.sin(raw * Math.PI * 3) * 3.5 * Math.sin(raw * Math.PI);
      const scale = 0.82 + Math.sin(Math.min(raw * 1.15, 1) * Math.PI / 2) * 0.18;
      const opacity = raw < 0.08 ? raw / 0.08 : raw > 0.78 ? Math.max(0, (1 - raw) / 0.22) : 1;
      frames.push({
        transform: `translate3d(${x}px, ${y + Math.sin(raw * Math.PI * 3) * 4 * Math.sin(raw * Math.PI)}px, 0) rotate(${tangent + wobble}deg) scale(${scale})`,
        opacity,
        offset: raw,
      });
    }
    const animation = el.animate(frames, { duration: 1900, easing: 'linear', fill: 'forwards' });
    return () => animation.cancel();
  }, [flight]);

  function launchPlane() {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = btnRef.current?.getBoundingClientRect();
    setFlight({ x: r ? r.left : window.innerWidth / 2, y: r ? r.top : window.innerHeight / 2, key: Date.now() });
    window.setTimeout(() => setFlight(null), 1950);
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
          ref={flightRef}
          className="egg-paper-flight"
          style={{ left: `${flight.x}px`, top: `${flight.y - 60}px` }}
          aria-hidden="true"
        >
          <PaperPlane size={80} />
        </span>
      )}
    </>
  );
}
