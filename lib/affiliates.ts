import { COVERED_AIRPORTS } from './covered-airports';

export type AffiliateVertical = 'hotels' | 'cars' | 'activities' | 'transfers' | 'parking' | 'insurance' | 'sim' | 'trains_buses';

export interface AffiliateContext {
  destination?: string;
  destinationCity?: string;
  destinationCountryCode?: string;
  origin?: string;
  departureDate?: string;
  returnDate?: string;
  passengers?: string;
  alertId?: string;
  signalId?: string;
}

interface AffiliateProvider {
  key: string;
  name: string;
  verticals: AffiliateVertical[];
  envKey: string;
  defaultDestination?: string;
}

const providers: AffiliateProvider[] = [
  { key: 'klook', name: 'Klook', verticals: ['hotels'], envKey: 'TRIPSIGNAL_AFFILIATE_KLOOK_HOTELS_URL', defaultDestination: 'https://klook.tpo.mx/O9U20LAg' },
  { key: 'discovercars', name: 'Discover Cars', verticals: ['cars'], envKey: 'TRIPSIGNAL_AFFILIATE_DISCOVERCARS_URL', defaultDestination: 'https://www.discovercars.com/?a_aid=Damian' },
  { key: 'klook', name: 'Klook', verticals: ['activities'], envKey: 'TRIPSIGNAL_AFFILIATE_KLOOK_ACTIVITIES_URL', defaultDestination: 'https://klook.tpo.mx/zExsNd44' },
  { key: 'kiwitaxi', name: 'Kiwitaxi', verticals: ['transfers'], envKey: 'TRIPSIGNAL_AFFILIATE_KIWITAXI_URL', defaultDestination: 'https://kiwitaxi.tpo.mx/b1AKHy0t' },
  { key: 'awin-parking', name: 'Airport Parking', verticals: ['parking'], envKey: 'TRIPSIGNAL_AFFILIATE_PARKING_URL' },
  { key: 'ekta', name: 'EKTA', verticals: ['insurance'], envKey: 'TRIPSIGNAL_AFFILIATE_INSURANCE_URL', defaultDestination: 'https://ektatraveling.tpo.mx/EXezz7j8' },
  { key: 'yesim', name: 'Yesim', verticals: ['sim'], envKey: 'TRIPSIGNAL_AFFILIATE_YESIM_URL', defaultDestination: 'https://yesim.tpo.mx/C8mknDqd' },
  { key: 'klook', name: 'Klook', verticals: ['trains_buses'], envKey: 'TRIPSIGNAL_AFFILIATE_KLOOK_TRAINS_BUSES_URL', defaultDestination: 'https://klook.tpo.mx/UMVxCcwo' },
];

const verticalLabels: Record<AffiliateVertical, string> = {
  hotels: 'Hotels', cars: 'Rental cars', activities: 'Things to do', transfers: 'Airport transfers', parking: 'Airport parking', insurance: 'Travel insurance', sim: 'SIM cards', trains_buses: 'Trains & buses',
};

const discoverCarsCountrySlugs: Record<string, string> = {
  AR: 'argentina', AT: 'austria', AU: 'australia', BE: 'belgium', BR: 'brazil', CA: 'canada', CH: 'switzerland', CL: 'chile', CN: 'china',
  CZ: 'czech-republic', DE: 'germany', DK: 'denmark', ES: 'spain', FR: 'france', GB: 'united-kingdom', GR: 'greece', HR: 'croatia',
  HU: 'hungary', IE: 'ireland', IN: 'india', IT: 'italy-mainland', JP: 'japan', KR: 'south-korea', MX: 'mexico', NL: 'netherlands',
  NZ: 'new-zealand', PT: 'portugal', SG: 'singapore', TH: 'thailand', TR: 'turkey', US: 'united-states', ZA: 'south-africa',
};

