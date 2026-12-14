// Verified lounge records for every airport TripSignal tracks.
// Each entry was checked against the operator, airline, Priority Pass,
// or airport source named in source_url on 2026-12-10. A null field
// means the operator does not publish that fact — never a guess.
// Loaded into airport_lounges by /api/admin/seed-lounges (admin only).

export type LoungeSeedEntry = {
  airport: string;
  name: string;
  terminal: string | null;
  location: string | null;
  airside: boolean | null;
  access_methods: string[];
  membership_required: boolean | null;
  day_pass_price: string | null;
  hourly_price: string | null;
  max_stay: string | null;
  amenities: string[];
  guest_policy: string | null;
  hours: string | null;
  source_name: string | null;
  source_url: string | null;
  last_verified_at: string | null;
};

export const LOUNGE_SEED_DATA: LoungeSeedEntry[] = [
  {
    "access_methods": [
      "Priority Pass",
      "American Express Platinum (free)",
      "Delta SkyMiles Reserve on same-day Delta-marketed flight (free)",
      "Paid walk-up entry (open to all travelers)"
    ],
    "airport": "MCI",
    "airside": true,
    "amenities": [
      "Hot and cold food",
      "Complimentary bar (beer, wine, spirits)",
      "Wi-Fi",
      "Charging ports",
      "Print, scan and copy services"
    ],
    "day_pass_price": "$55",
    "guest_policy": "Children under 3 enter free; guest allowances vary by access method",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 8:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate A5, after security",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Escape Lounge",
    "source_name": "Escape Lounges",
    "source_url": "https://escapelounges.com/us/airport-lounges/kansas-city/",
    "terminal": "Single Terminal, Concourse A"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "MCI",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Two all-weather outdoor Sky Decks"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Sun–Fri 4:15 AM – 7:15 PM; Sat 4:15 AM – 7:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine above the B gates, right side of CenterPoint next to Auntie Anne's, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/delta-sky-club/locations",
    "terminal": "Single Terminal, Concourse B"
  },
  {
    "access_methods": [
      "USO eligibility (active, Reserve, and National Guard military members and dependents)"
    ],
    "airport": "MCI",
    "airside": false,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "Active, Reserve, and National Guard military members and their dependents; free; no reservation needed; hours subject to volunteer staffing",
    "hourly_price": null,
    "hours": "Daily 9:00 AM – 6:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Behind Baggage Claim 5, lower level (Arrivals), outside security",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Lounge",
    "source_name": "USO Missouri",
    "source_url": "https://missouri.uso.org/kansascity",
    "terminal": "Single Terminal, Arrivals level"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Amex Platinum",
      "Delta SkyMiles Reserve Amex",
      "Delta One ticket"
    ],
    "airport": "ATL",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food",
      "Bar"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests or immediate family (spouse/domestic partner and children under 21) at $50 per person per visit; children under 2 free; guests must be on a same-day Delta-marketed/operated or partner flight",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 9:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate T6",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club – Concourse T",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/airports/united-states",
    "terminal": "Domestic Terminal, Concourse T"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Amex Platinum",
      "Delta SkyMiles Reserve Amex",
      "Delta One ticket"
    ],
    "airport": "ATL",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food",
      "Bar"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests or immediate family (spouse/domestic partner and children under 21) at $50 per person per visit; children under 2 free; guests must be on a same-day Delta-marketed/operated or partner flight",
    "hourly_price": null,
    "hours": "Daily 5:30 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Center of Concourse A, 2nd level",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club – Concourse A Center",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/airports/united-states",
    "terminal": "Domestic Terminal, Concourse A"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Amex Platinum",
      "Delta SkyMiles Reserve Amex",
      "Delta One ticket"
    ],
    "airport": "ATL",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food",
      "Bar"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests or immediate family (spouse/domestic partner and children under 21) at $50 per person per visit; children under 2 free; guests must be on a same-day Delta-marketed/operated or partner flight",
    "hourly_price": null,
    "hours": "Daily 6:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate A17",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club – Concourse A (Gate A17)",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/airports/united-states",
    "terminal": "Domestic Terminal, Concourse A"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Amex Platinum",
      "Delta SkyMiles Reserve Amex",
      "Delta One ticket"
    ],
    "airport": "ATL",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food",
      "Bar"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests or immediate family (spouse/domestic partner and children under 21) at $50 per person per visit; children under 2 free; guests must be on a same-day Delta-marketed/operated or partner flight",
    "hourly_price": null,
    "hours": "Daily 5:30 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate B18",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club – Concourse B (Gate B18)",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/airports/united-states",
    "terminal": "Domestic Terminal, Concourse B"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Amex Platinum",
      "Delta SkyMiles Reserve Amex",
      "Delta One ticket"
    ],
    "airport": "ATL",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food",
      "Bar"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests or immediate family (spouse/domestic partner and children under 21) at $50 per person per visit; children under 2 free; guests must be on a same-day Delta-marketed/operated or partner flight",
    "hourly_price": null,
    "hours": "Daily 6:45 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate C37",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club – Concourse C (Gate C37)",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/airports/united-states",
    "terminal": "Domestic Terminal, Concourse C"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Amex Platinum",
      "Delta SkyMiles Reserve Amex",
      "Delta One ticket"
    ],
    "airport": "ATL",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food",
      "Bar"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests or immediate family (spouse/domestic partner and children under 21) at $50 per person per visit; children under 2 free; guests must be on a same-day Delta-marketed/operated or partner flight",
    "hourly_price": null,
    "hours": "Daily 6:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Centerpoint, near Gate D18",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club – Concourse D Centerpoint (Gate D18)",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/airports/united-states",
    "terminal": "Domestic Terminal, Concourse D"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Amex Platinum",
      "Delta SkyMiles Reserve Amex",
      "Delta One ticket"
    ],
    "airport": "ATL",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food",
      "Bar"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests or immediate family (spouse/domestic partner and children under 21) at $50 per person per visit; children under 2 free; guests must be on a same-day Delta-marketed/operated or partner flight",
    "hourly_price": null,
    "hours": "Daily 6:30 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Across from Gate E15",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club – Concourse E (Gate E15)",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/airports/united-states",
    "terminal": "Concourse E"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Amex Platinum",
      "Delta SkyMiles Reserve Amex",
      "Delta One ticket"
    ],
    "airport": "ATL",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food",
      "Bar",
      "Outdoor Sky Deck"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests or immediate family (spouse/domestic partner and children under 21) at $50 per person per visit; children under 2 free; guests must be on a same-day Delta-marketed/operated or partner flight",
    "hourly_price": null,
    "hours": "Daily 6:45 AM – 12:00 AM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level, Concourse F",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club – Concourse F",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/airports/united-states",
    "terminal": "International Terminal (Maynard H. Jackson Jr.), Concourse F"
  },
  {
    "access_methods": [
      "Amex Platinum",
      "Business Platinum",
      "Centurion Card",
      "Delta SkyMiles Reserve Amex (Delta flight only)"
    ],
    "airport": "ATL",
    "airside": true,
    "amenities": [
      "Premium food",
      "Showers",
      "Wi-Fi",
      "Bar",
      "Outdoor terraces",
      "Flight monitors",
      "Printers & copiers"
    ],
    "day_pass_price": null,
    "guest_policy": "Guests must be on the same flight as the cardholder; $50 per adult guest, $30 per guest aged 2–17; up to 2 complimentary guests after $75,000 in eligible annual card spend; children under 2 free",
    "hourly_price": null,
    "hours": "Daily 6:00 AM – 11:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate E11",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "American Express",
    "source_url": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/ATL/the-centurion-lounge-concourse-e-KF4QDCUsaM/",
    "terminal": "Concourse E"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Diners Club",
      "Club Pass (day pass)"
    ],
    "airport": "ATL",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Showers",
      "Bar",
      "Runway views"
    ],
    "day_pass_price": "$50",
    "guest_policy": "Children under 2 free; additional guests per Priority Pass/LoungeKey program allowance",
    "hourly_price": null,
    "hours": "Daily 6:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level, next to the interfaith chapel",
    "max_stay": "3 hours (Club Pass); 2.5 hours (Priority Pass/LoungeKey)",
    "membership_required": false,
    "name": "The Club ATL",
    "source_name": "The Club Airport Lounges",
    "source_url": "https://theclubairportlounges.com/lounges/atl-the-club-concourse-f",
    "terminal": "International Terminal (Maynard H. Jackson Jr.), Concourse F"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi/AAdvantage Executive card",
      "oneworld Emerald/Sapphire",
      "First/Business class (qualifying international)",
      "One-Day Pass"
    ],
    "airport": "ATL",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": "One-Day Pass admits the pass holder only, no guests; up to 3 children under 18 free with an adult pass holder",
    "hourly_price": null,
    "hours": "Sunday–Friday 5:00 AM – 8:00 PM; Saturday 5:00 AM – 7:45 PM",
    "last_verified_at": "2026-12-10",
    "location": "Past security on the left, across from Gate T11",
    "max_stay": "24 hours (One-Day Pass)",
    "membership_required": true,
    "name": "Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/atl-club.html",
    "terminal": "Domestic Terminal, Concourse T"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "ATL",
    "airside": true,
    "amenities": [
      "Snacks",
      "Drinks",
      "Wi-Fi"
    ],
    "day_pass_price": "$59",
    "guest_policy": "One-time pass admits one person only, no guests; children under 2 free",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level, between Gates T11 and T12",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Domestic Terminal, Concourse T"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club one-time pass",
      "Star Alliance Gold",
      "Eligible premium cabin",
      "United Club Card"
    ],
    "airport": "DEN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Game lounge",
      "Fireplace lounges",
      "Shuffleboard"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual members: no guests; All Access members: up to 2 guests (or 1 guest plus dependents under 18); one-time pass holders: no guests, children under 2 free. One-time pass entry only within 3 hours of departure (no limit on connections).",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 8:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate A26, mezzanine level, west side of Concourse A (airport lounge index lists it as near Gate A-25)",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "United Club A Gates West",
    "source_name": "Denver International Airport",
    "source_url": "https://www.flydenver.com/relax/united-club-a-gates-west/",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club one-time pass",
      "Star Alliance Gold",
      "Eligible premium cabin",
      "United Club Card"
    ],
    "airport": "DEN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Beer tasting bar",
      "Wellness rooms",
      "Agent kiosks"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual members: no guests; All Access members: up to 2 guests (or 1 guest plus dependents under 18); one-time pass holders: no guests, children under 2 free. One-time pass entry only within 3 hours of departure (no limit on connections).",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 9:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate B44, mezzanine level, east side of Concourse B",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "United Club B Gates East",
    "source_name": "Denver International Airport",
    "source_url": "https://www.flydenver.com/relax/united-club-b-gates-east/",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club one-time pass",
      "Star Alliance Gold",
      "Eligible premium cabin",
      "United Club Card"
    ],
    "airport": "DEN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Wellness rooms"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual members: no guests; All Access members: up to 2 guests (or 1 guest plus dependents under 18); one-time pass holders: no guests, children under 2 free. One-time pass entry only within 3 hours of departure (no limit on connections).",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 9:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate B32, mezzanine level, west side of Concourse B",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "United Club B Gates West",
    "source_name": "Denver International Airport",
    "source_url": "https://www.flydenver.com/relax/united-club-west/",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "United Club membership",
      "Star Alliance Gold",
      "Eligible premium cabin"
    ],
    "airport": "DEN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Grab-and-go food",
      "Barista coffee",
      "Bar"
    ],
    "day_pass_price": null,
    "guest_policy": "No guests. One-time passes are not accepted at Club Fly.",
    "hourly_price": null,
    "hours": "Daily 7:00 AM – 8:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate B60, Concourse B",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club Fly",
    "source_name": "Denver International Airport",
    "source_url": "https://www.flydenver.com/at-the-airport/lounge-areas/",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / eligible premium cabin",
      "Amex Platinum",
      "Delta SkyMiles Reserve",
      "SkyTeam Elite Plus"
    ],
    "airport": "DEN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Media room",
      "Business center",
      "Phone booths"
    ],
    "day_pass_price": null,
    "guest_policy": "Executive members: 2 complimentary guests (or spouse/domestic partner and children under 21); Individual members: guests $29 per guest per visit. Entry within 3 hours of departure.",
    "hourly_price": null,
    "hours": "Daily 4:15 AM – 12:15 AM",
    "last_verified_at": "2026-12-10",
    "location": "Level 4, north side of Center Core, Concourse A, at the end of the Concourse A bridge from Jeppesen Terminal",
    "max_stay": "3 hours",
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Denver International Airport",
    "source_url": "https://www.flydenver.com/relax/delta-sky-club/",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Sapphire/Emerald",
      "Eligible First/Business cabin",
      "Admirals Club One-Day Pass"
    ],
    "airport": "DEN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Kids room"
    ],
    "day_pass_price": "$79",
    "guest_policy": "Members: immediate family (spouse, domestic partner, children under 18) or up to 2 guests; One-Day Pass: up to 3 children under 18, no adult guests; pass valid 24 hours from activation, subject to capacity.",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 11:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, mezzanine level, near Gate C32 (above Great Divide), Concourse C (airport pages list it as near Gate C-30)",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/den-club.html",
    "terminal": "Concourse C"
  },
  {
    "access_methods": [
      "Amex Platinum",
      "Amex Business Platinum",
      "Amex Centurion",
      "Delta SkyMiles Reserve"
    ],
    "airport": "DEN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Craft beer bar",
      "Bar"
    ],
    "day_pass_price": null,
    "guest_policy": "Platinum: $50 per guest 18+, $30 per child 2-17 (under 2 free); up to 2 complimentary guests after $75,000 annual spend; Corporate Platinum: up to 2 complimentary guests; Delta SkyMiles Reserve: up to 2 guests at $50/$30, only on a same-day Delta flight. All guests must be on the same flight as the cardmember. Entry within 3 hours of departure.",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level, near Gate C46, east end of Concourse C",
    "max_stay": "3 hours",
    "membership_required": true,
    "name": "American Express Centurion Lounge",
    "source_name": "Denver International Airport",
    "source_url": "https://www.flydenver.com/relax/american-express-centurion-lounge/",
    "terminal": "Concourse C"
  },
  {
    "access_methods": [
      "Capital One Venture X",
      "Capital One Venture X Business",
      "Capital One Venture / Venture Business / Spark Miles ($45)",
      "Walk-in day pass ($90)"
    ],
    "airport": "DEN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Showers",
      "Relaxation room",
      "Meeting rooms",
      "Grab-and-go food",
      "Workstations",
      "Parents' room"
    ],
    "day_pass_price": "$90",
    "guest_policy": "Venture X / Venture X Business primary cardholders: up to 2 complimentary guests after $75,000 annual spend; additional guests 18+ $45, ages 2-17 $25; children under 2 free. Entry up to 3 hours before departure; same-day boarding pass with confirmed seat required.",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 9:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level, near Gate A34, Concourse A",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Capital One Lounge",
    "source_name": "Denver International Airport",
    "source_url": "https://www.flydenver.com/blog/the-plaza-premium-lounge-in-partnership-with-capital-one-at-den-what-to-know-before-you-go/",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "U.S. military ID (active duty, National Guard, Reserve)",
      "Military retiree DoD ID",
      "Gold Star Families"
    ],
    "airport": "DEN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food and beverages",
      "Children's area",
      "Gaming center",
      "Rest areas"
    ],
    "day_pass_price": null,
    "guest_policy": "Open to currently serving military personnel and their dependents, U.S. military retirees with valid DoD ID cards, and Gold Star Families / Families of the Fallen and their guests. No public admission and no paid passes.",
    "hourly_price": null,
    "hours": "Daily 7:00 AM – 7:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Level 4, above the mezzanine level, center of Concourse A",
    "max_stay": null,
    "membership_required": true,
    "name": "USO Denver",
    "source_name": "Denver International Airport",
    "source_url": "https://www.flydenver.com/relax/uso-denver/",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club one-time pass",
      "United Club Card",
      "Star Alliance Gold (eligible international itineraries)",
      "Eligible United premium cabin"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi",
      "Full-service bar"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual membership: no included guests (a $59 one-time pass can be bought per guest); All Access membership: up to 2 guests, or 1 guest and dependents under 18",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-10",
    "location": "Near Gate B6",
    "max_stay": "3 hours (one-time pass holders; no limit on connecting itineraries)",
    "membership_required": false,
    "name": "United Club (Gate B6)",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Terminal 1, Concourse B"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club one-time pass",
      "United Club Card",
      "Star Alliance Gold (eligible international itineraries)",
      "Eligible United premium cabin"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi",
      "Full-service bar"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual membership: no included guests (a $59 one-time pass can be bought per guest); All Access membership: up to 2 guests, or 1 guest and dependents under 18",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-10",
    "location": "Near Gate B18",
    "max_stay": "3 hours (one-time pass holders; no limit on connecting itineraries)",
    "membership_required": false,
    "name": "United Club (Gate B18)",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Terminal 1, Concourse B"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club one-time pass",
      "United Club Card",
      "Star Alliance Gold (eligible international itineraries)",
      "Eligible United premium cabin"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi",
      "Full-service bar"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual membership: no included guests (a $59 one-time pass can be bought per guest); All Access membership: up to 2 guests, or 1 guest and dependents under 18",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-10",
    "location": "Near Gate C10",
    "max_stay": "3 hours (one-time pass holders; no limit on connecting itineraries)",
    "membership_required": false,
    "name": "United Club (Gate C10)",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Terminal 1, Concourse C"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club one-time pass",
      "United Club Card",
      "Star Alliance Gold (eligible international itineraries)",
      "Eligible United premium cabin"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi",
      "Self-service bar"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual membership: no included guests (a $59 one-time pass can be bought per guest); All Access membership: up to 2 guests, or 1 guest and dependents under 18",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-10",
    "location": "Near Gate E7",
    "max_stay": "3 hours (one-time pass holders; no limit on connecting itineraries)",
    "membership_required": false,
    "name": "United Club (Gate E7)",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Terminal 2, Concourse E"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club one-time pass",
      "United Club Card",
      "Star Alliance Gold (eligible international itineraries)",
      "Eligible United premium cabin"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi",
      "Full-service bar"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual membership: no included guests (a $59 one-time pass can be bought per guest); All Access membership: up to 2 guests, or 1 guest and dependents under 18",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-10",
    "location": "Across from Gate F9",
    "max_stay": "3 hours (one-time pass holders; no limit on connecting itineraries)",
    "membership_required": false,
    "name": "United Club (Gate F9)",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Terminal 2, Concourse F"
  },
  {
    "access_methods": [
      "United Polaris business class (long-haul international, same day)",
      "Star Alliance long-haul international business/first class"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Full-service bar",
      "Hot food",
      "Showers",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": "No day passes; United Club membership, United Club Card and Star Alliance Gold do not grant access — entry depends on the ticket",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-10",
    "location": "Near Gate C18",
    "max_stay": null,
    "membership_required": false,
    "name": "United Polaris Lounge",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Terminal 1, Concourse C"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Admirals Club One-Day Pass",
      "Citi / AAdvantage Executive World Elite Mastercard",
      "Qualifying oneworld status",
      "Eligible American premium cabin"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Complimentary Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 6:00 AM – 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, across from Gate G8",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club (Concourse G)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/ord-club.html",
    "terminal": "Terminal 3, Concourse G"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Admirals Club One-Day Pass",
      "Citi / AAdvantage Executive World Elite Mastercard",
      "Qualifying oneworld status",
      "Eligible American premium cabin"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Complimentary Wi-Fi",
      "Kids Room",
      "Showers"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:15 AM – 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, in the crosswalk between Gates H6 and K6",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club (Concourse H/K)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/ord-club.html",
    "terminal": "Terminal 3, Concourse H/K"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Admirals Club One-Day Pass",
      "Citi / AAdvantage Executive World Elite Mastercard",
      "Qualifying oneworld status",
      "Eligible American premium cabin"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Complimentary Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 9:45 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, before Gate L1",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club (Concourse L)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/ord-club.html",
    "terminal": "Terminal 3, Concourse L"
  },
  {
    "access_methods": [
      "Flagship First or Business on a qualifying same-day international or transcontinental flight",
      "Flagship Single Visit Pass",
      "Qualifying AAdvantage / oneworld Emerald or Sapphire status on a qualifying international flight"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Hot food",
      "Specialty cocktail bar",
      "Premium wine table",
      "Shower suites",
      "Wi-Fi"
    ],
    "day_pass_price": "$150",
    "guest_policy": "One guest for international First customers; Single Visit Pass holders (21+ only): no guests",
    "hourly_price": null,
    "hours": "Daily 4:15 AM – 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "Between Gates H6 and K6, where Concourses H and K meet",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Flagship Lounge",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travel-info/clubs/flagship-lounge.html",
    "terminal": "Terminal 3, Concourse H/K"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One (same-day)",
      "Delta SkyMiles Reserve American Express Card (15 visits per Medallion Year)",
      "American Express Platinum Card (10 visits per Medallion Year, flying Delta same day)",
      "SkyTeam Elite Plus (same-day international SkyTeam flight)"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Hot food",
      "Full-service bar",
      "Free high-speed Wi-Fi",
      "Showers",
      "Phone booths",
      "Nursing room"
    ],
    "day_pass_price": null,
    "guest_policy": "Executive membership: 2 guests or immediate family free; Individual membership and Reserve/Platinum cardholders: guests $50 each per visit; children under 2 free",
    "hourly_price": null,
    "hours": "Sun–Fri 4:30 AM – 8:00 PM; Sat 4:30 AM – 6:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Between Gates M11 and M14 (airport directory lists Gate M13)",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Delta Sky Club",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/mea/en/airports/united-states/chicago-sky-club-airport-map",
    "terminal": "Terminal 5, Concourse M"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Air France / KLM business class",
      "SkyTeam Elite Plus",
      "Flying Blue Elite Plus"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Hot and cold buffet",
      "Wi-Fi",
      "Showers",
      "Bar"
    ],
    "day_pass_price": null,
    "guest_policy": "Priority Pass: children under 2 admitted free; Priority Pass admission not available 12:00 PM – 5:00 PM daily",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate M17",
    "max_stay": "3 hours (Priority Pass visits)",
    "membership_required": false,
    "name": "Air France Lounge",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/ohare-international?sc=diners",
    "terminal": "Terminal 5, Concourse M"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Diners Club",
      "Contracted Star Alliance / partner airline premium passengers",
      "SkyTeam Elite Plus"
    ],
    "airport": "ORD",
    "airside": true,
    "amenities": [
      "Cold buffet",
      "Alcoholic drinks",
      "Air conditioning",
      "Disabled access"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 2 admitted free; access permitted 3 hours prior to scheduled departure; guest allowance depends on the Priority Pass membership",
    "hourly_price": null,
    "hours": "Daily 9:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate M19",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Wingtips Lounge Chicago",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/ohare-international/ord12-wingtips-lounge-chicago?sc=diners",
    "terminal": "Terminal 5, Concourse M"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Complimentary Wi-Fi",
      "Showers",
      "Kids Room"
    ],
    "day_pass_price": "$79",
    "guest_policy": "Members: immediate family or up to 2 guests; One-Day Pass holders: up to 3 children under 18",
    "hourly_price": null,
    "hours": "Daily 4:00 AM – 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, across from gate A24",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club — Terminal A",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/i18n/travelInformation/airportAmenities/dfw-club.html",
    "terminal": "Terminal A"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Complimentary Wi-Fi",
      "Shower"
    ],
    "day_pass_price": "$79",
    "guest_policy": "Members: immediate family or up to 2 guests; One-Day Pass holders: up to 3 children under 18",
    "hourly_price": null,
    "hours": "Daily 5:30 AM – 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, between gates B3 and B4",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club — Terminal B",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/i18n/travelInformation/airportAmenities/dfw-club.html",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Complimentary Wi-Fi",
      "Showers",
      "Kids Room",
      "Executive Center with 5 conference rooms"
    ],
    "day_pass_price": "$79",
    "guest_policy": "Members: immediate family or up to 2 guests; One-Day Pass holders: up to 3 children under 18",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, between gates C19 and C20",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club and Executive Center — Terminal C",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/i18n/travelInformation/airportAmenities/dfw-club.html",
    "terminal": "Terminal C"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Complimentary Wi-Fi",
      "Showers",
      "Kids Room"
    ],
    "day_pass_price": "$79",
    "guest_policy": "Members: immediate family or up to 2 guests; One-Day Pass holders: up to 3 children under 18",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, near gate D24",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club — Terminal D",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/i18n/travelInformation/airportAmenities/dfw-club.html",
    "terminal": "Terminal D"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Complimentary Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": "Members: immediate family or up to 2 guests; One-Day Pass holders: up to 3 children under 18",
    "hourly_price": null,
    "hours": "Daily 6:00 AM – 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "DFW E Satellite Terminal, Mezzanine Level",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club — Terminal E",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/i18n/travelInformation/airportAmenities/dfw-club.html",
    "terminal": "Terminal E"
  },
  {
    "access_methods": [
      "Flagship First/Business on qualifying international or transcontinental flights",
      "oneworld Emerald/Sapphire on qualifying flights",
      "ConciergeKey",
      "Single Visit Pass"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Hot food",
      "Bar",
      "Premium wine selections",
      "Showers",
      "Flagship First Dining"
    ],
    "day_pass_price": null,
    "guest_policy": "International First class passengers may bring 1 guest; other qualifying premium passengers generally no guests",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near gate D23, upper level",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Flagship Lounge",
    "source_name": "DFW Airport lounge guide (dfwfly.com)",
    "source_url": "https://dfwfly.com/lounges",
    "terminal": "Terminal D"
  },
  {
    "access_methods": [
      "Amex Platinum Card",
      "Amex Business Platinum Card",
      "Amex Centurion Card",
      "Delta SkyMiles Reserve (on a same-day Delta flight)"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Showers",
      "Spa",
      "Workstations",
      "Nursing room"
    ],
    "day_pass_price": null,
    "guest_policy": "Entry within 3 hours of departure (5 hours when connecting); guest access varies by card",
    "hourly_price": null,
    "hours": "Daily 5:30 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Across from gate D12, one level above departures",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "American Express",
    "source_url": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/DFW/The-Centurion-Lounge-Terminal-D-y4FS7hGiJz/",
    "terminal": "Terminal D"
  },
  {
    "access_methods": [
      "Capital One Venture X (primary cardholder)",
      "Capital One Venture X Business (primary cardholder)",
      "Venture / Venture Business / Spark Miles cardholders (discounted entry)",
      "Capital One cardholders (paid entry)"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Hot food",
      "Bar",
      "Wi-Fi",
      "Showers",
      "Relaxation rooms",
      "Cycling and yoga room",
      "Grab-and-go food",
      "Workspaces",
      "Nursing room"
    ],
    "day_pass_price": null,
    "guest_policy": "Guests $45 (18+) / $25 (ages 2–17), under 2 free; no free guests by default since Feb 1, 2026 unless $75,000 annual spend unlocks 2 complimentary guests",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near gate D22",
    "max_stay": null,
    "membership_required": true,
    "name": "Capital One Lounge",
    "source_name": "Capital One",
    "source_url": "https://www.capitalone.com/learn-grow/more-than-money/capital-one-lounges-arriving-in-airports/",
    "terminal": "Terminal D"
  },
  {
    "access_methods": [
      "Chase Sapphire Reserve",
      "Chase Sapphire Reserve for Business",
      "J.P. Morgan Reserve",
      "The Ritz-Carlton Credit Card"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Hot food",
      "Full bar",
      "Whiskey lounge",
      "Nap pods",
      "Facial treatment rooms",
      "Family room",
      "Nursing room",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests free; additional guests $27; children under 2 free; entry within 3 hours of departure",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near gate D25, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Chase Sapphire Lounge by The Club",
    "source_name": "Chase",
    "source_url": "https://www.chase.com/travel/guide/experiences/chase-sapphire-lounge-dallas-fort-worth-DFW",
    "terminal": "Terminal D"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Diners Club",
      "Club Pass (paid entry)"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Showers",
      "Workstations",
      "TV",
      "Flight information"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 2 admitted free; children under 18 must be accompanied by an adult; access permitted 3 hours prior to scheduled departure",
    "hourly_price": null,
    "hours": "Daily 4:00 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine Floor, near Gate D27",
    "max_stay": "3 hours before departure (entry window)",
    "membership_required": false,
    "name": "The Club DFW",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/dallas-fort-worth-international/dfw7-the-club-dfw?sc=diners",
    "terminal": "Terminal D"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "DragonPass",
      "Diners Club",
      "Paid entry"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Snacks",
      "Drinks",
      "Bar",
      "TV"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 2 admitted free; Priority Pass guests limited to 2-hour stay",
    "hourly_price": null,
    "hours": "Daily 6:00 AM – 8:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Airside, near Gate E31",
    "max_stay": "2 hours",
    "membership_required": false,
    "name": "Plaza Premium Lounge — Terminal E",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/dallas-fort-worth-international/dfw14-plaza-premium-lounge?sc=diners",
    "terminal": "Terminal E"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "United MileagePlus Premier Gold and above / Star Alliance Gold",
      "United Polaris / international Business class",
      "One-time pass"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Snacks",
      "Full-service bar"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Guest rules vary by membership tier; one-time passes valid within 3 hours of departure",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 7:45 PM",
    "last_verified_at": "2026-12-10",
    "location": "Between gates E6 and E7",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Terminal E"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One",
      "Delta SkyMiles Reserve / Platinum Amex (on Delta flights)",
      "Amex Platinum (on Delta flights, visit limits apply)",
      "SkyTeam Elite Plus (international itineraries)"
    ],
    "airport": "DFW",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Device charging"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Sunday–Friday 4:15 AM – 7:30 PM; Saturday 4:15 AM – 6:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Between gates E10 and E11",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/delta-sky-club/locations",
    "terminal": "Terminal E"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One ticket (same-day)",
      "Amex Platinum (10 visits/year)",
      "Delta SkyMiles Reserve Amex (15 visits/year)",
      "SkyTeam Elite Plus (international itineraries)"
    ],
    "airport": "LAX",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Showers",
      "Sky Deck (outdoor terrace)"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests at $50 each; Delta SkyMiles Reserve members also get 4 one-time guest passes per year",
    "hourly_price": null,
    "hours": "Daily 4:15 AM – 12:30 AM",
    "last_verified_at": "2026-12-10",
    "location": "Sky Way, departures level between Terminals 2 and 3",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/delta-sky-club/overview",
    "terminal": "Terminal 3"
  },
  {
    "access_methods": [
      "Same-day Delta One ticket",
      "Qualifying SkyTeam partner First/Business class"
    ],
    "airport": "LAX",
    "airside": true,
    "amenities": [
      "Table-service dining",
      "Sushi bar",
      "Bar",
      "Showers",
      "Wellness pods",
      "Outdoor terrace"
    ],
    "day_pass_price": null,
    "guest_policy": "No guests (exceptions for Delta 360° members and eligible First Class partner tickets)",
    "hourly_price": null,
    "hours": "Daily 4:15 AM – 11:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Across from the food court, upper level, adjacent to the Delta Sky Club",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta One Lounge",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/delta-sky-club/overview",
    "terminal": "Terminal 3"
  },
  {
    "access_methods": [
      "Same-day Delta One ticket",
      "Qualifying SkyTeam partner First/Business class"
    ],
    "airport": "LAX",
    "airside": true,
    "amenities": [
      "A la carte dining",
      "Bar",
      "Showers",
      "Nap pods",
      "Massage chairs",
      "Outdoor terrace"
    ],
    "day_pass_price": null,
    "guest_policy": "No guests (exceptions for Delta 360° members and eligible First Class partner tickets)",
    "hourly_price": null,
    "hours": "Daily 6:00 AM – 11:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta One Lounge",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/delta-sky-club/overview",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "First/Business class on qualifying AA/oneworld flights",
      "One-Day Pass",
      "oneworld Sapphire/Emerald (qualifying international)"
    ],
    "airport": "LAX",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Showers",
      "Conference room"
    ],
    "day_pass_price": "$79",
    "guest_policy": "Members: immediate family or up to 2 guests (each with a same-day AA/oneworld boarding pass)",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 1:00 AM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse level, near Gate 41",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/i18n/travel-info/clubs/admirals-club-access.html",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Flagship First/Business on qualifying flights",
      "oneworld Emerald/Sapphire",
      "AAdvantage Executive Platinum/Platinum Pro/Platinum (qualifying international)",
      "Single Visit Pass"
    ],
    "airport": "LAX",
    "airside": true,
    "amenities": [
      "Chef-inspired meals",
      "Wine table",
      "Cocktail bar",
      "Shower suites",
      "Wi-Fi"
    ],
    "day_pass_price": "$150",
    "guest_policy": "Eligible premium-cabin guests may bring 1 guest; Single Visit Pass admits no guests and is sold only to travelers 21+",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 1:00 AM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate 41",
    "max_stay": null,
    "membership_required": false,
    "name": "Flagship Lounge",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/i18n/travel-info/clubs/admirals-club-access.html",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itinerary)",
      "United Polaris/international premium cabin",
      "One-time pass"
    ],
    "airport": "LAX",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Outdoor terrace"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual members: no guests; All Access members: up to 2 adult guests; United Club cardmembers: 1 adult guest plus dependents under 18; one-time passes: no guests",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 11:45 PM",
    "last_verified_at": "2026-12-10",
    "location": "Next to Gate 71A, upper level",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club",
    "source_name": "Los Angeles International Airport (flylax.com)",
    "source_url": "https://www.flylax.com/terminals/terminal7",
    "terminal": "Terminal 7"
  },
  {
    "access_methods": [
      "United Polaris business class (Standard/Flexible fares; Base fares excluded)",
      "Long-haul Star Alliance premium cabin"
    ],
    "airport": "LAX",
    "airside": true,
    "amenities": [
      "Full buffet",
      "Pre-flight dining",
      "Bar",
      "Quiet suites",
      "Showers",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": "No guests on a Polaris ticket",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Between Gates 73 and 75A",
    "max_stay": null,
    "membership_required": true,
    "name": "United Polaris Lounge",
    "source_name": "Los Angeles International Airport (flylax.com)",
    "source_url": "https://www.flylax.com/terminals/terminal7",
    "terminal": "Terminal 7"
  },
  {
    "access_methods": [
      "Alaska Lounge membership",
      "Alaska/Hawaiian First Class (flights 2,000+ miles)",
      "oneworld premium cabin/status",
      "Single-entry pass"
    ],
    "airport": "LAX",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Espresso drinks",
      "Bar",
      "Children's play area"
    ],
    "day_pass_price": "$70",
    "guest_policy": "Members: partner and children under 21, or up to 2 friends, at no charge",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 11:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level, near Gate 64",
    "max_stay": null,
    "membership_required": false,
    "name": "Alaska Lounge",
    "source_name": "Alaska Airlines",
    "source_url": "https://www.alaskaair.com/content/airport-lounge/day-pass",
    "terminal": "Terminal 6"
  },
  {
    "access_methods": [
      "Amex Platinum",
      "Amex Business Platinum",
      "Amex Centurion",
      "Delta SkyMiles Reserve (same-day Delta flight)"
    ],
    "airport": "LAX",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Showers",
      "Wellness rooms"
    ],
    "day_pass_price": null,
    "guest_policy": "Platinum: guests $50 each (ages 2–17 $30, under 2 free), or 2 free guests after $75,000 annual spend; Centurion: 2 guests free; guests must be on the same flight",
    "hourly_price": null,
    "hours": "Daily 6:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, immediate left before the bridge to the Great Hall; elevator from Level 4 to Level 2",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "American Express",
    "source_url": "https://www.americanexpress.com/en-xb/travel/lounges/the-platinum-card/LAX/The-Centurion-Lounge-Tom-Bradley-International-Terminal-TBIT--4ZPl4dXooC",
    "terminal": "Tom Bradley International Terminal (Terminal B)"
  },
  {
    "access_methods": [
      "Priority Pass (plus $35 fee)",
      "Virgin Atlantic Upper Class",
      "Flying Club Gold",
      "Delta One / Delta SkyMiles Platinum & Diamond (same-day nonstop transatlantic)"
    ],
    "airport": "LAX",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "A la carte dining",
      "Bar",
      "Cinema",
      "Showers"
    ],
    "day_pass_price": "$35 (mandatory Priority Pass surcharge per person, not a standalone day pass)",
    "guest_policy": "Guests pay the same $35 fee; children under 2 admitted free",
    "hourly_price": null,
    "hours": "Daily 8:00 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "6th floor — after the TSA checkpoint in the main atrium, take the lift near the clock tower to the 6th floor",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Virgin Atlantic Clubhouse",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/los-angeles-international/lax23-virgin-atlantic-clubhouse-additional-fee-applies",
    "terminal": "Tom Bradley International Terminal (Terminal B)"
  },
  {
    "access_methods": [
      "Air Canada Signature Class",
      "Aeroplan 50K/75K/Super Elite",
      "Star Alliance Gold",
      "Paid lounge access add-on by fare"
    ],
    "airport": "LAX",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Espresso"
    ],
    "day_pass_price": "$49–$79 (fare add-on at booking: Premium Economy/Latitude $49, Comfort $59, Flex $79; not sold at the door)",
    "guest_policy": "Star Alliance Gold: 1 guest on a same-day Star Alliance flight",
    "hourly_price": null,
    "hours": "Daily 5:30 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level, near Gate 65A",
    "max_stay": null,
    "membership_required": false,
    "name": "Air Canada Maple Leaf Lounge",
    "source_name": "Los Angeles International Airport (flylax.com)",
    "source_url": "https://www.flylax.com/lax-dining-and-shopping-details?id=1500",
    "terminal": "Terminal 6"
  },
  {
    "access_methods": [
      "Amex Platinum Card",
      "Amex Business Platinum Card",
      "Amex Centurion Card",
      "Delta SkyMiles Reserve (when flying Delta)"
    ],
    "airport": "LAS",
    "airside": true,
    "amenities": [
      "Premium food",
      "Full bar",
      "Showers",
      "Conference rooms",
      "Family room",
      "Wi-Fi",
      "Flight monitors",
      "Printers and copiers"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 11:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse D, across from Gate D1",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "American Express",
    "source_url": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/LAS/The-Centurion-Lounge-Concourse-D-Pis7BLUc2y/",
    "terminal": "Terminal 1, Concourse D"
  },
  {
    "access_methods": [
      "Amex Platinum Card",
      "Amex Business Platinum Card",
      "Amex Centurion Card",
      "Delta SkyMiles Reserve (when flying Delta)"
    ],
    "airport": "LAS",
    "airside": true,
    "amenities": [
      "Premium food",
      "Table service",
      "Signature cocktails",
      "Beer and wine",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 8:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse D, a short walk from The Centurion Lounge near Gate D1",
    "max_stay": null,
    "membership_required": true,
    "name": "Sidecar by The Centurion Lounge",
    "source_name": "American Express",
    "source_url": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/LAS/Sidecar-by-the-Centurion-Lounge-Concourse-D-MRDikR6Vki/",
    "terminal": "Terminal 1, Concourse D"
  },
  {
    "access_methods": [
      "Capital One Venture X",
      "Capital One Venture X Business",
      "Capital One Venture / Spark Miles ($45)",
      "Day pass ($90)"
    ],
    "airport": "LAS",
    "airside": true,
    "amenities": [
      "Grab-and-go food",
      "Small plates",
      "Full bar",
      "Coffee bar",
      "High-speed Wi-Fi",
      "Private phone booths",
      "Meeting rooms",
      "Relaxation room",
      "Power outlets at every seat"
    ],
    "day_pass_price": "$90",
    "guest_policy": "Venture X cardholders: guests $45 per adult, $25 ages 17 and under; children 2 and under free",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 11:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse D atrium, Level 2, near Gate D50",
    "max_stay": null,
    "membership_required": false,
    "name": "Capital One Lounge",
    "source_name": "Capital One",
    "source_url": "https://www.capitalone.com/learn-grow/more-than-money/capital-one-lounges-arriving-in-airports/",
    "terminal": "Terminal 1, Concourse D"
  },
  {
    "access_methods": [
      "Chase Sapphire Reserve",
      "J.P. Morgan Reserve",
      "The Ritz-Carlton Credit Card",
      "Chase Sapphire Reserve for Business (primary cardmember)"
    ],
    "airport": "LAS",
    "airside": true,
    "amenities": [
      "Complimentary food",
      "Champagne parlor",
      "Local coffee",
      "Bar",
      "Wi-Fi",
      "Private bathrooms"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests free; additional guests $27; children under 2 free",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 11:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Terminal 1, Concourse C, near Gate C23",
    "max_stay": null,
    "membership_required": true,
    "name": "Chase Sapphire Lounge by The Club",
    "source_name": "Chase",
    "source_url": "https://www.chase.com/personal/credit-cards/education/basics/chase-sapphire-lounge-at-las",
    "terminal": "Terminal 1, Concourse C"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Day pass (Club Pass)",
      "Alaska Lounge+ members (same-day Alaska/Hawaiian travel)"
    ],
    "airport": "LAS",
    "airside": true,
    "amenities": [
      "Snacks and beverages",
      "Bar",
      "Wi-Fi",
      "Computer workstation with printer",
      "TV",
      "Flight information",
      "Shower",
      "Digital magazines and newspapers"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 11:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse D, Level 2, near Gate D33, between Brooks Brothers and Tumi",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "The Club LAS (Concourse D)",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/harry-reid-international?sc=diners",
    "terminal": "Terminal 1, Concourse D"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Day pass (Club Pass)",
      "Alaska Lounge+ members (same-day Alaska/Hawaiian travel)"
    ],
    "airport": "LAS",
    "airside": true,
    "amenities": [
      "Snacks and beverages",
      "Bar",
      "Wi-Fi",
      "Shower",
      "TV",
      "Flight information",
      "Digital magazines and newspapers"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 2 admitted free; children under 18 must be accompanied by an adult",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 11:59 PM",
    "last_verified_at": "2026-12-10",
    "location": "Terminal 3, opposite Gate E2, Departures Level 2, after security",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "The Club LAS (Terminal 3)",
    "source_name": "Priority Pass",
    "source_url": "https://Prioritypass.com/lounges/usa/las-vegas-nv-international/las3-the-club-at-las",
    "terminal": "Terminal 3, Concourse E"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris / international business class",
      "One-time pass"
    ],
    "airport": "LAS",
    "airside": true,
    "amenities": [
      "Full-service bar",
      "Light snacks",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 11:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse D, 3rd floor, between Gates D33 and D35",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounges/locations.html",
    "terminal": "Terminal 3, Concourse D"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One ticket",
      "SkyTeam Elite Plus (international)",
      "Amex Platinum (10 visits/year, Delta flight required)",
      "Delta SkyMiles Reserve Amex (15 visits/year)"
    ],
    "airport": "MCO",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Bar",
      "Buffet food"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests at $50 per person per visit for eligible cardholders; Executive members may bring 2 guests or immediate family complimentary; children under 2 free",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 9:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "Center Atrium, near Gate 71",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/global/en/airports/united-states/orlando-sky-club-airport-map",
    "terminal": "Terminal B, Airside 4 (Gates 70-99)"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Sapphire/Emerald (qualifying itineraries)",
      "One-Day Pass",
      "Qualifying First/Business ticket"
    ],
    "airport": "MCO",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": "Members: immediate family or up to 2 guests; One-Day Pass: up to 3 children under 18 included, no adult guests",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 9:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate 55",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/mco-club.html",
    "terminal": "Terminal B, Airside 3 (Gates 30-59)"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (qualifying international itinerary)",
      "Qualifying premium cabin ticket",
      "United Club one-time pass"
    ],
    "airport": "MCO",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Full-service bar",
      "Free high-speed Wi-Fi"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual membership: member only; All Access: up to 2 guests; one-time pass: no guests, children under 2 free",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 8:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate 43",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Terminal B, Airside 3 (Gates 30-59)"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Club Pass (day pass, no membership needed)"
    ],
    "airport": "MCO",
    "airside": true,
    "amenities": [
      "Complimentary fresh seasonal dishes and drinks",
      "Wi-Fi",
      "Kids area",
      "Runway views",
      "Workspaces",
      "Bar"
    ],
    "day_pass_price": "$63.90",
    "guest_policy": "Children under 2 free; children 2+ need their own pass; under-18s must be accompanied by an adult; Priority Pass guest allowance depends on plan",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 9:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Gates 1-29, Main Concourse, Airside 1",
    "max_stay": "2.5 hours",
    "membership_required": false,
    "name": "The Club MCO (Gates 1-29)",
    "source_name": "The Club",
    "source_url": "https://theclubairportlounges.com/lounges/mco-the-club-terminal-a?utm_campaign=mcoAairport&utm_medium=referral&utm_source=mcoweb",
    "terminal": "Terminal A, Airside 1 (Gates 1-29)"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Club Pass (day pass, no membership needed)"
    ],
    "airport": "MCO",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Wi-Fi",
      "Kids area",
      "Private shower",
      "Bar",
      "Runway views"
    ],
    "day_pass_price": "$63.90",
    "guest_policy": "Children under 2 free; children 2+ need their own pass; under-18s must be accompanied by an adult; Priority Pass guest allowance depends on plan",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 9:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate 91, next to the InMotion store",
    "max_stay": "2.5 hours",
    "membership_required": false,
    "name": "The Club MCO (Gates 70-99)",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/orlando-international/mco1-the-club-mco-gates-70-99",
    "terminal": "Terminal B, Airside 4 (Gates 70-99)"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "DragonPass",
      "Amex Platinum",
      "Paid pass / walk-in"
    ],
    "airport": "MCO",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Showers",
      "Quiet zone",
      "Children's play area",
      "Bar",
      "Food"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 2 free; Priority Pass guests per plan allowance; entry 4:00 PM – 9:00 PM subject to availability",
    "hourly_price": null,
    "hours": "Daily 7:00 AM – 9:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Level 2, across the Palm Court, near Gate 241 (lobby on Level 1)",
    "max_stay": "2 hours",
    "membership_required": false,
    "name": "Plaza Premium Lounge",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/orlando-international?sc=diners",
    "terminal": "Terminal C (Gates C230-C245)"
  },
  {
    "access_methods": [
      "Valid military ID (active duty, Guard, Reserve, retirees and dependents)"
    ],
    "airport": "MCO",
    "airside": false,
    "amenities": [
      "Wi-Fi",
      "Complimentary food and drinks",
      "Business stations",
      "TVs",
      "Gaming stations",
      "Sleeping room",
      "Children's room"
    ],
    "day_pass_price": null,
    "guest_policy": "Military only: troops and military family members with valid military ID; free",
    "hourly_price": null,
    "hours": "Daily 8:00 AM – 8:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Terminal A, Level 1 (landside, before security)",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Welcome Center",
    "source_name": "Orlando International Airport (flymco.com)",
    "source_url": "https://www.flymco.com/frequently-asked-questions/while-youre-waiting/",
    "terminal": "Terminal A, Level 1"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire status",
      "Qualifying premium cabin (Flagship / international)",
      "One-Day Pass"
    ],
    "airport": "PHX",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full-service bar",
      "Complimentary Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:30 AM – 12:00 AM",
    "last_verified_at": "2026-12-10",
    "location": "Above gates A7 and A9, Concourse A",
    "max_stay": null,
    "membership_required": true,
    "name": "American Airlines Admirals Club (Concourse A, Gates A7-A9)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/phx-club.html?v_locale=en_US&v_mobileUAFlag=AA",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire status",
      "Qualifying premium cabin (Flagship / international)",
      "One-Day Pass"
    ],
    "airport": "PHX",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full-service bar",
      "Complimentary Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 3:30 AM – 9:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Between gates A19 and A21, Concourse A",
    "max_stay": null,
    "membership_required": true,
    "name": "American Airlines Admirals Club (Concourse A, Gates A19-A21)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/phx-club.html?v_locale=en_US&v_mobileUAFlag=AA",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire status",
      "Qualifying premium cabin (Flagship / international)",
      "One-Day Pass"
    ],
    "airport": "PHX",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full-service bar",
      "Complimentary Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:30 AM – 9:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Above gates B5 and B7, Concourse B",
    "max_stay": null,
    "membership_required": true,
    "name": "American Airlines Admirals Club (Concourse B, Gates B5-B7)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/phx-club.html?v_locale=en_US&v_mobileUAFlag=AA",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Amex Platinum Card",
      "Amex Business Platinum Card",
      "Amex Centurion Card",
      "Delta SkyMiles Reserve (on a same-day Delta flight)"
    ],
    "airport": "PHX",
    "airside": true,
    "amenities": [
      "Premium food",
      "Spirits & Liquor",
      "Beer & Wine",
      "Showers",
      "Wi-Fi",
      "TVs",
      "Flight Monitors",
      "Printers & Copiers",
      "Dedicated workspaces"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 7:00 AM – 8:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Level 3, across from gate B22",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "Phoenix Sky Harbor International Airport",
    "source_url": "https://www.skyharbor.com/at-the-airport/amenities/airport-lounges/",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Paid entry (pre-book or walk-up)",
      "Amex Platinum Card",
      "Delta SkyMiles Reserve (on a Delta-marketed flight that day)"
    ],
    "airport": "PHX",
    "airside": true,
    "amenities": [
      "Freshly made food",
      "Unlimited beverages",
      "Fast Wi-Fi",
      "PressReader",
      "Contactless entry"
    ],
    "day_pass_price": "$60 walk-up; from $45 pre-booked",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Across from gate B22, Concourse B",
    "max_stay": null,
    "membership_required": false,
    "name": "Escape Lounge – The Centurion Studio Partner (Terminal 4)",
    "source_name": "Escape Lounges",
    "source_url": "https://escapelounges.com/us/airport-lounges/phoenix/",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Paid entry (pre-book or walk-up)",
      "Amex Platinum Card",
      "Delta SkyMiles Reserve (on a Delta-marketed flight that day)"
    ],
    "airport": "PHX",
    "airside": true,
    "amenities": [
      "Hot and cold food",
      "Soft and alcoholic beverages",
      "Ultra-fast Wi-Fi",
      "Charging ports",
      "Print, scan and copy services"
    ],
    "day_pass_price": "$60 walk-up; from $45 pre-booked",
    "guest_policy": "Children under 3 enter free; Amex Platinum cardmembers receive complimentary entry for themselves and up to two guests",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Level 4, post-security at the intersection of the E and F gates",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Escape Lounge – The Centurion Studio Partner (Terminal 3)",
    "source_name": "Escape Lounges",
    "source_url": "https://escapelounges.com/us/airport-lounges/phoenix/terminal-3/",
    "terminal": "Terminal 3"
  },
  {
    "access_methods": [
      "Chase Sapphire Reserve",
      "J.P. Morgan Reserve",
      "The Ritz-Carlton Credit Card",
      "Chase-issued Priority Pass Select membership"
    ],
    "airport": "PHX",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food and beverages",
      "Local coffee",
      "Curated wine list",
      "Private bathrooms",
      "Digital magazines and newspapers"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to two guests free; additional guests $27 each; children under 2 free; entry within 3 hours of departure",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "South 1 Concourse, near gates D11-D18",
    "max_stay": null,
    "membership_required": true,
    "name": "Chase Sapphire Lounge by The Club",
    "source_name": "Chase",
    "source_url": "https://www.chase.com/personal/credit-cards/education/rewards-benefits/chase-sapphire-lounge-phoenix-airport",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "SkyTeam Elite Plus (on qualifying international itineraries)",
      "Amex Platinum / Centurion (on same-day Delta flights, visit caps apply)",
      "Delta SkyMiles Reserve Amex (15 visits per Medallion year)"
    ],
    "airport": "PHX",
    "airside": true,
    "amenities": [
      "Complimentary cocktails",
      "Fresh food",
      "Free high-speed Wi-Fi",
      "Full-service bar"
    ],
    "day_pass_price": null,
    "guest_policy": "Executive members: up to two guests complimentary; Individual members: up to two guests for $29 per guest per visit; entry within 3 hours of departure",
    "hourly_price": null,
    "hours": "Daily 4:45 AM – 12:30 AM",
    "last_verified_at": "2026-12-10",
    "location": "Near gate F8, South Concourse (Concourse F)",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Phoenix Sky Harbor International Airport",
    "source_url": "https://www.skyharbor.com/at-the-airport/amenities/airport-lounges/",
    "terminal": "Terminal 3"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (on qualifying international itineraries)",
      "United Business / First on qualifying international flights",
      "United Club one-time pass"
    ],
    "airport": "PHX",
    "airside": true,
    "amenities": [
      "Complimentary snacks",
      "Complimentary drinks",
      "Free high-speed Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 11:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near gate E3",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club",
    "source_name": "Phoenix Sky Harbor International Airport",
    "source_url": "https://www.skyharbor.com/at-the-airport/amenities/airport-lounges/",
    "terminal": "Terminal 3"
  },
  {
    "access_methods": [
      "Alaska Lounge membership",
      "Alaska Lounge+ membership",
      "Single-entry day pass",
      "First Class ticket (Alaska/Hawaiian)",
      "oneworld Emerald/Sapphire (international itineraries)",
      "Admirals Club membership (on Alaska/American flights)"
    ],
    "airport": "SEA",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Espresso/coffee"
    ],
    "day_pass_price": "$70",
    "guest_policy": "Members may bring immediate family (spouse/domestic partner and children under 21) or up to two guests",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 7:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level next to Gate C-16",
    "max_stay": null,
    "membership_required": false,
    "name": "Alaska Lounge – Concourse C",
    "source_name": "Alaska Airlines",
    "source_url": "https://www.alaskaair.com/content/airport-lounge/location-and-hours",
    "terminal": "Main Terminal, Concourse C"
  },
  {
    "access_methods": [
      "Alaska Lounge membership",
      "Alaska Lounge+ membership",
      "Single-entry day pass",
      "First Class ticket (Alaska/Hawaiian)",
      "oneworld Emerald/Sapphire (international itineraries)",
      "Admirals Club membership (on Alaska/American flights)"
    ],
    "airport": "SEA",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Espresso/coffee"
    ],
    "day_pass_price": "$70",
    "guest_policy": "Members may bring immediate family (spouse/domestic partner and children under 21) or up to two guests",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 11:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Just beyond Security Checkpoint 4, near Gate D1",
    "max_stay": null,
    "membership_required": false,
    "name": "Alaska Lounge – Concourse D",
    "source_name": "Alaska Airlines",
    "source_url": "https://www.alaskaair.com/content/airport-lounge/location-and-hours",
    "terminal": "Main Terminal, Concourse D"
  },
  {
    "access_methods": [
      "Alaska Lounge membership",
      "Alaska Lounge+ membership",
      "Single-entry day pass",
      "First Class ticket (Alaska/Hawaiian)",
      "oneworld Emerald/Sapphire (international itineraries)",
      "Admirals Club membership (on Alaska/American flights)"
    ],
    "airport": "SEA",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Espresso/coffee"
    ],
    "day_pass_price": "$70",
    "guest_policy": "Members may bring immediate family (spouse/domestic partner and children under 21) or up to two guests",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 11:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level, above Gates N13–N18",
    "max_stay": null,
    "membership_required": false,
    "name": "Alaska Lounge – North Satellite (Concourse N)",
    "source_name": "Alaska Airlines",
    "source_url": "https://www.alaskaair.com/content/airport-lounge/location-and-hours",
    "terminal": "North Satellite (Concourse N)"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One ticket",
      "Amex Platinum / Business Platinum (10 visits per Medallion Year)",
      "Delta SkyMiles Reserve Amex (15 visits per Medallion Year)",
      "SkyTeam Elite Plus / eligible Medallion (international itineraries)"
    ],
    "airport": "SEA",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": "Individual members: up to 2 guests at $50 (or 5,000 miles) each per visit; Executive members: 2 guests or immediate family complimentary; Delta One / SkyTeam premium-cabin passengers: no guests. Entry within 3 hours of departure.",
    "hourly_price": null,
    "hours": "Daily 4:15 AM – 11:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse A, near Gate A1",
    "max_stay": null,
    "membership_required": false,
    "name": "Delta Sky Club – Concourse A (Gate A1)",
    "source_name": "Delta Air Lines",
    "source_url": "https://newshub-stg.delta.com/mediakit/seattle-tacoma-international-airport",
    "terminal": "Main Terminal, Concourse A"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One ticket",
      "Amex Platinum / Business Platinum (10 visits per Medallion Year)",
      "Delta SkyMiles Reserve Amex (15 visits per Medallion Year)",
      "SkyTeam Elite Plus / eligible Medallion (international itineraries)"
    ],
    "airport": "SEA",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": "Individual members: up to 2 guests at $50 (or 5,000 miles) each per visit; Executive members: 2 guests or immediate family complimentary; Delta One / SkyTeam premium-cabin passengers: no guests. Entry within 3 hours of departure.",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse A, across from Gate A11, lower floor of the two-story lounge complex",
    "max_stay": null,
    "membership_required": false,
    "name": "Delta Sky Club – Concourse A (Gate A11)",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/delta-sky-club/news-updates",
    "terminal": "Main Terminal, Concourse A"
  },
  {
    "access_methods": [
      "Same-day Delta One ticket",
      "Delta 360 member in Delta First Class",
      "Eligible partner premium cabin (Air France, KLM, Korean Air, LATAM, Virgin Atlantic)"
    ],
    "airport": "SEA",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "A la carte dining",
      "Bar",
      "Showers",
      "Outdoor terrace"
    ],
    "day_pass_price": null,
    "guest_policy": "No guests, except Delta 360 members and eligible First Class partner tickets per Delta rules; Sky Club membership and Amex cards do not grant entry",
    "hourly_price": null,
    "hours": "Daily 8:00 AM – 9:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse A, near Gate A11, upper level above the Delta Sky Club",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta One Lounge – Concourse A (Gate A11)",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/delta-sky-club/news-updates",
    "terminal": "Main Terminal, Concourse A"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club one-time pass",
      "Star Alliance Gold (eligible international itineraries)",
      "Eligible premium cabin ticket"
    ],
    "airport": "SEA",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Snacks",
      "Full-service bar"
    ],
    "day_pass_price": null,
    "guest_policy": "Individual membership: no guests; All Access membership: up to 2 guests (or 1 guest plus dependents under 18); one-time pass: no guests, entry within 3 hours of departure unless connecting",
    "hourly_price": null,
    "hours": "Daily 4:15 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse A, mezzanine level across from Gate A10 (Port lists near Gate A9)",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club – Concourse A",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Main Terminal, Concourse A"
  },
  {
    "access_methods": [
      "Amex Platinum Card",
      "Amex Business Platinum Card",
      "Amex Centurion Card",
      "Delta SkyMiles Reserve Amex (same-day Delta flight)"
    ],
    "airport": "SEA",
    "airside": true,
    "amenities": [
      "Premium food",
      "Spirits & liquor",
      "Beer & wine",
      "Showers",
      "Wi-Fi",
      "TVs",
      "Flight monitors",
      "Printers & copiers"
    ],
    "day_pass_price": null,
    "guest_policy": "Platinum/Business Platinum: up to 2 complimentary guests after $75,000 eligible spend in a calendar year; otherwise $50 per guest ($30 for children ages 2–17). Guests must be on the same flight as the cardholder. Entry within 3 hours of departure (5 hours when connecting).",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Central Terminal, mezzanine above the food court (take the elevator by the food court)",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "American Express",
    "source_url": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/SEA/The-Centurion-Lounge-Central-Terminal-qaepzzmahS/",
    "terminal": "Main Terminal, Central Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Club Day Pass"
    ],
    "airport": "SEA",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Snacks and drinks",
      "Bar",
      "Workstations"
    ],
    "day_pass_price": "$50",
    "guest_policy": "Infants under 2 enter free; children 2 and over need their own pass; children 17 and under must be accompanied by an adult 18 or over. Entry up to 3 hours before scheduled departure.",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 12:00 AM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse A, across from Gate A11 (Port lists near Gate A12)",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "The Club SEA – Concourse A",
    "source_name": "The Club",
    "source_url": "https://theclubairportlounges.com/lounges/sea-the-club-concourse-a",
    "terminal": "Main Terminal, Concourse A"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Club Day Pass"
    ],
    "airport": "SEA",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Snacks and drinks",
      "Bar",
      "Workstations",
      "Showers"
    ],
    "day_pass_price": "$60",
    "guest_policy": "Infants under 2 enter free; children 2 and over need their own pass; children 17 and under must be accompanied by an adult 18 or over. Entry up to 3 hours before scheduled departure.",
    "hourly_price": null,
    "hours": "Daily 6:00 AM – 12:00 AM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse S, South Satellite, mezzanine level — take the elevator beside Gate S9 up one floor (above Gate S10)",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "The Club SEA – Concourse S (South Satellite)",
    "source_name": "The Club",
    "source_url": "https://theclubairportlounges.com/airports/seattle-tacoma-international-airport",
    "terminal": "South Satellite (Concourse S)"
  },
  {
    "access_methods": [
      "BA First / Club World ticket",
      "BA Executive Club Silver/Gold",
      "oneworld Sapphire/Emerald"
    ],
    "airport": "SEA",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": "Business-class passengers: no guests; BA Silver/Gold and oneworld Sapphire/Emerald members: 1 guest on a same-day oneworld flight",
    "hourly_price": null,
    "hours": "Daily 9:00 AM – 8:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "South Satellite, near Gate S10, upper level",
    "max_stay": null,
    "membership_required": true,
    "name": "British Airways Terraces Lounge",
    "source_name": "British Airways (via Simple Flying report of BA lounge refresh)",
    "source_url": "https://simpleflying.com/british-airways-refreshed-lounge-seattle-tacoma-airport/",
    "terminal": "South Satellite (Concourse S)"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One (same-day)",
      "SkyTeam Elite Plus",
      "Delta SkyMiles Reserve American Express Card",
      "Amex Platinum (same-day Delta flight)"
    ],
    "airport": "BNA",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Complimentary food",
      "Bar",
      "Satellite TV"
    ],
    "day_pass_price": null,
    "guest_policy": "Executive members: 2 guests complimentary (or spouse/domestic partner and children under 21); Individual members and Delta Reserve cardholders: up to 2 guests for a fee per guest per visit; SkyTeam Elite Plus: 1 guest",
    "hourly_price": null,
    "hours": "Sun–Fri 4:15 AM – 7:30 PM; Sat 4:15 AM – 5:45 PM",
    "last_verified_at": "2026-12-10",
    "location": "Adjacent to Gate B1 (some older airport materials say Gate B3)",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Delta Sky Club",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/airports/united-states/nashville-sky-club-airport-map",
    "terminal": "Main Terminal, Concourse B"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive World Elite Mastercard",
      "Citi / AAdvantage Globe passes",
      "oneworld Emerald/Sapphire status",
      "Qualifying international First/Business class",
      "One-Day Pass"
    ],
    "airport": "BNA",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Complimentary Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": "Members: immediate family (spouse, domestic partner and/or children under 18) or up to 2 guests; One-Day Pass holders: up to 3 children under 18",
    "hourly_price": null,
    "hours": "Daily 4:00 AM – 7:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level between gates C14 and C16, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/bna-club.html",
    "terminal": "Main Terminal, Concourse C"
  },
  {
    "access_methods": [
      "Paid hourly booking (no membership required)",
      "Priority Pass (first hour covered)"
    ],
    "airport": "BNA",
    "airside": true,
    "amenities": [
      "Private lockable suite with daybed",
      "Wi-Fi",
      "Smart TV",
      "Workstation with charging ports",
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 3 guests may share the same suite at no extra charge (Priority Pass); children under 18 always welcome",
    "hourly_price": "$40 per additional hour",
    "hours": "Daily 4:00 AM – 10:00 PM (last reservation 9:00 PM)",
    "last_verified_at": "2026-12-10",
    "location": "Concourse D, near Gate D3, inside security",
    "max_stay": null,
    "membership_required": false,
    "name": "Minute Suites",
    "source_name": "Minute Suites",
    "source_url": "https://minutesuites.com/locations/nashville-airport/concourse-d/",
    "terminal": "Main Terminal, Concourse D"
  },
  {
    "access_methods": [
      "Active duty, Guard and Reserve military personnel and their dependents (free, valid DoD ID)"
    ],
    "airport": "BNA",
    "airside": true,
    "amenities": [
      "Gaming consoles",
      "Snacks and refreshments",
      "Wi-Fi",
      "TV lounge",
      "Computers",
      "Baggage storage"
    ],
    "day_pass_price": null,
    "guest_policy": "Active duty, Guard, Reserve and retired military personnel and their dependents; under-18s must be accompanied by an adult",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-10",
    "location": "C/D Connector, Suite 324, near Gate D1 (adjacent to Tennessee Tribune)",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Nashville",
    "source_name": "USO Fort Campbell & Nashville",
    "source_url": "https://fortcampbell.uso.org/",
    "terminal": "Main Terminal, C/D Connector"
  },
  {
    "access_methods": [
      "Day pass",
      "DragonPass",
      "American Express Platinum",
      "American Express Centurion",
      "Visa Airport Companion",
      "Mastercard Travel Pass"
    ],
    "airport": "CUN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food & Beverage",
      "Bar",
      "Charging Station",
      "Concierge",
      "Flight Information",
      "TV",
      "Private Resting Area"
    ],
    "day_pass_price": "from $45",
    "guest_policy": "Children under 2 enter free; each companion needs their own access unless membership/card includes guests",
    "hourly_price": null,
    "hours": "Daily 6:30 AM – 9:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Airside, upper floor, central hall; second level, on the way to the A gates",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "MERA Business Lounge",
    "source_name": "Plaza Premium Lounge",
    "source_url": "https://www.plazapremiumlounge.com/en-uk/find/americas/mexico/cancun",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Day pass",
      "DragonPass",
      "American Express Platinum",
      "American Express Centurion",
      "Visa Airport Companion",
      "Mastercard Travel Pass"
    ],
    "airport": "CUN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food & Beverage",
      "Bar",
      "Charging Station",
      "Concierge",
      "Flight Information",
      "TV",
      "Private Resting Area"
    ],
    "day_pass_price": "from $45",
    "guest_policy": "Children under 2 enter free; each companion needs their own access unless membership/card includes guests",
    "hourly_price": null,
    "hours": "Daily 6:00 AM – 8:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Airside, upper floor, in front of Gate C16",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "MERA Business Lounge",
    "source_name": "Plaza Premium Lounge",
    "source_url": "https://www.plazapremiumlounge.com/en-uk/find/americas/mexico/cancun/cancun-international-airport/mera-business-lounge-terminal-three",
    "terminal": "Terminal 3"
  },
  {
    "access_methods": [
      "Day pass",
      "DragonPass",
      "American Express Platinum",
      "American Express Centurion",
      "Visa Airport Companion",
      "Mastercard Travel Pass"
    ],
    "airport": "CUN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food & Beverage",
      "Bar",
      "Charging Station",
      "Concierge",
      "Flight Information",
      "TV",
      "Accessible washroom"
    ],
    "day_pass_price": "from $53",
    "guest_policy": "Children under 2 enter free; each companion needs their own access unless membership/card includes guests; international departures only",
    "hourly_price": null,
    "hours": "Daily 5:30 AM – 9:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Airside, International Departures, Level 1, to the left after duty-free shopping, just before the Food Court; second level, in front of Sushi Tequila",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "VIP Lounge by MERA Roof",
    "source_name": "Plaza Premium Lounge",
    "source_url": "https://www.plazapremiumlounge.com/en-uk/find/Americas/Mexico/cancun/cancun-international-airport/VIPLouByMeraRoofIntDepT3",
    "terminal": "Terminal 3"
  },
  {
    "access_methods": [
      "Day pass",
      "DragonPass",
      "American Express Platinum",
      "American Express Centurion",
      "Visa Airport Companion",
      "Mastercard Travel Pass"
    ],
    "airport": "CUN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food & Beverage",
      "Bar",
      "Charging Station",
      "Concierge",
      "Flight Information",
      "TV",
      "Showers",
      "Workstations",
      "Private Resting Area"
    ],
    "day_pass_price": "from $45",
    "guest_policy": "Children under 2 enter free; each companion needs their own access unless membership/card includes guests",
    "hourly_price": null,
    "hours": "Daily 6:30 AM – 9:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Airside, ground floor, in front of Gate 54, down the elevators",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "MERA Business Lounge Domestic",
    "source_name": "Plaza Premium Lounge",
    "source_url": "https://www.plazapremiumlounge.com/en-uk/find/americas/mexico/cancun",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Day pass",
      "DragonPass",
      "American Express Platinum",
      "American Express Centurion",
      "Visa Airport Companion",
      "Mastercard Travel Pass"
    ],
    "airport": "CUN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food & Beverage",
      "Bar",
      "Charging Station",
      "Concierge",
      "Flight Information",
      "TV",
      "Showers",
      "Workstations",
      "Private Resting Area",
      "Sleeping pods",
      "Meeting Rooms"
    ],
    "day_pass_price": "from $45",
    "guest_policy": "Children under 2 enter free; each companion needs their own access unless membership/card includes guests",
    "hourly_price": null,
    "hours": "Daily 6:30 AM – 9:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Airside, international departures, in front of Gate 60, down the escalators",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "MERA Business Lounge International",
    "source_name": "Plaza Premium Lounge",
    "source_url": "https://www.plazapremiumlounge.com/en-uk/find/Americas/Mexico/cancun/cancun-international-airport/mera-business-lounge-international-terminal-four",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Day pass",
      "Global Lounge Network membership"
    ],
    "airport": "CUN",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Refreshments",
      "Alcoholic beverages",
      "Flight information",
      "Conference facilities",
      "TV",
      "Air conditioning",
      "Disabled access"
    ],
    "day_pass_price": "$38",
    "guest_policy": "One child under 12 admitted free per cardholder; dress code applicable",
    "hourly_price": null,
    "hours": "Daily 12:00 AM – 11:59 PM",
    "last_verified_at": "2026-12-10",
    "location": "Airside, after Security Control, turn left, take the escalator to the 2nd floor, past the Duty Free shops, on the left",
    "max_stay": "4 hours",
    "membership_required": false,
    "name": "The Lounge by Global Lounge Network",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/mexico/cancun-international",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Day pass",
      "Global Lounge Network membership"
    ],
    "airport": "CUN",
    "airside": false,
    "amenities": [
      "Air conditioning",
      "Alcoholic drinks",
      "Flight information",
      "Disabled access",
      "Children's play area"
    ],
    "day_pass_price": "$38",
    "guest_policy": "Maximum 4 hour stay; same-day confirmed boarding pass required; one child under 12 admitted free per cardholder",
    "hourly_price": null,
    "hours": "Daily 12:00 AM – 11:59 PM",
    "last_verified_at": "2026-12-10",
    "location": "Landside, enter the airport through the main door, turn right and walk to the end of the hallway; international flights only",
    "max_stay": "4 hours",
    "membership_required": false,
    "name": "The Lounge",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/mexico/cancun-international",
    "terminal": "Terminal 3"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Day pass",
      "Global Lounge Network membership"
    ],
    "airport": "CUN",
    "airside": true,
    "amenities": [
      "Air conditioning",
      "Alcoholic drinks",
      "Conference facilities",
      "Disabled access",
      "Complimentary taco bar",
      "Children's play room",
      "TV room"
    ],
    "day_pass_price": "$38",
    "guest_policy": "One child under 12 admitted free per cardholder; dress code applicable (shoes and shirts required)",
    "hourly_price": null,
    "hours": "Daily 12:00 AM – 11:59 PM",
    "last_verified_at": "2026-12-10",
    "location": "Airside, after Security Checks, through the Duty Free Shops towards the Boarding Gate Area; from Gate 54, turn left and go down the lift or stairs to the Ground Level",
    "max_stay": "4 hours",
    "membership_required": false,
    "name": "The Lounge in Partnership with Air Transat",
    "source_name": "Priority Pass",
    "source_url": "https://my.prioritypass.com/en-GB/lounges/mexico/cancun-international/cun7-the-lounge-in-partnership-with-air-transat",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Aeromexico Salon Premier",
      "SkyTeam Elite Plus",
      "Aeromexico Clase Premier"
    ],
    "airport": "CUN",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-10",
    "location": null,
    "max_stay": null,
    "membership_required": true,
    "name": "Aeromexico Salon Premier",
    "source_name": "Aeromexico",
    "source_url": "https://www.aeromexico.com/en-ca/flying-with-us/salones-premier-airport-lounges",
    "terminal": null
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "oneworld Emerald/Sapphire",
      "Qualifying First/Business Class",
      "One-Day Pass"
    ],
    "airport": "MIA",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Complimentary Wi-Fi",
      "Showers"
    ],
    "day_pass_price": "$79",
    "guest_policy": "One-Day Pass holders may bring up to 3 children under 18",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, across from Gate D30",
    "max_stay": "24 hours",
    "membership_required": false,
    "name": "American Airlines Admirals Club (D30)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/mia-club.html",
    "terminal": "North Terminal, Concourse D"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "oneworld Emerald/Sapphire",
      "Qualifying First/Business Class",
      "One-Day Pass"
    ],
    "airport": "MIA",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Complimentary Wi-Fi",
      "Showers"
    ],
    "day_pass_price": "$79",
    "guest_policy": "One-Day Pass holders may bring up to 3 children under 18",
    "hourly_price": null,
    "hours": "Daily 5:30 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, 3rd floor above Gate D15",
    "max_stay": "24 hours",
    "membership_required": false,
    "name": "American Airlines Admirals Club (D15)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/mia-club.html",
    "terminal": "North Terminal, Concourse D"
  },
  {
    "access_methods": [
      "Qualifying Flagship First/Business",
      "oneworld Emerald/Sapphire",
      "ConciergeKey",
      "AAdvantage Platinum and above on qualifying long-haul",
      "Single Visit Pass"
    ],
    "airport": "MIA",
    "airside": true,
    "amenities": [
      "Chef-inspired meals",
      "Premium wine table",
      "Specialty cocktail bar",
      "Shower suites",
      "Flagship dining"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate D30",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Flagship Lounge",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travel-info/clubs/flagship-lounge.html",
    "terminal": "North Terminal, Concourse D"
  },
  {
    "access_methods": [
      "The Platinum Card",
      "Business Platinum Card",
      "Centurion Card",
      "Delta SkyMiles Reserve (on Delta flights)"
    ],
    "airport": "MIA",
    "airside": true,
    "amenities": [
      "Premium Food",
      "Spirits & Liquor",
      "Beer & Wine",
      "Showers",
      "Children's Rooms",
      "Wi-Fi",
      "TVs",
      "Flight Monitors",
      "Printers & Copiers"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-10",
    "location": "Near Gate D12, 4th floor",
    "max_stay": "3 hours",
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "American Express",
    "source_url": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/MIA/the-centurion-lounge-north-terminal-concourse-d-oqAlwnCGyo",
    "terminal": "North Terminal, Concourse D"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One",
      "SkyTeam Elite Plus",
      "Amex Platinum / Delta Reserve (on Delta flights)",
      "Single Visit Pass"
    ],
    "airport": "MIA",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:45 AM – 9:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "H-J Connector, left of Concourse H security checkpoint, Level 2",
    "max_stay": null,
    "membership_required": false,
    "name": "Delta Sky Club",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/delta-sky-club/locations",
    "terminal": "South Terminal, Concourse H"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Star Alliance First/Business Class",
      "Turkish Airlines Elite/Elite Plus",
      "Day pass"
    ],
    "airport": "MIA",
    "airside": true,
    "amenities": [
      "Alcoholic drinks",
      "Flight information",
      "Disabled access",
      "Air conditioning",
      "Prayer room",
      "Printers"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 2 admitted free",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Level 2, past the escalator on the left, after TSA checkpoint in Concourse E",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Turkish Airlines Lounge (Concourse E)",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/miami-international/mia14-turkish-airlines-lounge",
    "terminal": "Central Terminal, Concourse E"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Star Alliance First/Business Class",
      "Turkish Airlines Elite/Elite Plus",
      "Day pass"
    ],
    "airport": "MIA",
    "airside": true,
    "amenities": [
      "Alcoholic drinks",
      "Air conditioning",
      "Children's play area",
      "Day beds",
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 2 admitted free",
    "hourly_price": null,
    "hours": "Daily 12:00 AM – 11:59 PM",
    "last_verified_at": "2026-12-10",
    "location": "3rd floor via lift, lift lobby midway between Concourses H and J",
    "max_stay": null,
    "membership_required": false,
    "name": "Turkish Airlines Lounge (Concourse H/J)",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/miami-international/mia15-turkish-airlines-lounge",
    "terminal": "South Terminal, Concourse H and J"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Star Alliance First/Business Class",
      "Star Alliance Gold",
      "LifeMiles Gold/Diamond",
      "Day pass"
    ],
    "airport": "MIA",
    "airside": true,
    "amenities": [
      "Alcoholic drinks",
      "Air conditioning",
      "Conference facilities",
      "Day beds",
      "Digital card accepted"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 2 admitted free",
    "hourly_price": null,
    "hours": "Open 24 hours daily",
    "last_verified_at": "2026-12-10",
    "location": "Opposite Gate J6",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Avianca and TAP Portugal Lounge (AV/TAP VIP Lounge)",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/miami-international/mia17-av-tap-vip-lounge",
    "terminal": "South Terminal, Concourse J"
  },
  {
    "access_methods": [
      "LATAM Premium Business/Premium Economy",
      "LATAM Pass Black Signature/Black/Platinum",
      "Delta SkyMiles Diamond/Platinum/Gold (on LATAM)",
      "Paid access at reception"
    ],
    "airport": "MIA",
    "airside": true,
    "amenities": [
      "Dining",
      "Beverages",
      "Complimentary Wi-Fi",
      "Workspaces",
      "Relaxation areas"
    ],
    "day_pass_price": "$70",
    "guest_policy": "Black Signature: 1 companion plus immediate family; Black/Platinum: 1 companion; Premium Business/Premium Economy: passenger only",
    "hourly_price": null,
    "hours": "Mon/Tue/Wed/Fri/Sat 6:30 AM – 12:00 AM; Thu 6:30 AM – 2:30 AM; Sun 6:30 AM – 11:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Opposite Gate J4",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "LATAM VIP Lounge",
    "source_name": "LATAM Airlines",
    "source_url": "https://www.latamairlines.com/us/en/experience/airport/lounges-and-facilities/miami",
    "terminal": "South Terminal, Concourse J"
  },
  {
    "access_methods": [
      "British Airways First/Club World",
      "British Airways Executive Club Gold/Silver",
      "oneworld Sapphire/Emerald (transatlantic)"
    ],
    "airport": "MIA",
    "airside": true,
    "amenities": [
      "Full-service bar",
      "Self-serve dining",
      "Showers",
      "Focus pods",
      "Concorde Dining Room"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 1:00 PM – 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "E Satellite, Level 4, near Gate E20",
    "max_stay": null,
    "membership_required": false,
    "name": "British Airways Lounge",
    "source_name": "Miami International Airport",
    "source_url": "https://www.miami-airport.com/clubs-and-lounges.asp",
    "terminal": "Central Terminal, Concourse E"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "First/Business class on qualifying AA/oneworld flights",
      "One-Day Pass",
      "oneworld Sapphire/Emerald (qualifying international)"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full-service bar",
      "Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": "Members: immediate family or up to 2 guests (each with a same-day AA/oneworld boarding pass)",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 11:30 PM",
    "last_verified_at": "2026-12-14",
    "location": "Near Gate B13, Level 2, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/i18n/travelInformation/airportAmenities/sfo-club.html",
    "terminal": "Harvey Milk Terminal 1"
  },
  {
    "access_methods": [
      "Alaska Lounge membership",
      "Alaska/Hawaiian First Class (flights 2,000+ miles)",
      "oneworld premium cabin/status",
      "Priority Pass (plus $15 fee, same-day Alaska/partner boarding pass)",
      "Single-entry pass"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food",
      "Bar"
    ],
    "day_pass_price": "$70",
    "guest_policy": "Members: partner and children under 21, or up to 2 friends, at no charge",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 12:00 AM",
    "last_verified_at": "2026-12-14",
    "location": "Retail Street, Level 2, after security (across from Gate B6)",
    "max_stay": "4 hours (Priority Pass)",
    "membership_required": false,
    "name": "Alaska Lounge",
    "source_name": "Alaska Airlines",
    "source_url": "https://www.alaskaair.com/content/airport-lounge/day-pass",
    "terminal": "Harvey Milk Terminal 1"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests or immediate family at $50 per person per visit; entry within 3 hours of departure",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 11:30 PM",
    "last_verified_at": "2026-12-14",
    "location": "Near Gate C3, Level 2, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "San Francisco International Airport",
    "source_url": "http://www.flysfo.com/passengers/shop-dine-relax/lounges",
    "terminal": "Harvey Milk Terminal 1"
  },
  {
    "access_methods": [
      "Priority Pass (online booking; entry 2.5 hours before departure)",
      "LoungeKey",
      "Paid Club Pass (open to all passengers)"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Light bites and beverages",
      "Bar",
      "Wi-Fi",
      "Showers ($25 per 30 minutes)"
    ],
    "day_pass_price": "$80",
    "guest_policy": "Children under 2 enter free",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 11:30 PM",
    "last_verified_at": "2026-12-14",
    "location": "Level 3, just before Gate B4, after security",
    "max_stay": "3 hours (Club Pass); 2.5 hours (Priority Pass/LoungeKey)",
    "membership_required": false,
    "name": "The Club SFO",
    "source_name": "The Club Airport Lounges",
    "source_url": "https://theclubairportlounges.com/lounges/sfo-the-club-terminal-1",
    "terminal": "Harvey Milk Terminal 1"
  },
  {
    "access_methods": [
      "USO eligibility (active, Reserve, and National Guard military members and dependents)"
    ],
    "airport": "SFO",
    "airside": false,
    "amenities": [
      "Lounge with TV",
      "Computer/internet stations",
      "Gaming lounge",
      "Snacks and refreshments"
    ],
    "day_pass_price": null,
    "guest_policy": "Military members and their families; free",
    "hourly_price": null,
    "hours": "Daily 7:00 AM – 8:00 PM",
    "last_verified_at": "2026-12-14",
    "location": "Mezzanine Level, before security",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Center",
    "source_name": "San Francisco International Airport",
    "source_url": "http://www.flysfo.com/uso",
    "terminal": "Harvey Milk Terminal 1"
  },
  {
    "access_methods": [
      "Air Canada Signature Class / Business Class",
      "Aeroplan 50K/75K/Super Elite",
      "Star Alliance Gold",
      "Chase Sapphire Reserve (same-day Star Alliance flight)",
      "Paid lounge access add-on by fare"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Outdoor terrace"
    ],
    "day_pass_price": "$49–$79 (fare add-on at booking; not sold at the door)",
    "guest_policy": "Star Alliance Gold: 1 guest on a same-day Star Alliance flight",
    "hourly_price": null,
    "hours": "Daily 5:30 AM – 7:15 PM",
    "last_verified_at": "2026-12-14",
    "location": "Level 4, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Air Canada Maple Leaf Lounge",
    "source_name": "San Francisco International Airport",
    "source_url": "http://www.flysfo.com/passengers/shop-dine-relax/lounges",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Amex Platinum",
      "Amex Business Platinum",
      "Amex Centurion",
      "Delta SkyMiles Reserve (same-day Delta flight)"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Shower suite"
    ],
    "day_pass_price": null,
    "guest_policy": "Platinum: guests $50 each (ages 2–17 $30, under 2 free), or 2 free guests after $75,000 annual spend; Centurion: 2 guests free; guests must be on the same flight",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 11:00 PM",
    "last_verified_at": "2026-12-14",
    "location": "Concourse D, Level 2, right after security near Compass Books and Napa Farms Market (temporary location while Terminal 3 lounge is rebuilt)",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge (Temporary Location)",
    "source_name": "San Francisco International Airport",
    "source_url": "http://www.flysfo.com/passengers/shop-dine-relax/lounges",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club one-time pass",
      "United Club Card",
      "Star Alliance Gold (eligible international itineraries)",
      "Eligible United premium cabin"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi",
      "Full-service bar"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual membership: no included guests (a $59 one-time pass can be bought per guest); All Access membership: up to 2 guests, or 1 guest and dependents under 18",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 11:00 PM",
    "last_verified_at": "2026-12-14",
    "location": "Near Gate E4, Level 3, after security",
    "max_stay": "3 hours (one-time pass holders; no limit on connecting itineraries)",
    "membership_required": false,
    "name": "United Club (Gate E4)",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Terminal 3, Concourse E"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club one-time pass",
      "United Club Card",
      "Star Alliance Gold (eligible international itineraries)",
      "Eligible United premium cabin"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi",
      "Full-service bar"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual membership: no included guests (a $59 one-time pass can be bought per guest); All Access membership: up to 2 guests, or 1 guest and dependents under 18",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 12:00 AM",
    "last_verified_at": "2026-12-14",
    "location": "Rotunda of the F Gates, Level 3, after security",
    "max_stay": "3 hours (one-time pass holders; no limit on connecting itineraries)",
    "membership_required": false,
    "name": "United Club (F Gates Rotunda)",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Terminal 3, Concourse F"
  },
  {
    "access_methods": [
      "United Polaris business class (Standard/Flexible fares; Base fares excluded)",
      "Long-haul Star Alliance premium cabin"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Full buffet",
      "Pre-flight dining",
      "Bar",
      "Quiet suites",
      "Showers",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": "No guests on a Polaris ticket",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 12:00 AM",
    "last_verified_at": "2026-12-14",
    "location": "Near Gate G1, Level 2, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "United Polaris Lounge",
    "source_name": "San Francisco International Airport",
    "source_url": "https://www.flysfo.com/passengers/shop-dine-relax/lounges?page=1",
    "terminal": "Dianne Feinstein International Terminal G"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club one-time pass",
      "United Club Card",
      "Star Alliance Gold (eligible international itineraries)",
      "Eligible United premium cabin"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi",
      "Full-service bar",
      "Showers"
    ],
    "day_pass_price": "$59",
    "guest_policy": "Individual membership: no included guests (a $59 one-time pass can be bought per guest); All Access membership: up to 2 guests, or 1 guest and dependents under 18",
    "hourly_price": null,
    "hours": "Daily 7:00 AM – 1:15 AM",
    "last_verified_at": "2026-12-14",
    "location": "Between Gates G6 and G9, Level 3, after security",
    "max_stay": "3 hours (one-time pass holders; no limit on connecting itineraries)",
    "membership_required": false,
    "name": "United Club (G Gates)",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html",
    "terminal": "Dianne Feinstein International Terminal G"
  },
  {
    "access_methods": [
      "Air France / KLM / SkyTeam First and Business class (international)",
      "Flying Blue Gold, Platinum and Ultimate",
      "SkyTeam Elite Plus (same-day SkyTeam international flight)"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Food",
      "Bar",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": "SkyTeam Elite Plus and La Première: 1 guest on a same-day SkyTeam international flight",
    "hourly_price": null,
    "hours": "Daily 9:30 AM – 12:45 AM",
    "last_verified_at": "2026-12-14",
    "location": "Near Gate A1, Level 3, after Security Checkpoint A (turn left)",
    "max_stay": null,
    "membership_required": true,
    "name": "Air France - KLM Lounge",
    "source_name": "San Francisco International Airport",
    "source_url": "http://www.flysfo.com/passengers/shop-dine-relax/lounges",
    "terminal": "Dianne Feinstein International Terminal A"
  },
  {
    "access_methods": [
      "Eligible premium passengers on Air France, KLM, Aeromexico, Philippine Airlines, Qatar Airways and SAS",
      "Priority Pass (7:00 AM – 8:00 PM only)",
      "Amex Platinum"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Food",
      "Bar",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 7:00 AM – 12:45 AM (Priority Pass entry 7:00 AM – 8:00 PM)",
    "last_verified_at": "2026-12-14",
    "location": "Level 4, after security",
    "max_stay": "3 hours (Priority Pass)",
    "membership_required": false,
    "name": "Golden Gate Lounge",
    "source_name": "San Francisco International Airport",
    "source_url": "https://www.flysfo.com/passengers/shop-dine-relax/lounges?page=1",
    "terminal": "Dianne Feinstein International Terminal A"
  },
  {
    "access_methods": [
      "Eligible Air India and LOT Polish Airlines premium passengers",
      "Star Alliance Gold",
      "Priority Pass",
      "Amex Platinum"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Food",
      "Bar",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 7:00 AM – 12:30 AM",
    "last_verified_at": "2026-12-14",
    "location": "Near Gate A1, Level 4, after Security Checkpoint A (turn left)",
    "max_stay": null,
    "membership_required": false,
    "name": "Air India Maharaja Lounge",
    "source_name": "San Francisco International Airport",
    "source_url": "http://www.flysfo.com/passengers/shop-dine-relax/lounges",
    "terminal": "Dianne Feinstein International Terminal A"
  },
  {
    "access_methods": [
      "British Airways and eligible oneworld First/Business class",
      "oneworld Sapphire/Emerald"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Food",
      "Bar",
      "Wi-Fi",
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 11:30 AM and 1:30 PM – 6:45 PM",
    "last_verified_at": "2026-12-14",
    "location": "Between Gates A5 and A9, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "British Airways Lounge",
    "source_name": "San Francisco International Airport",
    "source_url": "http://www.flysfo.com/passengers/shop-dine-relax/lounges",
    "terminal": "Dianne Feinstein International Terminal A"
  },
  {
    "access_methods": [
      "Cathay Pacific First/Business class",
      "oneworld Sapphire/Emerald on a same-day oneworld flight"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Food",
      "Bar",
      "Wi-Fi",
      "Showers",
      "Luggage storage"
    ],
    "day_pass_price": null,
    "guest_policy": "Cathay Diamond: 2 guests; Cathay Gold: 1 guest (same-day oneworld flight)",
    "hourly_price": null,
    "hours": "Daily 7:25 AM – 10:55 AM and 6:55 PM – 10:25 PM",
    "last_verified_at": "2026-12-14",
    "location": "Near Gate A1, Level 4, south departure hall, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Cathay Pacific Lounge",
    "source_name": "Cathay Pacific",
    "source_url": "https://www.cathaypacific.com/cx/en_NP/destinations/lounges/san-francisco-sfo/cathay-pacific-lounge.html",
    "terminal": "Dianne Feinstein International Terminal A"
  },
  {
    "access_methods": [
      "Eligible China Airlines, Vietnam Airlines and China Eastern premium passengers",
      "Priority Pass (8:30 AM – 6:00 PM)",
      "DragonPass (8:30 AM – 6:00 PM)",
      "LoungeKey (8:30 AM – 6:00 PM)"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Food",
      "Bar",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 8:30 AM – 11:40 PM (Priority Pass/DragonPass/LoungeKey 8:30 AM – 6:00 PM)",
    "last_verified_at": "2026-12-14",
    "location": "Near Gate A1, Level 4, after Security Checkpoint A (turn left)",
    "max_stay": null,
    "membership_required": false,
    "name": "China Airlines Lounge",
    "source_name": "San Francisco International Airport",
    "source_url": "http://www.flysfo.com/passengers/shop-dine-relax/lounges",
    "terminal": "Dianne Feinstein International Terminal A"
  },
  {
    "access_methods": [
      "Emirates First Class and Business Class (Saver, Flex, Flex Plus)",
      "Emirates Skywards Gold and Platinum",
      "Paid access (Emirates passengers, subject to availability)"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "Buffet",
      "Bar",
      "Wi-Fi",
      "Showers"
    ],
    "day_pass_price": "$155 ($125 for Emirates Skywards members, plus tax; up to 4 hours)",
    "guest_policy": "Skywards Gold: 1 guest; Skywards Platinum: 1 adult and 2 children under 17 (same Emirates flight)",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-14",
    "location": "Between Gates A2 and A6, Level 3, after security",
    "max_stay": "4 hours (paid access)",
    "membership_required": false,
    "name": "Emirates Lounge",
    "source_name": "Emirates",
    "source_url": "https://www.emirates.com/us/english/experience/our-lounges/paid-lounge-access/",
    "terminal": "Dianne Feinstein International Terminal A"
  },
  {
    "access_methods": [
      "Virgin Atlantic Upper Class",
      "Flying Club Gold",
      "Delta One / SkyTeam Elite Plus on eligible international flights",
      "Priority Pass (9:00 AM – 1:30 PM and 6:00 PM – 10:30 PM)"
    ],
    "airport": "SFO",
    "airside": true,
    "amenities": [
      "A la carte dining",
      "Bar",
      "Wi-Fi",
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": "Upper Class: no guest; Flying Club Gold: 1 guest on the same flight; entry from 3 hours before departure",
    "hourly_price": null,
    "hours": "Daily 9:00 AM – 10:30 PM",
    "last_verified_at": "2026-12-14",
    "location": "Near Gate A1, Level 5, after Security Checkpoint A (turn left, lift to Level 5)",
    "max_stay": "3 hours (Priority Pass)",
    "membership_required": false,
    "name": "Virgin Atlantic Clubhouse",
    "source_name": "San Francisco International Airport",
    "source_url": "https://www.flysfo.com/passengers/shop-dine-relax/lounges?page=1",
    "terminal": "Dianne Feinstein International Terminal A"
  },
  {
    "access_methods": [
      "Air France / KLM / SkyTeam First and Business class",
      "Flying Blue Gold, Platinum and Ultimate",
      "SkyTeam Elite Plus",
      "Priority Pass (entry may be restricted 1:00 PM – 5:00 PM)",
      "Amex Platinum"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Food",
      "Bar",
      "Wi-Fi",
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": "Priority Pass cardholder must be 21+; children under 2 enter free",
    "hourly_price": null,
    "hours": "Mon, Wed, Fri, Sun 12:00 PM – 12:00 AM; Tue, Thu, Sat 7:00 AM – 12:00 AM",
    "last_verified_at": "2026-12-14",
    "location": "Level 3, next to Gate 1, after security",
    "max_stay": "3 hours (Priority Pass)",
    "membership_required": false,
    "name": "Air France Lounge",
    "source_name": "JFK Airport",
    "source_url": "https://www.jfkairport.com/dine-shop-relax/lounge-and-rest",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Lufthansa Group and Star Alliance First/Business class",
      "Miles & More HON Circle / Senator / Frequent Traveller",
      "Star Alliance Gold",
      "Priority Pass (Business Lounge only, Tue and Wed 5:30 PM – 10:30 PM)"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Food",
      "Bar",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 12:00 PM – 1:00 AM",
    "last_verified_at": "2026-12-14",
    "location": "Level 3, left after security, departures level",
    "max_stay": "3 hours (Priority Pass)",
    "membership_required": false,
    "name": "Lufthansa Senator Lounge and Business Lounge",
    "source_name": "JFK Airport",
    "source_url": "https://www.jfkairport.com/dine-shop-relax/lounge-and-rest",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Turkish Airlines Business/First class",
      "Star Alliance Gold",
      "Priority Pass (international flights, from 3 hours before departure)",
      "Amex Platinum"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Food",
      "Bar",
      "Wi-Fi",
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 9:45 AM – 11:45 PM",
    "last_verified_at": "2026-12-14",
    "location": "Level 3, between Gates 2 and 3, after security",
    "max_stay": "3 hours (Priority Pass)",
    "membership_required": false,
    "name": "Turkish Airlines Lounge",
    "source_name": "JFK Airport",
    "source_url": "https://www.jfkairport.com/dine-shop-relax/lounge-and-rest",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Amex Platinum",
      "Contracted airline premium passengers"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Food",
      "Bar (cocktails cost extra)",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Mon, Thu, Sun 5:30 AM – 12:00 AM; Tue, Wed, Fri, Sat 9:00 AM – 12:00 AM",
    "last_verified_at": "2026-12-14",
    "location": "Level 3, near Gate 10, after security",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Primeclass Lounge",
    "source_name": "JFK Airport",
    "source_url": "https://www.jfkairport.com/dine-shop-relax/lounge-and-rest",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Priority Pass (international flights only)",
      "Amex Platinum",
      "Paid entry"
    ],
    "airport": "JFK",
    "airside": false,
    "amenities": [
      "Food",
      "Bar",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 2 enter free",
    "hourly_price": null,
    "hours": "Daily 8:00 AM – 12:00 AM",
    "last_verified_at": "2026-12-14",
    "location": "Departure Level, behind check-in counters E and F next to the TSA checkpoint, before security",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "VIP ONE Lounge & Checkpoint",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/john-f-kennedy-international/jfk25-vip-one-lounge?sc=diners",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Same-day Delta One ticket",
      "Delta 360 members on a same-day Delta First ticket",
      "Qualifying partner First/Business class (Air France, KLM, Korean Air, LATAM, Virgin Atlantic)"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Brasserie table-service dining",
      "Chef-assisted market",
      "Premium bar",
      "Wellness area with relaxation pods",
      "Shower suites",
      "Outdoor terrace",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": "No guests for Delta One customers; eligible Delta 360 members may bring immediate family or up to 2 companions at $100 per person",
    "hourly_price": null,
    "hours": "Daily 4:30 AM – 11:00 PM (Brasserie 11:00 AM – 9:30 PM)",
    "last_verified_at": "2026-12-14",
    "location": "Between Concourses A and B, adjacent to the main security checkpoint, Level 4",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta One Lounge",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/ca/en/delta-sky-club/delta-one-lounge",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Sky Deck (outdoor terrace)"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests or immediate family at $50 per person per visit; entry within 3 hours of departure",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:30 PM",
    "last_verified_at": "2026-12-14",
    "location": "Concourse A, near Gate A8, Level 4, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club – Concourse A",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/delta-sky-club/locations",
    "terminal": "Terminal 4, Concourse A"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Bar",
      "Showers",
      "Sky Deck (outdoor terrace)"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests or immediate family at $50 per person per visit; entry within 3 hours of departure",
    "hourly_price": null,
    "hours": "Daily 4:45 AM – 11:30 PM",
    "last_verified_at": "2026-12-14",
    "location": "Concourse B, near Gate B31, Level 4, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club – Concourse B",
    "source_name": "Delta Air Lines",
    "source_url": "https://www.delta.com/us/en/delta-sky-club/locations",
    "terminal": "Terminal 4, Concourse B"
  },
  {
    "access_methods": [
      "Amex Platinum",
      "Amex Business Platinum",
      "Amex Centurion",
      "Delta SkyMiles Reserve (same-day Delta flight)"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Hot food",
      "Two bars including 1850 speakeasy",
      "Espresso bar",
      "Equinox body lab"
    ],
    "day_pass_price": null,
    "guest_policy": "Platinum: guests $50 each (ages 2–17 $30, under 2 free), or 2 free guests after $75,000 annual spend; Centurion: 2 guests free; guests must be on the same flight",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-14",
    "location": "Level 4, just past the TSA checkpoint, left of the escalators to the gate level",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "JFK Airport",
    "source_url": "https://www.jfkairport.com/dine-shop-relax/lounge-and-rest",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Capital One Venture X / Venture X Business (primary cardholders)",
      "Capital One Venture / Spark Miles (paid entry)",
      "Paid day pass (open to all travelers with a same-day boarding pass)"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Dining stations",
      "Full bar",
      "Coffee bar",
      "Private shower suites",
      "Relaxation rooms",
      "Wi-Fi"
    ],
    "day_pass_price": "$90 ($45 with a Capital One Venture or Spark Miles card)",
    "guest_policy": "Venture X guests $45 per adult, $25 ages 17 and under (waived after $75,000 annual spend)",
    "hourly_price": null,
    "hours": "Open 24 hours",
    "last_verified_at": "2026-12-14",
    "location": "Level 3, Retail Hall near Concourse B, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Capital One Lounge",
    "source_name": "JFK Airport",
    "source_url": "https://www.jfkairport.com/dine-shop-relax/lounge-and-rest",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Chase Sapphire Reserve / Sapphire Reserve for Business",
      "J.P. Morgan Reserve",
      "Ritz-Carlton Credit Card",
      "Etihad Airways First/Business class and eligible Etihad Guest elites"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "A la carte dining",
      "Bar",
      "Wi-Fi",
      "Bookable showers",
      "Reflection room"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests free, then $27 per guest; entry within 3 hours of departure",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:00 PM (hours may vary)",
    "last_verified_at": "2026-12-14",
    "location": "Level 4 mezzanine, above Gate A2, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Chase Sapphire Lounge by The Club with Etihad Airways",
    "source_name": "Chase",
    "source_url": "https://www.chase.com/sapphire-cards/lounges",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Virgin Atlantic Upper Class",
      "Flying Club Gold",
      "Delta One on eligible transatlantic flights",
      "Priority Pass (5:00 AM – 1:30 PM only)"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "A la carte dining",
      "Bar",
      "Wi-Fi",
      "Showers ($15 for Priority Pass members)"
    ],
    "day_pass_price": null,
    "guest_policy": "Entry from 3 hours before departure; children under 2 enter free",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 8:00 AM and 2:00 PM – 11:30 PM",
    "last_verified_at": "2026-12-14",
    "location": "Level 4, above Gates A4 and A5, after security",
    "max_stay": "3 hours (Priority Pass)",
    "membership_required": false,
    "name": "Virgin Atlantic Clubhouse",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/john-f-kennedy-international/jfk22-virgin-atlantic-clubhouse",
    "terminal": "Terminal 4, Concourse A"
  },
  {
    "access_methods": [
      "Emirates First Class and Business Class (Saver, Flex, Flex Plus)",
      "Emirates Skywards Gold and Platinum",
      "Paid access (Emirates passengers, subject to availability)"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Buffet",
      "Bar",
      "Wi-Fi",
      "Shower suites",
      "Direct boarding from lounge"
    ],
    "day_pass_price": "$155 ($125 for Emirates Skywards members, plus tax; up to 4 hours)",
    "guest_policy": "Skywards Gold: 1 guest; Skywards Platinum: 1 adult and 2 children under 17 (same Emirates flight)",
    "hourly_price": null,
    "hours": "Daily 7:30 AM – 11:15 PM",
    "last_verified_at": "2026-12-14",
    "location": "Level 4, near Gate A5, after security",
    "max_stay": "4 hours (paid access)",
    "membership_required": false,
    "name": "Emirates Lounge",
    "source_name": "Emirates",
    "source_url": "https://www.emirates.com/us/english/experience/our-lounges/paid-lounge-access/",
    "terminal": "Terminal 4, Concourse A"
  },
  {
    "access_methods": [
      "Air India First/Business class",
      "Star Alliance Gold",
      "Priority Pass (8:00 AM – 10:30 PM)",
      "Amex Platinum"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Indian buffet",
      "Bar",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 2 enter free",
    "hourly_price": null,
    "hours": "Daily 7:00 AM – 10:00 PM (Priority Pass 8:00 AM – 10:30 PM)",
    "last_verified_at": "2026-12-14",
    "location": "Level 4, near Gate A5, after security",
    "max_stay": "2 hours (Priority Pass)",
    "membership_required": false,
    "name": "Air India Maharaja Lounge",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/john-f-kennedy-international/jfk33-air-india-lounge",
    "terminal": "Terminal 4, Concourse A"
  },
  {
    "access_methods": [
      "Paid hourly booking (no membership required)",
      "Priority Pass (first hour covered)"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Private lockable suite with daybed",
      "Wi-Fi",
      "Smart TV",
      "Workstation with charging ports",
      "Showers (add-on)"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 3 guests may share the same suite at no extra charge (Priority Pass)",
    "hourly_price": "$65 first hour; $40 per additional hour (Priority Pass)",
    "hours": "Open 24 hours",
    "last_verified_at": "2026-12-14",
    "location": "Concourse B, Level 3, near Gate B39, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Minute Suites (Terminal 4)",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/john-f-kennedy-international/jfk17-minute-suites",
    "terminal": "Terminal 4, Concourse B"
  },
  {
    "access_methods": [
      "JetBlue Mosaic 4 members",
      "JetBlue Premier Cardmembers",
      "Mint / Mint Flex fare",
      "One-time pass (Mosaic 1-3 members and JetBlue Plus/Business Cardmembers only)"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Fresh food",
      "Bar",
      "Wi-Fi",
      "Two levels of seating/work space"
    ],
    "day_pass_price": "$59 (Mosaic 3) / $79 (Mosaic 1-2, JetBlue Plus and Business Cardmembers)",
    "guest_policy": "Mosaic 4 and Premier Cardmembers: 1 guest free, $39 per additional guest; Mint travelers: $39 per guest; entry up to 3 hours before departure; Main Base and EvenMore Base fares excluded",
    "hourly_price": null,
    "hours": "Daily 5:00 AM – 10:00 PM",
    "last_verified_at": "2026-12-14",
    "location": "Level 3, across from Gate 526, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "JetBlue BlueHouse",
    "source_name": "JetBlue",
    "source_url": "https://www.jetblue.com/bluehouse",
    "terminal": "Terminal 5"
  },
  {
    "access_methods": [
      "Aer Lingus Business Class",
      "AerClub Silver, Platinum and Concierge members",
      "Bank of Ireland Mastercard Gold Business cardholders",
      "Pre-paid lounge pass holders"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Hot and cold dining",
      "Bar",
      "Wi-Fi",
      "Private shower suites",
      "Quiet, dining and lounge seating zones",
      "Runway views"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 1:00 PM – 10:00 PM",
    "last_verified_at": "2026-12-14",
    "location": "Level 4 mezzanine, near Gate 602, after security (opened December 3, 2026)",
    "max_stay": null,
    "membership_required": false,
    "name": "Aer Lingus Lounge",
    "source_name": "Aer Lingus",
    "source_url": "https://mediacentre.aerlingus.com/pressrelease/details/108/26676",
    "terminal": "Terminal 6"
  },
  {
    "access_methods": [
      "Eligible premium-cabin and status passengers on participating Terminal 6 airlines (e.g. ANA First/Business/Premium Economy, ANA Diamond/Platinum/Super Flyers, Star Alliance Gold on ANA flights; Condor Business Class)",
      "Paid entry (price not published)"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Food and beverages",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 10:00 AM – 12:00 AM",
    "last_verified_at": "2026-12-14",
    "location": "Level 4, near the TSA checkpoint, after security (opened December 3, 2026)",
    "max_stay": null,
    "membership_required": false,
    "name": "Horizons T6 Lounge",
    "source_name": "JFK Airport",
    "source_url": "https://www.jfkairport.com/dine-shop-relax/lounge-and-rest/detail?poiId=4006622&name=Horizons%20T6%20Lounge&structureName=Terminal%206&returnTo=/dine-shop-relax/lounge-and-rest",
    "terminal": "Terminal 6"
  },
  {
    "access_methods": [
      "Flagship First and Flagship Business Plus on qualifying flights",
      "ConciergeKey on qualifying flights",
      "British Airways First class"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "A la carte dining",
      "Circular champagne bar",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:15 AM – 11:30 PM",
    "last_verified_at": "2026-12-14",
    "location": "Above Gate 14, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Chelsea Lounge",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travel-info/clubs/joint-premium-lounges.html",
    "terminal": "Terminal 8"
  },
  {
    "access_methods": [
      "oneworld Emerald on qualifying flights",
      "AAdvantage Executive Platinum / Platinum Pro (qualifying international)",
      "oneworld First class",
      "ConciergeKey on oneworld flights"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Food",
      "Bar",
      "Wi-Fi",
      "Work pods",
      "Runway views"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:15 AM – 11:30 PM",
    "last_verified_at": "2026-12-14",
    "location": "Above Gate 14, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Soho Lounge",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travel-info/clubs/joint-premium-lounges.html",
    "terminal": "Terminal 8"
  },
  {
    "access_methods": [
      "Flagship Business on qualifying flights",
      "oneworld Sapphire on qualifying flights",
      "oneworld long-haul Business class",
      "AAdvantage Platinum (qualifying international)"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Food",
      "Bridge Bar",
      "Tasting Room",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:15 AM – 1:15 AM",
    "last_verified_at": "2026-12-14",
    "location": "Above Gate 12, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Greenwich Lounge",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travel-info/clubs/joint-premium-lounges.html",
    "terminal": "Terminal 8"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "First/Business class on qualifying AA/oneworld flights",
      "One-Day Pass",
      "oneworld Sapphire/Emerald (qualifying international)"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food",
      "Bar",
      "Kids room"
    ],
    "day_pass_price": "$79",
    "guest_policy": "Members: immediate family or up to 2 guests (each with a same-day AA/oneworld boarding pass)",
    "hourly_price": null,
    "hours": "Daily 4:15 AM – 10:30 PM",
    "last_verified_at": "2026-12-14",
    "location": "Concourse C, third floor, across from Gate 42, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/i18n/travel-info/clubs/admirals-club-access.html",
    "terminal": "Terminal 8, Concourse C"
  },
  {
    "access_methods": [
      "Paid hourly booking (no membership required)",
      "Priority Pass (first hour covered)"
    ],
    "airport": "JFK",
    "airside": true,
    "amenities": [
      "Private lockable suite with daybed",
      "Wi-Fi",
      "Smart TV",
      "Workstation with charging ports"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 3 guests may share the same suite at no extra charge (Priority Pass)",
    "hourly_price": "$65 first hour; $40 per additional hour (Priority Pass)",
    "hours": "Open 24 hours (terminal access restricted 11:30 PM – 3:00 AM during redevelopment)",
    "last_verified_at": "2026-12-14",
    "location": "Concourse C, near Gate C37, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Minute Suites (Terminal 8)",
    "source_name": "JFK Airport",
    "source_url": "https://www.jfkairport.com/dine-shop-relax/lounge-and-rest",
    "terminal": "Terminal 8, Concourse C"
  }
];
