'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import TripExtras from '@/components/trip-extras';
import DestinationWeather from '@/components/destination-weather';
import PasteFlightsLink from '@/components/paste-flights-link';
import DateModeToggle, { specificDatesError, todayUtc, type DateMode, type WatchTripType } from '@/components/date-mode-toggle';
import type { AffiliateContext } from '@/lib/affiliates';

const DiscoveryMap = dynamic(() => import('@/components/discovery-map'), {
  ssr: false,
  loading: () => <div className="discovery-map route-map" aria-hidden="true" />,
});

type DestinationMode = 'region' | 'airport';
type Airport = { iata_code: string; name: string; municipality?: string; iso_country?: string; latitude?: number; longitude?: number };
type Coordinate = [number, number];
type Frequency = 'Daily' | 'Weekly' | 'Monthly';
type DestinationSelection =
  | { mode: 'airport'; airport: Airport }
  | { mode: 'country'; country: { code: string; name: string } };

const regions = ['Europe', 'North America', 'South America', 'Asia', 'Africa', 'Middle East', 'Oceania'];
const cabinOptions = ['Economy', 'Premium economy', 'Business', 'First class'];
const airlines = [
  { code: 'all', name: 'All airlines' }, { code: 'DL', name: 'Delta Air Lines' }, { code: 'AF', name: 'Air France' }, { code: 'KL', name: 'KLM' },
  { code: 'VS', name: 'Virgin Atlantic' }, { code: 'KE', name: 'Korean Air' }, { code: 'AM', name: 'Aeromexico' }, { code: 'AZ', name: 'ITA Airways' },
  { code: 'LH', name: 'Lufthansa' }, { code: 'UA', name: 'United Airlines' }, { code: 'AA', name: 'American Airlines' }, { code: 'IB', name: 'Iberia' },
  { code: 'TP', name: 'TAP Air Portugal' }, { code: 'SK', name: 'SAS' }, { code: 'AY', name: 'Finnair' }, { code: 'TK', name: 'Turkish Airlines' },
];

const airportCoordinates: Record<string, Coordinate> = {
  MCI: [-94.7139, 39.2976], ATL: [-84.4277, 33.6407], BOS: [-71.0096, 42.3656], BWI: [-76.6684, 39.1754], CLT: [-80.9431, 35.214],
  DCA: [-77.0402, 38.8512], DEN: [-104.6737, 39.8561], DFW: [-97.0403, 32.8998], DTW: [-83.3534, 42.2162], EWR: [-74.1687, 40.6895],
  FLL: [-80.1527, 26.0726], IAH: [-95.3414, 29.9902], JFK: [-73.7781, 40.6413], LAX: [-118.4085, 33.9416], LAS: [-115.1522, 36.084],
  LGA: [-73.8726, 40.7769], MCO: [-81.3089, 28.4312], MIA: [-80.287, 25.7959], MSP: [-93.2218, 44.8848], ORD: [-87.9073, 41.9742],
  PHL: [-75.2439, 39.8744], PHX: [-112.0116, 33.4352], SAN: [-117.1897, 32.7336], SEA: [-122.3088, 47.4502], SFO: [-122.379, 37.6213],
  SLC: [-111.9791, 40.7899], STL: [-90.3708, 38.7487], TPA: [-82.5332, 27.9755], YYZ: [-79.6248, 43.6777], YVR: [-123.184, 49.1947], YUL: [-73.7408, 45.4577],
  AMS: [4.7639, 52.3086], ATH: [23.9445, 37.9364], BCN: [2.0833, 41.2974], BER: [13.5033, 52.3667], BRU: [4.4844, 50.901],
  CDG: [2.5553, 49.0097], CPH: [12.656, 55.6181], DUB: [-6.2701, 53.4264], FCO: [12.2389, 41.8003], FRA: [8.5622, 50.0379],
  GVA: [6.109, 46.2381], LHR: [-0.4543, 51.47], LGW: [-0.1821, 51.1537], STN: [0.235, 51.885], LTN: [-0.3683, 51.8747],
  LCY: [0.0553, 51.5053], LIS: [-9.1359, 38.7742], MAD: [-3.5676, 40.4983], MXP: [8.7231, 45.6306], LIN: [9.2767, 45.4451],
  MUC: [11.7861, 48.3538], PRG: [14.26, 50.1008], VIE: [16.5697, 48.1103], ZRH: [8.5492, 47.4582], BUD: [19.2556, 47.4369],
  ZAG: [16.0688, 45.7429], VCE: [12.3519, 45.5053], NCE: [7.2159, 43.6653], IST: [28.7519, 41.2753], NRT: [140.3929, 35.772],
  HND: [139.7798, 35.5494], ICN: [126.4407, 37.4602], GMP: [126.7906, 37.5583], PEK: [116.5977, 40.0799], PKX: [116.6031, 39.5098],
  PVG: [121.8052, 31.1443], HKG: [113.9185, 22.308], SIN: [103.9894, 1.3644], BKK: [100.7501, 13.69], DEL: [77.1, 28.5562],
  BOM: [72.8679, 19.0896], DXB: [55.3644, 25.2531], DOH: [51.6138, 25.2731], JNB: [28.246, -26.1337], CPT: [18.6021, -33.9715],
  GRU: [-46.4731, -23.4356], EZE: [-58.5358, -34.8222], SCL: [-70.7858, -33.393], MEX: [-99.0721, 19.4363], CUN: [-86.8515, 21.0365],
  SYD: [151.1772, -33.9461], MEL: [144.843, -37.669], AKL: [174.785, -37.0082],
};