const destinationMetadataByIata: Record<string, { city: string; countryCode: string }> = {
  ATL: { city: 'Atlanta', countryCode: 'US' }, BOS: { city: 'Boston', countryCode: 'US' }, BWI: { city: 'Baltimore', countryCode: 'US' }, CLT: { city: 'Charlotte', countryCode: 'US' },
  DCA: { city: 'Washington', countryCode: 'US' }, DEN: { city: 'Denver', countryCode: 'US' }, DFW: { city: 'Dallas', countryCode: 'US' }, DTW: { city: 'Detroit', countryCode: 'US' },
  EWR: { city: 'Newark', countryCode: 'US' }, FLL: { city: 'Fort Lauderdale', countryCode: 'US' }, IAH: { city: 'Houston', countryCode: 'US' }, JFK: { city: 'New York', countryCode: 'US' },
  LAX: { city: 'Los Angeles', countryCode: 'US' }, LAS: { city: 'Las Vegas', countryCode: 'US' }, LGA: { city: 'New York', countryCode: 'US' }, MCO: { city: 'Orlando', countryCode: 'US' },
  MIA: { city: 'Miami', countryCode: 'US' }, MSP: { city: 'Minneapolis', countryCode: 'US' }, ORD: { city: 'Chicago', countryCode: 'US' }, PHL: { city: 'Philadelphia', countryCode: 'US' },
  PHX: { city: 'Phoenix', countryCode: 'US' }, SAN: { city: 'San Diego', countryCode: 'US' }, SEA: { city: 'Seattle', countryCode: 'US' }, SFO: { city: 'San Francisco', countryCode: 'US' },
  SLC: { city: 'Salt Lake City', countryCode: 'US' }, STL: { city: 'St. Louis', countryCode: 'US' }, TPA: { city: 'Tampa', countryCode: 'US' }, YYZ: { city: 'Toronto', countryCode: 'CA' },
  YVR: { city: 'Vancouver', countryCode: 'CA' }, YUL: { city: 'Montreal', countryCode: 'CA' }, AMS: { city: 'Amsterdam', countryCode: 'NL' }, ATH: { city: 'Athens', countryCode: 'GR' },
  BCN: { city: 'Barcelona', countryCode: 'ES' }, BER: { city: 'Berlin', countryCode: 'DE' }, BRU: { city: 'Brussels', countryCode: 'BE' }, CDG: { city: 'Paris', countryCode: 'FR' },
  CPH: { city: 'Copenhagen', countryCode: 'DK' }, DUB: { city: 'Dublin', countryCode: 'IE' }, FCO: { city: 'Rome', countryCode: 'IT' }, FRA: { city: 'Frankfurt', countryCode: 'DE' },
  GVA: { city: 'Geneva', countryCode: 'CH' }, LHR: { city: 'London', countryCode: 'GB' }, LGW: { city: 'London', countryCode: 'GB' }, STN: { city: 'London', countryCode: 'GB' },
  LTN: { city: 'London', countryCode: 'GB' }, LCY: { city: 'London', countryCode: 'GB' }, LIS: { city: 'Lisbon', countryCode: 'PT' }, MAD: { city: 'Madrid', countryCode: 'ES' },
  MXP: { city: 'Milan', countryCode: 'IT' }, LIN: { city: 'Milan', countryCode: 'IT' }, MUC: { city: 'Munich', countryCode: 'DE' }, PRG: { city: 'Prague', countryCode: 'CZ' },
  VIE: { city: 'Vienna', countryCode: 'AT' }, ZRH: { city: 'Zurich', countryCode: 'CH' }, BUD: { city: 'Budapest', countryCode: 'HU' }, ZAG: { city: 'Zagreb', countryCode: 'HR' },
  VCE: { city: 'Venice', countryCode: 'IT' }, NCE: { city: 'Nice', countryCode: 'FR' }, IST: { city: 'Istanbul', countryCode: 'TR' }, NRT: { city: 'Tokyo', countryCode: 'JP' },
  HND: { city: 'Tokyo', countryCode: 'JP' }, ICN: { city: 'Seoul', countryCode: 'KR' }, GMP: { city: 'Seoul', countryCode: 'KR' }, PEK: { city: 'Beijing', countryCode: 'CN' },
  PKX: { city: 'Beijing', countryCode: 'CN' }, PVG: { city: 'Shanghai', countryCode: 'CN' }, HKG: { city: 'Hong Kong', countryCode: 'HK' }, SIN: { city: 'Singapore', countryCode: 'SG' },
  BKK: { city: 'Bangkok', countryCode: 'TH' }, DEL: { city: 'Delhi', countryCode: 'IN' }, BOM: { city: 'Mumbai', countryCode: 'IN' }, DXB: { city: 'Dubai', countryCode: 'AE' },
  DOH: { city: 'Doha', countryCode: 'QA' }, JNB: { city: 'Johannesburg', countryCode: 'ZA' }, CPT: { city: 'Cape Town', countryCode: 'ZA' }, GRU: { city: 'Sao Paulo', countryCode: 'BR' },
  EZE: { city: 'Buenos Aires', countryCode: 'AR' }, SCL: { city: 'Santiago', countryCode: 'CL' }, MEX: { city: 'Mexico City', countryCode: 'MX' }, CUN: { city: 'Cancun', countryCode: 'MX' },
  SYD: { city: 'Sydney', countryCode: 'AU' }, MEL: { city: 'Melbourne', countryCode: 'AU' }, AKL: { city: 'Auckland', countryCode: 'NZ' },
};

