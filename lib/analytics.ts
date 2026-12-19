import { createHash } from 'node:crypto';
import { ensureSchema, getDb } from '@/lib/db';

// First-party analytics (Dec 19, 2026). One row per event in
// analytics_events; the admin dashboard reads the same table.
//
// Privacy shape, and it is deliberate:
// - No raw IP address is ever stored. The IP is used in memory for
//   rate limiting on the collect route and nowhere else.
// - The visitor id is a random UUID the browser makes up and keeps in
//   localStorage. Only its SHA-256 hash reaches the database, so the
//   stored value can't be turned back into the browser's id.
// - Location is the coarse city/region/country Vercel passes as
//   headers, same as lib/location.ts. No coordinates, no GPS.
// - Paths are pathnames only. Query strings are dropped, because they
//   can carry referral codes, prices, and other things that don't
//   belong in an analytics table. UTM tags get their own columns.
// - Props are sanitized to short primitives, and keys that look like
//   personal data (email, name, phone, token…) are dropped outright.
//
// recordEvent never throws and never filters bots. Conversions arrive
// through routes a bot check would break (the Stripe webhook's user
// agent is "Stripe/1.0"), so bot filtering lives on the client collect
// route, which is the only place untrusted traffic gets in.

export type AnalyticsEventType =
  | 'pageview'
  | 'heartbeat'
  | 'watch_created'
  | 'watch_verified'
  | 'signup'
  | 'checkout_started'
  | 'pro_purchased'
  | 'tool_use'
  | 'guide_filter'
  | 'alert_click'
  | 'affiliate_click';

// What the browser is allowed to report about itself. Conversions are
// recorded server-side only, so nobody can POST themselves a Pro
// purchase and fake revenue in the dashboard.
export const CLIENT_EVENT_TYPES: ReadonlySet<string> = new Set([
  'pageview',
  'heartbeat',
  'tool_use',
  'guide_filter',
]);

export type AnalyticsProps = Record<string, string | number | boolean | null | undefined>;

export type RecordEventInput = {
  eventType: AnalyticsEventType;
  /** Pathname the event happened on. Falls back to the request's Referer pathname. */
  path?: string | null;
  /** Raw anonymous visitor UUID from the browser. Hashed here, never stored raw. */
  visitorId?: string | null;
  sessionId?: string | null;
  /** Full referrer URL or a bare host; only the host survives. */
  referrer?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  screenWidth?: number | null;
  props?: AnalyticsProps;
  /**
   * The human's request, when there is one. Supplies user agent, coarse
   * location, and the Referer fallback. Leave it off for webhooks and
   * other machine calls so their user agents don't pollute device stats.
   */
  request?: Request;
};

function clamp(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim().slice(0, max);
  return trimmed || null;
}

export function hashVisitorId(visitorId: string | null | undefined): string | null {
  const id = clamp(visitorId, 128);
  if (!id) return null;
  return createHash('sha256').update(`tripsignal-analytics:${id}`).digest('hex');
}

