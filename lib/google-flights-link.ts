/**
 * Parse a pasted Google Flights link without fetching anything.
 *
 * Google has never documented these URLs. The field numbers below come from
 * open-source reverse engineering, and the tests check them against real
 * links copied out of Google Flights:
 *
 * - fast-flights (AWeirdDev/flights), whose flights.proto maps leg = 3,
 *   date = 3.2, origin = 3.13, destination = 3.14, passengers = 8,
 *   cabin = 9, trip type = 19.
 *   https://github.com/AWeirdDev/flights
 * - harrisiva/travel-agent, which re-verified every one of those fields
 *   against live Google responses on 2026-09-08 by changing one field at a
 *   time and watching the fare move. It also found the booking token holds
 *   a session id, flight numbers, price x 100, and a currency.
 *   https://github.com/harrisiva/travel-agent/blob/HEAD/google-flights/NOTES.md
 * - KasperBuilds/google-flights-proto-mcp, which independently maps
 *   leg field 4 to the selected physical flights on a booking link.
 *   https://glama.ai/mcp/servers/KasperBuilds/google-flights-proto-mcp
 *
 * The parser skips fields it doesn't know instead of failing on them, so a
 * new filter in Google's UI shouldn't break a paste. It still can't promise
 * anything: Google can renumber this message whenever it likes.
 *
 * What isn't in a search link: the price. A search URL holds the question,
 * not the answer. Only a booking link's `tfu` token carries a price, and
 * that number is whatever Google showed when the link was made.
 */

export type Cabin = "economy" | "premium-economy" | "business" | "first";

export interface PassengerCounts {
  adults: number;
  children: number;
  infantsInSeat: number;
  infantsOnLap: number;
  total: number;
}

export interface SelectedFlight {
  origin: string;
  destination: string;
  /** YYYY-MM-DD, when the link carries one. */
  date: string | null;
  airline: string | null;
  flightNumber: string | null;
}

export interface ReadLeg {
  origin: string | null;
  destination: string | null;
  date: string | null;
  /** Every airport code the link allowed at this end, primary first. */
  originOptions: string[];
  destinationOptions: string[];
  /** Physical flights, present only on booking links. */
  selectedFlights: SelectedFlight[];
}

export interface LinkPrice {
  /** Major units, e.g. 193.4 for $193.40. */
  amount: number;
  currency: string;
  /** Flight numbers the booking token was minted for, e.g. ["DL713"]. */
  flightNumbers: string[];
}

export type ParsedFlightLink =
  | {
      ok: true;
      origin: string;
      destination: string;
      departDate: string;
      returnDate: string | null;
      tripType: "one-way" | "round-trip";
      cabin: Cabin | null;
      passengers: PassengerCounts | null;
      /**
       * Booking links only, and it's a snapshot from when the link was
       * created. Search links never contain a price.
       */
      price: LinkPrice | null;
      /** Display currency from `curr=`, when present. */
      currency: string | null;
      source: "tfs" | "booking" | "flt" | "query";
      legs: ReadLeg[];
      /** Plain-language caveats worth showing next to a prefilled form. */
      warnings: string[];
    }
  | {
      ok: false;
      reason:
        | "not-google-flights"
        | "short-link"
        | "unreadable"
        | "multi-city"
        | "no-dates";
      message: string;
      /** Whatever could be read before giving up, for a helpful error. */
      legs?: ReadLeg[];
    };

type Failure = Extract<ParsedFlightLink, { ok: false }>;

const CABINS: Record<number, Cabin> = {
  1: "economy",
  2: "premium-economy",
  3: "business",
  4: "first",
};

const IATA = /^[A-Z]{3}$/;

/* ------------------------------------------------------------------ */
/* Base64 + protobuf wire format                                       */
/* ------------------------------------------------------------------ */

const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/** Accepts base64url and standard base64, padded or not. */
function decodeBase64(input: string): Uint8Array | null {
  const clean = input.replace(/-/g, "+").replace(/_/g, "/").replace(/=+$/, "");
  if (!clean || clean.length % 4 === 1 || /[^A-Za-z0-9+/]/.test(clean)) return null;
  const out: number[] = [];
  let buffer = 0;
  let bits = 0;
  for (const ch of clean) {
    const value = B64.indexOf(ch);
    if (value < 0) return null;
    buffer = (buffer << 6) | value;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out.push((buffer >> bits) & 0xff);
    }
  }
  return Uint8Array.from(out);
}