// US/Canada/Cancún IDs verified Dec 17, 2026: each ID came from an
// indexed Klook destination URL, then the hotel city page was opened
// and its title checked against the city. Newark and St. Louis have no
// Klook city page at all (Newark maps to New York below, which is where
// EWR travelers are headed anyway; St. Louis simply gets no Klook
// cards). Salt Lake City is hotels-only — its destination page 404s.
const klookCities: Record<string, { id: number; page: string; dest: string | null }> = {
  atlanta: { id: 365257, page: '365257-atlanta-hotels', dest: 'atlanta' },
  baltimore: { id: 700852, page: '700852-baltimore-hotels', dest: 'baltimore' },
  boston: { id: 167, page: '167-boston-hotels', dest: 'boston' },
  cancun: { id: 540, page: '540-cancun-hotels', dest: 'cancun' },
  charlotte: { id: 700838, page: '700838-charlotte-hotels', dest: 'charlotte' },
  chicago: { id: 701807, page: '701807-chicago-hotels', dest: 'chicago' },
  dallas: { id: 76792, page: '76792-dallas-hotels', dest: 'dallas' },
  denver: { id: 365301, page: '365301-denver-hotels', dest: 'denver' },
  detroit: { id: 700931, page: '700931-detroit-hotels', dest: 'detroit' },
  'fort lauderdale': { id: 365261, page: '365261-fort-lauderdale-hotels', dest: 'fort-lauderdale' },
  houston: { id: 90932, page: '90932-houston-hotels', dest: 'houston' },
  'las vegas': { id: 136, page: '136-las-vegas-hotels', dest: 'las-vegas' },
  'los angeles': { id: 124, page: '124-los-angeles-hotels', dest: 'los-angeles' },
  miami: { id: 198, page: '198-miami-hotels', dest: 'miami' },
  minneapolis: { id: 700048, page: '700048-minneapolis-hotels', dest: 'minneapolis' },
  newark: { id: 93, page: '93-new-york-hotels', dest: 'new-york' },
  'new york': { id: 93, page: '93-new-york-hotels', dest: 'new-york' },
  orlando: { id: 700841, page: '700841-orlando-hotels', dest: 'orlando' },
  philadelphia: { id: 80779, page: '80779-philadelphia-hotels', dest: 'philadelphia' },
  phoenix: { id: 365305, page: '365305-phoenix-hotels', dest: 'phoenix' },
  'salt lake city': { id: 78783, page: '78783-salt-lake-city-hotels', dest: null },
  'san diego': { id: 330, page: '330-san-diego-hotels', dest: 'san-diego' },
  'san francisco': { id: 129, page: '129-san-francisco-hotels', dest: 'san-francisco' },
  seattle: { id: 465, page: '465-seattle-hotels', dest: 'seattle' },
  tampa: { id: 365387, page: '365387-tampa-hotels', dest: 'tampa' },
  toronto: { id: 535, page: '535-toronto-hotels', dest: 'toronto' },
  washington: { id: 166, page: '166-washington-dc-hotels', dest: 'washington-dc' },
  amsterdam: { id: 90, page: '90-amsterdam-hotels', dest: 'amsterdam' },
  bangkok: { id: 27, page: '27-bangkok-hotels', dest: 'bangkok' },
  barcelona: { id: 108, page: '108-barcelones-hotels', dest: 'barcelona' },
  budapest: { id: 307, page: '307-budapest-hotels', dest: 'budapest' },
  london: { id: 106, page: '106-london-hotels', dest: 'london' },
  paris: { id: 107, page: '107-paris-hotels', dest: 'paris' },
  prague: { id: 333, page: '333-prague-hotels', dest: 'prague' },
  rome: { id: 92, page: '92-rome-hotels', dest: 'rome' },
  seoul: { id: 13, page: '13-seoul-hotels', dest: 'seoul' },
  tokyo: { id: 28, page: '28-tokyo-hotels', dest: 'tokyo' },
  vienna: { id: 91, page: '91-vienna-hotels', dest: 'vienna' },
  warsaw: { id: 351, page: '351-warsaw-hotels', dest: 'warsaw' },
};

