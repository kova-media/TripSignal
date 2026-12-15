// Free-fallback search chain (Dec 15, 2026, Damian approved).
//
// Order: existing provider first (ScrapingAnt scraper, or FlightPowers
// if RAPIDAPI_KEY ever returns), then SerpApi, then HasData. The
// fallbacks run ONLY when the primary throws — which in provider.ts
// means every sampled search failed (blocked pages / rate limit) with
// zero offers. A successful primary result, including a genuine
// zero-fare success, never burns fallback quota.
//
// This wrapper lives outside provider.ts on purpose: provider.ts
// carries the staged, undeployed airline-filter fix (Dec 7, 2026,
// awaiting Damian's call on the Budapest watch), and this batch must
// not deploy it. Callers that need rescue (alert cron, rebooking)
// import getChainedFlightProvider; interactive tools keep the plain
// provider so a public page can never drain the free quotas. Seed
// routes keep the plain provider too — they have the Travelpayouts
// cached path instead (lib/flights/travelpayouts.ts).

import { getFlightProvider } from './provider';
import { fallbackConfigured, recordFallbackDiagnostic } from './fallback-shared';
import { searchSerpApi } from './serpapi';
import { searchHasData } from './hasdata';
import type { FlightOffer, FlightProvider, FlightSearchCriteria } from './types';

class ChainedFlightProvider implements FlightProvider {
  readonly name: string;
  private primary: FlightProvider;

  constructor(primary: FlightProvider) {
    this.primary = primary;
    // Keep the primary's name: callers branch on it (inter-alert gaps).
    this.name = primary.name;
  }

  async search(criteria: FlightSearchCriteria): Promise<FlightOffer[]> {
    try {
      return await this.primary.search(criteria);
    } catch (primaryError) {
      const primaryMessage = primaryError instanceof Error ? primaryError.message : String(primaryError);
      const fallbacks: Array<{ name: 'serpapi' | 'hasdata'; run: () => Promise<FlightOffer[]> }> = [
        { name: 'serpapi', run: () => searchSerpApi(criteria) },
        { name: 'hasdata', run: () => searchHasData(criteria) },
      ];
      const configured = fallbacks.filter((fallback) => fallbackConfigured(fallback.name));
      if (configured.length === 0) {
        recordFallbackDiagnostic('chain', 'no-fallback-configured');
        throw primaryError;
      }
      const failures: string[] = [];
      for (const fallback of configured) {
        try {
          const offers = await fallback.run();
          if (offers.length > 0) {
            recordFallbackDiagnostic('chain', `rescued-by-${fallback.name}(${offers.length} offers)`);
            return offers;
          }
          failures.push(`${fallback.name}: no fares`);
        } catch (error) {
          failures.push(`${fallback.name}: ${error instanceof Error ? error.message : String(error)}`);
        }
      }
      recordFallbackDiagnostic('chain', `all-fallbacks-failed(${failures.join('; ').slice(0, 160)})`);
      throw new Error(`${primaryMessage} Fallbacks also failed: ${failures.join('; ')}`);
    }
  }
}

export function getChainedFlightProvider(): FlightProvider {
  return new ChainedFlightProvider(getFlightProvider());
}