interface WireField {
  field: number;
  wire: number;
  /** Wire type 0. Values past 2^53 lose precision; we only skip those. */
  varint?: number;
  /** Wire type 2. */
  bytes?: Uint8Array;
}

class WireError extends Error {}

function readVarint(bytes: Uint8Array, start: number): { value: number; next: number } {
  let value = 0;
  let shift = 0;
  let i = start;
  while (i < bytes.length && shift < 70) {
    const byte = bytes[i++];
    value += (byte & 0x7f) * 2 ** shift;
    if (byte < 0x80) return { value, next: i };
    shift += 7;
  }
  throw new WireError("truncated varint");
}

/** Read one message. Unknown fields come back too; callers ignore them. */
function readMessage(bytes: Uint8Array): WireField[] {
  const fields: WireField[] = [];
  let i = 0;
  while (i < bytes.length) {
    const key = readVarint(bytes, i);
    i = key.next;
    const field = Math.floor(key.value / 8);
    const wire = key.value % 8;
    if (field === 0) throw new WireError("field number 0");
    if (wire === 0) {
      const v = readVarint(bytes, i);
      i = v.next;
      fields.push({ field, wire, varint: v.value });
    } else if (wire === 2) {
      const len = readVarint(bytes, i);
      i = len.next;
      if (len.value > bytes.length - i) throw new WireError("length past end");
      fields.push({ field, wire, bytes: bytes.subarray(i, i + len.value) });
      i += len.value;
    } else if (wire === 1 || wire === 5) {
      const width = wire === 1 ? 8 : 4;
      if (width > bytes.length - i) throw new WireError("fixed field past end");
      i += width;
      fields.push({ field, wire });
    } else {
      // Groups (3/4) and the reserved types don't appear in these links.
      throw new WireError(`wire type ${wire}`);
    }
  }
  return fields;
}

function asText(bytes: Uint8Array | undefined): string | null {
  if (!bytes) return null;
  let text = "";
  for (const byte of bytes) {
    if (byte < 0x20 || byte > 0x7e) return null;
    text += String.fromCharCode(byte);
  }
  return text;
}

function fieldsNamed(fields: WireField[], n: number): WireField[] {
  return fields.filter((f) => f.field === n);
}

/* ------------------------------------------------------------------ */
/* Shared validation                                                   */
/* ------------------------------------------------------------------ */

function isRealDate(text: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!m) return false;
  const [year, month, day] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (year < 2000 || year > 2100 || month < 1 || month > 12 || day < 1) return false;
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day <= days[month - 1];
}

function fail(reason: Failure["reason"], message: string, legs?: ReadLeg[]): Failure {
  return legs?.length ? { ok: false, reason, message, legs } : { ok: false, reason, message };
}

interface TripExtras {
  cabin: Cabin | null;
  passengers: PassengerCounts | null;
  price: LinkPrice | null;
  currency: string | null;
  source: "tfs" | "booking" | "flt" | "query";
  warnings: string[];
  /** Google's own trip-type field: 1 round trip, 2 one-way, 3 multi-city. */
  declaredTripType?: number | null;
}

/**
 * Turn read legs into a trip, or explain why they aren't one.
 * The legs decide the shape; Google's trip-type field only adds a warning
 * when it disagrees, because a round-trip search with no return picked yet
 * still arrives as a single leg.
 */
