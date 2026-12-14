// Passport validity and entry rules for US passport holders traveling
// for tourism, for the /passport-checker tool.
//
// Checked December 14, 2026 against US State Department country
// information pages (travel.state.gov); each country links its source.
// Countries whose rules could not be verified from the State Department
// (or where sources conflict, e.g. Bahamas, Brazil) are left out rather
// than guessed. Rules change — the page tells travelers to confirm with
// the State Department and their airline before traveling.
//
// ETIAS note (Dec 2026): the EU's ETIAS travel authorization is not in
// operation and no start date has been announced (planned 2027), so
// Schengen entries say no pre-authorization is currently required.

export type ValidityRule =
  | { kind: 'months-beyond-arrival'; months: number }
  | { kind: 'months-beyond-departure'; months: number }
  | { kind: 'days-beyond-departure'; days: number }
  | { kind: 'valid-for-stay' }
  | { kind: 'valid-at-entry' }
  // Rule anchored to something other than the travel dates (India:
  // six months past the visa application date). The checker shows the
  // rule without a pass/fail verdict.
  | { kind: 'special' };

export type PassportCountry = {
  code: string;
  name: string;
  validity: ValidityRule;
  // The rule as the source states it.
  validityNote: string;
  // Null when the State Department does not state a requirement.
  blankPages: string | null;
  visa: string;
  source: { label: string; url: string };
};

const SCHENGEN_VISA =
  'Visa-free for tourism up to 90 days in any 180-day period (Schengen). ETIAS travel authorization is not in operation yet (December 2026) and no start date has been announced, so no pre-authorization is currently required.';

