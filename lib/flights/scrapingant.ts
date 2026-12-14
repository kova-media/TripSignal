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
// That is why every daily check failed Dec 12-14 while credits still
// burned: consent pages parse to zero fares. Sending Google's consent
// cookies with the fetch returned the full flight page (ds:1 data) on
// every variant tested. Plain datacenter plus cookies was the most
// reliable (2/2 full pages); the US-exit pool drew verification pages
// half the time, so it is the retry, not the first attempt. Residential
// is not on the free plan (404 / verification page), so there is no
// residential attempt anymore. A page without flight data is
// treated as blocked so the caller can fall back to a direct fetch
// instead of parsing a wall.
//
// Mirrors the library's built-in BrightData integration: fetchHtml returns
// the Google Flights search page HTML and fast-flights-ts parses the fares
// out of it with parse().

const SCRAPINGANT_BASE = 'https://api.scrapingant.com/v2/general';
const CONSENT_COOKIES = 'CONSENT=YES+cb.20210720-07-p0.en+FX+410;SOCS=CAESHAgBEhIaAB';

function isBlockedPage(html: string): boolean {
  if (html.length < 1000) return true;
  if (html.includes('g-recaptcha') || html.includes('id="captcha"')) return true;
  if (html.includes('consent.google.com')) return true;
  if (html.includes('sgsync-verification')) return true;
  // A real Google Flights results page carries the ds:1 data script.
  // Anything else (consent wall, verification, sorry page) has no fares.
  if (!html.includes('class="ds:1"')) return true;
  return false;
}

export class ScrapingAntIntegration extends Integration {
  private apiKey: string;

  constructor(apiKey: string) {
    super();
    this.apiKey = apiKey;
  }

  async fetchHtml(q: Query | string, opts: IntegrationOptions = {}): Promise<string> {
    const url = typeof q === 'string' ? q : q.url();
    const attempts: Array<Record<string, string>> = [
      { browser: 'false', cookies: CONSENT_COOKIES },
      { browser: 'false', proxy_country: 'US', cookies: CONSENT_COOKIES },
    ];
    let lastError: Error | null = null;
    for (const params of attempts) {
      const qs = new URLSearchParams({ 'x-api-key': this.apiKey, url, ...params });
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), opts.timeout ?? 30000);
      try {
        const res = await fetch(`${SCRAPINGANT_BASE}?${qs}`, { signal: controller.signal });
        const html = await res.text();
        if (!res.ok) throw new Error(`ScrapingAnt error: HTTP ${res.status}`);
        if (isBlockedPage(html)) {
          lastError = new Error('ScrapingAnt returned a consent, verification, or empty page');
          continue;
        }
        return html;
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
      } finally {
        clearTimeout(timer);
      }
    }
    throw lastError ?? new Error('ScrapingAnt fetch failed');
  }
}