function cabinParam(cabin: string) {
  if (cabin === 'Premium economy') return 'premium_economy';
  if (cabin === 'First class') return 'first';
  return cabin.toLowerCase();
}

// Same parsing as the create flow: a bare three-letter code ("BCN") or
// the "City (BCN)" form a dropdown selection produces.
function parseAirportCode(value: string) {
  const trimmed = value.trim();
  if (/^[A-Za-z]{3}$/.test(trimmed)) return trimmed.toUpperCase();
  const match = trimmed.match(/\(([A-Za-z]{3})\)$/);
  return match?.[1]?.toUpperCase() ?? '';
}

// Midpoint of the trip-length range, in nights, for hotel/car dates.
function tripLengthNights(value: string) {
  const match = value.match(/(\d+)\s*[–-]\s*(\d+)\s*(day|week)/);
  if (!match) return 7;
  const unit = match[3] === 'week' ? 7 : 1;
  return Math.round(((Number(match[1]) + Number(match[2])) / 2) * unit);
}

function addDays(dateStr: string, days: number) {
  const date = new Date(`${dateStr}T12:00:00`);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function AirportSearch({ label, value, code, onSelect, placeholder }: { label: string; value: string; code: string; onSelect: (airport: Airport) => void; placeholder: string }) {
  const [query, setQuery] = useState(value);
  const [results, setResults] = useState<Airport[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);

  useEffect(() => setQuery(value), [value]);

  useEffect(() => {
    const trimmed = query.trim();
    const currentRequestId = ++requestId.current;
    if (trimmed.length < 2 || trimmed === value.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/airports?q=${encodeURIComponent(trimmed)}`, { signal: controller.signal });
        const data = await response.json();
        if (requestId.current !== currentRequestId) return;
        setResults(Array.isArray(data.airports) ? data.airports : []);
        setOpen(true);
      } catch (error) {
        if (controller.signal.aborted || requestId.current !== currentRequestId) return;
        setResults([]);
      } finally {
        if (!controller.signal.aborted && requestId.current === currentRequestId) setLoading(false);
      }
    }, 100);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [query, value]);

  return (
    <div className="discovery-airport-search">
      <label htmlFor={`airport-${label.toLowerCase().replace(/\s+/g, '-')}`}>{label}</label>
      <input id={`airport-${label.toLowerCase().replace(/\s+/g, '-')}`} value={query} onChange={(event) => { setQuery(event.target.value); setOpen(true); }} onFocus={() => { if (query.trim().length >= 2) setOpen(true); }} onBlur={() => { window.setTimeout(() => setOpen(false), 150); }} placeholder={placeholder} autoComplete="off" aria-autocomplete="list" aria-expanded={open} />
      {code ? <small>{code} selected</small> : <small>Search by city or airport name</small>}
      {open && (loading || results.length > 0) && (
        <div className="discovery-airport-results" role="listbox">
          {loading && <div className="discovery-airport-result">Searching airports…</div>}
          {!loading && results.slice(0, 12).map((airport) => (
            <button type="button" className="discovery-airport-result" key={`${airport.iata_code}-${airport.name}`} onMouseDown={(event) => event.preventDefault()} onClick={() => { onSelect(airport); setQuery(`${airport.municipality || airport.name} (${airport.iata_code})`); setOpen(false); }}>
              <strong>{airport.municipality || airport.name}</strong><span>{airport.iata_code} · {airport.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function TripDiscovery({ hideDestinationSearch = false, tripType = 'round-trip' }: { hideDestinationSearch?: boolean; tripType?: WatchTripType }) {
  const [origin, setOrigin] = useState('');
  const [originSearch, setOriginSearch] = useState('');
  const [originCoordinate, setOriginCoordinate] = useState<Coordinate | undefined>();
  const [destinationMode, setDestinationMode] = useState<DestinationMode>('airport');
  const [region, setRegion] = useState('Europe');
  const [destinationAirport, setDestinationAirport] = useState('');
  const [typedDestination, setTypedDestination] = useState('');
  // City/country of the selected destination airport, for the
  // after-flight cards: the affiliate maps key on city, and an airport
  // outside the covered set (Paris Orly, a small guide town) still
  // resolves when its city is mapped. Code-only metadata in
  // lib/affiliates.ts wins over these when both exist.
  const [destinationCity, setDestinationCity] = useState('');
  const [destinationCountry, setDestinationCountry] = useState('');
  const [destinationSearch, setDestinationSearch] = useState('');
  const [destinationCoordinate, setDestinationCoordinate] = useState<Coordinate | undefined>();
  const [cabin, setCabin] = useState('Economy');
  const [budget, setBudget] = useState(''); // blank on purpose (Dec 17): $1000 anchored people and made every fare look like a hit; deal links still prefill
  const [passengers, setPassengers] = useState('1');
  const [dateMode, setDateMode] = useState<DateMode>('flexible');
  const [specificDate, setSpecificDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [dateError, setDateError] = useState('');
  const [airlineMode, setAirlineMode] = useState('all');
  const [stops, setStops] = useState('1');
  const [tripLength, setTripLength] = useState('1–3 weeks');
  const [dateRange, setDateRange] = useState('Next 9 months');
  const [frequency, setFrequency] = useState<Frequency>('Weekly');
  // Daily checks are Pro-only. Until /api/auth/me answers (and for
  // signed-out visitors, whose plan the form can't know) this stays
  // false, so Daily renders disabled; the server validates either way.
  const [isPro, setIsPro] = useState(false);
  useEffect(() => {
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d?.isPro) setIsPro(true); })
      .catch(() => {});
  }, []);
  const [nearby, setNearby] = useState<Array<{ code: string; city: string; miles: number; lat: number; lon: number }>>([]);
  const [locating, setLocating] = useState(false);
  const [locateError, setLocateError] = useState('');

  // Nearest airport, client-side only: coordinates from the browser
  // geolocation prompt are compared against a bundled airport list in
  // this tab and never sent anywhere.
  function useMyLocation() {
    setLocateError('');
    if (!navigator.geolocation) { setLocateError('Location is not available in this browser.'); return; }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const { NEAREST_AIRPORTS } = await import('@/lib/nearest-airports');
        const { latitude, longitude } = position.coords;
        const rad = (deg: number) => (deg * Math.PI) / 180;
        const scored = NEAREST_AIRPORTS.map(([code, city, lat, lon]) => {
          const dLat = rad(lat - latitude); const dLon = rad(lon - longitude);
          const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(latitude)) * Math.cos(rad(lat)) * Math.sin(dLon / 2) ** 2;
          return { code, city, lat, lon, miles: 3959 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) };
        }).sort((a, b) => a.miles - b.miles).slice(0, 3);
        setNearby(scored);
        const best = scored[0];
        if (best) {
          setOrigin(best.code);
          setOriginSearch(`${best.city} (${best.code})`);
          setOriginCoordinate([best.lon, best.lat]);
        }
      } catch { setLocateError('Could not work out your nearest airport.'); }
      finally { setLocating(false); }
    }, () => { setLocating(false); setLocateError('Location permission denied. Search for your airport instead.'); }, { timeout: 10000, maximumAge: 600000 });
  }
  const [email, setEmail] = useState('');

  useEffect(() => {
    const handleDestinationChange = (event: Event) => {
      const detail = (event as CustomEvent<DestinationSelection>).detail;
      if (!detail) return;

      if (detail.mode === 'airport') {
        const airport = detail.airport;
        setDestinationMode('airport');
        setDestinationAirport(airport.iata_code);
        setTypedDestination(airport.iata_code);
        setDestinationCity((airport.municipality || '').split(',')[0].replace(/\s*\(.*$/, '').trim());
        setDestinationCountry(airport.iso_country || '');
        setDestinationSearch(`${airport.municipality || airport.name} (${airport.iata_code})`);
        setDestinationCoordinate(
          airport.latitude != null && airport.longitude != null
            ? [airport.longitude, airport.latitude]
            : airportCoordinates[airport.iata_code]
        );
        return;
      }

      setDestinationMode('region');
      setDestinationSearch(detail.country.name);
      setDestinationAirport('');
      setTypedDestination('');
      setDestinationCity('');
      setDestinationCountry('');
      setDestinationCoordinate(undefined);
    };

    window.addEventListener('tripsignal:destination-change', handleDestinationChange);
    return () => window.removeEventListener('tripsignal:destination-change', handleDestinationChange);
  }, []);

  // Prefill from a deal link (/alerts?origin=MCI&destination=ORD&price=257&cabin=economy&trip=round-trip).
  // The form ignored URL details until now; this reads them once on mount
  // and fills the fields, then nudges the fare preview to refresh.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const originParam = (params.get('origin') ?? '').toUpperCase();
    const destinationParam = (params.get('destination') ?? '').toUpperCase();
    const priceParam = params.get('price') ?? '';
    const cabinParamValue = (params.get('cabin') ?? '').toLowerCase();
    let changed = false;
    if (/^[A-Z]{3}$/.test(originParam)) {
      setOrigin(originParam);
      setOriginSearch(originParam);
      setOriginCoordinate(airportCoordinates[originParam]);
      changed = true;
    }
    if (/^[A-Z]{3}$/.test(destinationParam)) {
      setDestinationAirport(destinationParam);
      setDestinationSearch(destinationParam);
      setTypedDestination(destinationParam);
      setDestinationCoordinate(airportCoordinates[destinationParam]);
      changed = true;
    }
    if (/^\d+$/.test(priceParam)) { setBudget(priceParam); changed = true; }
    const cabinMatch = cabinOptions.find((item) => cabinParam(item) === cabinParamValue);
    if (cabinMatch) { setCabin(cabinMatch); changed = true; }
    // A link carrying exact dates lands on Specific dates with them
    // filled. Current deal links don't carry dates (they're flexible
    // watches at the deal price), but dateStart/dateEnd — or
    // departure/return — in the URL are honored when present and still
    // in the future.
    const startParam = params.get('dateStart') ?? params.get('departure') ?? '';
    const endParam = params.get('dateEnd') ?? params.get('return') ?? '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(startParam) && startParam >= todayUtc()) {
      setDateMode('specific');
      setSpecificDate(startParam);
      if (/^\d{4}-\d{2}-\d{2}$/.test(endParam) && endParam > startParam) setReturnDate(endParam);
      changed = true;
    }
    const passengersParam = Number(params.get('passengers'));
    if (Number.isInteger(passengersParam) && passengersParam >= 1 && passengersParam <= 9) { setPassengers(String(passengersParam)); changed = true; }
    const windowParam = params.get('dateRange') ?? '';
    if (['Next 3 months', 'Next 6 months', 'Next 9 months'].includes(windowParam)) { setDateRange(windowParam); changed = true; }
    if (!changed) return;
    const timer = window.setTimeout(() => {
      for (const id of ['airport-from', 'airport-destination', 'discovery-budget']) {
        const element = document.getElementById(id);
        if (element) element.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, []);

  // A typed code ("BCN", with no dropdown selection) never fires the
  // destination-change event, so track the destination field directly.
  // The extras section gates on this, so it appears as soon as a valid
  // code is typed and disappears when the field is cleared.
  useEffect(() => {
    const handleInput = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (!target || target.id !== 'airport-destination') return;
      setTypedDestination(parseAirportCode((target as HTMLInputElement).value));
      // Typing over a selection invalidates its city/country; a fresh
      // dropdown selection sets them again through the change event.
      setDestinationCity('');
      setDestinationCountry('');
    };
    document.addEventListener('input', handleInput);
    return () => document.removeEventListener('input', handleInput);
  }, []);

  const destinationCoordinates = destinationAirport ? (airportCoordinates[destinationAirport] ?? destinationCoordinate) : destinationCoordinate;
  const originCoordinates = origin ? (airportCoordinates[origin] ?? originCoordinate) : originCoordinate;

  const affiliateContext: AffiliateContext = {
    ...(typedDestination ? { destination: typedDestination } : {}),
    ...(destinationCity ? { destinationCity } : {}),
    ...(destinationCountry ? { destinationCountryCode: destinationCountry } : {}),
    ...(origin ? { origin } : {}),
    ...(passengers ? { passengers } : {}),
    // Specific dates give a real stay: check-in on departure, check-out
    // on the return date (trip-length midpoint only until one is picked). A window alone ("Next 3 months")
    // has no exact dates, so no dates are sent.
    ...(dateMode === 'specific' && specificDate ? { departureDate: specificDate, returnDate: tripType === 'round-trip' && returnDate > specificDate ? returnDate : addDays(specificDate, tripLengthNights(tripLength)) } : {}),
  };

  function buildWatch() {
    if (dateMode === 'specific') { const problem = specificDatesError(specificDate, returnDate, tripType); if (problem) { setDateError(problem); document.getElementById(problem.includes('return') ? 'discovery-return-date' : 'discovery-date')?.focus(); return; } }
    setDateError('');
    if (!origin || (destinationMode === 'airport' && !destinationAirport) || !email.trim() || !(Number(budget) > 0)) { if (!(Number(budget) > 0)) document.getElementById('discovery-budget')?.focus(); return; }
    const effectiveDateRange = dateMode === 'specific' ? 'Custom dates' : dateRange;
    const params = new URLSearchParams({ origin, destinationMode, ...(destinationMode === 'region' ? { region } : { destinationAirport }), ...(budget ? { price: budget } : {}), passengers, cabin: cabinParam(cabin), airlineMode, maxStops: stops, tripLength, dateRange: effectiveDateRange, ...(dateMode === 'specific' ? { dateStart: specificDate, dateEnd: tripType === 'one-way' ? specificDate : returnDate } : {}), frequency, email: email.trim() });
    window.location.href = `/alerts?${params.toString()}`;
  }

  return (
    <section className="discovery shell" id="explore">
      <div className="discovery-head">
        <div><p className="section-kicker">Find a trip</p><h2>Tell us where.<br /><em>Set the fare.</em></h2></div>
        <p>Four things and you&rsquo;re done: where from, where to, when, and what you&rsquo;ll pay. The rest is optional.</p>
      </div>

      <div className="discovery-layout">
        <div className="discovery-controls">
          <PasteFlightsLink />
          <AirportSearch label="From" value={originSearch} code={origin} onSelect={(airport) => { setOrigin(airport.iata_code); setOriginSearch(`${airport.municipality || airport.name} (${airport.iata_code})`); setOriginCoordinate(airport.latitude != null && airport.longitude != null ? [airport.longitude, airport.latitude] : undefined); }} placeholder="Search city or airport" />
          <div className="discovery-locate">
            <button type="button" className="discovery-locate-button" onClick={useMyLocation} disabled={locating}>{locating ? 'Finding your airport…' : '◎ Use my location'}</button>
            {nearby.length > 1 && <span className="discovery-locate-choices">Nearby: {nearby.map((item) => <button type="button" key={item.code} className={origin === item.code ? 'active' : ''} onClick={() => { setOrigin(item.code); setOriginSearch(`${item.city} (${item.code})`); setOriginCoordinate([item.lon, item.lat]); }}>{item.code} · {Math.round(item.miles)} mi</button>)}</span>}
            {locateError && <small className="discovery-locate-error">{locateError}</small>}
          </div>
          <div className="discovery-field"><label>Where</label><div className="discovery-options"><button type="button" className={destinationMode === 'region' ? 'active' : ''} onClick={() => setDestinationMode('region')}>Region</button><button type="button" className={destinationMode === 'airport' ? 'active' : ''} onClick={() => setDestinationMode('airport')}>Specific airport</button></div></div>
          {!hideDestinationSearch && (destinationMode === 'region' ? <div className="discovery-field"><label htmlFor="discovery-region">Region</label><select id="discovery-region" value={region} onChange={(event) => setRegion(event.target.value)}>{regions.map((item) => <option key={item} value={item}>{item}</option>)}</select></div> : <AirportSearch label="To" value={destinationSearch} code={destinationAirport} onSelect={(airport) => { setDestinationAirport(airport.iata_code); setTypedDestination(airport.iata_code); setDestinationCity((airport.municipality || '').split(',')[0].replace(/\s*\(.*$/, '').trim()); setDestinationCountry(airport.iso_country || ''); setDestinationSearch(`${airport.municipality || airport.name} (${airport.iata_code})`); setDestinationCoordinate(airport.latitude != null && airport.longitude != null ? [airport.longitude, airport.latitude] : undefined); }} placeholder="Search city or airport" />)}
          <div className="discovery-field"><label htmlFor="discovery-budget">Target price</label><div className="input-prefix"><b>$</b><input id="discovery-budget" inputMode="numeric" placeholder="250" required aria-required="true" value={budget} onChange={(event) => setBudget(event.target.value.replace(/[^0-9]/g, ''))} /></div></div>
          <div className="discovery-field"><label>Travel window</label><DateModeToggle mode={dateMode} onModeChange={(mode) => { setDateMode(mode); setDateError(''); }} dateRange={dateRange} onDateRangeChange={setDateRange} departure={specificDate} onDepartureChange={(value) => { setSpecificDate(value); setDateError(''); }} returnDate={returnDate} onReturnDateChange={(value) => { setReturnDate(value); setDateError(''); }} tripType={tripType} idPrefix="discovery" />{dateError && <small role="alert" style={{ color: '#d88a8a', fontSize: 13 }}>{dateError}</small>}</div>
          <details className="discovery-advanced">
            <summary>More options <small>cabin, stops, airline</small></summary>
            <div className="discovery-advanced-fields">
          <div className="discovery-field"><label>Cabin</label><div className="discovery-options discovery-cabin-options">{cabinOptions.map((item) => <button key={item} type="button" className={cabin === item ? 'active' : ''} onClick={() => setCabin(item)}>{item}</button>)}</div></div>
          <div className="discovery-field"><label htmlFor="discovery-passengers">Passengers</label><select id="discovery-passengers" value={passengers} onChange={(event) => setPassengers(event.target.value)}><option value="1">1 passenger</option><option value="2">2 passengers</option><option value="3">3 passengers</option><option value="4">4 passengers</option><option value="5">5 passengers</option><option value="6">6 passengers</option><option value="7">7 passengers</option><option value="8">8 passengers</option><option value="9">9 passengers</option></select></div>
          <div className="discovery-field"><label htmlFor="discovery-airline">Airline</label><select id="discovery-airline" value={airlineMode} onChange={(event) => setAirlineMode(event.target.value)}>{airlines.map((airline) => <option key={airline.code} value={airline.code}>{airline.name}</option>)}</select></div>
          <div className="discovery-field"><label htmlFor="discovery-stops">Stops</label><select id="discovery-stops" value={stops} onChange={(event) => setStops(event.target.value)}><option value="0">Nonstop</option><option value="1">1 stop max</option><option value="2">2 stops max</option><option value="any">Any</option></select></div>
          {dateMode === 'flexible' && <div className="discovery-field"><label htmlFor="discovery-trip-length">Trip length</label><select id="discovery-trip-length" value={tripLength} onChange={(event) => setTripLength(event.target.value)}><option>3–7 days</option><option>1–2 weeks</option><option>1–3 weeks</option><option>1–4 weeks</option></select></div>}
          <div className="discovery-field"><label htmlFor="discovery-frequency">Check frequency</label><select id="discovery-frequency" value={frequency} onChange={(event) => setFrequency(event.target.value as Frequency)}><option value="Daily" disabled={!isPro}>Daily{isPro ? '' : ' (Pro)'}</option><option value="Weekly">Weekly</option><option value="Monthly">Monthly</option></select>{!isPro && <small>Daily checks come with <a href="/pricing">TripSignal Pro</a>. Free watches check weekly or monthly.</small>}</div>
            </div>
          </details>
          <div className="discovery-field discovery-email-field"><label htmlFor="discovery-email">Email</label><input id="discovery-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></div>
          <p className="discovery-privacy">One email when a fare drops under your target. No noise, no selling your address, unsubscribe anytime.</p>
          <button type="button" className="button button-primary discovery-cta" onClick={buildWatch}>Start watching</button>
        </div>
        <DiscoveryMap originCoordinates={originCoordinates} destinationCoordinates={destinationCoordinates} />
      </div>
      {typedDestination ? (
        <>
          <DestinationWeather code={typedDestination} />
          <TripExtras context={affiliateContext} />
        </>
      ) : null}
    </section>
  );
}