// Yesim eSIM country page slug per destination country code, verified
// Nov 24 2026 (each https://yesim.app/country/<slug>/ returns 200).
const yesimCountrySlugs: Record<string, string> = {
  NL: 'netherlands',
  TH: 'thailand',
  ES: 'spain',
  HU: 'hungary',
  GB: 'united-kingdom',
  FR: 'france',
  CZ: 'czech-republic',
  IT: 'italy',
  KR: 'south-korea',
  JP: 'japan',
  AT: 'austria',
  PL: 'poland',
  // US page opened and verified Dec 17, 2026 (real eSIM plans, T-Mobile/AT&T).
  US: 'united-states',
  MX: 'mexico',
};

// EKTA country pages, from ektatraveling.com/sitemap-countries.xml
// (Nov 24 2026). Europe: /travel-insurance-for-europe/<slug>/,
// Asia: /travel-insurance-for-asia/<slug>/.
const ektaCountryPages: Record<string, { region: 'europe' | 'asia' | 'america'; slug: string }> = {
  // EKTA does cover travel TO the US: /travel-insurance-for-america/usa/
  // is in its own sitemap (checked Dec 17, 2026), alongside Canada and
  // Mexico. Cover starts when you cross a border, which is exactly why
  // it's wrong for domestic trips and right for arrivals.
  US: { region: 'america', slug: 'usa' },
  CA: { region: 'america', slug: 'canada' },
  MX: { region: 'america', slug: 'mexico' },
  NL: { region: 'europe', slug: 'netherlands' },
  TH: { region: 'asia', slug: 'thailand' },
  ES: { region: 'europe', slug: 'spain' },
  HU: { region: 'europe', slug: 'hungary' },
  GB: { region: 'europe', slug: 'united-kingdom' },
  FR: { region: 'europe', slug: 'france' },
  CZ: { region: 'europe', slug: 'czech-republic' },
  IT: { region: 'europe', slug: 'italy' },
  KR: { region: 'asia', slug: 'south-korea' },
  JP: { region: 'asia', slug: 'japan' },
  AT: { region: 'europe', slug: 'austria' },
  PL: { region: 'europe', slug: 'poland' },
};

