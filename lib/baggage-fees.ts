// Baggage fee comparison data.
//
// Checked December 14, 2026, against official airline pages wherever
// possible. Where an airline does not publish a fixed price (Frontier,
// Allegiant, Sun Country) or its page does not expose the figure in text
// (United's calculator, Southwest's fee table), a dated reputable report
// of the airline's own prices is cited alongside the official page and
// the figure is labeled as an example/range, not a guarantee.
//
// Scope for every row unless the note says otherwise: standard domestic
// U.S. economy/basic-economy ticket, no elite status, no airline credit
// card, no premium cabin, one standard checked bag, per person, each way.
// Fees change often and several 2026 increases only apply to tickets
// issued on or after a specific date, so those dates are kept in the data.

export const BAGGAGE_FEES_CHECKED = 'December 14, 2026';

export type BaggageFeeSource = {
  label: string;
  url: string;
};

export type BaggageFeeRow = {
  airline: string;
  carryOn: string;
  firstChecked: string;
  secondChecked: string;
  checkedLimit: string;
  notes: string;
  sources: BaggageFeeSource[];
};

export const BAGGAGE_FEES: BaggageFeeRow[] = [
  {
    airline: 'American Airlines',
    carryOn: 'Free, plus a personal item (22 × 14 × 9 in), including Basic Economy',
    firstChecked: 'Main Cabin $45 online / $50 at airport; Basic Economy $50 online / $55 at airport',
    secondChecked: 'Main Cabin $55 online / $60 at airport; Basic Economy $60 online / $65 at airport',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'U.S. (incl. Hawaii/Alaska), Puerto Rico and U.S. Virgin Islands pricing. Main Cabin prices are for tickets issued on/after April 9, 2026; the $5 Basic Economy surcharge is for tickets issued on/after May 18, 2026. Paying online saves $5 on each of the first two bags. Eligible AAdvantage cardholders and status members can get the first bag free on domestic itineraries.',
    sources: [
      {
        label: 'American: checked bag fees',
        url: 'https://www.aa.com/pubcontent//en_US/travel-info/baggage/checked-baggage-policy.html',
      },
      {
        label: 'American: carry-on bags',
        url: 'https://www.aa.com/web/i18n/travel-info/baggage/carry-on-baggage.html',
      },
    ],
  },
  {
    airline: 'Delta Air Lines',
    carryOn: 'Free, plus a personal item (22 × 14 × 9 in), including Delta Main Basic',
    firstChecked: '$45',
    secondChecked: '$55',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'Within the U.S. (incl. Puerto Rico/U.S. Virgin Islands) and between the U.S. and Canada, the Caribbean (excluding Cuba) or Mexico, for tickets purchased on/after April 8, 2026. Medallion members and eligible Delta SkyMiles Amex cardmembers get the first bag free; some eligible cardmembers also get the second free on domestic flights. Long-haul international economy often includes a first checked bag, except on Main Basic to Europe.',
    sources: [
      {
        label: 'Delta: baggage policy and fees',
        url: 'https://www.delta.com/content/www/en_US/traveling-with-us/baggage.html',
      },
      {
        label: 'USA Today: April 2026 increase',
        url: 'https://www.usatoday.com/story/travel/airline-news/2026/04/07/delta-checked-bag-fee-price-increase/89498869007/',
      },
    ],
  },
  {
    airline: 'United Airlines',
    carryOn:
      'Free in Economy (22 × 14 × 9 in) plus a personal item. Basic Economy is personal-item only on most domestic trips',
    firstChecked: '$45 prepaid 24+ hours ahead / $50 within 24 hours or at the airport',
    secondChecked: '$55 prepaid 24+ hours ahead / $60 within 24 hours or at the airport',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'Domestic, Canada, Mexico, Caribbean and short Latin America flights, for tickets purchased on/after April 3, 2026; Basic Economy pays the same checked-bag prices as Economy. The trap is the carry-on: on Basic Economy a full-size carry-on must be checked, $50 in the lobby or $75 at the gate. Basic Economy does allow a carry-on on transatlantic, transpacific and South America flights.',
    sources: [
      { label: 'United: bags', url: 'https://www.united.com/en/us/fly/baggage.html' },
      {
        label: 'United: checked bags',
        url: 'https://www.united.com/en/mh/fly/baggage/checked-bags.html',
      },
      {
        label: 'USA Today: April 2026 increase',
        url: 'https://www.usatoday.com/story/travel/airline-news/2026/04/02/united-increases-checked-bag-fees/89443260007/',
      },
    ],
  },
  {
    airline: 'Southwest Airlines',
    carryOn: 'Free, plus a personal item (carry-on up to 24 × 16 × 10 in), on every fare',
    firstChecked: '$45 on Basic, Choice and Choice Preferred; free on Choice Extra',
    secondChecked: '$55 on Basic, Choice and Choice Preferred; free on Choice Extra',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'U.S. mainland travel ticketed or voluntarily changed on/after April 9, 2026. “Bags fly free” ended for most fares in 2025. A-List Preferred members get two free bags; A-List members and Rapid Rewards credit cardmembers get the first bag free (A-List second bag $35). Interisland Hawaii is cheaper: $30 / $40 for non-residents.',
    sources: [
      {
        label: 'Southwest: optional travel charges',
        url: 'https://www.southwest.com/html/customer-service/travel-fees.html',
      },
      {
        label: 'AirlineGeeks: April 2026 increase',
        url: 'https://airlinegeeks.com/2026/04/08/southwest-becomes-latest-u-s-airline-to-raise-checked-bag-fees/',
      },
    ],
  },
  {
    airline: 'Alaska Airlines',
    carryOn: 'Free, plus a personal item (22 × 14 × 9 in), including Saver fares',
    firstChecked: '$45',
    secondChecked: '$55',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'North American flights ticketed on/after April 10, 2026; the old $5 online prepay discount ended with that increase, so the price is the same online or at the airport. Flights wholly within Hawaii are $30 / $40. First Class, Atmos Rewards status members and eligible cardholders get free-bag benefits.',
    sources: [
      {
        label: 'Alaska: update on bag fees',
        url: 'https://news.alaskaair.com/news/update-on-bag-fees/',
      },
      {
        label: 'Alaska: baggage waivers and exceptions',
        url: 'https://www.alaskaair.com/content/travel-info/baggage/baggage-fee-waivers-exceptions',
      },
    ],
  },
  {
    airline: 'Hawaiian Airlines',
    carryOn: 'Free, plus a personal item (22 × 14 × 9 in), including Saver fares',
    firstChecked: '$45 between Hawaii and North America; $30 wholly within Hawaii',
    secondChecked: '$55 between Hawaii and North America; $40 wholly within Hawaii',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'Hawaiian now shares Alaska’s baggage pricing for North American flights ticketed on/after April 10, 2026, with no online prepay discount. Huaka‘i members get a free Neighbor Island bag within Hawaii; First Class and eligible cardholders/status members get free-bag benefits.',
    sources: [
      {
        label: 'Alaska/Hawaiian: update on bag fees',
        url: 'https://news.alaskaair.com/news/update-on-bag-fees/',
      },
      {
        label: 'Hawaiian: optional services and fees',
        url: 'https://www.hawaiianairlines.com/content/travel-info/optional-services-fees',
      },
    ],
  },
  {
    airline: 'JetBlue',
    carryOn: 'Free, plus a personal item (22 × 14 × 9 in), on every fare including Main Base',
    firstChecked:
      'Added 24+ hours ahead: $50 off-peak / $55 peak. Within 24 hours: $60 off-peak / $70 peak',
    secondChecked:
      'Added 24+ hours ahead: $70 off-peak / $75 peak. Within 24 hours: $75 off-peak / $85 peak',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'Within the U.S., Latin America, Caribbean and Canada, for bookings made on/after November 3, 2026; earlier bookings keep the fees shown in Manage Trips. Peak pricing covers long stretches, including all of December 2026 and most of summer, so check the peak-date list before assuming the lower price. Mosaic members and eligible JetBlue cardmembers get a free first bag.',
    sources: [
      { label: 'JetBlue: checked bag policy', url: 'https://www.jetblue.com/help/checked-bags' },
      { label: 'JetBlue: carry-on bags', url: 'https://www.jetblue.com/help/carry-on-bags' },
    ],
  },
  {
    airline: 'Frontier Airlines',
    carryOn:
      'Paid, price varies by route/date and when you buy. Personal item (18 × 14 × 8 in) is free',
    firstChecked: 'Paid, price varies by route/date and when you buy',
    secondChecked: 'Paid, price varies by route/date and when you buy',
    checkedLimit: '40 lb, 62 linear in (lower than most airlines)',
    notes:
      'Frontier does not publish one bag price; use its Bag Price Checker for your flight. Examples: Minneapolis–Denver checked December 7, 2026 showed carry-on and first checked bag at $69 during booking, $79 at check-in, $89 at the airport and $99 at the gate, with a second checked bag at $79 / $89 / $99. A Denver–Phoenix sample checked December 12, 2026 started at $59 during booking, which is the point: the route sets the price. Bundles can include a carry-on (Economy/Premium) or two checked bags (Business).',
    sources: [
      { label: 'Frontier: optional services', url: 'https://www.flyfrontier.com/1420' },
      {
        label: 'Thrifty Traveler: Dec 2026 price check',
        url: 'https://thriftytraveler.com/guides/airlines/frontier-baggage-fees/',
      },
    ],
  },
  {
    airline: 'Allegiant Air',
    carryOn:
      'Paid, price varies by route and when you buy; $75 at the airport. Personal item (18 × 14 × 8 in) is free',
    firstChecked: 'Paid, price varies by route and when you buy; $75 at the airport',
    secondChecked: 'Paid, price varies by route and when you buy; $75 at the airport',
    checkedLimit: '50 lb, 80 linear in',
    notes:
      'Allegiant prices bags by route, cheapest during booking. It publishes a $15–$70 range for bags reserved pre-departure through Manage Travel or online check-in, and $75 per bag at the airport for a carry-on and each of the first five checked bags. Examples from its bag calculator on December 8, 2026: carry-on $39–$64 and checked bag $39–$46 during booking on three test flights, $70 after booking and $75 at the airport.',
    sources: [
      { label: 'Allegiant: baggage policy', url: 'https://www.allegiantair.com/baggage-1' },
      {
        label: 'Allegiant: bag fee policy',
        url: 'https://www.allegiantair.com/popup/changed-bag-fees-policy',
      },
      {
        label: 'GreensPicks: Dec 2026 calculator check',
        url: 'https://greenspicks.com/allegiant-baggage-fees/',
      },
    ],
  },
  {
    airline: 'Sun Country Airlines',
    carryOn:
      'Paid overhead bag, price varies by flight. Under-seat item (17 × 13 × 9 in) is free',
    firstChecked: 'Paid, price varies by flight',
    secondChecked: 'Paid, price varies by flight',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'Sun Country does not publish one bag price; it says prices vary by flight, are cheapest at booking and most expensive at the airport, and points to its bag price tool. Reported examples: overhead bag $32–$40 at booking, $50 after booking, $55 at the airport; first checked bag $36–$44 at booking, $50 after booking, $55 at the airport; second checked bag $45 / $60 / $65. Paying at the gate adds a $10 handling fee.',
    sources: [
      {
        label: 'Sun Country: bags and seats help',
        url: 'https://suncountry.com/help-center/bags-and-seats',
      },
      {
        label: 'UponArriving: Sun Country bag fees',
        url: 'https://www.uponarriving.com/sun-country-airlines-baggage-fees/',
      },
    ],
  },
];