function assemble(legs: ReadLeg[], extras: TripExtras): ParsedFlightLink {
  const warnings = [...extras.warnings];
  if (!legs.length) {
    return fail("unreadable", "That Google Flights link doesn't contain a search. Copy the address after you've picked airports and dates.");
  }
  if (legs.some((leg) => !leg.date)) {
    return fail("no-dates", "That link has airports but no travel dates. Pick dates on Google Flights, then copy the link again.", legs);
  }
  const cityOnly = legs.find((leg) => !leg.origin || !leg.destination);
  if (cityOnly) {
    return fail(
      "unreadable",
      "That link names a whole city rather than a specific airport, and Google doesn't put the airport code in the address. Choose a specific airport on Google Flights, or enter the trip here instead.",
      legs,
    );
  }
  if (legs.length > 2 || extras.declaredTripType === 3) {
    return fail("multi-city", `That link is a multi-city trip with ${legs.length} flights. TripSignal watches one-way and round trips, so paste a link for one part of the trip at a time.`, legs);
  }

  const [out, back] = legs;
  let origin = out.origin as string;
  let destination = out.destination as string;

  if (back) {
    // A search can allow several airports at each end. Prefer the pair
    // that makes the second flight an actual return.
    const sharedOrigin = out.originOptions.find((c) => back.destinationOptions.includes(c));
    const sharedDestination = out.destinationOptions.find((c) => back.originOptions.includes(c));
    if (!sharedOrigin || !sharedDestination) {
      return fail(
        "multi-city",
        `The second flight in that link goes ${back.origin} to ${back.destination}, so it doesn't return to where the first one started. TripSignal watches one-way and round trips; paste a link for one part at a time.`,
        legs,
      );
    }
    origin = sharedOrigin;
    destination = sharedDestination;
    if ((back.date as string) < (out.date as string)) {
      return fail("unreadable", "The return date in that link is before the departure date, so the link looks damaged. Copy it again from Google Flights.", legs);
    }
  } else if (extras.declaredTripType === 1) {
    warnings.push("Google had this set up as a round trip, but the link only carries the outbound flight. Add a return date if you want one watched.");
  }

  const alternatives = new Set<string>();
  for (const leg of legs) {
    for (const code of [...leg.originOptions, ...leg.destinationOptions]) {
      if (code !== origin && code !== destination) alternatives.add(code);
    }
  }
  if (alternatives.size) {
    warnings.push(`The link also allowed ${[...alternatives].join(", ")}. This watch uses ${origin} to ${destination}; change the airports if that's not what you meant.`);
  }
  if (origin === destination) {
    return fail("unreadable", "That link flies out of and back into the same airport, so there's no trip in it to watch.", legs);
  }

  return {
    ok: true,
    origin,
    destination,
    departDate: out.date as string,
    returnDate: back ? (back.date as string) : null,
    tripType: back ? "round-trip" : "one-way",
    cabin: extras.cabin,
    passengers: extras.passengers,
    price: extras.price,
    currency: extras.currency,
    source: extras.source,
    legs,
    warnings,
  };
}

function countPassengers(kinds: number[]): PassengerCounts | null {
  if (!kinds.length) return null;
  const counts = { adults: 0, children: 0, infantsInSeat: 0, infantsOnLap: 0, total: 0 };
  for (const kind of kinds) {
    if (kind === 1) counts.adults++;
    else if (kind === 2) counts.children++;
    else if (kind === 3) counts.infantsInSeat++;
    else if (kind === 4) counts.infantsOnLap++;
    else continue;
    counts.total++;
  }
  return counts.total && counts.total <= 20 ? counts : null;
}

/* ------------------------------------------------------------------ */
/* tfs (search and booking links)                                      */
/* ------------------------------------------------------------------ */

/**
 * One endpoint: {1: kind, 2: code}. Kind 1 is an IATA code, metro codes
 * like NYC included. Kinds 2 and 3 carry Knowledge Graph ids such as
 * "/m/02_286" for a whole city, which we can't turn into an airport
 * without a lookup table Google doesn't publish.
 */
function readEndpointCodes(legFields: WireField[], field: number): string[] {
  const codes: string[] = [];
  for (const entry of fieldsNamed(legFields, field)) {
    if (!entry.bytes) continue;
    let inner: WireField[];
    try {
      inner = readMessage(entry.bytes);
    } catch {
      continue;
    }
    const kind = fieldsNamed(inner, 1)[0]?.varint;
    const code = asText(fieldsNamed(inner, 2)[0]?.bytes);
    if (code && IATA.test(code) && (kind === undefined || kind === 1) && !codes.includes(code)) {
      codes.push(code);
    }
  }
  return codes;
}

/** Leg field 4: the physical flights someone picked, on booking links. */
function readSelectedFlights(legFields: WireField[]): SelectedFlight[] {
  const flights: SelectedFlight[] = [];
  for (const entry of fieldsNamed(legFields, 4)) {
    if (!entry.bytes) continue;
    let inner: WireField[];
    try {
      inner = readMessage(entry.bytes);
    } catch {
      continue;
    }
    const text = (n: number) => asText(fieldsNamed(inner, n)[0]?.bytes);
    const origin = text(1);
    const destination = text(3);
    if (!origin || !destination || !IATA.test(origin) || !IATA.test(destination)) continue;
    const date = text(2);
    flights.push({
      origin,
      destination,
      date: date && isRealDate(date) ? date : null,
      airline: text(5),
      flightNumber: text(6),
    });
  }
  return flights;
}

