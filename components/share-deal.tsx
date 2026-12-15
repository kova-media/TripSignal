'use client';

import { useState } from 'react';

// Share a deal card. Uses the native share sheet where the browser has
// one (phones), otherwise copies the deal text + link to the clipboard.
export default function ShareDeal({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = 'https://tripsignal.travel/deals';
    const fullText = `${text} — found by TripSignal`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: 'TripSignal fare drop', text: fullText, url });
        return;
      } catch {
        return; // User closed the share sheet; nothing to do.
      }
    }
    try {
      await navigator.clipboard.writeText(`${fullText} ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable; the button simply does nothing.
    }
  }

  return (
    <button type="button" className="text-link deal-share" onClick={share}>
      {copied ? <><span className="egg-paper-plane" aria-hidden="true">✈</span> Copied</> : 'Share'}
    </button>
  );
}