// Trains/buses tile direction (Damian, Dec 14, 2026): the traveler just
// landed in the flight destination, so that city must be the ORIGIN of
// the train/bus search, with the onward destination left open. The first
// version linked to "trains/buses TO <city>" pages, which is backwards.
//
// Europe: Omio search form with departure pre-filled via its documented
// deep-link parameter (omio.com/?departure_fk=<city id>, per the
// Travelpayouts Omio links guide; city IDs from Omio's Deeplink Creator
// sheet, read Dec 14, 2026). Omio has no trains-from-<city> landing page
// (that pattern 410s) and its city pages are trains-TO pages.
// US: FlixBus search with departureCity=<city uuid>. The UUIDs were read
// Dec 14, 2026 from each city's own flixbus.com/bus/<city>-<state> page,
// which uses the same parameter for its "See map" departure link.
// (Phoenix's city slug is phoenix-tempe-az; phoenix-az is generic.)
const omioCityIds: Record<string, number> = {
  amsterdam: 393153, athens: 381320, barcelona: 378468, berlin: 376217,
  brussels: 369233, budapest: 383168, copenhagen: 377541, dublin: 384349,
  frankfurt: 376460, geneva: 373096, lisbon: 398773, london: 380553,
  madrid: 378655, milan: 388252, munich: 376946, nice: 379691,
  paris: 379727, prague: 375859, rome: 388498, venice: 388743,
  vienna: 368571, warsaw: 398532, zagreb: 383026, zurich: 373297,
};

const flixbusCityIds: Record<string, string> = {
  atlanta: '2ff0f50f-381d-4b87-b2c9-9b8fa7795f1c',
  baltimore: 'ff6921c7-4746-4553-8ef8-3bb7f19fc2bd',
  boston: 'eeff627f-2fda-4e75-8468-783d47955b3a',
  charlotte: 'bc2809c3-0b63-47af-aab0-3cc2efd3b0d8',
  chicago: '97a51149-150b-4ecf-a1fa-aadaeb61bf02',
  dallas: '54f13a66-59ee-41d4-b017-e4240add0403',
  denver: 'e39e6d48-a9da-49fb-8a87-f1fe4b05a12f',
  detroit: '1179ba8c-fdf3-467a-ae63-56d63f0658b5',
  'fort lauderdale': '22928a23-60f2-458f-ba0c-f71bb398346b',
  houston: '364040d5-ebfc-4628-b7b0-13e2377203c6',
  'las vegas': '30e3dcd2-f9a7-4900-8f39-7a77c261904e',
  'los angeles': '490d29d8-7151-4e05-86df-68fba4f000be',
  miami: '7e3222bd-1bd2-4bd1-b22d-886c709fe095',
  minneapolis: '6d6d6408-e004-422f-b794-b6301f80a596',
  newark: 'f5987d0c-232d-4d9b-8112-4a834d0c7ebd',
  'new york': 'c0a47c54-53ea-46dc-984b-b764fc0b2fa9',
  orlando: '54712d5f-3a01-4a41-8468-bece9ec172d5',
  philadelphia: 'fd509c08-0a3e-4a44-b933-79f4a9db13da',
  phoenix: '1225fb13-2255-4263-a50f-08d088678438',
  'salt lake city': '275b7a89-f864-4ec7-b2cd-0588b0704df5',
  'san diego': '11347692-6eb9-4d05-b2b3-234d5b3a5e0e',
  'san francisco': '65e6af81-18ec-4b36-9e19-d0b9e732eee6',
  seattle: 'e449edce-f86a-4ddd-8d24-fc2af4ef5f6e',
  'st. louis': '8e173706-dbc4-4622-91b8-dd37a7df6de5',
  tampa: '77808b28-5212-45d0-8f45-cf6fb3b25f34',
  washington: 'adcc1f7d-3bfe-471d-9946-28253814a09b',
};

const europeanCountryCodes = new Set([
  'AT', 'BE', 'CH', 'CZ', 'DE', 'DK', 'ES', 'FR', 'GB', 'GR', 'HR', 'HU', 'IE', 'IT', 'NL', 'PL', 'PT',
]);

// Yesim deep link generated in Travelpayouts (Nov 24, 2026) for the Spain
// eSIM page. Same tp.media wrapper pattern as Klook: swapping `u` to
// another country page keeps tracking intact.
function wrapYesimDeepLink(destinationUrl: string) {
  const url = new URL('https://tp.media/r');
  url.searchParams.set('campaign_id', '224');
  url.searchParams.set('marker', travelpayoutsMarker);
  url.searchParams.set('p', '5998');
  url.searchParams.set('trs', '572527');
  url.searchParams.set('u', destinationUrl);
  return url.toString();
}

