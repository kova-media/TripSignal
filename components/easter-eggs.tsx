'use client';

import { useEffect, useRef, useState } from 'react';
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

export default function EasterEggs() {
  const pathname = usePathname();
  const router = useRouter();
  const [fly, setFly] = useState(false);
  const [secret, setSecret] = useState(false);
  const [confetti, setConfetti] = useState<number[]>([]);
  const [overlay, setOverlay] = useState(false);
  const state = useRef({ konami: 0, typed: '', gAt: 0, logoClicks: [] as number[] });
  const reduced = useRef(false);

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
        setTimeout(() => setSecret(true), reduced.current ? 0 : 1600);
        setTimeout(() => setFly(false), 2600);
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
            setConfetti(Array.from({ length: 36 }, (_, i) => i));
            setTimeout(() => setConfetti([]), 3200);
          }
          document.querySelector('#explore')?.scrollIntoView({ behavior: reduced.current ? 'auto' : 'smooth' });
        }
      }
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest('.brand-link');
      if (!link) return;
      const now = Date.now();
      const s = state.current;
      s.logoClicks = [...s.logoClicks.filter((t) => now - t < 2000), now];
      if (s.logoClicks.length >= 2) e.preventDefault();
      if (s.logoClicks.length >= 5) {
        s.logoClicks = [];
        const symbol = link.querySelector('.brand-symbol') as HTMLElement | null;
        if (symbol && !reduced.current) {
          symbol.classList.remove('egg-barrel-roll');
          void symbol.offsetWidth;
          symbol.classList.add('egg-barrel-roll');
        }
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
      {fly && <div className="egg-flyby" aria-hidden="true">✈<span className="egg-trail" /></div>}
      {secret && (
        <div className="egg-secret" role="dialog" aria-label="Secret deal link">
          <span>You found the signal.</span>
          <a href="/anywhere">Anywhere under $100 →</a>
          <button type="button" onClick={() => setSecret(false)} aria-label="Close">×</button>
        </div>
      )}
      {confetti.length > 0 && (
        <div className="egg-confetti" aria-hidden="true">
          {confetti.map((i) => (
            <span key={i} style={{
              left: `${(i * 97) % 100}%`,
              animationDelay: `${(i % 12) * 0.09}s`,
              transform: `rotate(${(i * 47) % 360}deg)`,
            }}>🎫</span>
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
