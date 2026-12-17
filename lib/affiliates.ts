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

// Discover Cars paths verified Dec 17, 2026: each fetched and its
// title checked against the airport. Airport pages wherever the
// site has one; ECP and PBI use city pages because they don't.
// 'betonville' and 'baltimor' are the site's own spellings.
const discoverCarsPathsByIata: Record<string, string> = {
  ABQ: 'usa-new-mexico/albuquerque/abq',
  ALB: 'usa-new-york/albany/alb',
  ANC: 'usa-alaska/anchorage/anc',
  ATL: 'usa-georgia/atlanta/atl',
  AUS: 'usa-texas/austin/aus',
  BDL: 'usa-connecticut/windsor-locks/bdl',
  BHM: 'usa-alabama/birmingham/bhm',
  BNA: 'usa-tennessee/nashville/bna',
  BOI: 'usa-idaho/boise/boi',
  BOS: 'usa-massachusetts/boston/bos',
  BUF: 'usa-new-york/buffalo/buf',
  BWI: 'usa-maryland/baltimor/bwi',
  BZN: 'usa-montana/bozeman/bzn',
  CAE: 'usa-south-carolina/columbia/cae',
  CHS: 'usa-south-carolina/charleston/chs',
  CID: 'usa-iowa/cedar-rapids/cid',
  CLE: 'usa-ohio/cleveland/cle',
  CLT: 'usa-north-carolina/charlotte/clt',
  CMH: 'usa-ohio/columbus/cmh',
  COS: 'usa-colorado/colorado-springs/cos',
  CUN: 'mexico/cancun',
  CVG: 'usa-kentucky/cincinnati/cvg',
  DAL: 'usa-texas/dallas/dal',
  DCA: 'usa-virginia/arlington/dca',
  DEN: 'usa-colorado/denver/den',
  DFW: 'usa-texas/dallas/dfw',
  DSM: 'usa-iowa/des-moines/dsm',
  DTW: 'usa-michigan/detroit/dtw',
  ECP: 'usa-florida/panama-city-beach',
  ELP: 'usa-texas/el-paso/elp',
  EWR: 'usa-new-jersey/newark/ewr',
  FAT: 'usa-california/fresno/fat',
  FLL: 'usa-florida/fort-lauderdale/fll',
  GEG: 'usa-washington/spokane/geg',
  GRR: 'usa-michigan/grand-rapids/grr',
  GSP: 'usa-south-carolina/greenville/gsp',
  HNL: 'usa-hawaii/honolulu/hnl',
  HOU: 'usa-texas/houston/hou',
  HSV: 'usa-alabama/huntsville/hsv',
  IAD: 'usa-virginia/dulles/iad',
  IAH: 'usa-texas/houston/iah',
  ICT: 'usa-kansas/wichita/ict',
  IND: 'usa-indiana/indianapolis/ind',
  JAN: 'usa-mississippi/jackson/jan',
  JAX: 'usa-florida/jacksonville/jax',
  JFK: 'usa-new-york/new-york/jfk',
  KOA: 'usa-hawaii/kailua-kona/koa',
  LAS: 'usa-nevada/las-vegas/las',
  LAX: 'usa-california/los-angeles/lax',
  LBB: 'usa-texas/lubbock/lbb',
  LEX: 'usa-kentucky/lexington/lex',
  LGA: 'usa-new-york/new-york/lga',
  LGB: 'usa-california/long-beach/lgb',
  LIH: 'usa-hawaii/lihue/lih',
  LIT: 'usa-arkansas/little-rock/lit',
  MCI: 'usa-missouri/kansas-city/mci',
  MCO: 'usa-florida/orlando/mco',
  MDT: 'usa-pennsylvania/middletown/mdt',
  MDW: 'usa-illinois/chicago/mdw',
  MEM: 'usa-tennessee/memphis/mem',
  MIA: 'usa-florida/miami/mia',
  MKE: 'usa-wisconsin/milwaukee/mke',
  MSN: 'usa-wisconsin/madison/msn',
  MSP: 'usa-minnesota/minneapolis/msp',
  MSY: 'usa-louisiana/new-orleans/msy',
  MYR: 'usa-south-carolina/myrtle-beach/myr',
  OAK: 'usa-california/oakland/oak',
  OGG: 'usa-hawaii/kahului/ogg',
  OKC: 'usa-oklahoma/oklahoma-city/okc',
  OMA: 'usa-nebraska/omaha/oma',
  ONT: 'usa-california/ontario/ont',
  ORD: 'usa-illinois/chicago/ord',
  ORF: 'usa-virginia/norfolk/orf',
  PBI: 'usa-florida/west-palm-beach',
  PDX: 'usa-oregon/portland/pdx',
  PHL: 'usa-pennsylvania/philadelphia/phl',
  PHX: 'usa-arizona/phoenix/phx',
  PIT: 'usa-pennsylvania/pittsburgh/pit',
  PNS: 'usa-florida/pensacola/pns',
  PSP: 'usa-california/palm-springs/psp',
  PWM: 'usa-maine/portland/pwm',
  RDU: 'usa-north-carolina/raleigh/rdu',
  RIC: 'usa-virginia/richmond/ric',
  RNO: 'usa-nevada/reno/rno',
  ROC: 'usa-new-york/rochester/roc',
  RSW: 'usa-florida/fort-myers/rsw',
  SAN: 'usa-california/san-diego/san',
  SAT: 'usa-texas/san-antonio/sat',
  SAV: 'usa-georgia/savannah/sav',
  SDF: 'usa-kentucky/louisville/sdf',
  SEA: 'usa-washington/seattle/sea',
  SFO: 'usa-california/san-francisco/sfo',
  SJC: 'usa-california/san-jose/sjc',
  SLC: 'usa-utah/salt-lake-city/slc',
  SMF: 'usa-california/sacramento/smf',
  SNA: 'usa-california/santa-ana/sna',
  SRQ: 'usa-florida/sarasota/srq',
  STL: 'usa-missouri/st-louis/stl',
  SYR: 'usa-new-york/syracuse/syr',
  TPA: 'usa-florida/tampa/tpa',
  TUL: 'usa-oklahoma/tulsa/tul',
  TUS: 'usa-arizona/tucson/tus',
  VPS: 'usa-florida/eglin/vps',
  XNA: 'usa-arkansas/betonville/xna',
};