// Klook deep link generated in Travelpayouts (Nov 24, 2026) for the
// Barcelona hotels page. The old tpo.mx short link pointed at Klook's
// generic /hotels/ page and dropped city/date params; this tp.media
// wrapper carries the full Klook URL as `u`. Verified Nov 24: swapping
// `u` to any of the 12 city pages above lands on that city's page with
// tracking intact.
function wrapKlookDeepLink(destinationUrl: string) {
  const url = new URL('https://tp.media/r');
  url.searchParams.set('campaign_id', '137');
  url.searchParams.set('marker', travelpayoutsMarker);
  url.searchParams.set('p', '4110');
  url.searchParams.set('trs', '572527');
  url.searchParams.set('u', destinationUrl);
  return url.toString();
}

const kiwitaxiPromoId = '647';
const travelpayoutsMarker = process.env.TRIPSIGNAL_TRAVELPOUTS_MARKER ?? '776063';

export const affiliateVerticals = Object.keys(verticalLabels) as AffiliateVertical[];

export function isAffiliateVertical(value: string): value is AffiliateVertical {
  return affiliateVerticals.includes(value as AffiliateVertical);
}

export function getAffiliateProvider(vertical: AffiliateVertical) {
  return providers.find((provider) => provider.verticals.includes(vertical)) ?? null;
}

export function getAffiliateConfig(vertical: AffiliateVertical) {
  const provider = getAffiliateProvider(vertical);
  if (!provider) return null;
  const destination = process.env[provider.envKey] ?? provider.defaultDestination;
  return { vertical, label: verticalLabels[vertical], provider, destination, configured: Boolean(destination) };
}

// Which cards make sense for a TRIP (Dec 17, 2026, Damian's correction:
// somebody flying Europe to the US absolutely might need a SIM when they
// land). SIM and insurance hide only for clearly domestic trips — origin
// and destination in the same country. Different countries means the
// traveler arrives somewhere foreign, so both cards show, US eSIM and
// EKTA's USA page included. Unknown origin also shows them: hiding a
// useful card because we don't know where they started is the worse
// error. Covered airports are all US except Cancún, which catches US
// codes the metadata map doesn't list yet.
export function isUsDestination(context: AffiliateContext = {}) {
  const code = context.destination?.toUpperCase();
  if (context.destinationCountryCode) return context.destinationCountryCode.toUpperCase() === 'US';
  if (!code) return false;
  if (destinationMetadataByIata[code]) return destinationMetadataByIata[code].countryCode === 'US';
  return COVERED_AIRPORTS.includes(code) && code !== 'CUN';
}

function countryOf(code?: string) {
  if (!code) return undefined;
  const upper = code.toUpperCase();
  if (destinationMetadataByIata[upper]) return destinationMetadataByIata[upper].countryCode;
  if (upper === 'CUN') return 'MX';
  return COVERED_AIRPORTS.includes(upper) ? 'US' : undefined;
}

function isDomesticTrip(context: AffiliateContext) {
  const originCountry = countryOf(context.origin);
  const destinationCountry = context.destinationCountryCode?.toUpperCase() ?? countryOf(context.destination);
  return Boolean(originCountry && destinationCountry && originCountry === destinationCountry);
}

export function affiliateVerticalsFor(context: AffiliateContext = {}): AffiliateVertical[] {
  const all: AffiliateVertical[] = ['hotels', 'cars', 'trains_buses', 'activities', 'insurance', 'sim'];
  const metadata = context.destination ? destinationMetadataByIata[context.destination.toUpperCase()] : undefined;
  const resolved: AffiliateContext = { ...context, ...(metadata ? { destinationCity: metadata.city, destinationCountryCode: metadata.countryCode } : {}) };
  // A card only shows when its link is actually for this destination.
  // Generic partner homepages pretending to be Las Vegas were the bug
  // Damian caught; an unmapped city gets fewer cards, or none.
  return all.filter((vertical) => {
    if ((vertical === 'insurance' || vertical === 'sim') && isDomesticTrip(resolved)) return false;
    if (vertical === 'insurance') return Boolean(resolved.destinationCountryCode && ektaCountryPages[resolved.destinationCountryCode.toUpperCase()]);
    return buildDestinationDeepLink(vertical, resolved, '') !== null;
  });
}

