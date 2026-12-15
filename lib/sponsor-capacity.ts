// Sponsor capacity by airport size (Damian, Dec 15, 2026). Tiers follow
// FAA CY2024 hub classification (enplanements, Sept 2025 release):
// large hubs cap 12, medium hubs 6, small hubs 3, smallest covered
// small hubs (under ~1M enplanements) 2. Airports we do not cover
// (e.g. tiny fields like Manhattan, KS MHK) cap 0: no sponsor slots.
// Cancun is not FAA-classified; treated as a large hub by traffic.
const LARGE = new Set(['ATL','DFW','DEN','ORD','LAX','JFK','CLT','LAS','MCO','MIA','PHX','SEA','SFO','EWR','IAH','BOS','MSP','FLL','LGA','DTW','PHL','SLC','BWI','IAD','SAN','DCA','TPA','BNA','AUS','HNL','MDW','CUN']);
const MEDIUM = new Set(['DAL','PDX','STL','RDU','HOU','SMF','MSY','MCI','SJC','SAT','RSW','SNA','OAK','IND','CLE','PIT','CVG','CMH','PBI','JAX','ONT','OGG','BDL','CHS','MKE','ANC','ABQ','OMA','BUF','BOI']);
const SMALLEST = new Set(['ECP','ICT','HSV','LEX','CID','MDT','CAE','JAN','LBB']);
import { COVERED_AIRPORTS } from './covered-airports';
const COVERED = new Set(COVERED_AIRPORTS);

export function sponsorCapacity(code: string): number {
  const c = code.trim().toUpperCase();
  if (!COVERED.has(c)) return 0;
  if (LARGE.has(c)) return 12;
  if (MEDIUM.has(c)) return 6;
  if (SMALLEST.has(c)) return 2;
  return 3;
}

export function sponsorTierLabel(code: string): string {
  const cap = sponsorCapacity(code);
  if (cap === 12) return 'Large hub · 12 spots';
  if (cap === 6) return 'Medium hub · 6 spots';
  if (cap === 3) return 'Small hub · 3 spots';
  if (cap === 2) return 'Small airport · 2 spots';
  return 'No sponsor spots';
}
