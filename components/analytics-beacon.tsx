'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// TripSignal's own analytics beacon (Dec 19, 2026), mounted once in the
// root layout. It reports pageviews, a once-a-minute heartbeat while
// the page is actually visible, and whatever tools hand to trackEvent.
//
// The visitor id is a random UUID this browser invents and keeps in
// localStorage; the server stores only a hash of it. The session id
// lives in sessionStorage, so it dies with the tab. Nothing here runs
// on /admin, and nothing runs at all for a visitor who turned on Do
// Not Track or Global Privacy Control — not even creating the ids.

const VISITOR_KEY = 'tripsignal-analytics-visitor';
const SESSION_KEY = 'tripsignal-analytics-session';
const HEARTBEAT_MS = 60_000;

export type TrackProps = Record<string, string | number | boolean | null | undefined>;

// Storage can be blocked or full (private windows, strict settings).
// Falling back to memory keeps the visit coherent for this page load
// instead of minting a new visitor for every event.
let memoryVisitorId: string | null = null;
let memorySessionId: string | null = null;
// The referrer belongs to the page that brought somebody in. Sending
// it again on every in-app navigation would make one Google visit look
// like eight.
let referrerSent = false;

function randomId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}-${Math.random().toString(36).slice(2, 12)}`;
  }
}

function storedId(storage: 'local' | 'session', key: string, fallback: () => string): string {
  try {
    const store = storage === 'local' ? window.localStorage : window.sessionStorage;
    const existing = store.getItem(key);
    if (existing && /^[A-Za-z0-9-]{8,64}$/.test(existing)) return existing;
    const created = randomId();
    store.setItem(key, created);
    return created;
  } catch {
    return fallback();
  }
}

function trackingAllowed(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = navigator as Navigator & { msDoNotTrack?: string; globalPrivacyControl?: boolean };
  const win = window as Window & { doNotTrack?: string };
  const dnt = nav.doNotTrack ?? nav.msDoNotTrack ?? win.doNotTrack;
  if (dnt === '1' || dnt === 'yes') return false;
  if (nav.globalPrivacyControl) return false;
  const path = window.location.pathname;
  return path !== '/admin' && !path.startsWith('/admin/');
}

function send(type: string, props?: TrackProps, options: { entry?: boolean } = {}) {
  try {
    if (!trackingAllowed()) return;
    const params = new URLSearchParams(window.location.search);
    const payload: Record<string, unknown> = {
      type,
      path: window.location.pathname,
      visitorId: storedId('local', VISITOR_KEY, () => (memoryVisitorId ??= randomId())),
      sessionId: storedId('session', SESSION_KEY, () => (memorySessionId ??= randomId())),
      screenWidth: window.screen?.width || window.innerWidth,
      props: props ?? {},
    };
    if (options.entry) {
      // Campaign tags ride on the landing URL; later pages in the visit
      // don't carry them, and shouldn't claim them either.
      payload.referrer = document.referrer || null;
      payload.utmSource = params.get('utm_source');
      payload.utmMedium = params.get('utm_medium');
      payload.utmCampaign = params.get('utm_campaign');
    }
    const body = JSON.stringify(payload);
    // text/plain keeps sendBeacon a simple request. The collect route
    // parses the text itself, so the fetch fallback sends the same.
    const queued = typeof navigator.sendBeacon === 'function'
      && navigator.sendBeacon('/api/analytics/collect', new Blob([body], { type: 'text/plain;charset=UTF-8' }));
    if (!queued) {
      void fetch('/api/analytics/collect', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body,
        keepalive: true,
      }).catch(() => undefined);
    }
  } catch {
    // Analytics never gets to break a page.
  }
}

/**
 * Report something a visitor did with a tool. Only 'tool_use' and
 * 'guide_filter' are accepted from the browser; watches, signups and
 * purchases are recorded server-side where they can't be faked.
 * Keep props to short, non-personal values: which tool, which route,
 * which filter. Never an email, a name, or typed search text.
 */
export function trackEvent(type: 'tool_use' | 'guide_filter', props?: TrackProps) {
  send(type, props);
}

/**
 * For tools that render their result on the server (the good-price
 * checker is a GET form): drop this in when there's a real result and
 * it reports the use once, from the browser, so Do Not Track and bot
 * filtering still apply the same way they do to pageviews.
 */
export function TrackEventOnce({ type, props }: { type: 'tool_use' | 'guide_filter'; props?: TrackProps }) {
  const fired = useRef(false);
  const serialized = JSON.stringify(props ?? {});
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    send(type, JSON.parse(serialized) as TrackProps);
  }, [type, serialized]);
  return null;
}

export default function AnalyticsBeacon() {
  // usePathname alone needs no Suspense boundary; the query string is
  // read off window.location when an event fires, which is also where
  // the UTM tags actually are.
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastPath.current === pathname) return;
    lastPath.current = pathname;
    const entry = !referrerSent;
    referrerSent = true;
    send('pageview', undefined, { entry });
  }, [pathname]);

  useEffect(() => {
    // Presence, not pageviews: the dashboard counts visitors with any
    // event in the last five minutes, and somebody reading a long guide
    // shouldn't vanish from that number or inflate the page's views.
    // Hidden tabs stay quiet, so a forgotten tab isn't a live visitor.
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') send('heartbeat');
    }, HEARTBEAT_MS);
    return () => window.clearInterval(timer);
  }, []);

  return null;
}
