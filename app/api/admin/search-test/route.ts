import { NextResponse } from 'next/server';
import { createQuery, getFlights, Passengers } from 'fast-flights-ts';
import { requireAdmin, isAdminError } from '@/lib/admin';
import { ScrapingAntIntegration, recentScrapingAntDiagnostics } from '@/lib/flights/scrapingant';
import { fallbackUsage } from '@/lib/flights/fallback-shared';
import { travelpayoutsConfigured } from '@/lib/flights/travelpayouts';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 120;

// Admin-only diagnostic (Dec 14, 2026): every daily alert check has been
// failing with the generic "rate-limited" error while ScrapingAnt credits
// are still being consumed, so pages come back but no fares parse out.
// This runs one fixed MCI-LAS search three ways and reports what each
// layer actually returns, without exposing any key.
function markers(html: string) {
  const lower = html.toLowerCase();
  const title = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] ?? null;
  return {
    length: html.length,
    title,
    recaptcha: lower.includes('g-recaptcha'),
    captchaId: lower.includes('id="captcha"'),
    unusualTraffic: lower.includes('unusual traffic'),
    consent: lower.includes('consent.google') || lower.includes('before you continue'),
    afInitData: html.includes('AF_initDataCallback'),
    ds1: html.includes('class="ds:1"'),
    flightData: html.includes('ds:1') || lower.includes('flight'),
    sorry: lower.includes('/sorry/'),
  };
}

async function rawScrapingAnt(apiKey: string, url: string, params: Record<string, string>) {
  const qs = new URLSearchParams({ 'x-api-key': apiKey, url, ...params });
  try {
    const res = await fetch(`https://api.scrapingant.com/v2/general?${qs}`, {
      signal: AbortSignal.timeout(45000),
    });
    const html = await res.text();
    return { status: res.status, ok: res.ok, ...markers(html), head: html.slice(0, 300) };
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}

export async function GET() {
  try {
    await requireAdmin();
    const departure = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
    const ret = new Date(Date.now() + 37 * 86400000).toISOString().slice(0, 10);
    const query = createQuery({
      flights: [
        { date: departure, from_airport: 'MCI', to_airport: 'LAS' },
        { date: ret, from_airport: 'LAS', to_airport: 'MCI' },
      ],
      seat: 'economy',
      trip: 'round-trip',
      passengers: new Passengers({ adults: 1 }),
      currency: 'USD',
    });
    const url = query.url();
    const apiKey = process.env.SCRAPINGANT_API_KEY;
    const report: Record<string, unknown> = {
      route: `MCI-LAS ${departure} to ${ret}`,
      scrapingAntKeySet: Boolean(apiKey),
      // Free-fallback layer (Dec 15, 2026): configured flags and this
      // month's usage vs cap. No live fallback call here — the
      // diagnostic must not burn free quota.
      fallbacks: await fallbackUsage(),
      travelpayoutsCachedConfigured: travelpayoutsConfigured(),
    };
    if (apiKey) {
      report.datacenter = await rawScrapingAnt(apiKey, url, { browser: 'false' });
      report.residential = await rawScrapingAnt(apiKey, url, {
        browser: 'false',
        proxy_type: 'residential',
      });
      report.usDatacenter = await rawScrapingAnt(apiKey, url, {
        browser: 'false',
        proxy_country: 'US',
      });
      report.usDatacenterCookies = await rawScrapingAnt(apiKey, url, {
        browser: 'false',
        proxy_country: 'US',
        cookies: 'CONSENT=YES+cb.20210720-07-p0.en+FX+410;SOCS=CAESHAgBEhIaAB',
      });
      report.datacenterCookies = await rawScrapingAnt(apiKey, url, {
        browser: 'false',
        cookies: 'CONSENT=YES+cb.20210720-07-p0.en+FX+410;SOCS=CAESHAgBEhIaAB',
      });
      try {
        const results = await getFlights(query, {
          timeout: 15000,
          maxRetries: 0,
          integration: new ScrapingAntIntegration(apiKey),
        });
        report.viaScrapingAnt = {
          offers: results.length,
          cheapest: results.length ? Math.min(...results.map((r) => r.price)) : null,
          attempts: recentScrapingAntDiagnostics(Date.now() - 120000).at(-1)?.attempts ?? [],
        };
      } catch (error) {
        report.viaScrapingAnt = {
          error: error instanceof Error ? error.message : String(error),
          attempts: recentScrapingAntDiagnostics(Date.now() - 120000).at(-1)?.attempts ?? [],
        };
      }
    }
    try {
      const results = await getFlights(query, { timeout: 15000, maxRetries: 0 });
      report.direct = {
        offers: results.length,
        cheapest: results.length ? Math.min(...results.map((r) => r.price)) : null,
      };
    } catch (error) {
      report.direct = { error: error instanceof Error ? error.message : String(error) };
    }
    return NextResponse.json(report);
  } catch (error) {
    if (isAdminError(error)) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Diagnostic failed.' },
      { status: 500 },
    );
  }
}
