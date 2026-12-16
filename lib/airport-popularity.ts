// Airport order by size/popularity (roughly FAA passenger traffic).
// Damian Dec 16, 2026: MCI is never first or top-10 by default anywhere;
// it sits in its natural place among medium hubs.
export const POPULAR_AIRPORTS = [
  'ATL','DFW','DEN','ORD','LAX','JFK','CLT','LAS','MCO','MIA','PHX','SEA',
  'SFO','EWR','IAH','BOS','MSP','FLL','LGA','DTW','PHL','SLC','SAN','BWI',
  'IAD','DCA','MDW','TPA','AUS','BNA','DAL','HOU','PDX','STL','RDU','SMF',
  'MSY','SJC','SAT','RSW','SNA','OAK','IND','CLE','PIT','CVG','CMH','PBI',
  'JAX','ONT','OGG','BDL','CHS','MKE','ANC','ABQ','OMA','BUF','BOI','MCI',
];
export function compareAirportPopularity(a: string, b: string): number {
  const ai = POPULAR_AIRPORTS.indexOf(a), bi = POPULAR_AIRPORTS.indexOf(b);
  if (ai !== -1 && bi !== -1) return ai - bi;
  if (ai !== -1) return -1;
  if (bi !== -1) return 1;
  return a.localeCompare(b);
}