// Pathname only, and only something that looks like one of our pages.
// Admin and API paths never belong in visitor analytics.
export function cleanPath(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  let path = value.trim();
  if (/^https?:\/\//i.test(path)) {
    try { path = new URL(path).pathname; } catch { return null; }
  }
  path = path.split(/[?#]/)[0] ?? '';
  if (!path.startsWith('/') || path.startsWith('//')) return null;
  path = path.slice(0, 512);
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  if (path === '/admin' || path.startsWith('/admin/')) return null;
  if (path === '/api' || path.startsWith('/api/')) return null;
  if (path.startsWith('/_next/')) return null;
  return path;
}

export function referrerHost(value: unknown, ownHost?: string | null): string | null {
  const raw = clamp(value, 2048);
  if (!raw) return null;
  let host: string;
  try {
    host = new URL(raw).hostname;
  } catch {
    // Bare host, e.g. "www.google.com". Anything with a slash or space
    // in it wasn't a host to begin with.
    if (/[\s/\\]/.test(raw)) return null;
    host = raw;
  }
  host = host.toLowerCase().replace(/^www\./, '').slice(0, 255);
  if (!host || !host.includes('.')) return null;
  // Moving around our own site isn't a traffic source.
  const own = ownHost?.toLowerCase().replace(/^www\./, '').split(':')[0];
  if (own && host === own) return null;
  if (host === 'tripsignal.travel' || host.endsWith('.tripsignal.travel')) return null;
  return host;
}

// Crawlers, link previewers, headless browsers, uptime checks, and
// plain HTTP libraries. The client beacon needs JavaScript, so most
// crawlers never reach the collect route at all; this catches the ones
// that render pages (Googlebot does) and anything POSTing directly.
// Careful with names that also belong to real browsers: DuckDuckBot is
// a crawler, DuckDuckGo is somebody's browser.
const BOT_PATTERN = new RegExp([
  'bot\\b', 'bot/', 'bot;', '-bot', '_bot', 'crawl', 'spider', 'slurp',
  'googlebot', 'bingbot', 'duckduckbot', 'baiduspider', 'yandex', 'sogou',
  'exabot', 'applebot', 'amazonbot', 'petalbot', 'bytespider', 'gptbot',
  'claudebot', 'anthropic', 'ccbot', 'perplexitybot', 'cohere-ai', 'meta-external',
  'facebookexternalhit', 'facebot', 'twitterbot', 'linkedinbot', 'slackbot',
  'discordbot', 'telegrambot', 'whatsapp', 'pinterest', 'embedly', 'quora link',
  'semrush', 'ahrefs', 'mj12', 'dotbot', 'rogerbot', 'screaming frog', 'dataforseo',
  'ia_archiver', 'archive\\.org', 'headless', 'phantomjs', 'puppeteer',
  'playwright', 'selenium', 'webdriver', 'lighthouse', 'pagespeed', 'gtmetrix',
  'pingdom', 'uptimerobot', 'uptime', 'statuscake', 'betteruptime', 'checkly',
  'datadog', 'newrelic', 'sentry', 'healthcheck', 'health-check', 'monitoring',
  'synthetic', 'vercel-screenshot', 'chrome-lighthouse',
  'curl/', 'wget', 'python-requests', 'python-urllib', 'httpx', 'aiohttp',
  'axios', 'node-fetch', 'undici', 'go-http-client', 'java/', 'libwww',
  'scrapy', 'scraper', 'httpclient', 'okhttp', 'postman', 'insomnia',
].join('|'), 'i');

export function isBot(userAgent: string | null | undefined): boolean {
  const ua = (userAgent ?? '').trim();
  // Every real browser sends one. An empty or stub user agent is a script.
  if (ua.length < 15) return true;
  return BOT_PATTERN.test(ua);
}

export type ParsedUserAgent = { device: string; browser: string; os: string };

export function parseUserAgent(userAgent: string | null | undefined): ParsedUserAgent | null {
  const ua = (userAgent ?? '').trim();
  if (!ua) return null;

  const device =
    /iPad|Tablet|Kindle|Silk|PlayBook/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))
      ? 'tablet'
      : /Mobi|iPhone|iPod|Android.*Mobile|Windows Phone|BlackBerry/i.test(ua)
        ? 'mobile'
        : 'desktop';

  // Order matters: Edge, Opera, Vivaldi and Samsung Internet all carry
  // "Chrome/" in their user agent, and Chrome carries "Safari/".
  const browser =
    /Edg(A|iOS)?\//i.test(ua) ? 'Edge'
    : /OPR\/|Opera/i.test(ua) ? 'Opera'
    : /Vivaldi/i.test(ua) ? 'Vivaldi'
    : /SamsungBrowser/i.test(ua) ? 'Samsung Internet'
    : /DuckDuckGo/i.test(ua) ? 'DuckDuckGo'
    : /FxiOS\/|Firefox\//i.test(ua) ? 'Firefox'
    : /CriOS\/|Chrome\//i.test(ua) ? 'Chrome'
    : /Safari\//i.test(ua) ? 'Safari'
    : 'Other';

  const os =
    /iPhone|iPad|iPod/i.test(ua) ? 'iOS'
    : /Android/i.test(ua) ? 'Android'
    : /CrOS/i.test(ua) ? 'ChromeOS'
    : /Windows/i.test(ua) ? 'Windows'
    : /Mac OS X|Macintosh/i.test(ua) ? 'macOS'
    : /Linux/i.test(ua) ? 'Linux'
    : 'Other';

  return { device, browser, os };
}

