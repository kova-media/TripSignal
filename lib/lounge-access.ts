import { LOUNGE_SEED_DATA, type LoungeSeedEntry } from '@/lib/lounge-seed-data';

// Lounge access checker (Dec 14, 2026). Zero-credit by design: this reads
// only the stored, verified seed records in lib/lounge-seed-data.ts.
// The airport list and every count below are derived from that seed at
// module load, so expanding the seed expands this checker with no code
// change here. It
// never calls the live Priority Pass lookup in lib/lounges-live.ts and
// never touches the database, so it cannot trigger a search or a scrape.
//
// Access is encoded in the seed data as free-text strings per lounge
// (access_methods), e.g. "Priority Pass", "Delta Sky Club membership",
// "Delta One ticket", "Day pass". The methods below are matched against
// those strings exactly as written — a lounge only appears when one of
// its recorded access strings names that method, and the page shows the
// matched strings verbatim so conditions ("same-day Delta flight",
// "qualifying international itineraries", visit caps) stay visible.
// Nothing is inferred: a method the data does not name for a lounge is
// not claimed for it, and null fields stay unknown.

export type LoungeAccessMethodId =
  | 'priority-pass'
  | 'airline-club-membership'
  | 'premium-cabin'
  | 'day-pass'
  | 'amex-platinum-centurion'
  | 'capital-one'
  | 'chase'
  | 'other-networks'
  | 'military';

export type LoungeAccessMethod = {
  id: LoungeAccessMethodId;
  label: string;
  // Shown under the picker so visitors know what the match means.
  hint: string;
  pattern: RegExp;
};

export const LOUNGE_ACCESS_METHODS: LoungeAccessMethod[] = [
  {
    id: 'priority-pass',
    label: 'Priority Pass',
    hint: 'Lounges whose records list Priority Pass, including card-issued Priority Pass Select where the record says so.',
    pattern: /priority pass/i,
  },
  {
    id: 'airline-club-membership',
    label: 'Airline club membership',
    hint: 'Lounges whose records list a club membership (Delta Sky Club, Admirals Club, United Club, Alaska Lounge, Global Lounge Network).',
    pattern: /(sky club|admirals club|united club|alaska lounge\+?|global lounge network) membership|alaska lounge\+ members/i,
  },
  {
    id: 'premium-cabin',
    label: 'Premium-cabin ticket',
    hint: 'Lounges whose records list a First/Business or other premium-cabin ticket. Most require a qualifying (often international) itinerary — the exact condition is shown per lounge.',
    pattern:
      /premium cabin|premium business|premium economy|first\/business|business \/ first|business class|first class|delta one|polaris|upper class|club world|signature class|clase premier/i,
  },
  {
    id: 'day-pass',
    label: 'Day pass / paid entry',
    hint: 'Lounges whose records list a day pass, one-time pass, or other paid entry. Prices are shown only where the record publishes one.',
    pattern:
      /day pass|one-day pass|one-time pass|single[ -]visit pass|single-entry|club pass|paid (walk-up|entry|access|hourly|pass|lounge access)|walk-in/i,
  },
  {
    id: 'amex-platinum-centurion',
    label: 'Amex Platinum / Centurion',
    hint: 'Lounges whose records list an American Express Platinum or Centurion card. Delta SkyMiles Reserve on its own is not counted here.',
    pattern: /(american express|amex) platinum|platinum card|business platinum|platinum amex|centurion/i,
  },
  {
    id: 'capital-one',
    label: 'Capital One card',
    hint: 'Lounges whose records list a Capital One card (Venture X, Venture, Spark Miles).',
    pattern: /capital one|venture|spark miles/i,
  },
  {
    id: 'chase',
    label: 'Chase card',
    hint: 'Lounges whose records list a Chase card (Sapphire Reserve, J.P. Morgan Reserve, Ritz-Carlton).',
    pattern: /chase sapphire|j\.p\. morgan reserve|ritz-carlton/i,
  },
  {
    id: 'other-networks',
    label: 'LoungeKey / DragonPass / other networks',
    hint: 'Lounges whose records list LoungeKey, DragonPass, Visa Airport Companion, Mastercard Travel Pass, or Diners Club.',
    pattern: /loungekey|dragonpass|visa airport companion|mastercard travel pass|diners club/i,
  },
  {
    id: 'military',
    label: 'Military / USO eligibility',
    hint: 'Lounges whose records list USO or military-ID eligibility.',
    pattern: /uso|military|gold star|dod id/i,
  },
];

export function isLoungeAccessMethodId(value: string | undefined | null): value is LoungeAccessMethodId {
  return LOUNGE_ACCESS_METHODS.some((method) => method.id === value);
}

export function loungeAccessMethod(id: LoungeAccessMethodId): LoungeAccessMethod {
  return LOUNGE_ACCESS_METHODS.find((method) => method.id === id)!;
}

// Every airport present in the seed data (MCI first, then alphabetical —
// same order as the airport hub pages), with how many lounge records we
// hold for each. Data-driven on purpose: do not hardcode the airport set
// or any lounge/airport count anywhere downstream of this.
export const LOUNGE_ACCESS_AIRPORTS: Array<{ code: string; loungeCount: number }> = [
  ...new Set(LOUNGE_SEED_DATA.map((entry) => entry.airport)),
]
  .sort((a, b) => (a === 'MCI' ? -1 : b === 'MCI' ? 1 : a.localeCompare(b)))
  .map((code) => ({
    code,
    loungeCount: LOUNGE_SEED_DATA.filter((entry) => entry.airport === code).length,
  }));

// Total verified lounge records across every tracked airport.
export const LOUNGE_ACCESS_TOTAL: number = LOUNGE_SEED_DATA.length;

export function isLoungeAccessAirport(code: string | undefined | null): boolean {
  const normalized = String(code ?? '').trim().toUpperCase();
  return LOUNGE_ACCESS_AIRPORTS.some((airport) => airport.code === normalized);
}

// Most recent verification date in the seed records, for the page's
// "details can change" note. Null if no record carries one.
export const LOUNGE_ACCESS_LAST_VERIFIED: string | null =
  LOUNGE_SEED_DATA.map((entry) => entry.last_verified_at)
    .filter((value): value is string => Boolean(value))
    .sort()
    .at(-1) ?? null;

export type LoungeAccessMatch = {
  lounge: LoungeSeedEntry;
  // The recorded access strings that name the chosen method, verbatim.
  matchedAccess: string[];
};

export type LoungeAccessResult = {
  airport: string;
  method: LoungeAccessMethod;
  // Every lounge record we hold for the airport, matched or not — the
  // denominator, so "3 of 12" never reads as "only 3 exist".
  totalAtAirport: number;
  matches: LoungeAccessMatch[];
};

export function getLoungeAccess(airport: string, methodId: LoungeAccessMethodId): LoungeAccessResult {
  const code = airport.trim().toUpperCase();
  const method = loungeAccessMethod(methodId);
  const atAirport = LOUNGE_SEED_DATA.filter((entry) => entry.airport === code);
  const matches = atAirport
    .map((lounge) => ({
      lounge,
      matchedAccess: lounge.access_methods.filter((access) => method.pattern.test(access)),
    }))
    .filter((match) => match.matchedAccess.length > 0)
    .sort((a, b) => a.lounge.name.localeCompare(b.lounge.name));
  return { airport: code, method, totalAtAirport: atAirport.length, matches };
}
