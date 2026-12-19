'use client';
import { useState } from 'react';
import { US_STATE_PATHS } from '@/lib/us-map-paths';
import { trackEvent } from '@/components/analytics-beacon';

export type MapPin = {
  key: string; x: number; y: number; code: string; city: string;
  origin: string; price: number; previous: number; drop: number;
  observed: string; ageDays: number; dates: string | null; watchHref: string | null; routeHref: string;
};

export default function DealMap({ pins, showOrigin = false }: { pins: MapPin[]; showOrigin?: boolean }) {
  const [sel, setSel] = useState<MapPin | null>(pins[0] ?? null);
  // A pin somebody chose, not the one the map opens on.
  const choose = (pin: MapPin) => {
    setSel(pin);
    trackEvent('tool_use', { tool: 'deal_map', action: 'pin_select', origin: pin.origin, destination: pin.code });
  };
  return (
    <div className="dealmap-wrap">
      <div className="dealmap-stage">
        <svg viewBox="0 0 1000 600" role="img" aria-label="Map of the United States with pins where fares dropped" className="dealmap-svg">
          <defs>
            <radialGradient id="dm-glow" cx="50%" cy="42%" r="65%">
              <stop offset="0%" stopColor="#2f6fff" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#2f6fff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="dm-land" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22314d" />
              <stop offset="100%" stopColor="#16233a" />
            </linearGradient>
            <filter id="dm-pin-glow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="5" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <rect width="1000" height="600" fill="url(#dm-glow)" />
          {Object.entries(US_STATE_PATHS).map(([code, d]) => (
            <path key={code} d={d} className="dealmap-state" fill="url(#dm-land)" />
          ))}
          <text x="70" y="585" className="dealmap-inset-label">ALASKA</text>
          <text x="262" y="585" className="dealmap-inset-label">HAWAII</text>
          <text x="862" y="585" className="dealmap-inset-label">CANCÚN</text>
          {pins.map((pin, i) => {
            const active = sel?.key === pin.key;
            const label = `$${Math.round(pin.price)}`;
            const w = label.length * 9.5 + 18;
            const flip = pin.x > 860;
            return (
              <g key={pin.key} transform={`translate(${pin.x},${pin.y})`} className={pin.ageDays >= 3 ? 'dealmap-pin is-stale' : 'dealmap-pin'}
                onClick={() => choose(pin)} role="button" tabIndex={0}
                aria-label={`${pin.city} ${pin.code} ${label}, down ${pin.drop}%`}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(pin); } }}>
                <circle r="26" fill="transparent" />
                <circle r="10" className="dealmap-pulse" style={{ animationDelay: `${(i % 5) * 0.45}s` }} />
                <circle r={active ? 8 : 6.5} className={active ? 'dealmap-dot is-sel' : 'dealmap-dot'} filter="url(#dm-pin-glow)" />
                <g transform={`translate(${flip ? -w - 12 : 12},-15)`} className={active ? 'dealmap-tag is-sel' : 'dealmap-tag'}>
                  <rect width={w} height="30" rx="15" />
                  <text x={w / 2} y="20" textAnchor="middle">{label}</text>
                </g>
                <text y="26" textAnchor="middle" className="dealmap-code">{showOrigin ? `${pin.origin}→${pin.code}` : pin.code}</text>
              </g>
            );
          })}
        </svg>
        <div className="dealmap-legend" aria-hidden="true">
          <span><i className="dealmap-legend-dot" /> Fare drop spotted</span>
          <span>Faded pin = spotted 3+ days ago</span><span>Tap a pin for the date we saw it</span>
        </div>
      </div>
      {sel ? (
        <div className="dealmap-card" aria-live="polite">
          <div className="dealmap-card-main">
            <p className="dealmap-card-route">{sel.origin} → {sel.city} <span>({sel.code})</span></p>
            <p className="dealmap-card-meta">
              {sel.drop > 0 ? <>Was ${Math.round(sel.previous).toLocaleString()} · <strong>down {sel.drop}%</strong></> : <>Cheapest fare we have spotted on this route lately</>}
              {sel.dates ? <> · fly {sel.dates}</> : null}
            </p>
            <p className="dealmap-card-note">Spotted {sel.observed}{sel.ageDays === 0 ? ' (today)' : sel.ageDays === 1 ? ' (yesterday)' : ` (${sel.ageDays} days ago)`}. Fares move, this is what we saw, not a live quote.</p>
          </div>
          <div className="dealmap-card-side">
            <span className="dealmap-price">${Math.round(sel.price).toLocaleString()}</span>
            <span className="dealmap-actions">
              {sel.watchHref ? <a className="button button-primary" href={sel.watchHref}>Watch this fare</a> : null}
              <a className="button button-light" href={sel.routeHref}>Route history</a>
            </span>
          </div>
        </div>
      ) : <p className="dealmap-card dealmap-card-empty">No drops spotted for this origin yet. Pick another origin, or set a watch and we will tell you when one lands.</p>}
    </div>
  );
}
