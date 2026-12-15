// Airports TripSignal covers with hub, destination, layover, lounge and
// sponsor pages (expanded Dec 15, 2026). The set is the FAA large- and
// medium-hub airports — roughly the top 100 US airports by passenger
// traffic — plus Cancún. This list is the single source of truth for
// coverage; lounge seed data, fare seeds and city photos are subsets of
// it, never the definition of it. Adding a code here creates its hub,
// destination, layover (once a guide exists), advertise availability and
// sitemap entries automatically.
export const COVERED_AIRPORTS: string[] = [
  'MCI',
  'ABQ', 'ALB', 'ANC', 'ATL', 'AUS', 'BDL', 'BHM', 'BNA', 'BOI', 'BOS',
  'BUF', 'BWI', 'BZN', 'CAE', 'CHS', 'CID', 'CLE', 'CLT', 'CMH', 'COS',
  'CUN', 'CVG', 'DAL', 'DCA', 'DEN', 'DFW', 'DSM', 'DTW', 'ECP', 'ELP', 'EWR',
  'FAT', 'FLL', 'GEG', 'GRR', 'GSP', 'HNL', 'HOU', 'HSV', 'IAD', 'IAH',
  'ICT', 'IND', 'JAN', 'JAX', 'JFK', 'KOA', 'LAS', 'LAX', 'LBB', 'LEX',
  'LGA', 'LGB', 'LIH', 'LIT', 'MCO', 'MDT', 'MDW', 'MEM', 'MIA', 'MKE', 'MSP',
  'MSN', 'MSY', 'MYR', 'OAK', 'OGG', 'OKC', 'OMA', 'ONT', 'ORD', 'ORF',
  'PBI', 'PDX', 'PHL', 'PHX', 'PIT', 'PNS', 'PSP', 'PWM', 'RDU', 'RIC',
  'RNO', 'ROC', 'RSW', 'SAN', 'SAT', 'SAV', 'SDF', 'SEA', 'SFO', 'SJC',
  'SLC', 'SMF', 'SNA', 'SRQ', 'STL', 'SYR', 'TPA', 'TUL', 'TUS', 'VPS',
  'XNA',
];