const COUNTRIES: PassportCountry[] = [
  {
    code: 'MX',
    name: 'Mexico',
    validity: { kind: 'valid-at-entry' },
    validityNote: 'Passport must be valid at time of entry.',
    blankPages: 'One blank page per stamp for air travelers.',
    visa: 'Visa-free for tourism; a visa is required for visits over 180 days.',
    source: { label: 'State Department: Mexico', url: 'https://travel.state.gov/en/international-travel/travel-advisories/mexico.html' },
  },
  {
    code: 'CA',
    name: 'Canada',
    validity: { kind: 'valid-at-entry' },
    validityNote: 'Passport must be valid at time of entry.',
    blankPages: null,
    visa: 'Visa-free for visits under 180 days. US citizens are exempt from the eTA requirement that applies to other visa-exempt nationals flying in.',
    source: { label: 'State Department: Canada', url: 'https://travel.state.gov/en/international-travel/travel-advisories/canada.html' },
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    validity: { kind: 'valid-for-stay' },
    validityNote: 'Passport must be valid for the entire length of your stay.',
    blankPages: 'At least one blank page.',
    visa: 'UK Electronic Travel Authorisation (ETA) required before travel for stays of 6 months or less.',
    source: { label: 'State Department: United Kingdom', url: 'https://travel.state.gov/en/international-travel/travel-advisories/united-kingdom.html' },
  },
  {
    code: 'FR',
    name: 'France',
    validity: { kind: 'months-beyond-departure', months: 3 },
    validityNote: 'Passport must be valid at least 3 months beyond your departure from the Schengen area.',
    blankPages: 'One blank page for stamps.',
    visa: SCHENGEN_VISA,
    source: { label: 'State Department: France', url: 'https://travel.state.gov/en/international-travel/travel-advisories/france.html' },
  },
  {
    code: 'ES',
    name: 'Spain',
    validity: { kind: 'months-beyond-departure', months: 3 },
    validityNote: 'Passport must be valid at least 3 months beyond your date of departure.',
    blankPages: 'Two blank pages required for entry.',
    visa: SCHENGEN_VISA,
    source: { label: 'State Department: Spain', url: 'https://travel.state.gov/en/international-travel/travel-advisories/spain.html' },
  },
  {
    code: 'DE',
    name: 'Germany',
    validity: { kind: 'months-beyond-departure', months: 3 },
    validityNote: 'Passport must be valid at least 3 months beyond your date of departure. Six months is recommended but not required.',
    blankPages: 'Two blank pages.',
    visa: SCHENGEN_VISA,
    source: { label: 'State Department: Germany', url: 'https://travel.state.gov/en/international-travel/travel-advisories/germany.html' },
  },
  {
    code: 'NL',
    name: 'Netherlands',
    validity: { kind: 'months-beyond-departure', months: 3 },
    validityNote: 'Passport must be valid at least 3 months beyond your date of departure.',
    blankPages: 'Two blank pages required for entry.',
    visa: SCHENGEN_VISA,
    source: { label: 'State Department: Netherlands', url: 'https://travel.state.gov/en/international-travel/travel-advisories/netherlands.html' },
  },
  {
    code: 'PT',
    name: 'Portugal',
    validity: { kind: 'months-beyond-departure', months: 3 },
    validityNote: 'Passport must be valid at least 3 months beyond your date of departure.',
    blankPages: 'Two blank pages required for entry.',
    visa: SCHENGEN_VISA,
    source: { label: 'State Department: Portugal', url: 'https://travel.state.gov/en/international-travel/travel-advisories/portugal.html' },
  },
  {
    code: 'GR',
    name: 'Greece',
    validity: { kind: 'months-beyond-departure', months: 3 },
    validityNote: 'Passport must be valid at least 3 months beyond your date of departure.',
    blankPages: 'One blank page per stamp.',
    visa: SCHENGEN_VISA,
    source: { label: 'State Department: Greece', url: 'https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/greece-travel-advisory.html' },
  },
  {
    code: 'HR',
    name: 'Croatia',
    validity: { kind: 'months-beyond-departure', months: 3 },
    validityNote: 'Passport must be valid at least 3 months beyond your date of departure.',
    blankPages: 'One blank page per stamp.',
    visa: SCHENGEN_VISA,
    source: { label: 'State Department: Croatia', url: 'https://travel.state.gov/content/tsg_aem/us/en/home/international-travel/travel-advisories/destination.hrv.html' },
  },
  {
    code: 'CH',
    name: 'Switzerland',
    validity: { kind: 'months-beyond-arrival', months: 6 },
    validityNote: 'Passport must be valid a minimum of 6 months from the date of entry; the State Department says this is strictly enforced. Note this is stricter than the general Schengen 3-month rule.',
    blankPages: null,
    visa: SCHENGEN_VISA,
    source: { label: 'State Department: Switzerland', url: 'https://travel.state.gov/en/international-travel/travel-advisories/switzerland.html' },
  },
  {
    code: 'JP',
    name: 'Japan',
    validity: { kind: 'valid-for-stay' },
    validityNote: 'Passport must be valid for your entire stay.',
    blankPages: 'One blank page per entry stamp.',
    visa: 'Visa-free for tourism up to 90 days.',
    source: { label: 'State Department: Japan', url: 'https://travel.state.gov/content/passports/en/country/japan.html' },
  },
  {
    code: 'KR',
    name: 'South Korea',
    validity: { kind: 'valid-at-entry' },
    validityNote: 'Passport must be valid at time of entry; no minimum validity period.',
    blankPages: null,
    visa: 'Visa-free up to 90 days. US citizens are exempt from K-ETA through December 31, 2027, but the e-Arrival Card is still required.',
    source: { label: 'State Department: South Korea', url: 'https://travel.state.gov/en/international-travel/travel-advisories/south-korea.html' },
  },
  {
    code: 'TH',
    name: 'Thailand',
    validity: { kind: 'months-beyond-arrival', months: 6 },
    validityNote: 'The State Department strongly recommends a passport valid at least 6 months beyond arrival to avoid being denied entry.',
    blankPages: 'One blank page per entry stamp.',
    visa: 'Visa-free for tourism up to 30 days (reduced from 60 days on September 15, 2026). The free Thailand Digital Arrival Card (TDAC) must be completed within 3 days before arrival.',
    source: { label: 'State Department: Thailand', url: 'https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Thailand.html' },
  },
  {
    code: 'AU',
    name: 'Australia',
    validity: { kind: 'valid-at-entry' },
    validityNote: 'Passport must be valid at time of entry.',
    blankPages: 'One blank page per stamp.',
    visa: 'An Electronic Travel Authority (ETA) or visa is required before arrival; the ETA covers tourism stays under 90 days.',
    source: { label: 'State Department: Australia', url: 'https://travel.state.gov/en/international-travel/travel-advisories/australia.html' },
  },
  {
    code: 'NZ',
    name: 'New Zealand',
    validity: { kind: 'months-beyond-departure', months: 3 },
    validityNote: 'Passport must be valid at least 3 months beyond your date of departure.',
    blankPages: 'One blank page for the entry stamp.',
    visa: 'New Zealand Electronic Travel Authority (NZeTA) required before travel; visa-waiver stays of up to 3 months per visit.',
    source: { label: 'State Department: New Zealand', url: 'https://travel.state.gov/en/international-travel/travel-advisories/new-zealand.html' },
  },
  {
    code: 'CR',
    name: 'Costa Rica',
    validity: { kind: 'valid-for-stay' },
    validityNote: 'Passport must be valid for the duration of your stay.',
    blankPages: null,
    visa: 'Visa-free up to 180 days, though the length granted is up to the immigration officer; an onward or return ticket is required.',
    source: { label: 'State Department: Costa Rica', url: 'https://travel.state.gov/en/international-travel/travel-advisories/costa-rica.html' },
  },
  {
    code: 'DO',
    name: 'Dominican Republic',
    validity: { kind: 'months-beyond-arrival', months: 6 },
    validityNote: 'Passport must be valid for 6 months starting with your arrival.',
    blankPages: null,
    visa: 'Visa-free up to 30 days; a visa is required for longer stays. An eTicket form is required for each entry and exit.',
    source: { label: 'State Department: Dominican Republic', url: 'https://travel.state.gov/content/passports/en/country/dominican-republic.html' },
  },
  {
    code: 'AR',
    name: 'Argentina',
    validity: { kind: 'valid-at-entry' },
    validityNote: 'Passport must be valid at time of entry, per the State Department. Some Argentine sources state 6 months validity, so extra validity is the safer bet.',
    blankPages: 'At least one blank page for entry and exit stamps.',
    visa: 'Visa-free up to 90 days.',
    source: { label: 'State Department: Argentina', url: 'https://travel.state.gov/en/international-travel/travel-advisories/argentina.html' },
  },
  {
    code: 'CL',
    name: 'Chile',
    validity: { kind: 'valid-for-stay' },
    validityNote: 'Passport must be valid at time of entry and for the duration of your stay.',
    blankPages: 'At least one blank page per stamp.',
    visa: 'Visa-free up to 90 days.',
    source: { label: 'State Department: Chile', url: 'http://travel.state.gov/content/passports/en/country/chile.html' },
  },
  {
    code: 'ZA',
    name: 'South Africa',
    validity: { kind: 'days-beyond-departure', days: 30 },
    validityNote: 'Passport must be valid for 30 days after your planned exit from South Africa.',
    blankPages: 'Two consecutive blank visa pages per entry, not counting endorsement pages. This one is enforced — check before you fly.',
    visa: 'Visa-free for tourism under 90 days.',
    source: { label: 'State Department: South Africa', url: 'https://travel.state.gov/en/international-travel/travel-advisories/south-africa.html' },
  },
  {
    code: 'MA',
    name: 'Morocco',
    validity: { kind: 'months-beyond-arrival', months: 6 },
    validityNote: 'Passport must have at least 6 months validity at time of entry.',
    blankPages: 'One blank page per stamp.',
    visa: 'Visa-free up to 90 days.',
    source: { label: 'State Department: Morocco', url: 'https://travel.state.gov/en/international-travel/travel-advisories/morocco.html' },
  },
  {
    code: 'EG',
    name: 'Egypt',
    validity: { kind: 'months-beyond-arrival', months: 6 },
    validityNote: 'Passport must be valid at least 6 months beyond your arrival date.',
    blankPages: 'One blank page for the entry visa.',
    visa: 'Visa required: a 30-day visa on arrival, or an eVisa arranged in advance.',
    source: { label: 'State Department: Egypt', url: 'https://travel.state.gov/en/international-travel/travel-advisories/egypt.html' },
  },
  {
    code: 'TR',
    name: 'Turkey (Türkiye)',
    validity: { kind: 'months-beyond-arrival', months: 6 },
    validityNote: 'Passport must be valid at least 6 months beyond your arrival date.',
    blankPages: 'At least one blank page.',
    visa: 'Visa-free up to 90 days in any 180-day period.',
    source: { label: 'State Department: Turkey', url: 'https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/turkey-travel-advisory.html' },
  },
  {
    code: 'IN',
    name: 'India',
    validity: { kind: 'special' },
    validityNote: 'To obtain a visa, your passport must be valid for 6 months past the date of your visa application — note the rule is anchored to the application date, not your arrival.',
    blankPages: 'Two blank pages.',
    visa: 'Visa required: a visa in your passport, or an e-Tourist visa arranged in advance. The eVisa is only accepted at certain airports and seaports, not land borders.',
    source: { label: 'State Department: India', url: 'https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/India.html' },
  },
  {
    code: 'ID',
    name: 'Indonesia (including Bali)',
    validity: { kind: 'months-beyond-arrival', months: 6 },
    validityNote: 'Passport must be valid at least 6 months beyond your arrival date.',
    blankPages: 'Two blank pages required for entry.',
    visa: 'Visa required: a 30-day eVisa arranged in advance or a visa on arrival. Bali charges a separate tourist levy.',
    source: { label: 'State Department: Indonesia', url: 'http://travel.state.gov/content/passports/en/country/indonesia.html' },
  },
  {
    code: 'PH',
    name: 'Philippines',
    validity: { kind: 'months-beyond-arrival', months: 6 },
    validityNote: 'Passport must be valid at least 6 months beyond your arrival date.',
    blankPages: 'Sufficient space for the entry stamp; no fixed page count stated.',
    visa: 'Visa-free up to 30 days; a visa or extension application is required for longer stays.',
    source: { label: 'State Department: Philippines', url: 'https://travel.state.gov/en/international-travel/travel-advisories/philippines.html' },
  },
  {
    code: 'MY',
    name: 'Malaysia',
    validity: { kind: 'months-beyond-arrival', months: 6 },
    validityNote: 'Passport must be valid at least 6 months beyond your arrival date.',
    blankPages: 'One blank page for the entry stamp.',
    visa: 'Visa-free up to 90 days.',
    source: { label: 'State Department: Malaysia', url: 'http://travel.state.gov/content/passports/en/country/malaysia.html' },
  },
];

export const PASSPORT_COUNTRIES: PassportCountry[] = [...COUNTRIES].sort((a, b) =>
  a.name.localeCompare(b.name),
);
