import { Integration, type IntegrationOptions, type Query } from 'fast-flights-ts';

// ScrapingAnt — free tier, 10,000 credits/month, no card (Dec 4, 2026).
// Routes the Google Flights HTML fetch through ScrapingAnt's API so the
// request exits from their IPs instead of Vercel's shared egress IPs,
// which Google rate-limits.
//
// Credit cost (ScrapingAnt docs, Oct 2026): plain HTML datacenter 1;
// Google domains cost 10 on datacenter; residential browser=false 25;
// residential + JS 125. Start cheap (browser=false, datacenter) and step
// up to residential only when the cheap fetch is blocked or empty.
// Failed requests cost 0, so a blocked fetch that we retry on residential
// only pays for the one that returns a page.
//
// Mirrors the library's built-in BrightData integration: fetchHtml returns
// the Google Flights search page HTML and fast-flights-ts parses the fares
// out of it with parse().

const SCRAPINGANT_BASE = 'https://api.scrapingant.com/v2/general';

export class ScrapingAntIntegration extends Integration {
  private apiKey: string;

  constructor(apiKey: string) {
    super();
    this.apiKey = apiKey;
  }

  async fetchHtml(q: Query | string, opts: IntegrationOptions = {}): Promise<string> {
    const url = typeof q === 'string' ? q : q.url();
    const attempts: Array<Record<string, string>> = [
      { browser: 'false' },
      { browser: 'false', proxy_type: 'residential' },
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
        if (html.includes('g-recaptcha') || html.includes('id="captcha"') || html.length < 1000) {
          lastError = new Error('ScrapingAnt returned a captcha or empty page');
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