function geoHeader(headers: Headers, name: string): string | null {
  const value = headers.get(name);
  if (!value) return null;
  let decoded = value;
  try { decoded = decodeURIComponent(value); } catch { /* keep raw */ }
  return clamp(decoded, 100);
}

// Props stay small and boring: a dozen short primitives. The key
// blocklist is a backstop, not a license — callers shouldn't be passing
// personal data in the first place.
const BLOCKED_PROP_KEY = /email|(^|_)name(_|$)|phone|password|token|secret|address|user_?id|customer|(^|_)card(_|$)|(^|_)ip(_|$)/i;

export function cleanProps(props: unknown): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  if (!props || typeof props !== 'object' || Array.isArray(props)) return out;
  for (const [rawKey, value] of Object.entries(props as Record<string, unknown>)) {
    if (Object.keys(out).length >= 12) break;
    const key = rawKey.trim().slice(0, 48);
    if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(key) || BLOCKED_PROP_KEY.test(key)) continue;
    if (typeof value === 'boolean') out[key] = value;
    else if (typeof value === 'number' && Number.isFinite(value)) out[key] = Math.round(value * 100) / 100;
    else if (typeof value === 'string') {
      const text = value.trim().slice(0, 120);
      // An email address in a string value is still an email address.
      if (text && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) out[key] = text;
    }
  }
  return out;
}

export async function recordEvent(input: RecordEventInput): Promise<void> {
  try {
    const headers = input.request?.headers;
    const parsed = headers ? parseUserAgent(headers.get('user-agent')) : null;
    // Server conversions don't say which page the form was on, but the
    // Referer does — that's how a watch created from a route page or a
    // checkout started from /pricing gets attributed to it. Only our
    // own host counts, though: a magic link clicked in Gmail arrives
    // with Gmail's Referer, and Gmail's path isn't a TripSignal page.
    let refererPath: string | null = null;
    const referer = headers?.get('referer');
    if (referer) {
      try {
        const url = new URL(referer);
        const own = headers?.get('host')?.toLowerCase();
        if (url.host.toLowerCase() === own || url.hostname === 'tripsignal.travel' || url.hostname.endsWith('.tripsignal.travel')) {
          refererPath = cleanPath(url.pathname);
        }
      } catch { /* not a URL */ }
    }
    const path = cleanPath(input.path) ?? refererPath;
    const screenWidth =
      typeof input.screenWidth === 'number' && Number.isFinite(input.screenWidth)
        ? Math.min(10000, Math.max(0, Math.round(input.screenWidth))) || null
        : null;

    await ensureSchema();
    await getDb().query(
      `insert into analytics_events
         (event_type, path, visitor_hash, session_id, referrer_host,
          utm_source, utm_medium, utm_campaign, device, browser, os,
          country, region, city, screen_width, props)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16::jsonb)`,
      [
        input.eventType,
        path,
        hashVisitorId(input.visitorId),
        clamp(input.sessionId, 64),
        referrerHost(input.referrer, headers?.get('host')),
        clamp(input.utmSource, 120),
        clamp(input.utmMedium, 120),
        clamp(input.utmCampaign, 200),
        parsed?.device ?? null,
        parsed?.browser ?? null,
        parsed?.os ?? null,
        headers ? geoHeader(headers, 'x-vercel-ip-country') : null,
        headers ? geoHeader(headers, 'x-vercel-ip-country-region') : null,
        headers ? geoHeader(headers, 'x-vercel-ip-city') : null,
        screenWidth,
        JSON.stringify(cleanProps(input.props)),
      ],
    );
  } catch (error) {
    // Analytics is never the reason a watch, signup or payment fails.
    console.error('TripSignal analytics record error:', error);
  }
}