function readTfsLeg(bytes: Uint8Array): { leg: ReadLeg; filtered: boolean } {
  const fields = readMessage(bytes);
  const rawDate = asText(fieldsNamed(fields, 2)[0]?.bytes);
  const selected = readSelectedFlights(fields);
  let originOptions = readEndpointCodes(fields, 13);
  let destinationOptions = readEndpointCodes(fields, 14);

  // On a booking link the search endpoints are often city ids, while the
  // picked flights name real airports. Those are the better answer.
  if (selected.length) {
    originOptions = [selected[0].origin, ...originOptions.filter((c) => c !== selected[0].origin)];
    const last = selected[selected.length - 1].destination;
    destinationOptions = [last, ...destinationOptions.filter((c) => c !== last)];
  }

  // Stops, airlines, time windows and a duration cap live in 5-12.
  // We don't carry them into a watch, but the user should hear that.
  const filtered = fields.some((f) => f.field >= 5 && f.field <= 12);
  return { filtered, leg: {
    origin: originOptions[0] ?? null,
    destination: destinationOptions[0] ?? null,
    // A malformed date is worse than a missing one: Google itself silently
    // rewrites "12/11/2026" into a different day, so we refuse it.
    date: rawDate && isRealDate(rawDate) ? rawDate : rawDate ? "invalid" : null,
    originOptions,
    destinationOptions,
    selectedFlights: selected,
  } };
}

/**
 * The booking token. `tfu` wraps a base64 string that holds a session id,
 * the flight numbers, and {1: amount, 2: decimal places, 3: currency}.
 * On ordinary search pages `tfu` is UI state instead (short tokens like
 * EgYIABABGAA), so anything that doesn't match this shape returns null
 * rather than a made-up price.
 */
function readBookingPrice(tfu: string | null): LinkPrice | null {
  if (!tfu) return null;
  try {
    const outer = decodeBase64(tfu);
    if (!outer) return null;
    const innerText = asText(fieldsNamed(readMessage(outer), 1)[0]?.bytes);
    if (!innerText) return null;
    const innerBytes = decodeBase64(innerText);
    if (!innerBytes) return null;
    const inner = readMessage(innerBytes);
    const priceBytes = fieldsNamed(inner, 3)[0]?.bytes;
    if (!priceBytes) return null;
    const price = readMessage(priceBytes);
    const minor = fieldsNamed(price, 1)[0]?.varint;
    const places = fieldsNamed(price, 2)[0]?.varint ?? 2;
    const currency = asText(fieldsNamed(price, 3)[0]?.bytes);
    if (!minor || minor <= 0 || places > 3 || !currency || !/^[A-Z]{3}$/.test(currency)) return null;
    const amount = minor / 10 ** places;
    if (amount < 1 || amount > 1_000_000) return null;
    const flights = asText(fieldsNamed(inner, 2)[0]?.bytes);
    return {
      amount,
      currency,
      flightNumbers: flights ? flights.split("|").filter((f) => /^[A-Z0-9]{2,3}\d{1,4}$/.test(f)) : [],
    };
  } catch {
    return null;
  }
}