// Existing international cities, same verification. Shanghai and
// Hong Kong have no working page and stay out on purpose. Dubai
// and Doha are new — the old code had no country slug for them.
const discoverCarsPathsByCity: Record<string, string> = {
  amsterdam: 'netherlands/amsterdam',
  athens: 'greece/athens',
  auckland: 'new-zealand/auckland',
  bangkok: 'thailand/bangkok',
  barcelona: 'spain/barcelona',
  beijing: 'china/beijing',
  berlin: 'germany/berlin',
  brussels: 'belgium/brussels',
  budapest: 'hungary/budapest',
  'buenos aires': 'argentina/buenos-aires',
  cancun: 'mexico/cancun',
  'cape town': 'south-africa/cape-town',
  copenhagen: 'denmark/copenhagen',
  delhi: 'india/new-delhi',
  doha: 'qatar/doha',
  dubai: 'united-arab-emirates/dubai',
  dublin: 'ireland/dublin',
  frankfurt: 'germany/frankfurt',
  geneva: 'switzerland/geneva',
  istanbul: 'turkey/istanbul',
  johannesburg: 'south-africa/johannesburg',
  lisbon: 'portugal/lisbon',
  london: 'united-kingdom/london',
  madrid: 'spain/madrid',
  melbourne: 'australia/melbourne',
  'mexico city': 'mexico/mexico',
  milan: 'italy-mainland/milan',
  montreal: 'canada/montreal',
  mumbai: 'india/mumbai',
  munich: 'germany/munich',
  nice: 'france/nice',
  paris: 'france/paris',
  prague: 'czech-republic/prague',
  rome: 'italy-mainland/rome',
  santiago: 'chile/santiago',
  'sao paulo': 'brazil/sao-paulo',
  seoul: 'south-korea/seoul',
  singapore: 'singapore/singapore',
  sydney: 'australia/sydney',
  tokyo: 'japan/tokyo',
  toronto: 'canada/toronto',
  vancouver: 'canada/vancouver',
  venice: 'italy-mainland/venice',
  vienna: 'austria/vienna',
  zagreb: 'croatia/zagreb',
  zurich: 'switzerland/zurich',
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
  // Remaining covered airports (Dec 17, 2026): every covered airport
  // has metadata now, so none gets an empty after-flight section just
  // because Austin wasn't in a map.
  ABQ: { city: 'Albuquerque', countryCode: 'US' }, ALB: { city: 'Albany', countryCode: 'US' }, ANC: { city: 'Anchorage', countryCode: 'US' }, AUS: { city: 'Austin', countryCode: 'US' },
  BDL: { city: 'Hartford', countryCode: 'US' }, BHM: { city: 'Birmingham', countryCode: 'US' }, BNA: { city: 'Nashville', countryCode: 'US' }, BOI: { city: 'Boise', countryCode: 'US' },
  BUF: { city: 'Buffalo', countryCode: 'US' }, BZN: { city: 'Bozeman', countryCode: 'US' }, CAE: { city: 'Columbia', countryCode: 'US' }, CHS: { city: 'Charleston', countryCode: 'US' },
  CID: { city: 'Cedar Rapids', countryCode: 'US' }, CLE: { city: 'Cleveland', countryCode: 'US' }, CMH: { city: 'Columbus', countryCode: 'US' }, COS: { city: 'Colorado Springs', countryCode: 'US' },
  CVG: { city: 'Cincinnati', countryCode: 'US' }, DAL: { city: 'Dallas', countryCode: 'US' }, DSM: { city: 'Des Moines', countryCode: 'US' }, ECP: { city: 'Panama City Beach', countryCode: 'US' },
  ELP: { city: 'El Paso', countryCode: 'US' }, FAT: { city: 'Fresno', countryCode: 'US' }, GEG: { city: 'Spokane', countryCode: 'US' }, GRR: { city: 'Grand Rapids', countryCode: 'US' },
  GSP: { city: 'Greenville', countryCode: 'US' }, HNL: { city: 'Honolulu', countryCode: 'US' }, HOU: { city: 'Houston', countryCode: 'US' }, HSV: { city: 'Huntsville', countryCode: 'US' },
  IAD: { city: 'Washington', countryCode: 'US' }, ICT: { city: 'Wichita', countryCode: 'US' }, IND: { city: 'Indianapolis', countryCode: 'US' }, JAN: { city: 'Jackson', countryCode: 'US' },
  JAX: { city: 'Jacksonville', countryCode: 'US' }, KOA: { city: 'Kailua-Kona', countryCode: 'US' }, LBB: { city: 'Lubbock', countryCode: 'US' }, LEX: { city: 'Lexington', countryCode: 'US' },
  LGB: { city: 'Long Beach', countryCode: 'US' }, LIH: { city: 'Lihue', countryCode: 'US' }, LIT: { city: 'Little Rock', countryCode: 'US' }, MCI: { city: 'Kansas City', countryCode: 'US' },
  MDT: { city: 'Harrisburg', countryCode: 'US' }, MDW: { city: 'Chicago', countryCode: 'US' }, MEM: { city: 'Memphis', countryCode: 'US' }, MKE: { city: 'Milwaukee', countryCode: 'US' },
  MSN: { city: 'Madison', countryCode: 'US' }, MSY: { city: 'New Orleans', countryCode: 'US' }, MYR: { city: 'Myrtle Beach', countryCode: 'US' }, OAK: { city: 'Oakland', countryCode: 'US' },
  OGG: { city: 'Kahului', countryCode: 'US' }, OKC: { city: 'Oklahoma City', countryCode: 'US' }, OMA: { city: 'Omaha', countryCode: 'US' }, ONT: { city: 'Ontario', countryCode: 'US' },
  ORF: { city: 'Norfolk', countryCode: 'US' }, PBI: { city: 'West Palm Beach', countryCode: 'US' }, PDX: { city: 'Portland', countryCode: 'US' }, PIT: { city: 'Pittsburgh', countryCode: 'US' },
  PNS: { city: 'Pensacola', countryCode: 'US' }, PSP: { city: 'Palm Springs', countryCode: 'US' }, PWM: { city: 'Portland, Maine', countryCode: 'US' }, RDU: { city: 'Raleigh', countryCode: 'US' },
  RIC: { city: 'Richmond', countryCode: 'US' }, RNO: { city: 'Reno', countryCode: 'US' }, ROC: { city: 'Rochester', countryCode: 'US' }, RSW: { city: 'Fort Myers', countryCode: 'US' },
  SAT: { city: 'San Antonio', countryCode: 'US' }, SAV: { city: 'Savannah', countryCode: 'US' }, SDF: { city: 'Louisville', countryCode: 'US' }, SJC: { city: 'San Jose', countryCode: 'US' },
  SMF: { city: 'Sacramento', countryCode: 'US' }, SNA: { city: 'Santa Ana', countryCode: 'US' }, SRQ: { city: 'Sarasota', countryCode: 'US' }, SYR: { city: 'Syracuse', countryCode: 'US' },
  TUL: { city: 'Tulsa', countryCode: 'US' }, TUS: { city: 'Tucson', countryCode: 'US' }, VPS: { city: 'Destin', countryCode: 'US' }, XNA: { city: 'Fayetteville', countryCode: 'US' },
};

