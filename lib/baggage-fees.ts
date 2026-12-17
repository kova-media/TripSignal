// Baggage fee comparison data.
//
// Checked December 17, 2026, against official airline pages wherever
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

export const BAGGAGE_FEES_CHECKED = 'December 17, 2026';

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
  /** Free bags through elite status, airline cards, or military. */
  freeBags: string;
  sources: BaggageFeeSource[];
};

export const BAGGAGE_FEES: BaggageFeeRow[] = [
  {
    airline: 'American Airlines',
    carryOn: 'Free (22 × 14 × 9 in), plus a personal item (18 × 14 × 8 in), including Basic Economy',
    firstChecked: 'Main Cabin $45 online / $50 at airport; Basic Economy $50 online / $55 at airport',
    secondChecked: 'Main Cabin $55 online / $60 at airport; Basic Economy $60 online / $65 at airport',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'U.S. (incl. Hawaii/Alaska), Puerto Rico and U.S. Virgin Islands pricing. Main Cabin prices are for tickets issued on/after April 9, 2026; the $5 Basic Economy surcharge is for tickets issued on/after May 18, 2026. Paying online saves $5 on each of the first two bags, and you can do it up to 2 hours before departure.',
    freeBags:
      "Gold gets 1 free bag, Platinum 2, Platinum Pro and Executive Platinum 3, guests on the same reservation included, and Basic Economy keeps the benefit. Citi/AAdvantage Platinum Select, Business, Globe and Executive cards: first bag free on domestic flights, up to 4 companions (Globe/Executive 8). Put your AAdvantage number in the reservation; you don't have to pay with the card. Military: 3 free on personal travel, 5 on orders.",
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
      'Within the U.S. (incl. Puerto Rico/U.S. Virgin Islands) and between the U.S. and Canada, the Caribbean (excluding Cuba) or Mexico, for tickets purchased on/after April 8, 2026. There is no cheaper online price, unlike American and United. Long-haul international economy often includes a first checked bag, except on Main Basic to Europe.',
    freeBags:
      "Medallion members get at least the first bag free, more by tier, up to 8 companions on the same reservation; we haven't verified the tier-by-tier counts, because Delta's table doesn't render as text. Delta SkyMiles Gold, Platinum and Reserve Amex, business versions too: first bag free for you plus up to 8 companions, and since June 4, 2026 a second bag free for the primary cardholder only on domestic flights. Add your SkyMiles number before check-in. Military: 2 free personal, 5 on orders.",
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
      'Free in Economy (22 × 14 × 9 in) plus a personal item (9 × 10 × 17 in). Basic Economy is personal-item only on most domestic trips',
    firstChecked: 'Starts at $45 prepaid 24+ hours ahead / $50 within 24 hours or at the airport',
    secondChecked: 'Reported $55 prepaid 24+ hours ahead / $60 at the airport (United publishes no static second-bag price; its calculator prices your trip)',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'Domestic, Canada, Mexico, Caribbean and short Latin America flights, for tickets purchased on/after April 3, 2026; Basic Economy pays the same checked-bag prices as Economy. The trap is the carry-on: on Basic Economy a full-size carry-on must be checked, the checked fee in the lobby, or that fee plus $25 at the gate. United says its published figures are where fees start, and the second-bag numbers here come from dated reports, not a United table we could read. Basic Economy does allow a carry-on on transatlantic, transpacific and South America flights.',
    freeBags:
      'Premier Silver 1 free bag, Gold 2, Platinum and 1K 3, all up to 70 lb, plus a free carry-on even in Basic Economy for you and your reservation. Explorer and Business cards: first bag free for you and one companion. Quest and Club: first and second free for you and one companion. You must buy the tickets with the card. Gateway has no standing free bag, only certificates after $10,000 yearly spend. Eligible cards also restore the Basic Economy carry-on.',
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
    firstChecked: 'Reported $45 on Basic, Choice and Choice Preferred; free on Choice Extra',
    secondChecked: 'Reported $55 on Basic, Choice and Choice Preferred; free on Choice Extra',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'U.S. mainland travel ticketed or voluntarily changed on/after April 9, 2026. “Bags fly free” ended for most fares in 2025. Southwest’s own fee tables don’t render as readable text, so we couldn’t confirm the dollar figures, the 2026 A-List second-bag price, or the April 9 cutoff from the airline itself; nothing official contradicts them. Interisland Hawaii has its own schedule (reported $30 / $40 for non-residents), and Hawaii residents still get two free bags between islands, surfboards included. Tiers change January 1, 2027: Platinum three free bags, Gold two, Silver one.',
    freeBags:
      "A-List Preferred 2 free, A-List first free and second discounted, both covering up to 8 others on the reservation. Every Rapid Rewards card, Plus through Priority and business: first bag free for the primary cardmember plus up to 8 passengers. It doesn't stack with status or Choice Extra. From January 1, 2027: Platinum 3, Gold 2, Silver 1. Active-duty military: no bag fees at all, up to 100 lb a piece.",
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
      'North American flights ticketed on/after April 10, 2026; the old $5 online prepay discount ended with that increase, so the price is the same online or at the airport. Flights wholly within Hawaii are $30 / $40. First Class gets two free bags at 70 lb. Military travelers get two free, five on orders.',
    freeBags:
      "Atmos Silver 1 free bag, higher tiers more, though we haven't verified the Gold and Platinum counts from an official table yet. Status works on Saver. Atmos Ascent, Summit and Business Visa cards: first bag free for you and up to 6 companions when you pay with the card. Club 49: 3 free within Alaska, 2 to or from. Military: 2 free, 5 on orders, spouse and kids included.",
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
    carryOn: 'Free, plus a personal item, including Saver fares (shared Alaska policy; we have not confirmed Hawaiian-specific dimensions on a Hawaiian page)',
    firstChecked: '$45 between Hawaii and North America; $30 wholly within Hawaii',
    secondChecked: '$55 between Hawaii and North America; $40 wholly within Hawaii',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'Hawaiian now shares Alaska’s baggage pricing for North American flights ticketed on/after April 10, 2026, with no online prepay discount. Huaka‘i members get two free Neighbor Island checked bags within Hawaii, sports equipment included.',
    freeBags:
      'Same Atmos status and Visa cards as Alaska. Hawaiian World Elite Mastercard, booked with the card: 2 free checked bags, sports equipment included, Alaska flights too. Huaka‘i members: 2 free bags on Neighbor Island flights. Military same as Alaska.',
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
    carryOn: 'Free (22 × 14 × 9 in), plus a personal item (17 × 13 × 8 in), on every fare including Main Base',
    firstChecked:
      'Added 24+ hours ahead: $50 off-peak / $55 peak. Within 24 hours: $60 off-peak / $70 peak',
    secondChecked:
      'Added 24+ hours ahead: $70 off-peak / $75 peak. Within 24 hours: $75 off-peak / $85 peak',
    checkedLimit: '50 lb, 62 linear in',
    notes:
      'Within the U.S., Latin America, Caribbean and Canada, for bookings made on/after November 3 (JetBlue doesn’t print a year); earlier bookings keep the fees shown in Manage Trips. Peak pricing covers long stretches: all of December 2026, all of June, July and August 2027, plus May 20–31 and September 1–8, among other dates, so check the peak-date list before assuming the lower price. The within-24-hours prices are arithmetic from JetBlue’s stated savings for booking ahead, not a second published table.',
    freeBags:
      'Mosaic 1: 1 free bag. Mosaic 2–4: 2. Companions on the same itinerary get the same. Plus, Premier and Business cards: first bag free for you and up to 3 travelers, JetBlue-operated flights only. The no-annual-fee card has no bag benefit. Active-duty leisure: 2 free bags plus 5% off.',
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
      'Frontier does not publish one bag price; use its Bag Price Checker for your flight. These are dated third-party samples, not Frontier prices: Minneapolis–Denver checked December 7, 2026 showed carry-on and first checked bag at $69 during booking, $79 at check-in, $89 at the airport and $99 at the gate, with a second checked bag at $79 / $89 / $99. A Denver–Phoenix sample checked December 12, 2026 started at $59 during booking, which is the point: the route sets the price. Bundles can include a carry-on (Economy/Premium) or, in Business, a carry-on plus two checked bags at 50 lb each. A First Bundle replaces Business for travel on/after March 5, 2027.',
    freeBags:
      'Elite Gold: free carry-on, member only. Platinum: carry-on plus 1 checked for you and up to 8 others. Diamond: carry-on plus 2 checked for everyone on the booking. Checked bags 40 lb now, 50 lb for bookings from January 1, 2027. Frontier World Mastercard: 2 free checked bags for the primary cardmember only, no companions, no carry-on, ticket bought direct with the card. Military: carry-on plus 2 checked, spouse and kids too.',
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
      'Allegiant prices bags by route, cheapest during booking. Fees are per segment, so a connecting trip can mean paying more than once each way. Allegiant publishes a carry-on at $10–$75 and a $15–$70 range for bags reserved pre-departure through Manage Travel or online check-in, and $75 per bag at the airport for a carry-on and each of the first five checked bags. Third-party samples from its bag calculator on December 8, 2026, not published prices: carry-on $39–$64 and checked bag $39–$46 during booking on three test flights, $70 after booking and $75 at the airport.',
    freeBags:
      "No free bag from status or card. Allways Rewards has no bag tiers, and the Allways Visa gives priority boarding, not bags. Military is the exception, and it's broad: service members and veterans get 2 free checked bags under 99 lb, a carry-on, and family on the same reservation qualifies. Domestic only, ID at the airport.",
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
      'Sun Country does not publish one bag price; it says prices vary by flight, are cheapest at booking and most expensive at the airport, and points to its bag price tool. The only figure Sun Country itself publishes here is the $10 gate handling fee. Unverified third-party samples: overhead bag $32–$40 at booking, $50 after booking, $55 at the airport; first checked bag $36–$44 at booking, $50 after booking, $55 at the airport; second checked bag $45 / $60 / $65. Paying at the gate adds that official $10 handling fee.',
    freeBags:
      "No free bag from status. Plus doesn't include one. The Visa Signature gives 50% off the first bag for you and companions, pre-purchased online while logged in, not at the airport. Active military only, not companions or veterans: 2 free checked up to 100 lb plus an overhead bag.",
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