function parseTfs(url: URL, tfs: string): ParsedFlightLink {
  const bytes = decodeBase64(tfs);
  if (!bytes) {
    return fail("unreadable", "That link looks cut off. Copy the whole address from Google Flights and paste it again.");
  }
  let fields: WireField[];
  try {
    fields = readMessage(bytes);
  } catch {
    return fail("unreadable", "That link looks cut off or damaged. Copy the whole address from Google Flights and paste it again.");
  }

  const legs: ReadLeg[] = [];
  let filtered = false;
  for (const entry of fieldsNamed(fields, 3)) {
    if (!entry.bytes) continue;
    try {
      const read = readTfsLeg(entry.bytes);
      legs.push(read.leg);
      filtered ||= read.filtered;
    } catch {
      return fail("unreadable", "That link looks cut off or damaged. Copy the whole address from Google Flights and paste it again.");
    }
  }
  if (legs.some((leg) => leg.date === "invalid")) {
    return fail("unreadable", "A date in that link isn't a real calendar date, so the link looks damaged. Copy it again from Google Flights.", legs.map((l) => ({ ...l, date: l.date === "invalid" ? null : l.date })));
  }

  // Passengers arrive one varint per traveler. Some encoders pack them
  // into a single length-delimited field, so read both.
  const kinds: number[] = [];
  for (const entry of fieldsNamed(fields, 8)) {
    if (entry.wire === 0 && entry.varint !== undefined) kinds.push(entry.varint);
    else if (entry.bytes) {
      let i = 0;
      try {
        while (i < entry.bytes.length) {
          const v = readVarint(entry.bytes, i);
          kinds.push(v.value);
          i = v.next;
        }
      } catch {
        /* a bad passenger list shouldn't sink the route */
      }
    }
  }

  const cabinCode = fieldsNamed(fields, 9)[0]?.varint;
  const booking = /\/booking\b/.test(url.pathname) || legs.some((l) => l.selectedFlights.length);
  const price = readBookingPrice(url.searchParams.get("tfu"));
  const warnings: string[] = [];
  if (booking) {
    warnings.push("That's a booking-page link, so it names the exact flights that were picked. A watch follows the route and dates, not those specific flights.");
  }
  if (price) {
    warnings.push(`The link was made when Google showed ${price.currency} ${price.amount.toFixed(2)}. That price is a snapshot, not a current fare.`);
  }
  // Field 12 is a max-price filter the user set, not a fare. Say so,
  // because dropping it silently changes what they'd expect to see.
  if (filtered) {
    warnings.push("The link had filters on it, such as stops, airlines or departure times. A watch follows the route and dates, so those filters don't come with it.");
  }
  if (fieldsNamed(fields, 12).some((f) => f.varint)) {
    warnings.push("The link had a maximum-price filter on it. That filter isn't a fare, so set your own target price here.");
  }

  return assemble(legs, {
    cabin: cabinCode ? (CABINS[cabinCode] ?? null) : null,
    passengers: countPassengers(kinds),
    price,
    currency: currencyOf(url),
    source: booking ? "booking" : "tfs",
    warnings,
    declaredTripType: fieldsNamed(fields, 19)[0]?.varint ?? null,
  });
}

function currencyOf(url: URL): string | null {
  const curr = url.searchParams.get("curr")?.toUpperCase();
  return curr && /^[A-Z]{3}$/.test(curr) ? curr : null;
}

/* ------------------------------------------------------------------ */
/* Legacy #flt= links                                                  */
/* ------------------------------------------------------------------ */

/**
 * The pre-2021 shape, still floating around in old emails and in links
 * other sites generate:
 *   #flt=ORD.MCO.2021-07-16*MCO.ORD.2021-07-19;c:USD;e:1;px:2,2,0,0;sd:1;t:f
 * `e` is the cabin and `px` counts adults, children, infants in seat,
 * infants on lap. `sd:1` shows up on round trips too, so it doesn't mean
 * one-way and we ignore it.
 */
function parseFlt(url: URL, flt: string): ParsedFlightLink {
  const [routePart, ...optionParts] = flt.split(";");
  const options = new Map<string, string>();
  for (const part of optionParts) {
    const [key, ...rest] = part.split(":");
    if (key && rest.length) options.set(key.trim(), rest.join(":").trim());
  }

  const legs: ReadLeg[] = [];
  for (const segment of routePart.split("*").filter(Boolean)) {
    // A few generators join a round trip with dots instead of a star.
    const pieces = segment.split(".");
    const groups: string[][] = [];
    for (let i = 0; i + 2 < pieces.length + 1 && i + 2 <= pieces.length - 1; i += 3) {
      groups.push(pieces.slice(i, i + 3));
    }
    for (const [origin, destination, date] of groups) {
      if (!IATA.test(origin ?? "") || !IATA.test(destination ?? "")) {
        return fail("unreadable", "That old-style Google Flights link doesn't name airport codes we can read. Open it, then copy the new address Google gives you.");
      }
      legs.push({
        origin,
        destination,
        date: date && isRealDate(date) ? date : null,
        originOptions: [origin],
        destinationOptions: [destination],
        selectedFlights: [],
      });
    }
  }

  let passengers: PassengerCounts | null = null;
  const px = options.get("px")?.split(",").map(Number);
  if (px?.length && px.every((n) => Number.isInteger(n) && n >= 0 && n <= 20)) {
    const [adults = 0, children = 0, infantsInSeat = 0, infantsOnLap = 0] = px;
    const total = adults + children + infantsInSeat + infantsOnLap;
    if (total) passengers = { adults, children, infantsInSeat, infantsOnLap, total };
  }
  const curr = options.get("c")?.toUpperCase();
  return assemble(legs, {
    cabin: CABINS[Number(options.get("e"))] ?? null,
    passengers,
    price: null,
    currency: curr && /^[A-Z]{3}$/.test(curr) ? curr : currencyOf(url),
    source: "flt",
    warnings: ["That's an old-style Google Flights link. The route and dates read cleanly, but check them before you save."],
  });
}