export function buildAffiliateUrl(vertical: AffiliateVertical, context: AffiliateContext = {}) {
  const config = getAffiliateConfig(vertical);
  if (!config?.destination) return null;

  const metadata = context.destination ? destinationMetadataByIata[context.destination.toUpperCase()] : undefined;
  const resolvedContext: AffiliateContext = {
    ...context,
    // Our metadata wins over the autocomplete lookup: EWR resolves to
    // "New York" there, which would lose Newark's own cars and FlixBus
    // links. Klook still maps Newark to New York on purpose.
    ...(metadata ? { destinationCity: metadata.city, destinationCountryCode: metadata.countryCode } : {}),
  };

  const deepLink = buildDestinationDeepLink(vertical, resolvedContext, config.destination);
  if (deepLink) return deepLink;

  const url = new URL(config.destination);
  if (!url.hostname.endsWith('tpo.mx') && !url.hostname.endsWith('discovercars.com')) {
    const params: Record<string, string> = {
      destination: resolvedContext.destination ?? '', origin: resolvedContext.origin ?? '', departureDate: resolvedContext.departureDate ?? '',
      returnDate: resolvedContext.returnDate ?? '', alertId: resolvedContext.alertId ?? '', signalId: resolvedContext.signalId ?? '',
    };
    for (const [key, value] of Object.entries(params)) if (value) url.searchParams.set(`ts_${key}`, value);
  }
  return url.toString();
}

