'use client';
import { useState } from 'react';
/** Footer easter egg: tiny plane reveals a random real fare drop. */
export default function FooterPlane() {
  const [msg, setMsg] = useState<string | null>(null);
  async function click() {
    try {
      const r = await fetch('/api/deals/random', { cache: 'no-store' });
      const data = await r.json();
      if (data?.deal?.price) setMsg(`${data.deal.origin} → ${data.deal.destination} $${Math.round(data.deal.price)} — see /deals`);
      else setMsg('No drops right now — see /deals');
    } catch { setMsg('See /deals'); }
  }
  return (
    <span className="egg-footer-plane">
      <button type="button" onClick={click} aria-label="Surprise fare drop">✈</button>
      {msg && <a href="/deals">{msg}</a>}
    </span>
  );
}