/* ------------------------------------------------------------------ */
/* Plain ?q= links                                                     */
/* ------------------------------------------------------------------ */

const MONTHS: Record<string, number> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12,
};

/** Three-letter words that look like airport codes in a typed query. */
const NOT_AIRPORTS = new Set([
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT",
  "NOV", "DEC", "USD", "EUR", "GBP", "CAD", "AUD", "THE", "AND", "FOR",
  "ONE", "TWO", "WAY", "NON", "AIR", "FLY",
]);

function datesIn(text: string): string[] {
  const found: { at: number; date: string }[] = [];
  const add = (at: number, y: number, m: number, d: number) => {
    const date = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    if (isRealDate(date)) found.push({ at, date });
  };
  for (const m of text.matchAll(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/g)) {
    add(m.index, Number(m[1]), Number(m[2]), Number(m[3]));
  }
  const monthName = "(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";
  for (const m of text.matchAll(new RegExp(`\\b${monthName}\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b`, "gi"))) {
    add(m.index, Number(m[3]), MONTHS[m[1].slice(0, 3).toLowerCase()], Number(m[2]));
  }
  for (const m of text.matchAll(new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+${monthName}\\.?,?\\s+(\\d{4})\\b`, "gi"))) {
    add(m.index, Number(m[3]), MONTHS[m[2].slice(0, 3).toLowerCase()], Number(m[1]));
  }
  return found.sort((a, b) => a.at - b.at).map((f) => f.date);
}

/**
 * `?q=Flights to SFO from HNL on 2023-12-13 through 2023-12-17`
 *
 * This is a sentence Google parses, not a structure, so we only accept it
 * when the sentence spells out airport codes. "Flights to Tokyo" needs a
 * city table and a guess about which Tokyo airport someone meant, and a
 * wrong guess here watches the wrong trip for months.
 */
function parseQuery(url: URL, q: string): ParsedFlightLink {
  const codeAfter = (word: string) => {
    const m = new RegExp(`\\b${word}\\s+([A-Z]{3})\\b`, "i").exec(q);
    // Codes only, in capitals: "to Las Vegas" and "to New York" would
    // otherwise become LAS and NEW, and one of those is a real airport.
    const code = m?.[1];
    return code && IATA.test(code) && !NOT_AIRPORTS.has(code) ? code : null;
  };
  let origin = codeAfter("from");
  let destination = codeAfter("to");
  if (!origin || !destination) {
    const codes = [...q.matchAll(/\b([A-Z]{3})\b/g)]
      .map((m) => m[1])
      .filter((c) => !NOT_AIRPORTS.has(c));
    const unique = [...new Set(codes)];
    origin = origin ?? unique.find((c) => c !== destination) ?? null;
    destination = destination ?? unique.find((c) => c !== origin) ?? null;
  }
  if (!origin || !destination || origin === destination) {
    return fail("unreadable", "That link is a typed search like \"flights to Tokyo\" rather than a picked route, so it doesn't name airport codes. Open it, choose airports and dates, then copy the new address.");
  }

  const dates = datesIn(q);
  if (!dates.length) {
    return fail(
      "no-dates",
      `That link says ${origin} to ${destination} but doesn't carry dates. Add dates on Google Flights, or enter them here.`,
      [{ origin, destination, date: null, originOptions: [origin], destinationOptions: [destination], selectedFlights: [] }],
    );
  }
  const lower = q.toLowerCase();
  const cabin: Cabin | null = /premium econom/.test(lower)
    ? "premium-economy"
    : /\bbusiness\b/.test(lower)
      ? "business"
      : /\bfirst class\b/.test(lower)
        ? "first"
        : /\beconom/.test(lower)
          ? "economy"
          : null;
  const count = (re: RegExp) => Number(re.exec(lower)?.[1] ?? 0);
  const adults = count(/(\d+)\s*(?:adults?|seats?|passengers?|people|travelers?|travellers?)\b/);
  const children = count(/(\d+)\s*(?:children|child|kids?)\b/);
  const passengers = adults || children
    ? { adults: adults || 1, children, infantsInSeat: 0, infantsOnLap: 0, total: (adults || 1) + children }
    : null;

  const legs: ReadLeg[] = [
    { origin, destination, date: dates[0], originOptions: [origin], destinationOptions: [destination], selectedFlights: [] },
  ];
  if (dates[1] && dates[1] !== dates[0]) {
    legs.push({ origin: destination, destination: origin, date: dates[1], originOptions: [destination], destinationOptions: [origin], selectedFlights: [] });
  }
  return assemble(legs, {
    cabin,
    passengers,
    price: null,
    currency: currencyOf(url),
    source: "query",
    warnings: ["That link was a typed search rather than a picked route, so check the airports and dates before you save."],
  });
}

