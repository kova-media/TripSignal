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
    "hours": "Daily 4:30 AM \u2013 8:00 PM",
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
    "hours": "Sun\u2013Fri 4:15 AM \u2013 7:15 PM; Sat 4:15 AM \u2013 7:00 PM",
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
    "hours": "Daily 9:00 AM \u2013 6:00 PM",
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
    "hours": "Daily 4:30 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate T6",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club \u2013 Concourse T",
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
    "hours": "Daily 5:30 AM \u2013 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Center of Concourse A, 2nd level",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club \u2013 Concourse A Center",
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
    "hours": "Daily 6:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate A17",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club \u2013 Concourse A (Gate A17)",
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
    "hours": "Daily 5:30 AM \u2013 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate B18",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club \u2013 Concourse B (Gate B18)",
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
    "hours": "Daily 6:45 AM \u2013 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Near Gate C37",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club \u2013 Concourse C (Gate C37)",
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
    "hours": "Daily 6:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Centerpoint, near Gate D18",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club \u2013 Concourse D Centerpoint (Gate D18)",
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
    "hours": "Daily 6:30 AM \u2013 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Across from Gate E15",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club \u2013 Concourse E (Gate E15)",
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
    "hours": "Daily 6:45 AM \u2013 12:00 AM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level, Concourse F",
    "max_stay": "Up to 24 hours per Visit",
    "membership_required": true,
    "name": "Delta Sky Club \u2013 Concourse F",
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
    "guest_policy": "Guests must be on the same flight as the cardholder; $50 per adult guest, $30 per guest aged 2\u201317; up to 2 complimentary guests after $75,000 in eligible annual card spend; children under 2 free",
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 11:00 PM",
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
    "hours": "Daily 6:00 AM \u2013 10:00 PM",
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
    "hours": "Sunday\u2013Friday 5:00 AM \u2013 8:00 PM; Saturday 5:00 AM \u2013 7:45 PM",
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
    "hours": "Daily 5:00 AM \u2013 8:30 PM",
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
    "hours": "Daily 5:00 AM \u2013 9:00 PM",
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
    "hours": "Daily 5:00 AM \u2013 9:00 PM",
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
    "hours": "Daily 7:00 AM \u2013 8:00 PM",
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
    "hours": "Daily 4:15 AM \u2013 12:15 AM",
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
    "hours": "Daily 4:30 AM \u2013 11:30 PM",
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
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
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
    "hours": "Daily 5:00 AM \u2013 9:00 PM",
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
    "hours": "Daily 7:00 AM \u2013 7:00 PM",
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
    "guest_policy": "No day passes; United Club membership, United Club Card and Star Alliance Gold do not grant access \u2014 entry depends on the ticket",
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
    "hours": "Daily 6:00 AM \u2013 10:15 PM",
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
    "hours": "Daily 4:15 AM \u2013 10:15 PM",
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
    "hours": "Daily 5:00 AM \u2013 9:45 PM",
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
    "hours": "Daily 4:15 AM \u2013 10:15 PM",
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
    "hours": "Sun\u2013Fri 4:30 AM \u2013 8:00 PM; Sat 4:30 AM \u2013 6:00 PM",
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
    "guest_policy": "Priority Pass: children under 2 admitted free; Priority Pass admission not available 12:00 PM \u2013 5:00 PM daily",
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 10:30 PM",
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
    "hours": "Daily 9:00 AM \u2013 10:00 PM",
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
    "hours": "Daily 4:00 AM \u2013 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, across from gate A24",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club \u2014 Terminal A",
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
    "hours": "Daily 5:30 AM \u2013 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, between gates B3 and B4",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club \u2014 Terminal B",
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
    "hours": "Daily 5:00 AM \u2013 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, between gates C19 and C20",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club and Executive Center \u2014 Terminal C",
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
    "hours": "Daily 5:00 AM \u2013 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "After security, near gate D24",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club \u2014 Terminal D",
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
    "hours": "Daily 6:00 AM \u2013 10:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "DFW E Satellite Terminal, Mezzanine Level",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Admirals Club \u2014 Terminal E",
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
    "hours": "Daily 5:00 AM \u2013 10:15 PM",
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
    "hours": "Daily 5:30 AM \u2013 10:00 PM",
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
    "guest_policy": "Guests $45 (18+) / $25 (ages 2\u201317), under 2 free; no free guests by default since Feb 1, 2026 unless $75,000 annual spend unlocks 2 complimentary guests",
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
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
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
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
    "hours": "Daily 4:00 AM \u2013 10:30 PM",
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
    "hours": "Daily 6:00 AM \u2013 8:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Airside, near Gate E31",
    "max_stay": "2 hours",
    "membership_required": false,
    "name": "Plaza Premium Lounge \u2014 Terminal E",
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
    "hours": "Daily 4:30 AM \u2013 7:45 PM",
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
    "hours": "Sunday\u2013Friday 4:15 AM \u2013 7:30 PM; Saturday 4:15 AM \u2013 6:30 PM",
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
    "hours": "Daily 4:15 AM \u2013 12:30 AM",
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
    "guest_policy": "No guests (exceptions for Delta 360\u00b0 members and eligible First Class partner tickets)",
    "hourly_price": null,
    "hours": "Daily 4:15 AM \u2013 11:30 PM",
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
    "guest_policy": "No guests (exceptions for Delta 360\u00b0 members and eligible First Class partner tickets)",
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 11:00 PM",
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
    "hours": "Daily 4:30 AM \u2013 1:00 AM",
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
    "hours": "Daily 4:30 AM \u2013 1:00 AM",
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
    "hours": "Daily 4:30 AM \u2013 11:45 PM",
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
    "hours": "Daily 5:00 AM \u2013 10:30 PM",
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
    "hours": "Daily 5:00 AM \u2013 11:00 PM",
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
    "guest_policy": "Platinum: guests $50 each (ages 2\u201317 $30, under 2 free), or 2 free guests after $75,000 annual spend; Centurion: 2 guests free; guests must be on the same flight",
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 10:00 PM",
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
    "hours": "Daily 8:00 AM \u2013 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "6th floor \u2014 after the TSA checkpoint in the main atrium, take the lift near the clock tower to the 6th floor",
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
    "day_pass_price": "$49\u2013$79 (fare add-on at booking: Premium Economy/Latitude $49, Comfort $59, Flex $79; not sold at the door)",
    "guest_policy": "Star Alliance Gold: 1 guest on a same-day Star Alliance flight",
    "hourly_price": null,
    "hours": "Daily 5:30 AM \u2013 10:30 PM",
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
    "hours": "Daily 5:00 AM \u2013 11:00 PM",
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
    "hours": "Daily 8:00 AM \u2013 10:00 PM",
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
    "hours": "Daily 5:00 AM \u2013 11:00 PM",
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
    "hours": "Daily 4:30 AM \u2013 11:00 PM",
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
    "hours": "Daily 5:00 AM \u2013 11:30 PM",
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
    "hours": "Daily 5:00 AM \u2013 11:59 PM",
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
    "hours": "Daily 4:30 AM \u2013 11:00 PM",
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
    "hours": "Daily 4:30 AM \u2013 9:15 PM",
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
    "hours": "Daily 4:30 AM \u2013 9:15 PM",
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
    "hours": "Daily 5:00 AM \u2013 8:00 PM",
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
    "hours": "Daily 5:00 AM \u2013 9:00 PM",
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
    "hours": "Daily 5:00 AM \u2013 9:00 PM",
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
    "guest_policy": "Children under 2 free; Priority Pass guests per plan allowance; entry 4:00 PM \u2013 9:00 PM subject to availability",
    "hourly_price": null,
    "hours": "Daily 7:00 AM \u2013 9:00 PM",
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
    "hours": "Daily 8:00 AM \u2013 8:00 PM",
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
    "hours": "Daily 5:30 AM \u2013 12:00 AM",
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
    "hours": "Daily 3:30 AM \u2013 9:00 PM",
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
    "hours": "Daily 5:30 AM \u2013 9:00 PM",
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
    "hours": "Daily 7:00 AM \u2013 8:00 PM",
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
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Across from gate B22, Concourse B",
    "max_stay": null,
    "membership_required": false,
    "name": "Escape Lounge \u2013 The Centurion Studio Partner (Terminal 4)",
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
    "hours": "Daily 4:30 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Level 4, post-security at the intersection of the E and F gates",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Escape Lounge \u2013 The Centurion Studio Partner (Terminal 3)",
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
    "hours": "Daily 4:30 AM \u2013 10:30 PM",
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
    "hours": "Daily 4:45 AM \u2013 12:30 AM",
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
    "hours": "Daily 5:00 AM \u2013 11:30 PM",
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
    "hours": "Daily 5:00 AM \u2013 7:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level next to Gate C-16",
    "max_stay": null,
    "membership_required": false,
    "name": "Alaska Lounge \u2013 Concourse C",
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
    "hours": "Daily 5:00 AM \u2013 11:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Just beyond Security Checkpoint 4, near Gate D1",
    "max_stay": null,
    "membership_required": false,
    "name": "Alaska Lounge \u2013 Concourse D",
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
    "hours": "Daily 5:00 AM \u2013 11:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Mezzanine level, above Gates N13\u2013N18",
    "max_stay": null,
    "membership_required": false,
    "name": "Alaska Lounge \u2013 North Satellite (Concourse N)",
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
    "hours": "Daily 4:15 AM \u2013 11:15 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse A, near Gate A1",
    "max_stay": null,
    "membership_required": false,
    "name": "Delta Sky Club \u2013 Concourse A (Gate A1)",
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
    "hours": "Daily 5:00 AM \u2013 10:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse A, across from Gate A11, lower floor of the two-story lounge complex",
    "max_stay": null,
    "membership_required": false,
    "name": "Delta Sky Club \u2013 Concourse A (Gate A11)",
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
    "hours": "Daily 8:00 AM \u2013 9:30 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse A, near Gate A11, upper level above the Delta Sky Club",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta One Lounge \u2013 Concourse A (Gate A11)",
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
    "hours": "Daily 4:15 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse A, mezzanine level across from Gate A10 (Port lists near Gate A9)",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club \u2013 Concourse A",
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
    "guest_policy": "Platinum/Business Platinum: up to 2 complimentary guests after $75,000 eligible spend in a calendar year; otherwise $50 per guest ($30 for children ages 2\u201317). Guests must be on the same flight as the cardholder. Entry within 3 hours of departure (5 hours when connecting).",
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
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
    "hours": "Daily 5:00 AM \u2013 12:00 AM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse A, across from Gate A11 (Port lists near Gate A12)",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "The Club SEA \u2013 Concourse A",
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
    "hours": "Daily 6:00 AM \u2013 12:00 AM",
    "last_verified_at": "2026-12-10",
    "location": "Concourse S, South Satellite, mezzanine level \u2014 take the elevator beside Gate S9 up one floor (above Gate S10)",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "The Club SEA \u2013 Concourse S (South Satellite)",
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
    "hours": "Daily 9:00 AM \u2013 8:00 PM",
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
    "hours": "Sun\u2013Fri 4:15 AM \u2013 7:30 PM; Sat 4:15 AM \u2013 5:45 PM",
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
    "hours": "Daily 4:00 AM \u2013 7:30 PM",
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
    "hours": "Daily 4:00 AM \u2013 10:00 PM (last reservation 9:00 PM)",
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
    "hours": "Daily 6:30 AM \u2013 9:30 PM",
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
    "hours": "Daily 6:00 AM \u2013 8:30 PM",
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
    "hours": "Daily 5:30 AM \u2013 9:00 PM",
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
    "hours": "Daily 6:30 AM \u2013 9:30 PM",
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
    "hours": "Daily 6:30 AM \u2013 9:30 PM",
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
    "hours": "Daily 12:00 AM \u2013 11:59 PM",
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
    "hours": "Daily 12:00 AM \u2013 11:59 PM",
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
    "hours": "Daily 12:00 AM \u2013 11:59 PM",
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
    "hours": "Daily 5:00 AM \u2013 10:30 PM",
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
    "hours": "Daily 5:30 AM \u2013 10:30 PM",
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
    "hours": "Daily 5:00 AM \u2013 10:30 PM",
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
    "hours": "Daily 4:45 AM \u2013 9:30 PM",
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
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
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
    "hours": "Daily 12:00 AM \u2013 11:59 PM",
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
    "hours": "Mon/Tue/Wed/Fri/Sat 6:30 AM \u2013 12:00 AM; Thu 6:30 AM \u2013 2:30 AM; Sun 6:30 AM \u2013 11:00 PM",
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
    "hours": "Daily 1:00 PM \u2013 10:30 PM",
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
    "hours": "Daily 4:30 AM \u2013 11:30 PM",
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
    "hours": "Daily 5:00 AM \u2013 12:00 AM",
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
    "hours": "Daily 4:30 AM \u2013 11:30 PM",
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
    "hours": "Daily 4:30 AM \u2013 11:30 PM",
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
    "hours": "Daily 7:00 AM \u2013 8:00 PM",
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
    "day_pass_price": "$49\u2013$79 (fare add-on at booking; not sold at the door)",
    "guest_policy": "Star Alliance Gold: 1 guest on a same-day Star Alliance flight",
    "hourly_price": null,
    "hours": "Daily 5:30 AM \u2013 7:15 PM",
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
    "guest_policy": "Platinum: guests $50 each (ages 2\u201317 $30, under 2 free), or 2 free guests after $75,000 annual spend; Centurion: 2 guests free; guests must be on the same flight",
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 11:00 PM",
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
    "hours": "Daily 5:00 AM \u2013 11:00 PM",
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
    "hours": "Daily 5:00 AM \u2013 12:00 AM",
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
    "hours": "Daily 5:00 AM \u2013 12:00 AM",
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
    "hours": "Daily 7:00 AM \u2013 1:15 AM",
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
    "guest_policy": "SkyTeam Elite Plus and La Premi\u00e8re: 1 guest on a same-day SkyTeam international flight",
    "hourly_price": null,
    "hours": "Daily 9:30 AM \u2013 12:45 AM",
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
      "Priority Pass (7:00 AM \u2013 8:00 PM only)",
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
    "hours": "Daily 7:00 AM \u2013 12:45 AM (Priority Pass entry 7:00 AM \u2013 8:00 PM)",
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
    "hours": "Daily 7:00 AM \u2013 12:30 AM",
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
    "hours": "Daily 5:00 AM \u2013 11:30 AM and 1:30 PM \u2013 6:45 PM",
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
    "hours": "Daily 7:25 AM \u2013 10:55 AM and 6:55 PM \u2013 10:25 PM",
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
      "Priority Pass (8:30 AM \u2013 6:00 PM)",
      "DragonPass (8:30 AM \u2013 6:00 PM)",
      "LoungeKey (8:30 AM \u2013 6:00 PM)"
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
    "hours": "Daily 8:30 AM \u2013 11:40 PM (Priority Pass/DragonPass/LoungeKey 8:30 AM \u2013 6:00 PM)",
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
      "Priority Pass (9:00 AM \u2013 1:30 PM and 6:00 PM \u2013 10:30 PM)"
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
    "hours": "Daily 9:00 AM \u2013 10:30 PM",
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
      "Priority Pass (entry may be restricted 1:00 PM \u2013 5:00 PM)",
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
    "hours": "Mon, Wed, Fri, Sun 12:00 PM \u2013 12:00 AM; Tue, Thu, Sat 7:00 AM \u2013 12:00 AM",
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
      "Priority Pass (Business Lounge only, Tue and Wed 5:30 PM \u2013 10:30 PM)"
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
    "hours": "Daily 12:00 PM \u2013 1:00 AM",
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
    "hours": "Daily 9:45 AM \u2013 11:45 PM",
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
    "hours": "Mon, Thu, Sun 5:30 AM \u2013 12:00 AM; Tue, Wed, Fri, Sat 9:00 AM \u2013 12:00 AM",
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
    "hours": "Daily 8:00 AM \u2013 12:00 AM",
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
    "hours": "Daily 4:30 AM \u2013 11:00 PM (Brasserie 11:00 AM \u2013 9:30 PM)",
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
    "hours": "Daily 5:00 AM \u2013 10:30 PM",
    "last_verified_at": "2026-12-14",
    "location": "Concourse A, near Gate A8, Level 4, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club \u2013 Concourse A",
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
    "hours": "Daily 4:45 AM \u2013 11:30 PM",
    "last_verified_at": "2026-12-14",
    "location": "Concourse B, near Gate B31, Level 4, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club \u2013 Concourse B",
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
    "guest_policy": "Platinum: guests $50 each (ages 2\u201317 $30, under 2 free), or 2 free guests after $75,000 annual spend; Centurion: 2 guests free; guests must be on the same flight",
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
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
    "hours": "Daily 5:00 AM \u2013 10:00 PM (hours may vary)",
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
      "Priority Pass (5:00 AM \u2013 1:30 PM only)"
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
    "hours": "Daily 5:00 AM \u2013 8:00 AM and 2:00 PM \u2013 11:30 PM",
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
    "hours": "Daily 7:30 AM \u2013 11:15 PM",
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
      "Priority Pass (8:00 AM \u2013 10:30 PM)",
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
    "hours": "Daily 7:00 AM \u2013 10:00 PM (Priority Pass 8:00 AM \u2013 10:30 PM)",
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
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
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
    "hours": "Daily 1:00 PM \u2013 10:00 PM",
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
    "hours": "Daily 10:00 AM \u2013 12:00 AM",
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
    "hours": "Daily 4:15 AM \u2013 11:30 PM",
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
    "hours": "Daily 4:15 AM \u2013 11:30 PM",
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
    "hours": "Daily 4:15 AM \u2013 1:15 AM",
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
    "hours": "Daily 4:15 AM \u2013 10:30 PM",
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
    "hours": "Open 24 hours (terminal access restricted 11:30 PM \u2013 3:00 AM during redevelopment)",
    "last_verified_at": "2026-12-14",
    "location": "Concourse C, near Gate C37, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Minute Suites (Terminal 8)",
    "source_name": "JFK Airport",
    "source_url": "https://www.jfkairport.com/dine-shop-relax/lounge-and-rest",
    "terminal": "Terminal 8, Concourse C"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi/AAdvantage Executive card",
      "oneworld Emerald/Sapphire",
      "First/Business class (qualifying international)",
      "One-Day Pass"
    ],
    "airport": "EWR",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:00 AM \u2013 7:15 PM",
    "last_verified_at": "2026-12-15",
    "location": "After security, mezzanine level, across from Gate A8",
    "max_stay": null,
    "membership_required": true,
    "name": "Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/ewr-club.html",
    "terminal": "Terminal A"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "EWR",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Sun\u2013Fri 5:00 AM \u2013 8:15 PM; Sat 5:00 AM \u2013 6:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Near Gate A8",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Delta Air Lines",
    "source_url": "https://ko.delta.com/jp/ko/delta-sky-club/locations",
    "terminal": "Terminal A"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "EWR",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Near Gate A26",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club (Terminal A)",
    "source_name": "Newark Liberty International Airport",
    "source_url": "https://www.newarkairport.com/explore-ewr/terminals/terminal-a",
    "terminal": "Terminal A"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "EWR",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Near Gate C74",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club (Gate C74)",
    "source_name": "Newark Liberty International Airport",
    "source_url": "https://www.newarkairport.com/explore-ewr/terminals/terminal-c",
    "terminal": "Terminal C"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "EWR",
    "airside": true,
    "amenities": [
      "Full-service bars",
      "Barista stations",
      "Buffets",
      "Shower suites",
      "Wellness rooms"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Near Gate C123",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club (Gate C123)",
    "source_name": "Newark Liberty International Airport",
    "source_url": "https://www.newarkairport.com/explore-ewr/terminals/terminal-c",
    "terminal": "Terminal C"
  },
  {
    "access_methods": [
      "United Polaris business class (long-haul international, same day)",
      "Star Alliance long-haul international business/first class"
    ],
    "airport": "EWR",
    "airside": true,
    "amenities": [
      "\u00c0 la carte dining",
      "Buffet",
      "Shower suites",
      "Quiet/nap areas"
    ],
    "day_pass_price": null,
    "guest_policy": "No day passes; United Club membership, United Club Card and Star Alliance Gold do not grant access \u2014 entry depends on the ticket",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal C, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "United Polaris Lounge",
    "source_name": "Newark Liberty International Airport",
    "source_url": "https://www.newarkairport.com/explore-ewr/terminals/terminal-c",
    "terminal": "Terminal C"
  },
  {
    "access_methods": [
      "Lufthansa Group First/Business class",
      "Miles & More HON Circle / Senator",
      "Star Alliance Gold (eligible itineraries)",
      "Paid lounge access for Economy/Premium Economy passengers, subject to availability"
    ],
    "airport": "EWR",
    "airside": true,
    "amenities": [
      "Skyline Bar",
      "Wining & Dining zone (First Class/HON Circle)"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal B, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Lufthansa Lounge",
    "source_name": "Lufthansa",
    "source_url": "https://www.lufthansa.com/az/en/articles/explore-flying/new-lufthansa-lounge-newark-interview",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "SAS Business/Premium cabin (eligible fares)",
      "EuroBonus / SkyTeam elite status (eligible itineraries)",
      "Paid lounge access (Economy/Premium, subject to availability)"
    ],
    "airport": "EWR",
    "airside": true,
    "amenities": [
      "Buffet",
      "Drinks (alcohol 21+)",
      "Digital newspapers and magazines",
      "Free Wi-Fi",
      "Work pods"
    ],
    "day_pass_price": "$60 online more than 3 hours before departure; $65 online within 3 hours",
    "guest_policy": "Paid access available no earlier than 3 hours before departure",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "By Gates B60 and B3",
    "max_stay": null,
    "membership_required": false,
    "name": "SAS Lounge",
    "source_name": "SAS",
    "source_url": "https://www.flysas.com/en/travel-info/at-the-airport/lounges",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "La Compagnie passengers (all-business-class cabin)"
    ],
    "airport": "EWR",
    "airside": true,
    "amenities": [
      "Bar",
      "Dining",
      "Complimentary Wi-Fi",
      "Luggage storage",
      "Shower rooms"
    ],
    "day_pass_price": null,
    "guest_policy": "Open from when check-in opens for La Compagnie flights; lounge remains open during renovation, some areas may be temporarily closed",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "After security, reached by elevator from check-in level",
    "max_stay": null,
    "membership_required": true,
    "name": "LOUNGE&CO (La Compagnie)",
    "source_name": "La Compagnie",
    "source_url": "https://www.lacompagnie.com/en/plan/airport-info",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Paid hourly booking (no membership required)",
      "Priority Pass (first hour covered)"
    ],
    "airport": "EWR",
    "airside": true,
    "amenities": [
      "Private suites",
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 24 hours",
    "last_verified_at": "2026-12-15",
    "location": "Near Gate C125, inside secure terminal",
    "max_stay": null,
    "membership_required": false,
    "name": "Minute Suites",
    "source_name": "Minute Suites",
    "source_url": "https://minutesuites.com/locations/newark-airport/terminal-c/",
    "terminal": "Terminal C"
  },
  {
    "access_methods": [
      "USO eligibility (active, Reserve, and National Guard military members and dependents)"
    ],
    "airport": "EWR",
    "airside": false,
    "amenities": [
      "Snacks",
      "Beverages",
      "Entertainment"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Thu\u2013Mon 10:00 AM \u2013 6:00 PM; closed Tue\u2013Wed",
    "last_verified_at": "2026-12-15",
    "location": "Level 2, near Door 9, before security",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Lounge",
    "source_name": "Newark Liberty International Airport",
    "source_url": "https://www.newarkairport.com/explore-ewr/terminals/terminal-b",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi/AAdvantage Executive card",
      "oneworld Emerald/Sapphire",
      "First/Business class (qualifying international)",
      "One-Day Pass"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:15 AM \u2013 7:45 PM",
    "last_verified_at": "2026-12-15",
    "location": "After security, near Gates A25/A26",
    "max_stay": null,
    "membership_required": true,
    "name": "Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/iah-club.html",
    "terminal": "Terminal A"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal A, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club (Terminal A)",
    "source_name": "Houston Airports",
    "source_url": "https://www.fly2houston.com/airport-business/newsroom/press-releases/item/united-airlines-terminal-b-north-opens-at-iah/",
    "terminal": "Terminal A"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [
      "Outdoor terrace",
      "Two full-service bars",
      "Two buffet stations",
      "Private phone rooms",
      "High-speed Wi-Fi",
      "Power outlets"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal B North Concourse, mezzanine level",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club (Terminal B North)",
    "source_name": "Houston Airports",
    "source_url": "https://www.fly2houston.com/airport-business/newsroom/press-releases/item/united-airlines-terminal-b-north-opens-at-iah/",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Infinite Card",
      "International premium cabin",
      "Star Alliance Gold (international itineraries)"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [
      "Grab-and-go food",
      "Snacks",
      "Beverages",
      "Barista coffee",
      "Self-scan entry"
    ],
    "day_pass_price": null,
    "guest_policy": "Grab-and-go concept; one-time passes not assumed accepted",
    "hourly_price": null,
    "hours": "Daily 5:30 AM \u2013 8:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Terminal B South, near Gates B12\u2013B20, across from Panda Express",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club Fly",
    "source_name": "Houston Airports",
    "source_url": "https://www.fly2houston.com/airport-business/newsroom/articles/item/construction-advances-as-iah-terminal-b-preps-for-a-modern-upgrade/",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal C, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club (Terminal C, 1 of 2)",
    "source_name": "Houston Airports",
    "source_url": "https://www.fly2houston.com/airport-business/newsroom/press-releases/item/united-airlines-terminal-b-north-opens-at-iah/",
    "terminal": "Terminal C"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal C, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club (Terminal C, 2 of 2)",
    "source_name": "Houston Airports",
    "source_url": "https://www.fly2houston.com/airport-business/newsroom/press-releases/item/united-airlines-terminal-b-north-opens-at-iah/",
    "terminal": "Terminal C"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal E, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club (Terminal E)",
    "source_name": "Houston Airports",
    "source_url": "https://www.fly2houston.com/airport-business/newsroom/press-releases/item/united-airlines-terminal-b-north-opens-at-iah/",
    "terminal": "Terminal E"
  },
  {
    "access_methods": [
      "United Polaris business class (long-haul international, same day)",
      "Star Alliance long-haul international business/first class"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "No day passes; United Club membership, United Club Card and Star Alliance Gold do not grant access \u2014 entry depends on the ticket",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal E, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "United Polaris Lounge",
    "source_name": "Houston Airports",
    "source_url": "https://www.fly2houston.com/airport-business/newsroom/press-releases/item/united-airlines-terminal-b-north-opens-at-iah/",
    "terminal": "Terminal E"
  },
  {
    "access_methods": [
      "Amex Platinum",
      "Business Platinum",
      "Centurion Card",
      "Delta SkyMiles Reserve Amex (Delta flight only)"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": "Guests must be on the same flight as the cardholder; $50 per adult guest, $30 per guest aged 2\u201317; up to 2 complimentary guests after $75,000 in eligible annual card spend; children under 2 free ; expansion construction underway \u2014 seating temporarily reduced and short closures possible",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Near Gate D12; elevator in Duty Free down to entrance",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "American Express",
    "source_url": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/IAH/Centurion---D-szoGgVnikl",
    "terminal": "Terminal D"
  },
  {
    "access_methods": [
      "Priority Pass",
      "KLM/SkyTeam premium cabin",
      "Flying Blue elite status"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Terminal D, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "KLM Crown Lounge",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/george-bush-intercontinental",
    "terminal": "Terminal D"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Air France/KLM/SkyTeam premium cabin",
      "Flying Blue elite status"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 11:30 AM \u2013 7:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Terminal D, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Air France Lounge",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/george-bush-intercontinental",
    "terminal": "Terminal D"
  },
  {
    "access_methods": [
      "Qualifying British Airways passengers",
      "Qualifying Emirates passengers",
      "Qualifying EVA Air passengers"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [
      "Buffet",
      "Dedicated bar",
      "Complimentary Wi-Fi",
      "Meeting room",
      "TVs",
      "Snacks",
      "Beverages",
      "Reading materials"
    ],
    "day_pass_price": null,
    "guest_policy": "Access noted on boarding pass; hours coordinated with flight schedules",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Level 2, after security, near Gate D12",
    "max_stay": null,
    "membership_required": true,
    "name": "IAH Executive Club",
    "source_name": "Houston Airports",
    "source_url": "https://www.fly2houston.com/airport-business/newsroom/articles/item/houston-airports-completes-full-renovation-of-iah-executive-club/",
    "terminal": "Terminal D"
  },
  {
    "access_methods": [
      "Paid hourly booking (no membership required)",
      "Priority Pass (first hour covered)"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [
      "Private suites for nap/relax/work",
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 12:00 AM \u2013 11:59 PM",
    "last_verified_at": "2026-12-15",
    "location": "Gate C14, post-security",
    "max_stay": null,
    "membership_required": false,
    "name": "Minute Suites",
    "source_name": "Houston Airports",
    "source_url": "https://www.fly2houston.com/iah/visitor-information/services/",
    "terminal": "Terminal C"
  },
  {
    "access_methods": [
      "USO eligibility (active, Reserve, and National Guard military members and dependents)"
    ],
    "airport": "IAH",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "Qualifying DoD ID required for guests 18+; valid airline ticket required to enter (inside security)",
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Behind security, across from Gate D8",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Lounge",
    "source_name": "USO Houston",
    "source_url": "https://houston.uso.org/bush-intercontinental-airport",
    "terminal": "Terminal D"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "MSP",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:45 AM \u2013 10:15 PM",
    "last_verified_at": "2026-12-15",
    "location": "Near entrance to Concourse F",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (MSP Mall)",
    "source_name": "MSP Airport",
    "source_url": "https://www.mspairport.com/airport/eat-shop-relax/delta-sky-club",
    "terminal": "Terminal 1, MSP Mall"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "MSP",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Next to Gate C12",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (Concourse C)",
    "source_name": "MSP Airport",
    "source_url": "https://www.mspairport.com/airport/eat-shop-relax/delta-sky-club-1",
    "terminal": "Terminal 1, Concourse C"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "MSP",
    "airside": true,
    "amenities": [
      "Sky Deck"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Across from Gate G18, upper level",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (Concourse G)",
    "source_name": "MSP Airport",
    "source_url": "https://www.mspairport.com/airport/eat-shop-relax/delta-sky-club-0",
    "terminal": "Terminal 1, Concourse G"
  },
  {
    "access_methods": [
      "Priority Pass",
      "American Express Platinum (free)",
      "Delta SkyMiles Reserve on same-day Delta-marketed flight (free)",
      "Paid walk-up entry (open to all travelers)"
    ],
    "airport": "MSP",
    "airside": true,
    "amenities": [],
    "day_pass_price": "$40",
    "guest_policy": "Access available 3 hours prior to departure",
    "hourly_price": null,
    "hours": "Daily 4:00 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Mezzanine above entrance to Concourse E",
    "max_stay": null,
    "membership_required": false,
    "name": "Escape Lounge",
    "source_name": "Escape Lounges",
    "source_url": "https://escapelounges.com/us/airport-lounges/minneapolis-saint-paul/",
    "terminal": "Terminal 1, MSP Mall"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Paid walk-up entry (open to all travelers)"
    ],
    "airport": "MSP",
    "airside": true,
    "amenities": [
      "Complimentary standard alcoholic drinks",
      "Cold buffet",
      "Hot buffet",
      "Hot drinks"
    ],
    "day_pass_price": null,
    "guest_policy": "Access permitted 3 hours prior to departure",
    "hourly_price": null,
    "hours": "Daily 4:00 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Corner of Concourses C and D, near entrance to train station",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Portal Lounge",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/minneapolis-saint-paul-international/msp9-portal-lounge",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Priority Pass"
    ],
    "airport": "MSP",
    "airside": true,
    "amenities": [
      "Air conditioning",
      "Complimentary standard alcoholic drinks",
      "Conference facilities",
      "Golf simulators/experiences"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 3 free; cardholders/guests receive $15 per person off food OR golf experience",
    "hourly_price": null,
    "hours": "Mon\u2013Fri 8:00 AM \u2013 8:00 PM; Sat\u2013Sun 8:00 AM \u2013 7:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "North end of Airport Mall toward Concourses D/E; lift/stairs between D and E to upper level, check in at Golf Shop Counter",
    "max_stay": null,
    "membership_required": false,
    "name": "PGA MSP Lounge",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/minneapolis-saint-paul-international/msp4-pga-msp-lounge",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "MSP",
    "airside": true,
    "amenities": [
      "Personalized travel assistance",
      "Beverages including select beer, wine and spirits",
      "Breakfast and afternoon snacks"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Sun\u2013Fri 5:00 AM \u2013 6:00 PM; Sat closes 5:15 PM",
    "last_verified_at": "2026-12-15",
    "location": "Near Gate E6",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club",
    "source_name": "MSP Airport",
    "source_url": "https://www.mspairport.com/airport/eat-shop-relax/united-club",
    "terminal": "Terminal 1, Concourse E"
  },
  {
    "access_methods": [
      "Eligible military travelers with current DoD ID (active-duty, National Guard, Reserves, retirees, dependents, Medal of Honor/Purple Heart recipients, 100% DAV)"
    ],
    "airport": "MSP",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "Free; not affiliated with the USO",
    "hourly_price": null,
    "hours": "Daily 8:00 AM \u2013 10:45 PM",
    "last_verified_at": "2026-12-15",
    "location": "Secure side, Level 2 at entrance to Concourses A and B",
    "max_stay": null,
    "membership_required": false,
    "name": "Armed Forces Service Center",
    "source_name": "MSP Airport",
    "source_url": "http://www.mspairport.com/airport/service-amenities/armed-forces-service-center",
    "terminal": "Terminal 1, Concourse A"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "DTW",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:15 AM \u2013 10:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Across from Gate A38, gate level at the Link",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (Gate A38)",
    "source_name": "Delta Air Lines",
    "source_url": "https://nl.delta.com/eu/nl/airports/united-states/detroit-sky-club-airport-map",
    "terminal": "McNamara Terminal"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "DTW",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 7:00 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Across from Gate A43",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (Gate A43)",
    "source_name": "Delta Air Lines",
    "source_url": "https://nl.delta.com/eu/nl/airports/united-states/detroit-sky-club-airport-map",
    "terminal": "McNamara Terminal"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "DTW",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Sun\u2013Fri 6:00 AM \u2013 9:00 PM; Sat 6:30 AM \u2013 12:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "2nd level Express Tram North Station, across from Gate A68",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (Gate A68)",
    "source_name": "Delta Air Lines",
    "source_url": "https://nl.delta.com/eu/nl/airports/united-states/detroit-sky-club-airport-map",
    "terminal": "McNamara Terminal"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "DTW",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Sun\u2013Fri 6:00 AM \u2013 9:00 PM; Sat 6:30 AM \u2013 12:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "2nd level Express Tram South Station, across from Gate A18",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (Gate A18)",
    "source_name": "Delta Air Lines",
    "source_url": "https://nl.delta.com/eu/nl/airports/united-states/detroit-sky-club-airport-map",
    "terminal": "McNamara Terminal"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "DTW",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Between Gate C9 and Gate B2",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (Concourse B/C)",
    "source_name": "Delta Air Lines",
    "source_url": "https://nl.delta.com/eu/nl/airports/united-states/detroit-sky-club-airport-map",
    "terminal": "McNamara Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Lufthansa Group First/Business class",
      "Miles & More HON Circle / Senator",
      "Star Alliance Gold (eligible itineraries)",
      "Paid lounge access, subject to availability"
    ],
    "airport": "DTW",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Power outlets",
      "Quiet seating"
    ],
    "day_pass_price": null,
    "guest_policy": "Priority Pass requires same-day DTW departure boarding pass; Sunday Priority Pass hours conflict across sources",
    "hourly_price": null,
    "hours": "Mon\u2013Sat 6:00 AM \u2013 12:00 PM and 5:00 PM \u2013 8:00 PM (Priority Pass hours)",
    "last_verified_at": "2026-12-15",
    "location": "After security, near Gate D8",
    "max_stay": "3 hours (Priority Pass)",
    "membership_required": false,
    "name": "Lufthansa Business Lounge",
    "source_name": "Wayne County Airport Authority",
    "source_url": "https://www.metroairport.com/services/wifi-and-charging/",
    "terminal": "Evans Terminal"
  },
  {
    "access_methods": [
      "Active duty, National Guard, reservists, service academy cadets, veterans and their families"
    ],
    "airport": "DTW",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "Free; open 365 days a year; entirely volunteer-staffed so hours may vary",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Central Link, near Gate A43",
    "max_stay": null,
    "membership_required": false,
    "name": "Freedom Center (McNamara)",
    "source_name": "Wayne County Airport Authority",
    "source_url": "https://www.metroairport.com/services/uso-lounge/",
    "terminal": "McNamara Terminal"
  },
  {
    "access_methods": [
      "Active duty, National Guard, reservists, service academy cadets, veterans and their families"
    ],
    "airport": "DTW",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "Free; open 365 days a year; entirely volunteer-staffed so hours may vary",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Near Gate D17",
    "max_stay": null,
    "membership_required": false,
    "name": "Freedom Center (Evans)",
    "source_name": "Wayne County Airport Authority",
    "source_url": "https://www.metroairport.com/services/uso-lounge/",
    "terminal": "Evans Terminal"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "BOS",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Sun\u2013Fri 4:30 AM \u2013 9:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Gate A6, Main Terminal",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (Gate A6)",
    "source_name": "Delta Air Lines",
    "source_url": "https://ko.delta.com/jp/ko/delta-sky-club/locations",
    "terminal": "Terminal A"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "BOS",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Sun\u2013Fri 4:30 AM \u2013 8:45 PM",
    "last_verified_at": "2026-12-15",
    "location": "Gate A18, Satellite Terminal by Starbucks",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (Gate A18)",
    "source_name": "Delta Air Lines",
    "source_url": "https://ko.delta.com/jp/ko/delta-sky-club/locations",
    "terminal": "Terminal A"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "BOS",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Near Gate E13",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (Terminal E)",
    "source_name": "Delta Air Lines",
    "source_url": "https://ko.delta.com/jp/ko/delta-sky-club/locations",
    "terminal": "Terminal E"
  },
  {
    "access_methods": [
      "Same-day Delta One ticket",
      "Qualifying SkyTeam partner First/Business class"
    ],
    "airport": "BOS",
    "airside": true,
    "amenities": [
      "Exclusive dining lounge"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Mon/Wed/Fri/Sat 3:00 PM \u2013 10:00 PM; Tue/Thu/Sun 3:00 PM \u2013 11:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Inside the Delta Sky Club, near Gate E13",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta One Lounge",
    "source_name": "Delta Air Lines",
    "source_url": "https://ko.delta.com/jp/ko/delta-sky-club/locations",
    "terminal": "Terminal E"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi/AAdvantage Executive card",
      "oneworld Emerald/Sapphire",
      "First/Business class (qualifying international)",
      "One-Day Pass"
    ],
    "airport": "BOS",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:00 AM \u2013 8:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Upper level, past security by Gate B4",
    "max_stay": null,
    "membership_required": true,
    "name": "Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/bos-club.html",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "BOS",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal B, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/lounge-access.html",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Chase Sapphire Reserve",
      "Chase Sapphire Reserve for Business",
      "J.P. Morgan Reserve",
      "The Ritz-Carlton Credit Card"
    ],
    "airport": "BOS",
    "airside": true,
    "amenities": [
      "Full-service kitchen",
      "Locally inspired dining",
      "Full-service bar/taproom",
      "Wellness rooms",
      "Nursing suite",
      "Showers"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests free; additional guests $27; children under 2 free; entry within 3 hours of departure",
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 11:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Near Gate B40, B39\u2013B40 connector",
    "max_stay": null,
    "membership_required": true,
    "name": "Chase Sapphire Lounge by The Club",
    "source_name": "Chase",
    "source_url": "https://www.chase.com/sapphire-cards/lounges",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Club Pass (day pass)"
    ],
    "airport": "BOS",
    "airside": true,
    "amenities": [
      "Air conditioning",
      "Complimentary standard alcoholic drinks (21+)"
    ],
    "day_pass_price": "$50",
    "guest_policy": "Children under 2 free; access permitted 3 hours prior to departure; access may be restricted 2:30 PM \u2013 8:00 PM daily due to space; not accessible from Gates C40\u2013C42",
    "hourly_price": null,
    "hours": "Mon/Wed/Sat 6:00 AM \u2013 10:30 PM; Tue/Thu/Fri/Sun 6:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Concourse level, across from Gate C19, after security",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "The Lounge",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/logan-international/bos10-the-lounge",
    "terminal": "Terminal C"
  },
  {
    "access_methods": [
      "JetBlue Mosaic 4 (complimentary + 1 guest)",
      "JetBlue Premier Card (complimentary + 1 guest)",
      "JetBlue Mint / Mint Flex (complimentary)",
      "JetBlue Mosaic 3 one-time pass ($59)",
      "JetBlue Mosaic 1\u20132 and JetBlue Plus/Business cardmembers ($79, subject to space)"
    ],
    "airport": "BOS",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "Same-day eligible JetBlue boarding pass; access up to 3 hours before departure; additional guests $39 where complimentary access applies",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Across from Gate C25",
    "max_stay": null,
    "membership_required": false,
    "name": "JetBlue BlueHouse",
    "source_name": "JetBlue",
    "source_url": "https://www.jetblue.com/bluehouse",
    "terminal": "Terminal C"
  },
  {
    "access_methods": [
      "Air France/KLM Business class",
      "Flying Blue Elite Plus",
      "SkyTeam Elite Plus",
      "Priority Pass (limited hours)",
      "Paid Lounge option, subject to availability"
    ],
    "airport": "BOS",
    "airside": true,
    "amenities": [
      "Free Wi-Fi",
      "Power outlets and USB ports",
      "Newspapers via Air France Press app",
      "Hot and cold beverages",
      "Self-service hot and cold meals counter",
      "Bar",
      "Relaxation area",
      "Work area"
    ],
    "day_pass_price": null,
    "guest_policy": "Priority Pass admission reported 8:00 AM \u2013 1:30 PM only, space permitting, cardholders 21+",
    "hourly_price": null,
    "hours": "Daily 8:00 AM \u2013 10:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "After security, turn right toward Gate E4, dedicated lounge lift/stairs",
    "max_stay": null,
    "membership_required": false,
    "name": "Air France Lounge",
    "source_name": "Air France",
    "source_url": "https://wwws.airfrance.us/information/prepare/salons/bos",
    "terminal": "Terminal E"
  },
  {
    "access_methods": [
      "Lufthansa Group First/Business class",
      "Miles & More HON Circle / Senator",
      "Star Alliance Gold (eligible itineraries)",
      "Paid lounge access for Economy/Premium Economy passengers, subject to availability"
    ],
    "airport": "BOS",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal E, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Lufthansa Lounge",
    "source_name": "Lufthansa",
    "source_url": "https://www.lufthansa.com/us/en/admission-rules.html",
    "terminal": "Terminal E"
  },
  {
    "access_methods": [
      "Emirates First Class",
      "Emirates Business Class (Saver/Flex/Flex Plus)",
      "Emirates Skywards Platinum/Gold",
      "Paid lounge access (Economy/Premium Economy/Business Special)"
    ],
    "airport": "BOS",
    "airside": true,
    "amenities": [
      "Food and beverages",
      "Seating",
      "Work space"
    ],
    "day_pass_price": "$125 (Skywards members) / $155 (non-members), plus taxes, at non-Dubai Emirates Lounges",
    "guest_policy": "Skywards Gold: 1 complimentary guest; Platinum: 1 adult and 2 children under 17; guests must travel on same Emirates/Qantas (EK-coded) flight",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Upper level, overlooking Gate E11",
    "max_stay": "4 hours (paid access)",
    "membership_required": false,
    "name": "Emirates Lounge",
    "source_name": "Emirates",
    "source_url": "https://www.emirates.com/us/english/experience/our-lounges/paid-lounge-access/",
    "terminal": "Terminal E"
  },
  {
    "access_methods": [
      "USO eligibility (active, Reserve, and National Guard military members and dependents)"
    ],
    "airport": "BOS",
    "airside": false,
    "amenities": [
      "Food and beverages",
      "Rest and relaxation area",
      "Children's play area",
      "Lounge",
      "Toiletries"
    ],
    "day_pass_price": null,
    "guest_policy": "Active military members and their families",
    "hourly_price": null,
    "hours": "Thu\u2013Mon 12:00 PM \u2013 6:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Lower level, past American Airlines Credit Union toward hallway to Terminal E, before security",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Lounge",
    "source_name": "Massport",
    "source_url": "https://www.massport.com/logan-airport/at-the-airport/passenger-services",
    "terminal": "Terminal C"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "LGA",
    "airside": true,
    "amenities": [
      "Gourmet kitchen",
      "Premium bar",
      "Two food buffets",
      "Hydration stations",
      "Sky Deck"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal C, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "LaGuardia Airport",
    "source_url": "https://www.laguardiaairport.com/dine-shop-relax/lounge-and-rest/detail?poiId=4001262&name=Delta%20Sky%20Club&structureName=Terminal%20C&returnTo=/dine-shop-relax/lounge-and-rest",
    "terminal": "Terminal C"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi/AAdvantage Executive card",
      "oneworld Emerald/Sapphire",
      "First/Business class (qualifying international)",
      "One-Day Pass"
    ],
    "airport": "LGA",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:30 AM \u2013 9:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Concourse A, near Gates 30 and 31",
    "max_stay": null,
    "membership_required": true,
    "name": "Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/lga-club.html",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "LGA",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal B, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club",
    "source_name": "LaGuardia Airport",
    "source_url": "https://www.laguardiaairport.com/dine-shop-relax/lounge-and-rest/detail?poiId=751&name=United%20Club&structureName=Terminal%20B&returnTo=/dine-shop-relax/lounge-and-rest",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Amex Platinum",
      "Business Platinum",
      "Centurion Card",
      "Delta SkyMiles Reserve Amex (Delta flight only)"
    ],
    "airport": "LGA",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "Guests must be on the same flight as the cardholder; $50 per adult guest, $30 per guest aged 2\u201317; up to 2 complimentary guests after $75,000 in eligible annual card spend; children under 2 free",
    "hourly_price": null,
    "hours": "Mon\u2013Fri 5:00 AM \u2013 10:00 PM; Sat 5:00 AM \u2013 9:00 PM; Sun 5:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Level 4, near entrance to eastern concourse pedestrian bridge",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "American Express",
    "source_url": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/LGA/The-Centurion-Lounge-Terminal-B-rALz196t39/",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Chase Sapphire Reserve",
      "Chase Sapphire Reserve for Business",
      "J.P. Morgan Reserve",
      "The Ritz-Carlton Credit Card"
    ],
    "airport": "LGA",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests free; additional guests $27; children under 2 free; entry within 3 hours of departure",
    "hourly_price": null,
    "hours": "Daily 4:30 AM \u2013 9:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Level 4, bridge before Gates 40\u201359",
    "max_stay": null,
    "membership_required": true,
    "name": "Chase Sapphire Lounge by The Club",
    "source_name": "Chase",
    "source_url": "https://www.chase.com/sapphire-cards/lounges",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Capital One Venture X / Venture X Business primary cardholders (complimentary)",
      "Capital One Venture / Venture Business / Spark Miles cardholders ($45 per visit)",
      "All other visitors ($90 per visit)"
    ],
    "airport": "LGA",
    "airside": true,
    "amenities": [
      "Chef-driven dining (Jos\u00e9 Andr\u00e9s Group)",
      "Espresso bar"
    ],
    "day_pass_price": "$90",
    "guest_policy": "Guests $45 (18+) / $25 (17 and under), children under 2 free; 1 complimentary guest per visit for Venture X primary cardholders spending $75,000+ per calendar year",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal B, post-security",
    "max_stay": null,
    "membership_required": false,
    "name": "Capital One Landing",
    "source_name": "Capital One",
    "source_url": "https://www.capitalone.com/credit-cards/disclosures/airport-lounge-terms/",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Priority Pass",
      "American Express Platinum (free)",
      "Delta SkyMiles Reserve on same-day Delta-marketed flight (free)",
      "Paid walk-up entry (open to all travelers)"
    ],
    "airport": "FLL",
    "airside": true,
    "amenities": [],
    "day_pass_price": "$55",
    "guest_policy": "Access available 3 hours prior to departure",
    "hourly_price": null,
    "hours": "Daily 5:30 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Level 2, after security, walkway to Gates E1\u2013E10",
    "max_stay": null,
    "membership_required": false,
    "name": "Escape Lounge",
    "source_name": "Escape Lounges",
    "source_url": "https://escapelounges.com/us/airport-lounges/fort-lauderdale/",
    "terminal": "Terminal 3"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "FLL",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal 2, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Broward County",
    "source_url": "https://webapps6.broward.org/newsrelease/View.aspx?intMessageId=12511",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "FLL",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Terminal 1, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club",
    "source_name": "Broward County",
    "source_url": "https://webapps6.broward.org/newsrelease/View.aspx?intMessageId=12511",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Club Pass (day pass)"
    ],
    "airport": "BWI",
    "airside": true,
    "amenities": [],
    "day_pass_price": "$50",
    "guest_policy": "Shared-use lounge open to all travelers regardless of fare or airline",
    "hourly_price": null,
    "hours": "Daily 4:15 AM \u2013 9:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Near Gate D10; accessible from Concourse E via connector",
    "max_stay": null,
    "membership_required": false,
    "name": "The Club BWI",
    "source_name": "The Club Airport Lounges",
    "source_url": "https://theclubairportlounges.com/lounges/bwi-the-club-concourse-d",
    "terminal": "Concourse D"
  },
  {
    "access_methods": [
      "First/Business class on same-day oneworld flight",
      "oneworld Emerald/Sapphire on same-day oneworld flight"
    ],
    "airport": "BWI",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "No public day pass or Priority Pass access verified",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "International Pier, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Chesapeake Club Lounge",
    "source_name": "BWI Airport",
    "source_url": "https://bwiairport.com/wp-content/uploads/wayfinding/maps/DeparturesLevelMap-A.pdf",
    "terminal": "Concourse E"
  },
  {
    "access_methods": [
      "Paid hourly booking (no membership required)",
      "Priority Pass (first hour covered)"
    ],
    "airport": "BWI",
    "airside": true,
    "amenities": [
      "Private suite with daybed",
      "Workstation",
      "Wi-Fi",
      "Smart TV",
      "Sound masking"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": "$40 per additional hour (Priority Pass)",
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Concourse C, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Minute Suites",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/baltimore-washington-international-thurgood-marshall/bwi5-minute-suites",
    "terminal": "Concourse C"
  },
  {
    "access_methods": [
      "USO eligibility (active, Reserve, and National Guard military members and dependents)"
    ],
    "airport": "BWI",
    "airside": false,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "Hours extended for AMC flights; call ahead to confirm",
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Lower level beside Baggage Claim 17 (Door 14), before security",
    "max_stay": null,
    "membership_required": false,
    "name": "USO International Gateway Lounge",
    "source_name": "USO Mid-Atlantic",
    "source_url": "https://midatlantic.uso.org/bwi",
    "terminal": "Main Terminal, International Pier"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "SLC",
    "airside": true,
    "amenities": [
      "Sky Deck",
      "Fireplace"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Concourse A, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (Concourse A)",
    "source_name": "Delta Air Lines",
    "source_url": "https://ko.delta.com/jp/ko/delta-sky-club/locations",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "SLC",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Centerpoint of Concourse B",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club (Concourse B)",
    "source_name": "Delta Air Lines",
    "source_url": "https://news.delta.com/delta-opens-second-largest-delta-sky-club-network-salt-lake-city-international-airport",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "Amex Platinum",
      "Business Platinum",
      "Centurion Card",
      "Delta SkyMiles Reserve Amex (Delta flight only)"
    ],
    "airport": "SLC",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "Guests must be on the same flight as the cardholder; $50 per adult guest, $30 per guest aged 2\u201317; up to 2 complimentary guests after $75,000 in eligible annual card spend; children under 2 free",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Adjacent to Gate B31",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "American Express",
    "source_url": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/SLC/The-Centurion-Lounge-Concourse-B-QwpjoOEs8k/",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "Paid hourly booking (no membership required)",
      "Priority Pass (first hour covered)"
    ],
    "airport": "SLC",
    "airside": true,
    "amenities": [
      "Private suite with daybed sofa",
      "Pillows and blankets",
      "Quiet private environment"
    ],
    "day_pass_price": null,
    "guest_policy": "Available to all ticketed passengers inside the terminal; overnight stays available",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Near Gate A33, inside security",
    "max_stay": null,
    "membership_required": false,
    "name": "Minute Suites",
    "source_name": "Minute Suites",
    "source_url": "https://minutesuites.com/locations/salt-lake-city-airport/concourse-a/",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "USO eligibility (active, Reserve, and National Guard military members and dependents)"
    ],
    "airport": "SLC",
    "airside": true,
    "amenities": [
      "Resting furniture",
      "Computers and Wi-Fi",
      "Complimentary snacks and beverages",
      "Luggage storage",
      "TV lounge",
      "Family games"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Behind security, Level 3 mezzanine near Gate A25, above Roosters Pub",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Lounge",
    "source_name": "USO Utah",
    "source_url": "https://utah.uso.org/slc-airport",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Priority Pass",
      "DragonPass",
      "American Express (eligible cards)",
      "Paid booking (all travelers with valid boarding pass)"
    ],
    "airport": "SAN",
    "airside": true,
    "amenities": [
      "Food and beverage service",
      "Full bar",
      "Large seating area"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Between Gates 23 and 33, after security",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Aspire Lounge",
    "source_name": "San Diego International Airport",
    "source_url": "https://www.san.org/relax-before-you-fly/",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Chase Sapphire Reserve",
      "Chase Sapphire Reserve for Business",
      "J.P. Morgan Reserve",
      "The Ritz-Carlton Credit Card"
    ],
    "airport": "SAN",
    "airside": true,
    "amenities": [
      "Private rest pods",
      "Digital meditations",
      "Facial treatments",
      "\u00c0 la carte dishes",
      "Coffee",
      "Wines"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 2 guests free; additional guests $27; children under 2 free; entry within 3 hours of departure",
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Between Gates 46 and 47",
    "max_stay": null,
    "membership_required": true,
    "name": "Chase Sapphire Lounge by The Club",
    "source_name": "Chase",
    "source_url": "https://www.chase.com/sapphire-cards/lounges/san",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "SAN",
    "airside": true,
    "amenities": [
      "Free Wi-Fi",
      "Cocktails",
      "Healthy food options"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Mezzanine level",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "San Diego International Airport",
    "source_url": "https://www.san.org/relax-before-you-fly/",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "SAN",
    "airside": true,
    "amenities": [
      "Complimentary snacks",
      "Beverages",
      "Wi-Fi",
      "Comfortable seating"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Mezzanine level",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club",
    "source_name": "San Diego International Airport",
    "source_url": "https://www.san.org/relax-before-you-fly/",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "USO eligibility (active, Reserve, and National Guard military members and dependents)"
    ],
    "airport": "SAN",
    "airside": false,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "Active-duty, Guard and Reserve service members and dependents in transit",
    "hourly_price": null,
    "hours": "Mon\u2013Fri 6:00 AM \u2013 10:00 PM; Sat\u2013Sun 8:00 AM \u2013 5:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Just outside Terminal 2, across Airport Terminal Road via sky bridge, before security",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Neil Ash Airport Center",
    "source_name": "San Diego International Airport",
    "source_url": "https://www.san.org/relax-before-you-fly/",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "TPA",
    "airside": true,
    "amenities": [
      "Complimentary snacks",
      "Drinks",
      "Wi-Fi",
      "Comfortable seating"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Airside E, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Tampa International Airport",
    "source_url": "https://www.tampaairport.com/news/tips-dealing-long-layovers-tpa",
    "terminal": "Airside E"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi/AAdvantage Executive card",
      "oneworld Emerald/Sapphire",
      "First/Business class (qualifying international)",
      "One-Day Pass"
    ],
    "airport": "TPA",
    "airside": true,
    "amenities": [
      "Snacks",
      "Drinks",
      "Wi-Fi",
      "Seating"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Airside F, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/pubcontent/en_US/fragments/admirals-club/locations.jsp",
    "terminal": "Airside F"
  },
  {
    "access_methods": [
      "Virgin Atlantic Upper Class",
      "Virgin Atlantic Flying Club Gold"
    ],
    "airport": "TPA",
    "airside": true,
    "amenities": [
      "Alcoholic drinks",
      "Business services",
      "Charging facilities",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": "Entry 3 hours before departure; Flying Club Gold may bring a guest on the same flight; opens around 4 hours before Virgin Atlantic departures",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Near Gate 78",
    "max_stay": null,
    "membership_required": true,
    "name": "International Club Lounge",
    "source_name": "Virgin Atlantic",
    "source_url": "https://www.virginatlantic.com/en-EU/experience/upper-class/clubhouse-airport-lounges",
    "terminal": "Airside F"
  },
  {
    "access_methods": [
      "USO eligibility (active, Reserve, and National Guard military members and dependents)"
    ],
    "airport": "TPA",
    "airside": false,
    "amenities": [
      "Complimentary food and beverages",
      "Television lounge",
      "Book and magazine library",
      "Computers with Internet access",
      "Children's activities",
      "Rest areas"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 8:00 AM \u2013 8:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Level 2 Ticketing Level, near British Airways ticket counter, before security",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Center",
    "source_name": "Tampa International Airport",
    "source_url": "https://www.tampaairport.com/guest-experience/uso-center",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Alaska Lounge membership",
      "Alaska Lounge+ membership",
      "Eligible First Class",
      "Eligible oneworld/partner premium cabin and status",
      "Single-entry pass"
    ],
    "airport": "PDX",
    "airside": true,
    "amenities": [
      "Fireplace",
      "Barista coffee",
      "West Coast cocktails",
      "Fresh locally inspired food",
      "Signature Loungers/private booths",
      "Power/workspaces",
      "Relaxation areas"
    ],
    "day_pass_price": "$70",
    "guest_policy": "Single-entry pass sold within 3 hours of departure when space available, valid only at purchase location, on eligible Alaska/oneworld/global partner flight",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "South Hall mezzanine",
    "max_stay": null,
    "membership_required": false,
    "name": "Alaska Lounge",
    "source_name": "Alaska Airlines",
    "source_url": "https://news.alaskaair.com/guest-experience/alaska-airlines-debuts-lounge-in-portland-for-premium-west-coast-travel/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "American Express Platinum (free)",
      "Delta SkyMiles Reserve on same-day Delta-marketed flight (free)",
      "Paid walk-up entry (open to all travelers)"
    ],
    "airport": "PDX",
    "airside": true,
    "amenities": [
      "Hot and cold buffet",
      "Bar",
      "Wi-Fi",
      "Work/social space"
    ],
    "day_pass_price": "$30",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:30 AM \u2013 12:00 AM",
    "last_verified_at": "2026-12-15",
    "location": "Between Gates D8 and D10",
    "max_stay": null,
    "membership_required": false,
    "name": "Escape Lounge",
    "source_name": "Escape Lounges",
    "source_url": "https://escapelounges.com/us/airport-lounges/portland/",
    "terminal": "Concourse D"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / SkyTeam premium cabin",
      "American Express Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus"
    ],
    "airport": "PDX",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Between Gates D5 and D7",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Delta Air Lines",
    "source_url": "https://ko.delta.com/jp/ko/delta-sky-club/locations",
    "terminal": "Concourse D"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (international itineraries)",
      "United Polaris/international Business class",
      "One-time pass"
    ],
    "airport": "PDX",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Concourse E, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "United Club",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/fly/travel/airport/lounge-access.html",
    "terminal": "Concourse E"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi/AAdvantage Executive card",
      "oneworld Emerald/Sapphire",
      "First/Business class (qualifying international)",
      "One-Day Pass"
    ],
    "airport": "STL",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:30 AM \u2013 7:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "C Gates, Concourse C",
    "max_stay": null,
    "membership_required": true,
    "name": "Admirals Club",
    "source_name": "St. Louis Lambert International Airport",
    "source_url": "https://www.flystl.com/newsroom/group/lounges/",
    "terminal": "Terminal 1, Concourse C"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Lufthansa Business Class (restricted window)"
    ],
    "airport": "STL",
    "airside": true,
    "amenities": [
      "Complimentary food",
      "Beverages",
      "High-speed Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Mon/Tue/Thu 7:00 AM \u2013 8:00 PM; Wed/Fri/Sun 7:00 AM \u2013 1:00 PM and 3:30 PM \u2013 8:00 PM (Lufthansa Business Class only 1:00 PM \u2013 3:00 PM); closed Saturday",
    "last_verified_at": "2026-12-15",
    "location": "Gate E31",
    "max_stay": null,
    "membership_required": false,
    "name": "Wingtips St Louis",
    "source_name": "St. Louis Lambert International Airport",
    "source_url": "https://www.flystl.com/destination/wingtips-st-louis-e31/",
    "terminal": "Terminal 2, Concourse E"
  },
  {
    "access_methods": [
      "USO eligibility (active, Reserve, and National Guard military members and dependents)"
    ],
    "airport": "STL",
    "airside": false,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "All services free; may close pending volunteer coverage",
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Lower level across from baggage carousel M6, before security",
    "max_stay": null,
    "membership_required": false,
    "name": "James S. McDonnell USO Lounge",
    "source_name": "USO Missouri",
    "source_url": "https://missouri.uso.org/stl-1",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire (qualifying itinerary)",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "AUS",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:15 AM \u2013 8:15 PM",
    "last_verified_at": "2026-12-15",
    "location": "Inside security, across from Gate 22",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/aus-club.html",
    "terminal": "Barbara Jordan Terminal"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / eligible premium cabin (same-day)",
      "Amex Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus (qualifying international itinerary)"
    ],
    "airport": "AUS",
    "airside": true,
    "amenities": [
      "Wi-Fi",
      "Food",
      "Bar"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Sun\u2013Fri 4:15 AM \u2013 10:00 PM; Sat 4:15 AM \u2013 8:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Near Gate 4",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Delta Air Lines",
    "source_url": "https://ko.delta.com/jp/ko/delta-sky-club/locations",
    "terminal": "Barbara Jordan Terminal"
  },
  {
    "access_methods": [
      "USO eligibility (U.S. service members and eligible families, military ID required)"
    ],
    "airport": "DAL",
    "airside": true,
    "amenities": [
      "Snacks",
      "Beverages",
      "Lounge chairs",
      "TV",
      "Wi-Fi",
      "Charging stations"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Past TSA, next to the Dallas Cowboys Club",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Lounge",
    "source_name": "USO Dallas/Fort Worth",
    "source_url": "https://dfw.uso.org/usolovefield",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "USO eligibility (U.S. service members and eligible families, military ID required)"
    ],
    "airport": "HOU",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 9:00 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Behind security on the main concourse, one level below Gate 44",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Center",
    "source_name": "USO Houston",
    "source_url": "https://houston.uso.org/houston-hobby",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Club Pass (day pass)"
    ],
    "airport": "MDW",
    "airside": true,
    "amenities": [],
    "day_pass_price": "$67",
    "guest_policy": "Children under 2 free",
    "hourly_price": null,
    "hours": "Sun\u2013Fri 4:00 AM \u2013 10:00 PM; Sat 4:00 AM \u2013 8:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Past security, opposite the food court, just before Concourse B (near Gate B1)",
    "max_stay": "3 hours (Club Pass); entry 2.5 hours before departure (Priority Pass/LoungeKey)",
    "membership_required": false,
    "name": "The Club MDW",
    "source_name": "The Club Airport Lounges",
    "source_url": "https://theclubairportlounges.com/lounges/mdw-the-club-central-market",
    "terminal": "Central Market"
  },
  {
    "access_methods": [
      "USO eligibility (U.S. service members and eligible families, military ID required)"
    ],
    "airport": "MDW",
    "airside": true,
    "amenities": [
      "Snacks and meals",
      "Internet access",
      "Charging"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 8:00 AM \u2013 8:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Post-security, Concourse C",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Midway Center",
    "source_name": "Chicago Department of Aviation",
    "source_url": "https://www.chicago.gov/city/en/depts/doa/provdrs/dbata/news/2026/September/932026.html",
    "terminal": "Concourse C"
  },
  {
    "access_methods": [
      "Flagship First/Business on qualifying same-day flight",
      "Qualifying oneworld Emerald/Sapphire on qualifying itinerary",
      "Flagship Single Visit Pass"
    ],
    "airport": "PHL",
    "airside": true,
    "amenities": [
      "Hot food",
      "Bar",
      "Wi-Fi"
    ],
    "day_pass_price": "$150",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 8:00 AM \u2013 9:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Mezzanine level between Gates A15 and A16",
    "max_stay": null,
    "membership_required": false,
    "name": "American Airlines Flagship Lounge",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travel-info/clubs/flagship-lounge.html",
    "terminal": "Terminal A-West"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire (qualifying itinerary)",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "PHL",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 9:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Mezzanine level between Gates A15 and A16",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club (Terminal A-West)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/phl-club.html",
    "terminal": "Terminal A-West"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire (qualifying itinerary)",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "PHL",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:30 AM \u2013 9:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Third floor between Terminals B and C",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club (Terminal B/C)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/phl-club.html",
    "terminal": "Terminal B/C Connector"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire (qualifying itinerary)",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "PHL",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 6:30 AM \u2013 9:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Level 2 above the food court",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club (Terminal F)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/phl-club.html",
    "terminal": "Terminal F"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / eligible premium cabin (same-day)",
      "Amex Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus (qualifying international itinerary)"
    ],
    "airport": "PHL",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:30 AM \u2013 7:15 PM",
    "last_verified_at": "2026-12-15",
    "location": "Terminal D/E Connector",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Philadelphia International Airport",
    "source_url": "https://www.phl.org/at-phl/services-and-amenities/lounges-and-concierge-services",
    "terminal": "Terminal D/E Connector"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (eligible itinerary)",
      "Eligible premium cabin",
      "One-time pass"
    ],
    "airport": "PHL",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi"
    ],
    "day_pass_price": "$59",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 7:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Terminal C/D Connector",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club",
    "source_name": "Philadelphia International Airport",
    "source_url": "https://www.phl.org/at-phl/services-and-amenities/lounges-and-concierge-services",
    "terminal": "Terminal C/D Connector"
  },
  {
    "access_methods": [
      "Chase Sapphire Reserve",
      "Chase Sapphire Reserve for Business",
      "J.P. Morgan Reserve",
      "The Ritz-Carlton Credit Card"
    ],
    "airport": "PHL",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Terminal D/E Connector, after security",
    "max_stay": null,
    "membership_required": true,
    "name": "Chase Sapphire Lounge by The Club",
    "source_name": "Chase",
    "source_url": "https://www.chase.com/sapphire-cards/lounges",
    "terminal": "Terminal D/E Connector"
  },
  {
    "access_methods": [
      "Priority Pass (1-hour suite per visit)",
      "Paid hourly rental"
    ],
    "airport": "PHL",
    "airside": true,
    "amenities": [
      "Private suite with daybed sofa",
      "Workstation",
      "Wi-Fi",
      "Smart TV"
    ],
    "day_pass_price": null,
    "guest_policy": "Up to 3 guests in same suite at no extra charge (Priority Pass)",
    "hourly_price": null,
    "hours": "24 hours",
    "last_verified_at": "2026-12-15",
    "location": "Terminal A/B Link, after security",
    "max_stay": "1 hour (Priority Pass visit); additional hours $40/hour",
    "membership_required": false,
    "name": "Minute Suites",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/philadelphia-international/phl9-minute-suites",
    "terminal": "Terminal A/B Link"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire (qualifying itinerary)",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "CLT",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Concourse B, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club (Concourse B)",
    "source_name": "CLT Airport",
    "source_url": "https://www.cltairport.com/news/stories/item/more-lounges-elevated-comfort/",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire (qualifying itinerary)",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "CLT",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Concourse D / C-D connector area, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club (Concourse C/D)",
    "source_name": "CLT Airport",
    "source_url": "https://www.cltairport.com/news/stories/item/more-lounges-elevated-comfort/",
    "terminal": "Concourse C/D"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire (qualifying itinerary)",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "CLT",
    "airside": true,
    "amenities": [
      "Grab-and-go food and beverages"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 6:15 AM \u2013 9:15 PM",
    "last_verified_at": "2026-12-15",
    "location": "Concourse A next to Gate A1 (grab-and-go concept)",
    "max_stay": null,
    "membership_required": false,
    "name": "Provisions by Admirals Club",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travel-info/clubs/provisions-lounge.html",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Amex Platinum",
      "Amex Business Platinum",
      "Amex Centurion",
      "Delta SkyMiles Reserve (same-day Delta flight)"
    ],
    "airport": "CLT",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:30 AM \u2013 10:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Mezzanine level, between Concourses D and E",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "American Express",
    "source_url": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/CLT/The-Centurion-Lounge-Main-Terminal-Concourse-D-E-cp2FkCMVBa/",
    "terminal": "Main Terminal, Concourse D/E"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / eligible premium cabin (same-day)",
      "Amex Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus (qualifying international itinerary)"
    ],
    "airport": "CLT",
    "airside": true,
    "amenities": [
      "Buffet",
      "Beverage stations"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Mezzanine level of Concourse A expansion",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "CLT Airport",
    "source_url": "https://www.cltairport.com/news/stories/item/delta-sky-club-arrives-at-clt/",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Club Pass (day pass)"
    ],
    "airport": "CLT",
    "airside": true,
    "amenities": [
      "Private shower available for $20"
    ],
    "day_pass_price": "$60",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 9:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Concourse A, left side of corridor before Gates A21 and A22",
    "max_stay": "Entry up to 3 hours before departure",
    "membership_required": false,
    "name": "The Club CLT",
    "source_name": "The Club Airport Lounges",
    "source_url": "https://theclubairportlounges.com/lounges/clt-the-club-main-terminal",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Priority Pass (1-hour suite per visit)",
      "Paid hourly rental"
    ],
    "airport": "CLT",
    "airside": true,
    "amenities": [
      "Private suite",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "24 hours",
    "last_verified_at": "2026-12-15",
    "location": "Atrium",
    "max_stay": "1 hour (Priority Pass visit)",
    "membership_required": false,
    "name": "Minute Suites (Atrium)",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/charlotte-douglas-international",
    "terminal": "Atrium"
  },
  {
    "access_methods": [
      "Priority Pass (1-hour suite per visit)",
      "Paid hourly rental"
    ],
    "airport": "CLT",
    "airside": true,
    "amenities": [
      "Private suite",
      "Wi-Fi"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "24 hours",
    "last_verified_at": "2026-12-15",
    "location": "Concourse D",
    "max_stay": "1 hour (Priority Pass visit)",
    "membership_required": false,
    "name": "Minute Suites (Concourse D)",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/charlotte-douglas-international",
    "terminal": "Concourse D"
  },
  {
    "access_methods": [
      "USO eligibility (U.S. service members and eligible families, military ID required)"
    ],
    "airport": "CLT",
    "airside": true,
    "amenities": [
      "Lounge seating",
      "Family room",
      "Snack bar",
      "Computer stations",
      "Gaming systems",
      "Internet"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 8:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Upper level of the Atrium",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Center",
    "source_name": "CLT Airport",
    "source_url": "https://www.cltairport.com/airport-info/services-and-amenities/uso-lounge/",
    "terminal": "Atrium"
  },
  {
    "access_methods": [
      "Capital One Venture X (primary cardholder)",
      "Capital One Venture X Business (primary cardholder)",
      "Paid entry"
    ],
    "airport": "IAD",
    "airside": true,
    "amenities": [],
    "day_pass_price": "$90",
    "guest_policy": "Guests $45 (18+) / $25 (17 and under) for Venture X cardholders; children under 2 free",
    "hourly_price": null,
    "hours": "Daily 5:30 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Just beyond TSA PreCheck between East and West security checkpoints, Ticketing Level",
    "max_stay": "Entry up to 3 hours before departure",
    "membership_required": false,
    "name": "Capital One Lounge",
    "source_name": "Capital One",
    "source_url": "https://www.capitalone.com/learn-grow/more-than-money/capital-one-lounges-arriving-in-airports/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Air France/KLM/SkyTeam premium cabin",
      "SkyTeam Elite Plus",
      "Partner airlines (Emirates, KLM, Korean Air, Icelandair)"
    ],
    "airport": "IAD",
    "airside": true,
    "amenities": [
      "Alcoholic drinks",
      "Air conditioning"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 2 free",
    "hourly_price": null,
    "hours": "Daily 7:30 AM \u2013 9:00 PM (Priority Pass access not permitted 3:00 PM \u2013 8:00 PM)",
    "last_verified_at": "2026-12-15",
    "location": "Next to Gate A19 (Priority Pass lists opposite Gate A22)",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Air France - KLM Lounge",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/washington-dulles-international/iad6-air-france-klm-lounge",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Chase Sapphire Reserve",
      "J.P. Morgan Reserve",
      "The Ritz-Carlton Credit Card",
      "Etihad premium cabin / Etihad Guest status"
    ],
    "airport": "IAD",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Adjacent to Gate A14",
    "max_stay": null,
    "membership_required": true,
    "name": "The Etihad Lounge in Collaboration with Chase",
    "source_name": "Washington Dulles International Airport",
    "source_url": "https://www.flydulles.com/travel-information/services-amenities/airport-lounges",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Virgin Atlantic Upper Class / eligible premium cabin",
      "Flying Club Gold / SkyTeam Elite Plus",
      "Priority Pass (restricted hours)"
    ],
    "airport": "IAD",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Next to Gate A32",
    "max_stay": null,
    "membership_required": true,
    "name": "Virgin Atlantic Clubhouse",
    "source_name": "Washington Dulles International Airport",
    "source_url": "https://www.flydulles.com/travel-information/services-amenities/airport-lounges",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "British Airways Club / eligible premium cabin",
      "oneworld Emerald/Sapphire (qualifying itinerary)",
      "Aer Lingus eligible passengers"
    ],
    "airport": "IAD",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Across from B-Gates AeroTrain station, via elevator from concourse level",
    "max_stay": null,
    "membership_required": true,
    "name": "British Airways Lounge",
    "source_name": "Washington Dulles International Airport",
    "source_url": "https://www.flydulles.com/travel-information/services-amenities/airport-lounges",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Turkish Airlines / Star Alliance premium cabin",
      "Star Alliance Gold",
      "Partner airlines (walk-ins accepted per airport)"
    ],
    "airport": "IAD",
    "airside": true,
    "amenities": [
      "Alcoholic drinks",
      "Air conditioning",
      "Flight information"
    ],
    "day_pass_price": null,
    "guest_policy": "Children under 2 free",
    "hourly_price": null,
    "hours": "Daily 7:15 AM \u2013 9:30 PM",
    "last_verified_at": "2026-12-15",
    "location": "Next to Gate B43",
    "max_stay": "3 hours",
    "membership_required": false,
    "name": "Turkish Airlines Lounge Washington",
    "source_name": "Priority Pass",
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/washington-dulles-international/iad11-turkish-airlines-lounge-washington",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (eligible itinerary)",
      "Eligible premium cabin",
      "One-time pass"
    ],
    "airport": "IAD",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi"
    ],
    "day_pass_price": "$59",
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Next to Gate C7",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club (Gate C7)",
    "source_name": "Washington Dulles International Airport",
    "source_url": "https://www.flydulles.com/travel-information/services-amenities/airport-lounges",
    "terminal": "Concourse C"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (eligible itinerary)",
      "Eligible premium cabin",
      "One-time pass"
    ],
    "airport": "IAD",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi"
    ],
    "day_pass_price": "$59",
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Next to Gate C17",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club (Gate C17)",
    "source_name": "Washington Dulles International Airport",
    "source_url": "https://www.flydulles.com/travel-information/services-amenities/airport-lounges",
    "terminal": "Concourse C"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (eligible itinerary)",
      "Eligible premium cabin",
      "One-time pass"
    ],
    "airport": "IAD",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi"
    ],
    "day_pass_price": "$59",
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Next to Gate D8",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club (Gate D8)",
    "source_name": "Washington Dulles International Airport",
    "source_url": "https://www.flydulles.com/travel-information/services-amenities/airport-lounges",
    "terminal": "Concourse D"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (eligible itinerary)",
      "Eligible premium cabin",
      "One-time pass"
    ],
    "airport": "IAD",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi"
    ],
    "day_pass_price": "$59",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 5:30 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Across from Gates E14 and E16",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club (Concourse E)",
    "source_name": "United Airlines",
    "source_url": "https://www.united.com/en/us/newsroom/announcements/cision-125494",
    "terminal": "Concourse E"
  },
  {
    "access_methods": [
      "United Polaris business class (long-haul international, same day)",
      "Star Alliance long-haul international business/first class"
    ],
    "airport": "IAD",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": "No day passes; United Club membership does not grant access",
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Near Gate C18",
    "max_stay": null,
    "membership_required": false,
    "name": "United Polaris Lounge",
    "source_name": "Washington Dulles International Airport",
    "source_url": "https://www.flydulles.com/travel-information/services-amenities/airport-lounges",
    "terminal": "Concourse C"
  },
  {
    "access_methods": [
      "USO eligibility (U.S. service members and eligible families, military ID required)"
    ],
    "airport": "IAD",
    "airside": false,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Main Terminal, Arrivals level (baggage claim)",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Lounge",
    "source_name": "USO Mid-Atlantic",
    "source_url": "https://metro.uso.org/dulles",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire (qualifying itinerary)",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "DCA",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Sun\u2013Fri 4:45 AM \u2013 10:15 PM; Sat 4:45 AM \u2013 9:15 PM",
    "last_verified_at": "2026-12-15",
    "location": "Mezzanine level, near Gate C24",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club (Concourse C)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/dca-club.html",
    "terminal": "Terminal 2, Concourse C"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "Citi / AAdvantage Executive card",
      "oneworld Emerald/Sapphire (qualifying itinerary)",
      "Qualifying First/Business class",
      "One-Day Pass"
    ],
    "airport": "DCA",
    "airside": true,
    "amenities": [
      "Complimentary food and drinks",
      "Full service bar",
      "Wi-Fi"
    ],
    "day_pass_price": "$79",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Sun\u2013Fri 4:15 AM \u2013 10:15 PM; Sat 4:15 AM \u2013 8:45 PM",
    "last_verified_at": "2026-12-15",
    "location": "Mezzanine level, near Gate E46",
    "max_stay": null,
    "membership_required": false,
    "name": "Admirals Club (Concourse E)",
    "source_name": "American Airlines",
    "source_url": "https://www.aa.com/web/i18n/travelInformation/airportAmenities/dca-club.html",
    "terminal": "Terminal 2, Concourse E"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / eligible premium cabin (same-day)",
      "Amex Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus (qualifying international itinerary)"
    ],
    "airport": "DCA",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Near Gates B10\u2013B22",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Reagan National Airport",
    "source_url": "https://www.flyreagan.com/travel-information/services-amenities/airport-lounges",
    "terminal": "Terminal 2, Concourse B"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (eligible itinerary)",
      "Eligible premium cabin",
      "One-time pass"
    ],
    "airport": "DCA",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi"
    ],
    "day_pass_price": "$59",
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Near Gates B10\u2013B22, across from Gate B11",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club",
    "source_name": "Reagan National Airport",
    "source_url": "https://www.flyreagan.com/travel-information/services-amenities/airport-lounges",
    "terminal": "Terminal 2, Concourse B"
  },
  {
    "access_methods": [
      "Amex Platinum",
      "Amex Business Platinum",
      "Amex Centurion",
      "Delta SkyMiles Reserve (same-day Delta flight)"
    ],
    "airport": "DCA",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Level 2, opposite information desk after South Security Checkpoint (near Gates B15\u2013B22)",
    "max_stay": null,
    "membership_required": true,
    "name": "The Centurion Lounge",
    "source_name": "American Express",
    "source_url": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/DCA/The-Centurion-Lounge-Terminal-2-DtCiyA4Yr2/",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Capital One Venture X (primary cardholder)",
      "Capital One Venture X Business (primary cardholder)",
      "Paid entry"
    ],
    "airport": "DCA",
    "airside": true,
    "amenities": [],
    "day_pass_price": "$90",
    "guest_policy": "Guests $45 (18+) / $25 (17 and under) for Venture X cardholders",
    "hourly_price": null,
    "hours": "Daily 6:00 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "National Hall near Concourse D",
    "max_stay": "Entry up to 3 hours before departure",
    "membership_required": false,
    "name": "Capital One Landing",
    "source_name": "Reagan National Airport",
    "source_url": "https://www.flyreagan.com/store/capital-one-landing",
    "terminal": "Terminal 2, National Hall"
  },
  {
    "access_methods": [
      "USO eligibility (U.S. service members and eligible families, military ID required)"
    ],
    "airport": "DCA",
    "airside": false,
    "amenities": [
      "Lounge"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Mon\u2013Fri 6:00 AM \u2013 6:00 PM; Sat\u2013Sun 8:00 AM \u2013 4:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Concourse level, Terminal 1 (former Terminal A), before security",
    "max_stay": null,
    "membership_required": false,
    "name": "USO Lounge",
    "source_name": "USO Mid-Atlantic",
    "source_url": "https://midatlantic.uso.org/reagan",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Club Pass (day pass)"
    ],
    "airport": "SJC",
    "airside": true,
    "amenities": [],
    "day_pass_price": "$60",
    "guest_policy": "Children under 2 free (Priority Pass)",
    "hourly_price": null,
    "hours": "Daily 5:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Terminal A, 3rd level, across from Gate A15",
    "max_stay": "Entry up to 3 hours before departure",
    "membership_required": false,
    "name": "The Club SJC A15",
    "source_name": "The Club Airport Lounges",
    "source_url": "https://theclubairportlounges.com/lounges/sjc-the-club-terminal-a15",
    "terminal": "Terminal A"
  },
  {
    "access_methods": [
      "Priority Pass",
      "American Express Platinum (free)",
      "Delta SkyMiles Reserve on same-day Delta-marketed flight (free)",
      "Paid walk-up entry (open to all travelers)"
    ],
    "airport": "OAK",
    "airside": true,
    "amenities": [
      "Hot and cold food",
      "Soft and alcoholic beverages",
      "Wi-Fi",
      "Charging ports",
      "Print, scan and copy services"
    ],
    "day_pass_price": "$30",
    "guest_policy": "Children under 3 free",
    "hourly_price": null,
    "hours": "Mon, Tue, Sat, Sun 4:00 AM \u2013 8:00 PM; Wed, Thu, Fri 4:00 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Terminal 1, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Escape Lounge",
    "source_name": "Escape Lounges",
    "source_url": "https://escapelounges.com/us/airport-lounges/oakland/",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Priority Pass",
      "American Express Platinum (free)",
      "Delta SkyMiles Reserve on same-day Delta-marketed flight (free)",
      "Paid walk-up entry (open to all travelers)"
    ],
    "airport": "SMF",
    "airside": true,
    "amenities": [],
    "day_pass_price": "$60",
    "guest_policy": "Children under 3 free",
    "hourly_price": null,
    "hours": "Mon\u2013Wed, Sat, Sun 4:00 AM \u2013 8:00 PM; Thu, Fri 4:00 AM \u2013 10:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Terminal A, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Escape Lounge \u2013 Terminal A",
    "source_name": "Escape Lounges",
    "source_url": "https://escapelounges.com/us/airport-lounges/sacramento/terminal-a/",
    "terminal": "Terminal A"
  },
  {
    "access_methods": [
      "Priority Pass",
      "American Express Platinum (free)",
      "Delta SkyMiles Reserve on same-day Delta-marketed flight (free)",
      "Paid walk-up entry (open to all travelers)"
    ],
    "airport": "SMF",
    "airside": true,
    "amenities": [],
    "day_pass_price": "$60",
    "guest_policy": "Children under 3 free",
    "hourly_price": null,
    "hours": "Mon, Tue, Sat, Sun 4:00 AM \u2013 8:00 PM; Wed, Thu, Fri 4:00 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Terminal B, after security",
    "max_stay": null,
    "membership_required": false,
    "name": "Escape Lounge \u2013 Terminal B",
    "source_name": "Escape Lounges",
    "source_url": "https://escapelounges.com/us/airport-lounges/sacramento/",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Club Pass (day pass)"
    ],
    "airport": "MSY",
    "airside": true,
    "amenities": [],
    "day_pass_price": "$65.85",
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 4:00 AM \u2013 9:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Concourse A, third floor (elevator on right, Concourse B opposite)",
    "max_stay": "Entry up to 3 hours before departure (Club Pass); 2.5 hours (Priority Pass/LoungeKey)",
    "membership_required": false,
    "name": "The Club MSY",
    "source_name": "The Club Airport Lounges",
    "source_url": "https://theclubairportlounges.com/airports/msy-new-orleans",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "Delta One / eligible premium cabin (same-day)",
      "Amex Platinum (same-day Delta flight)",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "SkyTeam Elite Plus (qualifying international itinerary)"
    ],
    "airport": "MSY",
    "airside": true,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Adjacent to entrance to Concourse C",
    "max_stay": null,
    "membership_required": true,
    "name": "Delta Sky Club",
    "source_name": "Louis Armstrong New Orleans International Airport",
    "source_url": "https://flymsy.com/amenities/",
    "terminal": "Concourse C"
  },
  {
    "access_methods": [
      "United Club membership",
      "United Club Card",
      "Star Alliance Gold (eligible itinerary)",
      "Eligible premium cabin",
      "One-time pass"
    ],
    "airport": "MSY",
    "airside": true,
    "amenities": [
      "Free snacks",
      "Free drinks",
      "Free high-speed Wi-Fi"
    ],
    "day_pass_price": "$59",
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": "Concourse C at Gate C5 (airport listing)",
    "max_stay": null,
    "membership_required": false,
    "name": "United Club",
    "source_name": "Louis Armstrong New Orleans International Airport",
    "source_url": "https://flymsy.com/amenities/",
    "terminal": "Concourse C"
  },
  {
    "access_methods": [
      "Active military with valid military ID and dependents"
    ],
    "airport": "MSY",
    "airside": false,
    "amenities": [
      "Free snacks and drinks",
      "Comfortable seating",
      "Charging stations",
      "Luggage storage"
    ],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Sun\u2013Thu 8:00 AM \u2013 8:00 PM; Fri\u2013Sat 8:00 AM \u2013 4:00 PM",
    "last_verified_at": "2026-12-15",
    "location": "Pre-security on Level 3 Ticketing, across from Alaska Airlines Ticket Counter",
    "max_stay": null,
    "membership_required": false,
    "name": "Military Lounge",
    "source_name": "Louis Armstrong New Orleans International Airport",
    "source_url": "https://flymsy.com/amenities/",
    "terminal": "Main Terminal, Level 3"
  },
  // expansion Dec 15, 2026
  {
    "access_methods": [
      "Alaska Lounge membership",
      "Eligible Alaska/Hawaiian First Class",
      "oneworld Sapphire/Emerald on eligible itineraries",
      "Day pass subject to space"
    ],
    "airport": "ANC",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Alaska Lounge",
    "source_name": null,
    "source_url": "https://news.alaskaair.com/guest-experience/alaska-airlines-transforms-anchorage-lounge/",
    "terminal": "South Terminal, Concourse C near Gate C1"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "ANC",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Daily 8:00 AM-12:00 AM",
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Atwood Military Lounge",
    "source_name": null,
    "source_url": "https://alaska.asymca.org/airport-courtesy-lounges/",
    "terminal": "South Terminal, Level 1 behind the main escalators"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "ALB",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Capt. John J. McKenna IV Military Courtesy Room",
    "source_name": null,
    "source_url": "https://www.sleepinginairports.net/guides/albany-airport-guide.htm",
    "terminal": "Main Terminal, Level 3 near Observation Deck (landside)"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Paid entry"
    ],
    "airport": "BUF",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "The Club BUF",
    "source_name": null,
    "source_url": "https://www.chase.com/personal/credit-cards/education/basics/priority-pass-buffalo-what-to-know",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "BUF",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "WNY Freedom Lounge",
    "source_name": null,
    "source_url": "https://loungenerd.com/news/military-and-uso-airport-lounges-guide",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Paid entry"
    ],
    "airport": "CHS",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "04:10-20:30 daily",
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "The Club CHS",
    "source_name": null,
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/charleston-international-afb/chs-the-club-chs",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "American Express Platinum",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "Paid entry"
    ],
    "airport": "CVG",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Escape Lounges",
    "source_name": null,
    "source_url": "https://www.pointsvista.com/lounges/cvg/",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Paid entry"
    ],
    "airport": "CVG",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "The Club CVG",
    "source_name": null,
    "source_url": "https://www.lutuverse.com/en/lounges/cvg-lounge-guide/",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "SkyTeam premium cabin or Elite Plus",
      "American Express Platinum (same-day Delta flight)"
    ],
    "airport": "CVG",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Delta Sky Club",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/cincinnati",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "CVG",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Lounge",
    "source_name": null,
    "source_url": "https://airportloungelist.com/lounge-access-finder/military",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Paid entry"
    ],
    "airport": "CLE",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "04:00-20:30 daily",
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "The Club CLE",
    "source_name": null,
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/cleveland-hopkins-international/cle5-the-club-cle",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "United Club membership",
      "Star Alliance Gold or premium cabin",
      "Paid entry"
    ],
    "airport": "CLE",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "United Club",
    "source_name": null,
    "source_url": "https://layoverindex.com/cle/lounges/",
    "terminal": "Concourse C"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "CLE",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Bob Hope USO Lounge",
    "source_name": null,
    "source_url": "https://discoverairports.com/lounges/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "American Express Platinum",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "Paid entry"
    ],
    "airport": "CMH",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "05:00-20:00 daily",
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Escape Lounge",
    "source_name": null,
    "source_url": "https://escapelounges.com/us/airport-lounges/columbus/",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "CMH",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "09:00-18:00 daily",
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Jake Brewer USO Lounge",
    "source_name": null,
    "source_url": "https://www.honestairport.com/airports/cmh/lounge/uso-columbus",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Paid entry"
    ],
    "airport": "GRR",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "The Club GRR",
    "source_name": null,
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/gerald-r-ford-international",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "GRR",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "SpartanNash Military Welcome Center",
    "source_name": null,
    "source_url": "https://loungenerd.com/news/military-and-uso-airport-lounges-guide",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Hawaiian Airlines premium cabin or Pualani status"
    ],
    "airport": "HNL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Mon-Fri 05:00-22:00, Sat-Sun 06:00-22:00",
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Hawaiian Airlines Premier Club",
    "source_name": null,
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/honolulu-international/hnl7-premier-club",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Hawaiian or Alaska premium cabin or status",
      "Paid entry"
    ],
    "airport": "HNL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "06:30-22:00 daily",
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Hawaiian Airlines Plumeria Lounge",
    "source_name": null,
    "source_url": "https://layoverindex.com/hnl/lounges/",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Priority Pass",
      "DragonPass"
    ],
    "airport": "HNL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "07:30-18:00 daily",
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "IASS Hawaii Lounge",
    "source_name": null,
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/honolulu-international/hnl5-i-a-s-s-hawaii-lounge",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "SkyTeam premium cabin or Elite Plus",
      "American Express Platinum (same-day Delta flight)"
    ],
    "airport": "HNL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Delta Sky Club",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/honolulu",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "United Club membership",
      "Star Alliance Gold or premium cabin",
      "Paid entry"
    ],
    "airport": "HNL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "United Club",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/honolulu",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Admirals Club membership",
      "oneworld premium cabin or status",
      "Paid entry"
    ],
    "airport": "HNL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Admirals Club / Sakura Lounge",
    "source_name": null,
    "source_url": "https://terminalfox.com/hnl/lounges/",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "JAL or oneworld premium cabin or status"
    ],
    "airport": "HNL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Sakura Lounge Hale",
    "source_name": null,
    "source_url": "https://terminalfox.com/hnl/lounges/",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "ANA or Star Alliance premium cabin or status"
    ],
    "airport": "HNL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "ANA Lounge",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/honolulu",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Qantas or oneworld premium cabin or status"
    ],
    "airport": "HNL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Qantas International Business Lounge",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/honolulu",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Korean Air or SkyTeam premium cabin or status"
    ],
    "airport": "HNL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Korean Air Lounge",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/honolulu",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "SkyTeam premium cabin or Elite Plus",
      "American Express Platinum (same-day Delta flight)"
    ],
    "airport": "IND",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Delta Sky Club",
    "source_name": null,
    "source_url": "https://layoverindex.com/ind/lounges/",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "IND",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Indiana Center",
    "source_name": null,
    "source_url": "https://layoverindex.com/ind/lounges/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "SkyTeam premium cabin or Elite Plus",
      "American Express Platinum (same-day Delta flight)"
    ],
    "airport": "JAX",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Delta Sky Club",
    "source_name": null,
    "source_url": "https://kritdeals.com/jax-airport-lounges",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "JAX",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Military Lounge",
    "source_name": null,
    "source_url": "https://jaxairport.com/lounges/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "SkyTeam premium cabin or Elite Plus",
      "American Express Platinum (same-day Delta flight)"
    ],
    "airport": "MEM",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Delta Sky Club",
    "source_name": null,
    "source_url": "https://www.honestairport.com/airports/mem/lounge/delta-sky-club",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "MEM",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Military Lounge",
    "source_name": null,
    "source_url": "https://www.airportsdata.net/airport-MEM-services/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Delta Sky Club membership",
      "SkyTeam premium cabin or Elite Plus",
      "American Express Platinum (same-day Delta flight)"
    ],
    "airport": "MKE",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Delta Sky Club",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/milwaukee-mitchell",
    "terminal": "Concourse D"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "MKE",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Mon-Tue 08:00-20:00, Wed-Sun 08:00-18:00",
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Center",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/milwaukee-mitchell",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "OKC",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": "Mon-Fri 10:00-18:00, Sat-Sun 13:00-17:00",
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "YMCA Military Welcome Center",
    "source_name": null,
    "source_url": "https://www.honestairport.com/airports/okc",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "DragonPass",
      "Amex Platinum",
      "Day Pass"
    ],
    "airport": "ONT",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Aspire Lounge",
    "source_name": null,
    "source_url": "https://support.flyontario.com/hc/en-us/articles/16414499688987-Do-you-have-lounges-and-are-they-open-to-all-travelers",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Priority Pass",
      "DragonPass",
      "Amex Platinum",
      "Day Pass"
    ],
    "airport": "ONT",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Aspire Lounge",
    "source_name": null,
    "source_url": "https://support.flyontario.com/hc/en-us/articles/16414499688987-Do-you-have-lounges-and-are-they-open-to-all-travelers",
    "terminal": "Terminal 4"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "ONT",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Bob Hope USO Center",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/ontario",
    "terminal": "Terminal 1"
  },
  {
    "access_methods": [
      "Amex Platinum",
      "Delta SkyMiles Reserve",
      "DragonPass",
      "Day Pass"
    ],
    "airport": "PBI",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Escape Lounges - The Centurion Studio Partner",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/west-palm-beach-palm-beach",
    "terminal": "Main Terminal, Concourse B"
  },
  {
    "access_methods": [
      "Delta Sky Club Membership",
      "Airline Status / Premium Cabin",
      "Amex Platinum",
      "Delta SkyMiles Reserve"
    ],
    "airport": "PBI",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Delta Sky Club",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/west-palm-beach-palm-beach",
    "terminal": "Main Terminal, Concourse C"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Day Pass"
    ],
    "airport": "PIT",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "The Club",
    "source_name": null,
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/pittsburgh-international",
    "terminal": "Concourse C"
  },
  {
    "access_methods": [
      "Admirals Club Membership",
      "Airline Status / Premium Cabin",
      "Day Pass"
    ],
    "airport": "PIT",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "American Airlines Admirals Club",
    "source_name": null,
    "source_url": "https://layoverindex.com/pit/",
    "terminal": "Airside Terminal"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "PIT",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Lounge",
    "source_name": null,
    "source_url": "https://www.kayak.com/Pittsburgh-Pittsburgh-Airport.PIT.ap.html",
    "terminal": "Concourse C"
  },
  {
    "access_methods": [
      "Admirals Club Membership",
      "Airline Status / Premium Cabin",
      "Day Pass"
    ],
    "airport": "RDU",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "American Airlines Admirals Club",
    "source_name": null,
    "source_url": "https://www.rdu.com/services-and-amenities/airline-clubs",
    "terminal": "Terminal 2, Concourse C"
  },
  {
    "access_methods": [
      "Delta Sky Club Membership",
      "Airline Status / Premium Cabin",
      "Amex Platinum",
      "Delta SkyMiles Reserve"
    ],
    "airport": "RDU",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Delta Sky Club",
    "source_name": null,
    "source_url": "https://www.rdu.com/services-and-amenities/airline-clubs",
    "terminal": "Terminal 2, Concourse C"
  },
  {
    "access_methods": [
      "United Club Membership",
      "Airline Status / Premium Cabin",
      "Day Pass"
    ],
    "airport": "RDU",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "United Club",
    "source_name": null,
    "source_url": "https://www.rdu.com/services-and-amenities/airline-clubs",
    "terminal": "Terminal 2, Concourse D"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "RDU",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Center",
    "source_name": null,
    "source_url": "https://www.rdu.com/services-and-amenities/uso-rdu",
    "terminal": "Terminal 2"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "RIC",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Center",
    "source_name": null,
    "source_url": "https://www.airportsdata.net/airport-RIC-faqs/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Amex Platinum",
      "Delta SkyMiles Reserve",
      "DragonPass",
      "Day Pass"
    ],
    "airport": "RNO",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Escape Lounges - The Centurion Studio Partner",
    "source_name": null,
    "source_url": "https://www.renoairport.com/at-the-airport/dine/",
    "terminal": "Main Terminal, between Concourses B and C"
  },
  {
    "access_methods": [
      "United Club Membership",
      "Airline Status / Premium Cabin",
      "Day Pass"
    ],
    "airport": "SAT",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "United Club",
    "source_name": null,
    "source_url": "https://upgradedpoints.com/travel/airports/san-antonio-international-sat-airport/",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "SAT",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Lounge",
    "source_name": null,
    "source_url": "https://upgradedpoints.com/travel/airports/san-antonio-international-sat-airport/",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Passport Club Membership",
      "Amex Platinum",
      "Chase Sapphire Reserve",
      "Airline Club Membership",
      "Day Pass"
    ],
    "airport": "SAV",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Passport Club",
    "source_name": null,
    "source_url": "https://savannahairport.com/airport/passport-club/",
    "terminal": "Main Terminal, between Gates 10 and 12"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "SAV",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Savannah Salutes Military Welcome Center",
    "source_name": null,
    "source_url": "https://www.savannahsalutes.org/",
    "terminal": "Main Terminal, Level 2"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "SDF",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Louisville Metro Lounge",
    "source_name": null,
    "source_url": "https://www.honestairport.com/airports/sdf/lounge/uso-louisville-metro-lounge",
    "terminal": "Jerry E. Abramson Terminal"
  },
  {
    "access_methods": [
      "Admirals Club Membership",
      "Airline Status / Premium Cabin",
      "Day Pass"
    ],
    "airport": "SNA",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "American Airlines Admirals Club",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/orange-county-john-wayne-airport-sna",
    "terminal": "Terminal A"
  },
  {
    "access_methods": [
      "United Club Membership",
      "Airline Status / Premium Cabin",
      "Day Pass"
    ],
    "airport": "SNA",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "United Club",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/orange-county-john-wayne-airport-sna",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "SNA",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Center",
    "source_name": null,
    "source_url": "https://www.loungedeal.com/airport-lounges/orange-county-john-wayne-airport-sna",
    "terminal": "Terminal B"
  },
  {
    "access_methods": [
      "Priority Pass",
      "DragonPass",
      "Amex Platinum",
      "Delta SkyMiles Reserve",
      "Day Pass"
    ],
    "airport": "TUL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Escape Lounges - The Centurion Studio Partner",
    "source_name": null,
    "source_url": "https://flytulsa.com/news/tulsa-international-airport-prepares-for-thanksgiving-travel-rush/",
    "terminal": "Main Terminal, Concourse B"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "TUL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Corporal Jared M. Shoemaker Military and Veteran's Resource Lounge",
    "source_name": null,
    "source_url": "https://www.sleepinginairports.net/guides/tulsa-airport-guide.htm",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "TUS",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Military Lounge",
    "source_name": null,
    "source_url": "https://www.honestairport.com/airports/tus",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "DragonPass",
      "Amex Platinum",
      "Delta SkyMiles Reserve",
      "Day Pass"
    ],
    "airport": "BDL",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Escape Lounges - The Centurion Studio Partner",
    "source_name": null,
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/bradley-international/bdl-escape-lounges",
    "terminal": "Terminal A"
  },
  {
    "access_methods": [
      "Priority Pass",
      "LoungeKey",
      "Day pass"
    ],
    "airport": "COS",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "The Lounge Colorado Springs",
    "source_name": null,
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/colorado-springs",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "ECP",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Military Welcome Center",
    "source_name": null,
    "source_url": "https://pcbeach.org/airport/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "GEG",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Lounge",
    "source_name": null,
    "source_url": "https://discoverairports.com/airports/united-states/washington/spokane-geg/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "American Express Platinum",
      "Day pass"
    ],
    "airport": "GSP",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Escape Lounges",
    "source_name": null,
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/greenville-spartanburg-international/gsp3-escape-lounges",
    "terminal": "Concourse B"
  },
  {
    "access_methods": [
      "Airline premium cabin / status"
    ],
    "airport": "KOA",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Hawaiian Airlines Premier Club",
    "source_name": null,
    "source_url": "https://itsworththefee.com/hawaii-airport-lounges-by-card/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Airline premium cabin / status"
    ],
    "airport": "LIH",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Hawaiian Airlines Premier Club",
    "source_name": null,
    "source_url": "https://www.honestairport.com/airports/lih",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Registered frequent flyers"
    ],
    "airport": "MDT",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Susquehanna Club",
    "source_name": null,
    "source_url": "https://www.flyhia.com/services-amenities/flyer-rewards-susquehanna-club/",
    "terminal": "Concourse A"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "MDT",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Lounge",
    "source_name": null,
    "source_url": "https://discoverairports.com/airports/united-states/pennsylvania/harrisburg-mdt/amenities/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Airline premium cabin / status"
    ],
    "airport": "OGG",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Premier Club",
    "source_name": null,
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/kahului/ogg-premier-club",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "Airline premium cabin / status"
    ],
    "airport": "OGG",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Hawaiian Airlines South Premier Club (Gate 15)",
    "source_name": null,
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/kahului/ogg-premier-club",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "ORF",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Welcome Center",
    "source_name": null,
    "source_url": "https://www.flyorf.com/services/military-government/",
    "terminal": "Arrivals Terminal"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "PNS",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Center",
    "source_name": null,
    "source_url": "https://www.sleepinginairports.net/lounge/pensacola-airport/uso-lounge-pns.htm",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "PSP",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Bob Hope USO",
    "source_name": null,
    "source_url": "https://flypsp.com/military/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "American Express Platinum",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "Paid entry"
    ],
    "airport": "SYR",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Escape Lounge",
    "source_name": null,
    "source_url": "https://escapelounges.com/us/airport-lounges/syracuse/",
    "terminal": "Main Terminal, between security and Concourse A near Gate 1"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "VPS",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Freedom Lounge",
    "source_name": null,
    "source_url": "https://flyvps.com/dining-shops-more/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Priority Pass",
      "American Express Platinum",
      "Delta SkyMiles Reserve (same-day Delta flight)",
      "Paid entry"
    ],
    "airport": "XNA",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "Escape Lounges",
    "source_name": null,
    "source_url": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/northwest-arkansas-regional/xna2-escape-lounges",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Military"
    ],
    "airport": "CAE",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "USO Lounge",
    "source_name": null,
    "source_url": "https://www.airportsdata.net/airport-CAE-services/",
    "terminal": "Main Terminal"
  },
  {
    "access_methods": [
      "Airline club members",
      "Paid entry"
    ],
    "airport": "LEX",
    "airside": null,
    "amenities": [],
    "day_pass_price": null,
    "guest_policy": null,
    "hourly_price": null,
    "hours": null,
    "last_verified_at": "2026-12-15",
    "location": null,
    "max_stay": null,
    "membership_required": null,
    "name": "The Club at Blue Grass",
    "source_name": null,
    "source_url": "https://www.bluegrassairport.com/business-services/",
    "terminal": "Concourse B, Third Level"
  }
];
