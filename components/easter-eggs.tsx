'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { usePathname, useRouter } from 'next/navigation';

/**
 * Easter eggs (Dec 15, 2026). Lightweight DOM/CSS only, reduced-motion safe,
 * never active while typing in form fields.
 * April Fools switch: set NEXT_PUBLIC_APRIL_FOOLS=1 to show the joke banner.
 * OFF by default; do not enable outside April 1.
 */
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

function inField(e: KeyboardEvent) {
  const t = e.target as HTMLElement | null;
  return !!t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
}

export function PlaneMark({ size = 200 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#2f7bff" strokeWidth="5.5" strokeLinecap="round">
        <path d="M28 25C16 33 11 44 11 56" />
        <path d="M21 17C7 27 2 41 2 56" />
        <path d="M72 25C84 33 89 44 89 56" />
        <path d="M79 17C93 27 98 41 98 56" />
      </g>
      <path fill="#ffffff" d="M50 7c3.4 0 5.5 3 5.5 7.1v19.1l28.2 12.1c2.8 1.2 2.1 4.2-.8 4.2H55.5v19.1l9.2 9.4v5.1L50 77.8 35.3 84v-5.1l9.2-9.4V49.5H17.1c-2.9 0-3.6-3-.8-4.2l28.2-12.1V14.1C44.5 10 46.6 7 50 7Z" />
    </svg>
  );
}

type Pass = { id: number; left: number; width: number; delay: number; duration: number; sway: number; spin: number; route: string };
const PASS_ROUTES = ['MCI \u2192 LAS','MCI \u2192 PHX','MCI \u2192 DEN','MCI \u2192 ORD','MCI \u2192 BNA','MCI \u2192 MCO','MCI \u2192 SEA','MCI \u2192 LAX'];
function makePasses(): Pass[] {
  return Array.from({ length: 24 }, (_, i) => ({
    id: i,
    left: Math.random() * 92,
    width: 92 + Math.random() * 52,
    delay: Math.random() * 0.9,
    duration: 2.6 + Math.random() * 1.8,
    sway: 30 + Math.random() * 90,
    spin: (Math.random() * 2 - 1) * 160,
    route: PASS_ROUTES[Math.floor(Math.random() * PASS_ROUTES.length)],
  }));
}