/* ------------------------------------------------------------------ */
/* Entry point                                                         */
/* ------------------------------------------------------------------ */

const SHORT_HOSTS = new Set([
  "g.co", "goo.gl", "maps.app.goo.gl", "share.google", "bit.ly", "tinyurl.com", "t.co",
]);

/** Pull the first link out of whatever someone pasted, sentence included. */
function extractUrl(input: string): URL | null {
  const text = input.trim();
  const match = /https?:\/\/[^\s<>"']+/i.exec(text);
  const candidate = (match ? match[0] : text).replace(/[)\].,;]+$/, "");
  for (const attempt of [candidate, `https://${candidate}`]) {
    try {
      const url = new URL(attempt);
      if (url.hostname.includes(".")) return url;
    } catch {
      /* try the next shape */
    }
  }
  return null;
}

function isGoogleHost(host: string): boolean {
  return /(^|\.)google\.[a-z]{2,3}(\.[a-z]{2})?$/.test(host) || host === "flights.google.com";
}

export function parseGoogleFlightsLink(input: string): ParsedFlightLink {
  if (!input?.trim()) {
    return fail("unreadable", "Paste a Google Flights link first.");
  }
  let url = extractUrl(input);
  if (!url) {
    return fail("not-google-flights", "That doesn't look like a link. Copy the address from Google Flights and paste the whole thing.");
  }

  // Consent and redirect wrappers carry the real link in a parameter.
  for (let hop = 0; hop < 2; hop++) {
    const wrapped = url.searchParams.get("continue") ?? (url.pathname === "/url" ? url.searchParams.get("q") : null);
    if (!wrapped || !isGoogleHost(url.hostname)) break;
    const inner = extractUrl(wrapped);
    if (!inner) break;
    url = inner;
  }

  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  if (SHORT_HOSTS.has(host)) {
    return fail("short-link", "That's a shortened link, and the trip isn't in the address itself. Open it, wait for Google Flights to load, then copy the long address from the address bar.");
  }
  if (!isGoogleHost(url.hostname.toLowerCase())) {
    return fail("not-google-flights", "That link isn't from Google Flights. TripSignal can read links copied from google.com/travel/flights.");
  }
  const path = url.pathname.replace(/\/+$/, "");
  const flightsPath = path === "" && url.hostname === "flights.google.com"
    || /^\/(travel\/flights|travel\/explore|flights)(\/.*)?$/.test(path);
  if (!flightsPath) {
    return fail("not-google-flights", "That's a Google link, but not a Google Flights one. Open Google Flights, set up the trip, then copy that address.");
  }

  const tfs = url.searchParams.get("tfs");
  if (tfs) return parseTfs(url, tfs);

  const hash = url.hash.replace(/^#/, "");
  const fltMatch = /(?:^|&)flt=([^&]+)/.exec(hash) ?? /(?:^|&)flt=([^&]+)/.exec(url.search.slice(1));
  if (fltMatch) {
    let flt = fltMatch[1];
    try {
      flt = decodeURIComponent(flt);
    } catch {
      /* keep the raw text */
    }
    return parseFlt(url, flt);
  }

  const q = url.searchParams.get("q");
  if (q) return parseQuery(url, q);

  return fail("unreadable", "That link opens Google Flights but doesn't contain a search. Pick airports and dates there, then copy the address again.");
}
