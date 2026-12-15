import { Integration, type IntegrationOptions, type Query } from 'fast-flights-ts';

// ScrapingAnt — free tier, 10,000 credits/month, no card (Dec 4, 2026).
// Routes the Google Flights HTML fetch through ScrapingAnt's API so the
// request exits from their IPs instead of Vercel's shared egress IPs,
// which Google rate-limits.
//
// Credit cost (ScrapingAnt docs, Oct 2026): plain HTML datacenter 1;
// Google domains cost 10 on datacenter; residential browser=false 25;
// residential + JS 125. Failed requests cost 0.
//
// Dec 14, 2026 diagnosis (admin search-test): without consent cookies the
// datacenter fetch is IP roulette — Google serves its consent wall
// ("Before you continue", consent.google.com) to European exit IPs and a
// "Verifying..." page to others, and only sometimes the real flight page.
// Sending Google's consent cookies returned the full flight page (ds:1
// data) on the variants tested. Plain datacenter plus cookies was the
// most reliable (2/2 full pages); the US-exit pool drew verification
// pages half the time. Residential is not on the free plan.
//
// Dec 15, 2026: the consent fix only partly held — the 6:16 AM cron went
// 2 success / 3 error. It is still exit-IP roulette, so one blocked page
// must not end the search: each attempt exits from a fresh IP, so retry
// the plain pool (the most reliable variant) before the US pool, with a
// jittered pause between attempts so the burst does not look mechanical.
// Three attempts worst case, and only when pages come back blocked — a
// clean first page costs exactly what it cost before. The query URL also
// carried an empty hl= parameter; pin hl=en and gl=US so a European exit
// IP does not localize the response into a consent flow.
//
// Every attempt's outcome is classified (consent / verification /
// captcha / sorry / no-flight-data / http / timeout) and kept in a small
// in-process log. The provider replaces a ScrapingAnt failure with the
// direct-fetch error and then a generic "rate-limited" message, so
// callers that record run errors (lib/alerts.ts) read the log back to
// store the real cause instead.

const SCRAPINGANT_BASE = 'https://api.scrapingant.com/v2/general';
const CONSENT_COOKIES = 'CONSENT=YES+cb.20210720-07-p0.en+FX+410;SOCS=CAESHAgBEhIaAB';

export type ScrapingAntAttempt = {
  pool: 'datacenter' | 'us';
  outcome: string;
  ms: number;
};

export type ScrapingAntDiagnostic = {
  at: number;
  url: string;
  ok: boolean;
  attempts: ScrapingAntAttempt[];
};

const diagnostics: ScrapingAntDiagnostic[] = [];

// Most recent fetch outcomes in this process, newest last. Used to attach
// the real failure cause to admin run records.
export function recentScrapingAntDiagnostics(sinceMs: number): ScrapingAntDiagnostic[] {
  return diagnostics.filter((entry) => entry.at >= sinceMs);
}

export function summarizeScrapingAntDiagnostics(entries: ScrapingAntDiagnostic[]): string {
  return entries
    .map((entry) => entry.attempts.map((attempt) => `${attempt.pool}:${attempt.outcome}`).join(', '))
    .join(' | ');
}

function classifyPage(html: string): string | null {
  // Returns null for a real results page, else the block reason.
  if (html.length < 1000) return `empty(${html.length}b)`;
  if (html.includes('g-recaptcha') || html.includes('id="captcha"')) return 'captcha';
  if (html.includes('consent.google.com') || html.includes('Before you continue')) return 'consent';
  if (html.includes('sgsync-verification') || html.includes('Verifying')) return 'verification';
  if (html.includes('/sorry/') || html.toLowerCase().includes('unusual traffic')) return 'sorry';
  if (html.includes('errorHasStatus')) return 'google-error';
  // A real Google Flights results page carries the ds:1 data script.
  // Anything else has no fares to parse.
  if (!html.includes('class="ds:1"')) return `no-flight-data(${html.length}b)`;
  return null;
}

function pinLocale(rawUrl: string): string {
  try {
    const url = new URL(rawUrl);
    url.searchParams.set('hl', 'en');
    url.searchParams.set('gl', 'US');
    if (!url.searchParams.get('curr')) url.searchParams.set('curr', 'USD');
    return url.toString();
  } catch {
    return rawUrl;
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class ScrapingAntIntegration extends Integration {
  private apiKey: string;

  constructor(apiKey: string) {
    super();
    this.apiKey = apiKey;
  }

  async fetchHtml(q: Query | string, opts: IntegrationOptions = {}): Promise<string> {
    const url = pinLocale(typeof q === 'string' ? q : q.url());
    // Plain pool twice (fresh exit IP each time, most reliable Dec 14),
    // US pool last. Retries happen only on a blocked/failed page.
    const attempts: Array<{ pool: 'datacenter' | 'us'; params: Record<string, string> }> = [
      { pool: 'datacenter', params: { browser: 'false', cookies: CONSENT_COOKIES } },
      { pool: 'datacenter', params: { browser: 'false', cookies: CONSENT_COOKIES } },
      { pool: 'us', params: { browser: 'false', proxy_country: 'US', cookies: CONSENT_COOKIES } },
    ];
    const diagnostic: ScrapingAntDiagnostic = { at: Date.now(), url, ok: false, attempts: [] };
    let lastError: Error | null = null;
    try {
      for (let i = 0; i < attempts.length; i += 1) {
        if (i > 0) await sleep(1500 + Math.random() * 2000);
        const { pool, params } = attempts[i]!;
        const started = Date.now();
        const qs = new URLSearchParams({ 'x-api-key': this.apiKey, url, ...params });
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), Math.max(opts.timeout ?? 0, 20000));
        try {
          const res = await fetch(`${SCRAPINGANT_BASE}?${qs}`, { signal: controller.signal });
          const html = await res.text();
          if (!res.ok) {
            diagnostic.attempts.push({ pool, outcome: `http-${res.status}`, ms: Date.now() - started });
            lastError = new Error(`ScrapingAnt error: HTTP ${res.status}`);
            // Auth/quota errors will not heal on a fresh exit IP.
            if (res.status === 401 || res.status === 403) break;
            continue;
          }
          const blocked = classifyPage(html);
          if (blocked) {
            diagnostic.attempts.push({ pool, outcome: blocked, ms: Date.now() - started });
            lastError = new Error(`ScrapingAnt returned a blocked page (${blocked})`);
            continue;
          }
          diagnostic.attempts.push({ pool, outcome: 'ok', ms: Date.now() - started });
          diagnostic.ok = true;
          return html;
        } catch (error) {
          const timedOut = error instanceof Error && error.name === 'AbortError';
          diagnostic.attempts.push({
            pool,
            outcome: timedOut ? 'timeout' : 'network-error',
            ms: Date.now() - started,
          });
          lastError = error instanceof Error ? error : new Error(String(error));
        } finally {
          clearTimeout(timer);
        }
      }
      const summary = diagnostic.attempts.map((a) => `${a.pool}:${a.outcome}`).join(', ');
      throw new Error(`ScrapingAnt fetch failed (${summary})${lastError ? `: ${lastError.message}` : ''}`);
    } finally {
      diagnostics.push(diagnostic);
      if (diagnostics.length > 50) diagnostics.splice(0, diagnostics.length - 50);
    }
  }
}