export default function EasterEggs() {
  const pathname = usePathname();
  const router = useRouter();
  const [fly, setFly] = useState(false);
  const [secret, setSecret] = useState(false);
  const [confetti, setConfetti] = useState<Pass[]>([]);
  const [toast, setToast] = useState(false);
  const [overlay, setOverlay] = useState(false);
  const state = useRef({ konami: 0, typed: '', gAt: 0, logoClicks: [] as number[] });
  const flyRef = useRef<HTMLDivElement>(null);
  const reduced = useRef(false);

  useEffect(() => {
    const el = flyRef.current;
    if (!fly || !el) return;
    const vw = window.innerWidth;
    const startX = -340;
    const endX = vw + 120;
    const travel = endX - startX;
    // Shallow cubic arc across the middle of the screen. The mark itself is
    // rotated nose-right in CSS; this adds only the small tangent deviation.
    const p0 = { x: startX, y: 54 };
    const p1 = { x: startX + travel * 0.34, y: -34 };
    const p2 = { x: startX + travel * 0.68, y: -58 };
    const p3 = { x: endX, y: -18 };
    const frames: Keyframe[] = [];
    const steps = 90;
    for (let i = 0; i <= steps; i++) {
      const raw = i / steps;
      const t = raw < 0.5 ? 2 * raw * raw : 1 - ((-2 * raw + 2) ** 2) / 2;
      const mt = 1 - t;
      const x = mt ** 3 * p0.x + 3 * mt ** 2 * t * p1.x + 3 * mt * t ** 2 * p2.x + t ** 3 * p3.x;
      const y = mt ** 3 * p0.y + 3 * mt ** 2 * t * p1.y + 3 * mt * t ** 2 * p2.y + t ** 3 * p3.y;
      const dx = 3 * mt ** 2 * (p1.x - p0.x) + 6 * mt * t * (p2.x - p1.x) + 3 * t ** 2 * (p3.x - p2.x);
      const dy = 3 * mt ** 2 * (p1.y - p0.y) + 6 * mt * t * (p2.y - p1.y) + 3 * t ** 2 * (p3.y - p2.y);
      const tangent = Math.atan2(dy, dx) * 180 / Math.PI;
      const bank = Math.max(-15, Math.min(15, tangent));
      const opacity = raw < 0.05 ? raw / 0.05 : raw > 0.94 ? Math.max(0, (1 - raw) / 0.06) : 1;
      frames.push({ transform: `translate3d(${x}px, ${y}px, 0) rotate(${bank}deg)`, opacity, offset: raw });
    }
    const animation = el.animate(frames, { duration: 3200, easing: 'linear', fill: 'forwards' });
    return () => animation.cancel();
  }, [fly]);

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onKey = (e: KeyboardEvent) => {
      if (inField(e) || e.metaKey || e.ctrlKey || e.altKey) return;
      const s = state.current;
      // Konami
      const want = KONAMI[s.konami];
      s.konami = e.key.toLowerCase() === want.toLowerCase() ? s.konami + 1 : (e.key === KONAMI[0] ? 1 : 0);
      if (s.konami === KONAMI.length) {
        s.konami = 0;
        if (!reduced.current) setFly(true);
        setTimeout(() => setSecret(true), reduced.current ? 0 : 850);
        setTimeout(() => setFly(false), 3400);
        return;
      }
      // Shortcuts
      if (e.key === '?') { setOverlay((v) => !v); return; }
      if (e.key === 'Escape') { setOverlay(false); setSecret(false); return; }
      if (e.key === '/') {
        const input = document.querySelector<HTMLInputElement>('input[placeholder*="airport" i], input[placeholder*="From" i], input[type="search"]');
        if (input) { e.preventDefault(); input.focus(); }
        return;
      }
      if (e.key.toLowerCase() === 'g') { s.gAt = Date.now(); return; }
      if (Date.now() - s.gAt < 900) {
        const k = e.key.toLowerCase();
        if (k === 'd') router.push('/deals');
        else if (k === 'a') router.push('/alerts');
        else if (k === 'h') router.push('/');
        s.gAt = 0;
        return;
      }
      // "takeoff" on homepage
      if (pathname === '/' && /^[a-z]$/i.test(e.key)) {
        s.typed = (s.typed + e.key.toLowerCase()).slice(-7);
        if (s.typed === 'takeoff') {
          s.typed = '';
          if (!reduced.current) {
            setConfetti(makePasses());
            setTimeout(() => setConfetti([]), 5200);
          }
          document.querySelector('#explore')?.scrollIntoView({ behavior: reduced.current ? 'auto' : 'smooth' });
        }
      }
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest('.brand-link');
      if (!link) return;
      const now = Date.now();
      // Persist across navigations: the logo is a plain link, so each click
      // reloads the page and an in-memory counter never reaches five.
      let clicks: number[] = [];
      try { clicks = JSON.parse(sessionStorage.getItem('ts-logo-clicks') || '[]'); } catch { clicks = []; }
      clicks = [...clicks.filter((t) => now - t < 3000), now];
      try { sessionStorage.setItem('ts-logo-clicks', JSON.stringify(clicks)); } catch { /* private mode */ }
      if (clicks.length >= 2) e.preventDefault();
      if (clicks.length >= 5) {
        try { sessionStorage.removeItem('ts-logo-clicks'); } catch { /* noop */ }
        const symbol = link.querySelector('.brand-symbol') as HTMLElement | null;
        if (symbol && !reduced.current) {
          symbol.animate([
            { transform: 'rotate(0deg) scale(1)', filter: 'drop-shadow(0 0 0 rgba(47,123,255,0))' },
            { transform: 'rotate(180deg) scale(1.28)', filter: 'drop-shadow(0 0 10px rgba(47,123,255,.75))', offset: 0.52 },
            { transform: 'rotate(360deg) scale(1)', filter: 'drop-shadow(0 0 0 rgba(47,123,255,0))' },
          ], { duration: 1250, easing: 'cubic-bezier(.45,.05,.35,1)' });
        }
        setToast(true);
        window.setTimeout(() => setToast(false), 2600);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick, true);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick, true); };
  }, [pathname, router]);

  const aprilFools = process.env.NEXT_PUBLIC_APRIL_FOOLS === '1';

  return (
    <>
      {aprilFools && (
        <div className="egg-april-fools" role="note">
          ✈️ Today only: every fare is $1. (April Fools — real drops are on <a href="/deals">/deals</a>.)
        </div>
      )}
      {fly && (
        <div ref={flyRef} className="egg-flyby" aria-hidden="true">
          <span className="egg-flyby-plane"><PlaneMark size={220} /></span>
        </div>
      )}
      {secret && (
        <div className="egg-secret-backdrop" onClick={() => setSecret(false)}>
          <div className="egg-secret" role="dialog" aria-label="Secret deal link" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="egg-secret-close" onClick={() => setSecret(false)} aria-label="Close">×</button>
            <PlaneMark size={92} />
            <h2>You found it.</h2>
            <p>The secret route: anywhere under $100.</p>
            <a className="button button-primary egg-secret-cta" href="/anywhere">Anywhere under $100 →</a>
          </div>
        </div>
      )}
      {toast && <div className="egg-toast" role="status">Barrel roll. Signal locked. ✈</div>}
      {confetti.length > 0 && (
        <div className="egg-confetti" aria-hidden="true">
          {confetti.map((pass) => (
            <span
              key={pass.id}
              className="egg-pass"
              style={{
                left: `${pass.left}%`,
                width: `${pass.width}px`,
                animationDelay: `${pass.delay}s`,
                animationDuration: `${pass.duration}s`,
                ['--sway' as string]: `${pass.sway}px`,
                ['--spin' as string]: `${pass.spin}deg`,
              } as CSSProperties}
            >
              <small>BOARDING PASS</small>
              <strong>{pass.route}</strong>
              <em>TripSignal</em>
            </span>
          ))}
        </div>
      )}
      {overlay && (
        <div className="egg-overlay" role="dialog" aria-label="Keyboard shortcuts" onClick={() => setOverlay(false)}>
          <div className="egg-overlay-card" onClick={(e) => e.stopPropagation()}>
            <h2>Keyboard shortcuts</h2>
            <ul>
              <li><kbd>g</kbd> then <kbd>d</kbd> — Deals</li>
              <li><kbd>g</kbd> then <kbd>a</kbd> — Create alert</li>
              <li><kbd>g</kbd> then <kbd>h</kbd> — Home</li>
              <li><kbd>/</kbd> — Focus airport search</li>
              <li><kbd>?</kbd> — This overlay</li>
              <li><kbd>Esc</kbd> — Close</li>
            </ul>
            <button type="button" className="button button-primary" onClick={() => setOverlay(false)}>Done</button>
          </div>
        </div>
      )}
    </>
  );
}
