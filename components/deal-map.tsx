'use client';
import { useState } from 'react';

export type MapPin = {
  key: string; x: number; y: number; code: string; city: string;
  origin: string; price: number; previous: number; drop: number;
  observed: string; dates: string | null; watchHref: string | null; routeHref: string;
};

// Simplified US outline (lon/lat pairs), projected equirectangularly.
const OUTLINE: [number, number][] = [
  [-124.7,48.4],[-123,48.9],[-117,49],[-104,49],[-97.2,49],[-95.2,49.4],[-92,48.7],[-89.6,47.9],[-84.6,46.9],[-84.3,45.9],[-82.4,43.3],[-79,43.3],[-76.8,43.6],[-73.3,45],[-71.5,45],[-69,47.5],[-67,47],[-67,45.2],[-68.8,44.3],[-70.2,43.6],[-70.8,42.9],[-71.3,41.7],[-72,40.6],[-73.9,40.5],[-74,39.4],[-75.1,38.4],[-75.9,37.2],[-75.7,35.2],[-76.7,34.6],[-77.4,34],[-78.6,33.8],[-79.1,32.8],[-80.8,32.2],[-81.1,30.4],[-80.7,28.5],[-80,26.8],[-80.1,25.2],[-81.1,25.9],[-81.7,26.9],[-82.6,28],[-82.8,29.9],[-84,30.1],[-85.4,29.7],[-87.4,30.4],[-88.9,30.2],[-89.6,30.4],[-90.5,29.2],[-91.5,29.5],[-93.8,29.7],[-95.3,28.9],[-96.5,28.4],[-97.2,26.9],[-97.5,25.9],[-99.1,26.4],[-100.5,28.2],[-101.4,29.8],[-104.7,29.3],[-106.4,31.8],[-108.2,31.8],[-111,31.3],[-114.8,32.6],[-117.1,32.5],[-117.2,33.4],[-118.4,33.7],[-120.6,34.6],[-120.9,35.3],[-122.4,37],[-122.5,38.3],[-123.8,39.7],[-124.2,41],[-124.1,43.3],[-123.9,45.6],[-123.9,47],[-124.7,48.4],
];
export function project(lon: number, lat: number): [number, number] {
  // CONUS frame; AK/HI/CUN clamped into inset corners by caller coords.
  const x = ((lon + 125) / 58) * 1000;
  const y = ((50 - lat) / 26) * 560;
  return [Math.max(14, Math.min(986, x)), Math.max(14, Math.min(546, y))];
}
const path = OUTLINE.map(([lon, lat], i) => { const [x, y] = project(lon, lat); return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`; }).join(' ') + ' Z';

export default function DealMap({ pins }: { pins: MapPin[] }) {
  const [sel, setSel] = useState<MapPin | null>(pins[0] ?? null);
  return (
    <div className="dealmap-wrap">
      <svg viewBox="0 0 1000 560" role="img" aria-label="Map of the United States with pins where fares dropped" className="dealmap-svg">
        <path d={path} className="dealmap-land" />
        {pins.map((pin) => (
          <g key={pin.key} transform={`translate(${pin.x},${pin.y})`} className="dealmap-pin" onClick={() => setSel(pin)} role="button" aria-label={`${pin.city} ${pin.code} $${Math.round(pin.price)}`} tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(pin); } }}>
            <circle r="22" fill="transparent" />
            <circle r="9" className="dealmap-pulse" />
            <circle r="6" className={sel?.key === pin.key ? 'dealmap-dot is-sel' : 'dealmap-dot'} />
            <text y="-14" textAnchor="middle" className="dealmap-code">{pin.code}</text>
          </g>
        ))}
      </svg>
      {sel ? (
        <div className="dealmap-card" aria-live="polite">
          <strong>{sel.origin} → {sel.city} ({sel.code})</strong>
          <span className="dealmap-price">${Math.round(sel.price).toLocaleString()}</span>
          <span>was ${Math.round(sel.previous).toLocaleString()} · down {sel.drop}%{sel.dates ? ` · fly ${sel.dates}` : ''}</span>
          <small>Spotted {sel.observed}. Fares move, this is what we saw, not a live quote.</small>
          <span className="dealmap-actions">
            {sel.watchHref ? <a className="button button-primary" href={sel.watchHref}>Watch this fare</a> : null}
            <a className="button button-light" href={sel.routeHref}>Route history</a>
          </span>
        </div>
      ) : <p className="dealmap-card">No drops spotted for this origin yet. Pick another origin, or set a watch and we will tell you when one lands.</p>}
    </div>
  );
}
