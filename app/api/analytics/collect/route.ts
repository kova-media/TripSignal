import { after } from 'next/server';
import {
  CLIENT_EVENT_TYPES,
  cleanPath,
  isBot,
  recordEvent,
  type AnalyticsEventType,
  type AnalyticsProps,
} from '@/lib/analytics';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

// The browser beacon's endpoint. It answers 204 to everything — good
// events, bots, junk, cross-site posts alike — because there's nothing
// useful to tell a beacon, and a distinguishable response only teaches
// whoever is probing what got through.
//
// Only pageview / heartbeat / tool_use / guide_filter are accepted
// here. Watches, signups and purchases are recorded by the server code
// that actually creates them, so revenue in the dashboard can't be
// faked with a curl command.

const MAX_BODY_BYTES = 4096;
const ID_PATTERN = /^[A-Za-z0-9-]{8,64}$/;

function noContent() {
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}

function id(value: unknown): string | null {
  return typeof value === 'string' && ID_PATTERN.test(value) ? value : null;
}

function text(value: unknown, max: number): string | null {
  return typeof value === 'string' ? value.slice(0, max) : null;
}

export async function POST(request: Request) {
  try {
    const headers = request.headers;

    if (isBot(headers.get('user-agent'))) return noContent();
    // The beacon already checks this before sending; honoring it here
    // too means a stale cached script can't override the visitor.
    if (headers.get('dnt') === '1' || headers.get('sec-gpc') === '1') return noContent();

    // Same-origin, as far as the browser will tell us. sendBeacon sends
    // Origin on POST, and modern browsers send Sec-Fetch-Site. A missing
    // header isn't proof of anything, so only an actual mismatch drops
    // the event.
    const fetchSite = headers.get('sec-fetch-site');
    if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'same-site' && fetchSite !== 'none') {
      return noContent();
    }
    const origin = headers.get('origin');
    const host = headers.get('host');
    if (origin && host) {
      let originHost: string | null = null;
      try { originHost = new URL(origin).host; } catch { /* malformed */ }
      if (!originHost || originHost.toLowerCase() !== host.toLowerCase()) return noContent();
    }

    // A real visitor is a heartbeat a minute plus however fast they
    // click around. 120 a minute per IP leaves plenty of room for a
    // shared office or carrier NAT while still bounding a flood.
    // In-memory per instance, like the rest of lib/rate-limit.ts.
    const ip = getClientIp(request);
    if (ip !== 'unknown' && !checkRateLimit(`analytics:${ip}`, 120, 60 * 1000)) return noContent();

    // sendBeacon posts text/plain (a JSON content type would force a
    // preflight it can't do), and the fetch fallback matches it, so
    // read text and parse it ourselves either way.
    const raw = await request.text();
    if (!raw || raw.length > MAX_BODY_BYTES) return noContent();
    let body: Record<string, unknown>;
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return noContent();
      body = parsed as Record<string, unknown>;
    } catch {
      return noContent();
    }

    const eventType = typeof body.type === 'string' ? body.type : '';
    if (!CLIENT_EVENT_TYPES.has(eventType)) return noContent();

    // cleanPath drops query strings and refuses /admin, /api and
    // /_next, so the admin dashboard can't count itself even if a
    // beacon somehow fires there.
    const path = cleanPath(body.path);
    if (!path) return noContent();

    const event = {
      eventType: eventType as AnalyticsEventType,
      path,
      visitorId: id(body.visitorId),
      sessionId: id(body.sessionId),
      referrer: text(body.referrer, 2048),
      utmSource: text(body.utmSource, 120),
      utmMedium: text(body.utmMedium, 120),
      utmCampaign: text(body.utmCampaign, 200),
      screenWidth: typeof body.screenWidth === 'number' ? body.screenWidth : null,
      props: (body.props && typeof body.props === 'object' && !Array.isArray(body.props)
        ? body.props
        : {}) as AnalyticsProps,
      request,
    };

    // Insert after the response: the beacon doesn't wait on Postgres,
    // and after() keeps the function alive long enough to finish it.
    after(async () => { await recordEvent(event); });
    return noContent();
  } catch (error) {
    console.error('TripSignal analytics collect error:', error);
    return noContent();
  }
}
