'use client';

import { useEffect, useRef, useState } from 'react';
import { PlaneMark } from './easter-eggs';

/** 404 mini-game: steer the lost plane (arrows / touch drag) onto the runway.
 *  Motion runs on requestAnimationFrame with velocity easing. The mark's nose
 *  points up in the SVG, so rotation = heading + 90deg; heading is lerped
 *  along the shortest arc, never snapped. Upright (nose right) at rest. */
export default function LostPlaneGame() {
  const [pos, setPos] = useState({ x: 12, y: 18 });
  const [angle, setAngle] = useState(90);
  const [landed, setLanded] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const keys = useRef<Set<string>>(new Set());
  const posRef = useRef({ x: 12, y: 18 });
  const velRef = useRef({ x: 0, y: 0 });
  const angleRef = useRef(90);
  const touchTarget = useRef<{ x: number; y: number } | null>(null);
  const landedRef = useRef(false);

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

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!landedRef.current) {
        const accel = 55; // percent of box per second^2
        let ax = (keys.current.has('ArrowRight') ? accel : 0) - (keys.current.has('ArrowLeft') ? accel : 0);
        let ay = (keys.current.has('ArrowDown') ? accel : 0) - (keys.current.has('ArrowUp') ? accel : 0);

        if (touchTarget.current) {
          // Ease toward the finger instead of teleporting to it.
          ax += (touchTarget.current.x - posRef.current.x) * 7;
          ay += (touchTarget.current.y - posRef.current.y) * 7;
        }

        const v = velRef.current;
        v.x += ax * dt;
        v.y += ay * dt;
        const damping = Math.exp(-3.2 * dt);
        if (!ax) v.x *= damping;
        if (!ay) v.y *= damping;
        const speed = Math.hypot(v.x, v.y);
        const maxSpeed = 34;
        if (speed > maxSpeed) {
          v.x = (v.x / speed) * maxSpeed;
          v.y = (v.y / speed) * maxSpeed;
        }

        const p = posRef.current;
        p.x = Math.max(2, Math.min(94, p.x + v.x * dt));
        p.y = Math.max(4, Math.min(88, p.y + v.y * dt));
        if (p.x <= 2 || p.x >= 94) v.x *= 0.35;
        if (p.y <= 4 || p.y >= 88) v.y *= 0.35;

        if (speed > 1.2) {
          const target = (Math.atan2(v.y, v.x) * 180) / Math.PI + 90;
          const diff = ((target - angleRef.current + 540) % 360) - 180;
          angleRef.current += diff * (1 - Math.exp(-7 * dt));
        }

        setPos({ x: p.x, y: p.y });
        setAngle(angleRef.current);
        if (p.x > 60 && p.y > 66) {
          landedRef.current = true;
          setLanded(true);
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      cancelAnimationFrame(raf);
    };
  }, []);

  const onTouch = (e: React.TouchEvent) => {
    const box = boxRef.current;
    if (!box || landedRef.current) return;
    const r = box.getBoundingClientRect();
    const t = e.touches[0];
    touchTarget.current = {
      x: Math.max(2, Math.min(94, ((t.clientX - r.left) / r.width) * 100)),
      y: Math.max(4, Math.min(88, ((t.clientY - r.top) / r.height) * 100)),
    };
  };

  return (
    <div
      className="egg-game"
      ref={boxRef}
      onTouchStart={onTouch}
      onTouchMove={onTouch}
      onTouchEnd={() => { touchTarget.current = null; }}
      aria-label="Mini game: land the plane on the runway"
    >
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
