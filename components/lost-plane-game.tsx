'use client';

import { useEffect, useRef, useState } from 'react';

/** 404 mini-game: steer the lost plane (arrows / touch drag) onto the runway. */
export default function LostPlaneGame() {
  const [pos, setPos] = useState({ x: 12, y: 18 });
  const [landed, setLanded] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const keys = useRef<Set<string>>(new Set());

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) {
        e.preventDefault();
        keys.current.add(e.key);
      }
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.key);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    const tick = setInterval(() => {
      if (landed) return;
      setPos((p) => {
        let { x, y } = p;
        if (keys.current.has('ArrowLeft')) x -= 2.2;
        if (keys.current.has('ArrowRight')) x += 2.2;
        if (keys.current.has('ArrowUp')) y -= 2.2;
        if (keys.current.has('ArrowDown')) y += 2.2;
        x = Math.max(2, Math.min(94, x));
        y = Math.max(4, Math.min(88, y));
        if (x > 68 && y > 74) setLanded(true);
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
    setPos({ x, y });
    if (x > 68 && y > 74) setLanded(true);
  };

  return (
    <div className="egg-game" ref={boxRef} onTouchMove={onTouch} aria-label="Mini game: land the plane on the runway">
      <span className="egg-game-plane" style={{ left: `${pos.x}%`, top: `${pos.y}%` }} aria-hidden="true">✈</span>
      <span className="egg-game-runway" aria-hidden="true">🛬 runway</span>
      <p className="egg-game-hint">
        {landed
          ? <>Touchdown. <a href="/">Head home →</a></>
          : 'Steer with arrow keys or drag to land on the runway.'}
      </p>
    </div>
  );
}