// US/Canada/Cancún IDs verified Dec 17, 2026: each ID came from an
// indexed Klook destination URL, then the hotel city page was opened
// and its title checked against the city. Newark and St. Louis have no
// Klook city page at all (Newark maps to New York below, which is where
// EWR travelers are headed anyway; St. Louis simply gets no Klook
// cards). Salt Lake City is hotels-only — its destination page 404s.
const klookCities: Record<string, { id: number; page: string; dest: string | null }> = {
  atlanta: { id: 365257, page: '365257-atlanta-hotels', dest: 'atlanta' },
  baltimore: { id: 700852, page: '700852-baltimore-hotels', dest: null },
  boston: { id: 167, page: '167-boston-hotels', dest: 'boston' },
  cancun: { id: 540, page: '540-cancun-hotels', dest: 'cancun' },
  charlotte: { id: 700838, page: '700838-charlotte-hotels', dest: null },
  chicago: { id: 701807, page: '701807-chicago-hotels', dest: 'chicago' },
  dallas: { id: 76792, page: '76792-dallas-hotels', dest: 'dallas' },
  denver: { id: 365301, page: '365301-denver-hotels', dest: 'denver' },
  detroit: { id: 700931, page: '700931-detroit-hotels', dest: null },
  'fort lauderdale': { id: 365261, page: '365261-fort-lauderdale-hotels', dest: 'fort-lauderdale' },
  houston: { id: 90932, page: '90932-houston-hotels', dest: 'houston' },
  'las vegas': { id: 136, page: '136-las-vegas-hotels', dest: 'las-vegas' },
  'los angeles': { id: 124, page: '124-los-angeles-hotels', dest: 'los-angeles' },
  miami: { id: 198, page: '198-miami-hotels', dest: 'miami' },
  minneapolis: { id: 700048, page: '700048-minneapolis-hotels', dest: null },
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
  // 31 more US cities (Dec 17, 2026), IDs confirmed against page
  // inventory, not slugs. dest null = activities too thin to link.
  // Traps excluded on purpose: Portland 365258 (Oregon copy, Maine
  // hotels), Albany WA, Birmingham UK, Jackson Hole, Tucson state page.
  anchorage: { id: 365433, page: '365433-anchorage-hotels', dest: null },
  austin: { id: 99418, page: '99418-austin-hotels', dest: 'austin' },
  buffalo: { id: 365313, page: '365313-buffalo-hotels', dest: null },
  charleston: { id: 61384, page: '61384-charleston-hotels', dest: 'charleston' },
  cincinnati: { id: 700020, page: '700020-cincinnati-hotels', dest: null },
  cleveland: { id: 700883, page: '700883-cleveland-hotels', dest: null },
  columbus: { id: 700837, page: '700837-columbus-hotels', dest: null },
  'fort myers': { id: 700249, page: '700249-fort-myers-beach-hotels', dest: null },
  honolulu: { id: 703335, page: '703335-honolulu-hotels', dest: 'honolulu' },
  indianapolis: { id: 701639, page: '701639-indianapolis-hotels', dest: null },
  jacksonville: { id: 700839, page: '700839-jacksonville-hotels', dest: null },
  kahului: { id: 365001, page: '365001-maui-hotels', dest: 'maui' },
  'kansas city': { id: 700019, page: '700019-kansas-city-hotels', dest: null },
  lihue: { id: 703241, page: '703241-lihue-hotels', dest: 'lihue' },
  'long beach': { id: 700881, page: '700881-long-beach-hotels', dest: null },
  madison: { id: 128468, page: '128468-madison-hotels', dest: null },
  memphis: { id: 80837, page: '80837-memphis-hotels', dest: null },
  milwaukee: { id: 10441, page: '10441-milwaukee-county-hotels', dest: null },
  'myrtle beach': { id: 52650, page: '52650-myrtle-beach-hotels', dest: null },
  nashville: { id: 71287, page: '71287-nashville-hotels', dest: 'nashville' },
  'new orleans': { id: 557, page: '557-new-orleans-hotels', dest: 'new-orleans' },
  'oklahoma city': { id: 700013, page: '700013-oklahoma-city-hotels', dest: null },
  'palm springs': { id: 700037, page: '700037-palm-springs-hotels', dest: null },
  pittsburgh: { id: 88777, page: '88777-pittsburgh-hotels', dest: null },
  'portland, maine': { id: 701739, page: '701739-portland-hotels', dest: null },
  reno: { id: 700874, page: '700874-reno-hotels', dest: null },
  sacramento: { id: 700021, page: '700021-sacramento-county-hotels', dest: null },
  'san antonio': { id: 79946, page: '79946-san-antonio-hotels', dest: 'san-antonio' },
  'santa ana': { id: 700010, page: '700010-anaheim-hotels', dest: null },
  savannah: { id: 700842, page: '700842-savannah-hotels', dest: 'savannah' },
  'west palm beach': { id: 700136, page: '700136-west-palm-beach-hotels', dest: null },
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
  // 56 more (Dec 17, 2026), each from the city's own FlixBus page.
  // GRR/PNS pages exist but say unavailable, so they stay out.
  albany: 'c9968a8a-e5be-422b-b7f3-32851e4dc823', // ALB flixbus.com/bus/albany-ny
  albuquerque: 'd6fa19a7-7b96-4fac-9a6c-7d7e16af4d9f', // ABQ flixbus.com/bus/albuquerque-nm
  austin: '131c905e-50f5-4001-8aaa-bc618ebd5b96', // AUS flixbus.com/bus/austin-tx
  birmingham: 'd8bfc4f7-cc12-477d-b769-02cd505cf654', // BHM flixbus.com/bus/birmingham-al
  boise: '14453e84-6cda-47be-9947-b73844476829', // BOI flixbus.com/bus/boise-id
  bozeman: '08940943-d500-46e1-83a8-7cccd8b74b16', // BZN flixbus.com/bus/bozeman-mt
  buffalo: '946a2820-dc2d-4098-8583-d36f6804f6b7', // BUF flixbus.com/bus/buffalo-ny
  'cedar rapids': 'e099355e-2d4d-4834-b7a8-1663c39f9384', // CID flixbus.com/bus/cedar-rapids-ia
  charleston: '76531ada-2f35-4604-accd-a3ab23efd6ca', // CHS flixbus.com/bus/north-charleston-sc
  cincinnati: '3e3d0f67-1dda-4794-bde3-8395c9bc73a8', // CVG flixbus.com/bus/cincinnati-oh
  cleveland: '2ce81ba1-3113-4588-8a99-677f02e4ba46', // CLE flixbus.com/bus/cleveland-oh
  'colorado springs': 'acd6a7ee-f5a2-4a85-9a82-42fb4640d49b', // COS flixbus.com/bus/colorado-springs-co
  columbus: '889b5724-2551-4acc-9324-dff5dc351120', // CMH flixbus.com/bus/columbus-oh
  'des moines': '883f8335-dbdc-491b-8663-a46475859e19', // DSM flixbus.com/bus/des-moines-ia
  'el paso': 'd2250517-156d-4e98-9db4-195b8455b985', // ELP flixbus.com/bus/el-paso-tx
  fayetteville: '4bf1ea16-abee-45b2-986a-9e2c891b60f7', // XNA flixbus.com/bus/fayetteville-ar
  'fort myers': '572df618-c462-4f63-b79f-88b7fa588a6d', // RSW flixbus.com/bus/fort-myers-fl
  fresno: 'd0180f92-2583-43d1-8049-1e0abaa2aef4', // FAT flixbus.com/bus/fresno-ca
  greenville: 'a0cb0e95-cfe6-4cc6-bb8e-86214c87b0fa', // GSP flixbus.com/bus/greenville-sc
  harrisburg: '6417d09b-1365-4848-b60b-0d5252d51b81', // MDT flixbus.com/bus/harrisburg-pa
  hartford: '67b7338d-e71e-4ca8-a27b-063bd5627eb6', // BDL flixbus.com/bus/hartford-ct
  huntsville: 'db8786c6-ab5a-4374-9963-6bee1a9f2416', // HSV flixbus.com/bus/huntsville-al
  indianapolis: 'bebc98ce-a05e-4f7f-bc4b-191a5343791c', // IND flixbus.com/bus/indianapolis-in
  jackson: '5bd15412-6317-4858-83e2-51b5a833a893', // JAN flixbus.com/bus/jackson-ms
  jacksonville: 'd56606e1-f71f-4855-9839-d2b474fcf4d0', // JAX flixbus.com/bus/jacksonville-fl
  'kansas city': '06db18fa-0da8-4ce6-b585-42f13019ed07', // MCI flixbus.com/bus/kansas-city-mo
  lexington: '6269b9dd-04ed-4d9c-82fd-b5050bea8ec2', // LEX flixbus.com/bus/lexington-ky
  'long beach': '45b301fa-758a-4720-bf3f-29f7ac14e539', // LGB flixbus.com/bus/long-beach-ca
  louisville: '9ab9e50f-07af-4a18-9345-64f608d74945', // SDF flixbus.com/bus/louisville-ky
  lubbock: '66b64421-7c42-45a3-ac79-7f8b7545c1d9', // LBB flixbus.com/bus/lubbock-tx
  madison: '85d35151-d866-46e6-b0b1-0f3e6c4cabc9', // MSN flixbus.com/bus/madison-wi
  memphis: '7b2e80f9-0153-4b79-a401-a82e5f812e56', // MEM flixbus.com/bus/memphis-tn
  milwaukee: '6c5bed64-111c-4758-b660-f2d7b80c4848', // MKE flixbus.com/bus/milwaukee-wi
  'myrtle beach': '39712aea-2637-4e93-870e-412bff1c4fc1', // MYR flixbus.com/bus/myrtle-beach-sc
  nashville: '2f996fb9-7cba-4d55-bc66-94fe1ebe9e3a', // BNA flixbus.com/bus/nashville-tn
  'new orleans': '47d53f95-63ba-4349-bf70-3449938e405b', // MSY flixbus.com/bus/new-orleans-la
  'oklahoma city': '9d9dfb3d-aa39-43c4-b9d6-839263cb1ba3', // OKC flixbus.com/bus/oklahoma-city-ok
  omaha: 'c6aea953-8117-4f7d-a2fd-a36a0377bbd9', // OMA flixbus.com/bus/omaha-ne
  'panama city beach': '56b30e9a-0dc0-4279-9fd5-36b0ec137e07', // ECP flixbus.com/bus/panama-city-fl
  pittsburgh: 'c6409cb9-75ba-43bb-9c7f-c6b160407901', // PIT flixbus.com/bus/pittsburgh-pa
  portland: 'b9fa6246-6357-4560-a618-f2cebc3ece75', // PDX flixbus.com/bus/portland-or
  'portland, maine': '99c4f90d-3ecb-11ea-8017-02437075395e', // PWM flixbus.com/bus/portland-me
  raleigh: '2d9a832f-9159-41ef-b3bf-0255802ddf14', // RDU flixbus.com/bus/raleigh-nc
  richmond: 'fefedffb-19fe-4ff5-ada8-47d715705a5a', // RIC flixbus.com/bus/richmond-va
  rochester: '9361f877-cc72-448c-8545-c1b0e86b4ce8', // ROC flixbus.com/bus/rochester-ny
  sacramento: '63f93218-ceff-4cd7-aff6-42bdf632b976', // SMF flixbus.com/bus/sacramento-ca
  'san antonio': 'ff905672-4924-47f4-9e1c-ef551b1f88ee', // SAT flixbus.com/bus/san-antonio-tx
  'san jose': '21462282-a6b4-4b35-9424-4cbdb1807b33', // SJC flixbus.com/bus/san-jose-ca
  sarasota: '60779092-e087-4e68-a8d3-587fa6e4232d', // SRQ flixbus.com/bus/sarasota-fl
  savannah: 'f297706b-49c5-4ccc-9831-bd2331f42ba1', // SAV flixbus.com/bus/savannah-ga
  spokane: 'b87eb813-77fe-4af4-b86f-c2d4478bbdf7', // GEG flixbus.com/bus/spokane-wa
  syracuse: '270aeb05-d99f-4cc0-a578-724339024c87', // SYR flixbus.com/bus/syracuse-ny
  tucson: '4a57dedb-02ff-4161-8276-1fe1b01e2f3c', // TUS flixbus.com/bus/tucson-az
  tulsa: 'c7538d20-b71d-460f-9319-ecc27a7da522', // TUL flixbus.com/bus/tulsa-ok
  'west palm beach': '8242f250-1b5b-4262-9943-7852a78abd8b', // PBI flixbus.com/bus/west-palm-beach-fl
  wichita: '8b20ae0f-d8bc-48ab-9b98-8e9877906895', // ICT flixbus.com/bus/wichita-ks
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
    // Verified paths only (Dec 17, 2026). The old code built
    // united-states/<city>, a URL space Discover Cars doesn't have,
    // so every US cars link 404ed. An unmapped destination hides
    // the card rather than guessing. Dates still aren't passed:
    // Discover Cars search URLs need a session-issued search id.
    const path =
      discoverCarsPathsByIata[context.destination?.toUpperCase() ?? ''] ??
      discoverCarsPathsByCity[city.toLowerCase()];
    if (!path) return null;
    const url = new URL(`https://www.discovercars.com/${path}`);
    url.searchParams.set('a_aid', 'Damian');
    return url.toString();
  }

  if (vertical === 'activities') {
    const klookCity = klookCities[city.toLowerCase()];
    // Charlotte, Minneapolis, Detroit and Baltimore have hotel pages
    // worth linking but almost nothing to do on Klook (one tour, game
    // tickets, a token listing — checked Dec 17, 2026), so their
    // activities card hides rather than embarrassing the link.
    if (!klookCity?.dest) return null;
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


export function getAffiliateProviders() {
  return providers.map((provider) => ({
    key: provider.key,
    name: provider.name,
    verticals: provider.verticals,
    configured: Boolean(process.env[provider.envKey] ?? provider.defaultDestination),
  }));
}
