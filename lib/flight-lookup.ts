// Flight-number lookup for the rebooking form.
//
// Source: adsbdb (api.adsbdb.com), a free public API, no key. It resolves a
// flight number / callsign to the route that flight normally flies:
// airline, origin airport, destination airport. It does NOT know schedules
// for a specific date, departure times, or anything about a booking, and
// route data is community-maintained, so the UI always shows the result as
// a confirm card the user checks before anything is saved. A miss is a
// normal outcome, never a guess: the form falls back to manual entry.

export type FlightLookupResult = {
  flightNumber: string;
  airlineName: string | null;
  airlineCode: string | null;
  origin: { code: string; city: string; name: string };
  destination: { code: string; city: string; name: string };
};

/** "aa 100", "AA100", "wn1234" -> "AA100". Null when it doesn't parse. */
export function normalizeFlightNumber(raw: string): string | null {
  const compact = raw.toUpperCase().replace(/[\s-]/g, '');
  const match = compact.match(/^([A-Z0-9]{2,3})(\d{1,4}[A-Z]?)$/);
  if (!match) return null;
  return `${match[1]}${match[2]}`;
}

type AdsbdbAirport = {
  iata_code?: string | null;
  municipality?: string | null;
  name?: string | null;
};

export async function lookupFlight(rawFlightNumber: string): Promise<FlightLookupResult | null> {
  const flightNumber = normalizeFlightNumber(rawFlightNumber);
  if (!flightNumber) return null;

  let payload: unknown;
  try {
    const response = await fetch(`https://api.adsbdb.com/v0/callsign/${encodeURIComponent(flightNumber)}`, {
      headers: { 'User-Agent': 'TripSignal (tripsignal.travel) flight lookup' },
      // Routes change rarely; cache a day so repeat lookups are free.
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) return null;
    payload = await response.json();
  } catch {
    return null;
  }

  const route = (payload as { response?: { flightroute?: Record<string, unknown> } })?.response?.flightroute;
  if (!route) return null;

  const origin = route.origin as AdsbdbAirport | undefined;
  const destination = route.destination as AdsbdbAirport | undefined;
  const originCode = origin?.iata_code?.toUpperCase() ?? '';
  const destinationCode = destination?.iata_code?.toUpperCase() ?? '';
  if (!/^[A-Z]{3}$/.test(originCode) || !/^[A-Z]{3}$/.test(destinationCode)) return null;
  if (originCode === destinationCode) return null;

  const airline = route.airline as { name?: string | null; iata?: string | null } | null | undefined;

  return {
    flightNumber: typeof route.callsign_iata === 'string' && route.callsign_iata
      ? route.callsign_iata.toUpperCase()
      : flightNumber,
    airlineName: airline?.name ?? null,
    airlineCode: airline?.iata?.toUpperCase() ?? null,
    origin: {
      code: originCode,
      city: origin?.municipality || origin?.name || originCode,
      name: origin?.name || originCode,
    },
    destination: {
      code: destinationCode,
      city: destination?.municipality || destination?.name || destinationCode,
      name: destination?.name || destinationCode,
    },
  };
}