function buildDestinationDeepLink(vertical: AffiliateVertical, context: AffiliateContext, affiliateDestination: string) {
  const city = context.destinationCity?.trim();
  const countryCode = context.destinationCountryCode?.trim().toUpperCase();
  if (!city || !countryCode) return null;

  if (vertical === 'hotels') {
    const hotelCity = klookCities[city.toLowerCase()];
    if (!hotelCity) return null;
    if (context.departureDate && context.returnDate) {
      // With dates, link straight to Klook's search-results page: it is
      // the only Klook URL that honors dates (check_in/check_out — found
      // Nov 24 by picking dates on Klook and reading the resulting URL).
      // The city page's date picker ignores URL dates entirely.
      const adults = Math.max(1, Math.min(9, parseInt(context.passengers ?? '2', 10) || 2));
      const results = new URL('https://www.klook.com/hotels/searchresult/');
      results.searchParams.set('room_num', '1');
      results.searchParams.set('adult_num', String(adults));
      results.searchParams.set('child_num', '0');
      results.searchParams.set('stype', 'city');
      results.searchParams.set('svalue', String(hotelCity.id));
      results.searchParams.set('override', city);
      results.searchParams.set('title', city);
      results.searchParams.set('check_in', context.departureDate);
      results.searchParams.set('check_out', context.returnDate);
      return wrapKlookDeepLink(results.toString());
    }
    // No dates (window-only alert): the city page, which fills in the
    // destination; dates are picked on Klook.
    const destination = new URL(`https://www.klook.com/hotels/city/${hotelCity.page}/`);
    return wrapKlookDeepLink(destination.toString());
  }

  if (vertical === 'cars') {
    const countrySlug = discoverCarsCountrySlugs[countryCode];
    if (!countrySlug) return null;
    const citySlug = slugify(city);
    if (!citySlug) return null;
    // The city page fills in the location. Dates are NOT passed: the
    // page's form ignores pickup_date/dropoff_date, and DiscoverCars'
    // /search/ results URL only works with a server-issued search id
    // tied to the visitor's session — a link built with a made-up id
    // 404s for a fresh visitor (verified Nov 24; an earlier test only
    // passed because that browser already had a DiscoverCars session).
    // So the traveler picks the dates on DiscoverCars.
    const url = new URL(`https://www.discovercars.com/${countrySlug}/${citySlug}`);
    url.searchParams.set('a_aid', 'Damian');
    return url.toString();
  }

  if (vertical === 'activities') {
    const klookCity = klookCities[city.toLowerCase()];
    // Charlotte, Minneapolis, Detroit and Baltimore have hotel pages
    // worth linking but almost nothing to do on Klook (one tour, game
    // tickets, a token listing — checked Dec 17, 2026), so their
    // activities card hides rather than embarrassing the link.
    if (!klookCity?.dest || ['charlotte', 'minneapolis', 'detroit', 'baltimore'].includes(city.toLowerCase())) return null;
    // Klook's city hub page (things to do in the city). Verified Nov 24
    // for all 12 cities via redirect traces through the wrapper.
    const destination = new URL(`https://www.klook.com/destination/c${klookCity.id}-${klookCity.dest}/`);
    return wrapKlookDeepLink(destination.toString());
  }

  if (vertical === 'trains_buses') {
    // Origin = flight destination (Damian, Dec 14, 2026): the traveler
    // just landed there and takes a train/bus FROM it, so the search
    // opens with that city as departure and the onward destination
    // open. Earlier versions linked trains/buses TO the city (backwards)
    // and before that a Klook search that ignored the destination.
    // - Europe: Omio search form, departure_fk pre-fill (documented
    //   deep-link parameter; IDs in omioCityIds above).
    // - US: FlixBus search, departureCity pre-fill (UUIDs above).
    // Neither is wrapped in Travelpayouts tracking: TripSignal has no
    // Omio/FlixBus program link configured, and destination correctness
    // beats tracking (Damian, Nov 24: "They all need to work"). Joining
    // the Omio Travelpayouts program would let these be wrapped later.
    // Unmapped cities keep the generic Klook transport link.
    if (europeanCountryCodes.has(countryCode)) {
      const omioId = omioCityIds[city.toLowerCase()];
      if (omioId) return `https://www.omio.com/?departure_fk=${omioId}`;
      return null;
    }
    if (countryCode === 'US') {
      const flixbusId = flixbusCityIds[city.toLowerCase()];
      if (flixbusId) return `https://shop.flixbus.com/search?departureCity=${flixbusId}`;
    }
    return null;
  }

  if (vertical === 'sim') {
    const slug = yesimCountrySlugs[countryCode];
    if (!slug) return null;
    // Yesim's country eSIM page, via the Yesim Travelpayouts wrapper
    // (campaign 224, generated Nov 24 for Spain; `u` swaps per country).
    return wrapYesimDeepLink(`https://yesim.app/country/${slug}/`);
  }

  if (vertical === 'transfers') {
    const customUrl = new URL('https://kiwitaxi.com/en/search');
    customUrl.searchParams.set('to', city);
    const url = new URL('https://c1.travelpayouts.com/click');
    url.searchParams.set('shmarker', travelpayoutsMarker);
    url.searchParams.set('promo_id', kiwitaxiPromoId);
    url.searchParams.set('source_type', 'customlink');
    url.searchParams.set('type', 'click');
    url.searchParams.set('custom_url', customUrl.toString());
    return url.toString();
  }

  if (vertical === 'insurance') {
    const ekta = ektaCountryPages[countryCode];
    if (!ekta) {
      // No country page for this destination: EKTA's homepage directly.
      // (The tracked EKTA link is dead — see below — so no falling back
      // to the generic provider link, which returns a 400.)
      return 'https://ektatraveling.com/';
    }
    // EKTA's Travelpayouts program is INACTIVE as of Nov 24, 2026 and
    // its tracked link (ektatraveling.tpo.mx/EXezz7j8) returns a 400, so
    // this is a DIRECT link to the destination country's EKTA page — it
    // works for the traveler but earns no commission. EKTA's site also
    // has no quote form anymore (checked Nov 24), so dates can't be
    // prefilled; the country page shows the plans for that destination.
    return `https://ektatraveling.com/travel-insurance-for-${ekta.region}/${ekta.slug}/`;
  }

  return null;
}

function slugify(value: string) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

export function getAffiliateProviders() {
  return providers.map((provider) => ({
    key: provider.key,
    name: provider.name,
    verticals: provider.verticals,
    configured: Boolean(process.env[provider.envKey] ?? provider.defaultDestination),
  }));
}
