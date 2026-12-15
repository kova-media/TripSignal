'use client';

import { useEffect, useState } from 'react';
import styles from '@/app/account/account.module.css';

type PushState = 'loading' | 'unsupported' | 'ios-install-first' | 'denied' | 'off' | 'on' | 'working';

function urlBase64ToUint8Array(base64: string) {
  const padding = '='.repeat((4 - (base64.length % 4)) % 4);
  const raw = window.atob((base64 + padding).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (char) => char.charCodeAt(0));
}

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches
    || (window.navigator as unknown as { standalone?: boolean }).standalone === true;
}

function isIos() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent)
    || (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
}

// "Push alerts on this device" profile control. Subscribes this browser
// to web push; fare-drop emails are mirrored as push notifications.
export default function PushSettings() {
  const [state, setState] = useState<PushState>('loading');
  const [error, setError] = useState('');
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!publicKey || !('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
        if (!cancelled) setState(isIos() && !isStandalone() ? 'ios-install-first' : 'unsupported');
        return;
      }
      if (Notification.permission === 'denied') { if (!cancelled) setState('denied'); return; }
      try {
        const registration = await navigator.serviceWorker.ready;
        const subscription = await registration.pushManager.getSubscription();
        if (!cancelled) setState(subscription ? 'on' : 'off');
      } catch {
        if (!cancelled) setState('unsupported');
      }
    })();
    return () => { cancelled = true; };
  }, [publicKey]);

  async function enable() {
    if (!publicKey) return;
    setState('working');
    setError('');
    try {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') { setState(permission === 'denied' ? 'denied' : 'off'); return; }
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey),
      });
      const response = await fetch('/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subscription.toJSON()),
      });
      if (!response.ok) throw new Error('Could not save this device. Try again.');
      setState('on');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not enable push alerts.');
      setState('off');
    }
  }

  async function disable() {
    setState('working');
    setError('');
    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      if (subscription) {
        await fetch('/api/push/subscribe', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ endpoint: subscription.endpoint }),
        }).catch(() => undefined);
        await subscription.unsubscribe().catch(() => undefined);
      }
      setState('off');
    } catch {
      setState('off');
    }
  }

  return (
    <div>
      <p className={styles.billingText} style={{ marginBottom: 14 }}>
        Get a notification on this device when a fare drops under your target, alongside the email.
      </p>
      {state === 'loading' ? <p className={styles.billingText}>Checking this device…</p> : null}
      {state === 'unsupported' ? <p className={styles.billingText}>This browser does not support push notifications.</p> : null}
      {state === 'ios-install-first' ? (
        <p className={styles.billingText}>
          On iPhone and iPad, push works after installing the app: tap Share, then “Add to Home Screen”,
          open TripSignal from your home screen, and enable push here.
        </p>
      ) : null}
      {state === 'denied' ? (
        <p className={styles.billingText}>Notifications are blocked for TripSignal in this browser. Allow them in your browser settings, then come back.</p>
      ) : null}
      {state === 'off' ? (
        <button type="button" className="button button-primary" onClick={enable}>Enable push alerts</button>
      ) : null}
      {state === 'on' ? (
        <div>
          <p className={styles.billingText} style={{ marginBottom: 12 }}>Push alerts are on for this device.</p>
          <button type="button" className="button" onClick={disable}>Turn off on this device</button>
        </div>
      ) : null}
      {state === 'working' ? <button type="button" className="button button-primary" disabled>Working…</button> : null}
      {error ? <p className={styles.billingText} style={{ marginTop: 12 }}>{error}</p> : null}
    </div>
  );
}
