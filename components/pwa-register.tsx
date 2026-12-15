'use client';

import { useEffect } from 'react';

// Registers the service worker (production only) so TripSignal installs
// as an app and can receive web push fare alerts.
export default function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => undefined);
  }, []);
  return null;
}
