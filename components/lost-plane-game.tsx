'use client';

import { useEffect, useRef, useState } from 'react';
import { PlaneMark } from './easter-eggs';

/** 404 mini-game: steer the lost plane (arrows / touch drag) onto the runway.
 *  The mark's nose points up in the SVG, so rotation = heading + 90deg,
 *  smoothed toward the velocity direction; upright (nose right) at rest. */
export default function LostPlaneGame() {
  const [pos, setPos] = useState({ x: 12, y: 18 });
  const [angle, setAngle] = useState(90);
  const [landed, setLanded] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const keys = useRef<Set<string>>(new Set());
  const vel = useRef({ x: 0, y: 0 });
  const angleRef = useRef(90);
  const lastTouch = useRef<{ x: number; y: number } | null>(null);

  function steer(vx: number, vy: number) {
    vel.current.x = vel.current.x * 0.55 + vx * 0.45;
    vel.current.y = vel.current.y * 0.55 + vy * 0.45;
    const speed = Math.hypot(vel.current.x, vel.current.y);
    if (speed > 0.15) {
      const target = (Math.atan2(vel.current.y, vel.current.x) * 180) / Math.PI + 90;
      let diff = ((target - angleRef.current + 540) % 360) - 180;
      angleRef.current += diff * 0.35;
      setAngle(angleRef.current);
    }
  }

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        keys.current.add(e.key);
      }
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.key);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    const tick = setInterval(() => {
      if (landed) return;
      const vx = (keys.current.has('ArrowRight') ? 2.2 : 0) - (keys.current.has('ArrowLeft') ? 2.2 : 0);
      const vy = (keys.current.has('ArrowDown') ? 2.2 : 0) - (keys.current.has('ArrowUp') ? 2.2 : 0);
      steer(vx, vy);
      if (!vx && !vy) return;
      setPos((p) => {
        const x = Math.max(2, Math.min(94, p.x + vx));
        const y = Math.max(4, Math.min(88, p.y + vy));
        if (x > 60 && y > 66) setLanded(true);
        return { x, y };
      });
    }, 40);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); clearInterval(tick); };
  }, [landed]);

  const onTouch = (e: React.TouchEvent) => {
    const box = boxRef.current; if (!box || landed) return;
    const r = box.getBoundingClientRect();
    const t = e.touches[0];
    const x = Math.max(2, Math.min(94, ((t.clientX - r.left) / r.width) * 100));
    const y = Math.max(4, Math.min(88, ((t.clientY - r.top) / r.height) * 100));
    if (lastTouch.current) steer(x - lastTouch.current.x, y - lastTouch.current.y);
    lastTouch.current = { x, y };
    setPos({ x, y });
    if (x > 60 && y > 66) setLanded(true);
  };

  return (
    <div className="egg-game" ref={boxRef} onTouchMove={onTouch} onTouchEnd={() => { lastTouch.current = null; }} aria-label="Mini game: land the plane on the runway">
      <span
        className="egg-game-plane"
        style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: `rotate(${angle}deg)` }}
        aria-hidden="true"
      >
        <PlaneMark size={46} />
      </span>
      <span className="egg-game-runway" aria-hidden="true">🛬 runway</span>
      <p className="egg-game-hint">
        {landed
          ? <>Touchdown. <a href="/">Head home →</a></>
          : 'Steer with arrow keys or drag to land on the runway.'}
      </p>
    </div>
  );
}
