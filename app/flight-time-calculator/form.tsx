'use client';

import { useMemo, useState } from 'react';

export type CalculatorAirport = {
  code: string;
  city: string;
  name: string;
  latitude: number;
  longitude: number;
  timeZone: string;
};

// Estimated block time: great-circle distance at an effective 850 km/h
// (typical jet cruise, averaged over climb and descent) plus 45 minutes
// for taxi, climb, descent, and approach. It is an estimate — actual
// times vary with aircraft, winds, and routing — so the form also lets
// you enter the exact duration from your ticket instead.
const EFFECTIVE_SPEED_KMH = 850;
const FIXED_ALLOWANCE_MINUTES = 45;

function greatCircleKm(a: CalculatorAirport, b: CalculatorAirport): number {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}

// Offset of a time zone at an instant, in minutes east of UTC. Uses Intl
// so daylight saving is handled by the platform's tz database.
function zoneOffsetMinutes(timeZone: string, instant: Date): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(instant);
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
  const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
  return Math.round((asUtc - instant.getTime()) / 60000);
}

// The UTC instant for a wall-clock date/time in a given zone. Guess with
// the offset at the naive time, then refine once — enough to land on the
// right side of a DST change for ordinary departure times.
function zonedToUtc(dateValue: string, timeValue: string, timeZone: string): Date | null {
  const [year, month, day] = dateValue.split('-').map(Number);
  const [hour, minute] = timeValue.split(':').map(Number);
  if (![year, month, day, hour, minute].every(Number.isFinite)) return null;
  const naive = Date.UTC(year!, month! - 1, day!, hour!, minute!);
  let utc = naive - zoneOffsetMinutes(timeZone, new Date(naive)) * 60000;
  utc = naive - zoneOffsetMinutes(timeZone, new Date(utc)) * 60000;
  return new Date(utc);
}

function formatInZone(instant: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(instant);
}

function calendarDayInZone(instant: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(instant);
}

function durationLabel(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (!hours) return `${minutes} min`;
  return minutes ? `${hours}h ${minutes}m` : `${hours}h`;
}

function offsetDifferenceLabel(minutes: number): string {
  if (minutes === 0) return 'Same time zone offset — no clock change';
  const abs = Math.abs(minutes);
  const hours = Math.floor(abs / 60);
  const mins = abs % 60;
  const amount = mins ? `${hours}h ${mins}m` : `${hours} hour${hours === 1 ? '' : 's'}`;
  return minutes > 0
    ? `Destination is ${amount} ahead — set your watch forward`
    : `Destination is ${amount} behind — set your watch back`;
}

export default function FlightTimeForm({ airports, defaultDate }: { airports: CalculatorAirport[]; defaultDate: string }) {
  const [originCode, setOriginCode] = useState('MCI');
  const [destinationCode, setDestinationCode] = useState('LAX');
  const [date, setDate] = useState(defaultDate);
  const [time, setTime] = useState('09:00');
  const [overrideHours, setOverrideHours] = useState('');
  const [overrideMinutes, setOverrideMinutes] = useState('');

  const origin = airports.find((airport) => airport.code === originCode) ?? airports[0];
  const destination = airports.find((airport) => airport.code === destinationCode) ?? airports[1] ?? airports[0];

  const result = useMemo(() => {
    if (!origin || !destination || !date || !time) return null;
    const departureUtc = zonedToUtc(date, time, origin.timeZone);
    if (!departureUtc) return null;

    const distanceKm = greatCircleKm(origin, destination);
    const overrideTotal = (Number(overrideHours) || 0) * 60 + (Number(overrideMinutes) || 0);
    const estimated = Math.max(15, Math.round((distanceKm / EFFECTIVE_SPEED_KMH) * 60 + FIXED_ALLOWANCE_MINUTES));
    const durationMinutes = overrideTotal > 0 ? overrideTotal : Math.round(estimated / 5) * 5;
    const arrivalUtc = new Date(departureUtc.getTime() + durationMinutes * 60000);

    const departureDay = calendarDayInZone(departureUtc, origin.timeZone);
    const arrivalDay = calendarDayInZone(arrivalUtc, destination.timeZone);
    const dayShift = Math.round((Date.parse(arrivalDay) - Date.parse(departureDay)) / 86400000);
    const offsetDifference =
      zoneOffsetMinutes(destination.timeZone, arrivalUtc) - zoneOffsetMinutes(origin.timeZone, departureUtc);

    return {
      distanceKm,
      durationMinutes,
      isEstimate: overrideTotal <= 0,
      departureUtc,
      arrivalUtc,
      dayShift,
      offsetDifference,
    };
  }, [origin, destination, date, time, overrideHours, overrideMinutes]);

  if (!airports.length) {
    return <p className="dates-error">The airport list could not be loaded right now — try again in a few minutes.</p>;
  }

  const dayShiftLabel =
    result && result.dayShift > 0
      ? `Arrives ${result.dayShift} calendar day${result.dayShift === 1 ? '' : 's'} later`
      : result && result.dayShift < 0
        ? `Arrives ${Math.abs(result.dayShift)} calendar day${result.dayShift === -1 ? '' : 's'} earlier`
        : 'Arrives the same calendar day';

  return (
    <div>
      <form className="dates-form" onSubmit={(event) => event.preventDefault()}>
        <label>
          <span>From</span>
          <select value={originCode} onChange={(event) => setOriginCode(event.target.value)}>
            {airports.map((airport) => (
              <option key={airport.code} value={airport.code}>
                {airport.city} ({airport.code})
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>To</span>
          <select value={destinationCode} onChange={(event) => setDestinationCode(event.target.value)}>
            {airports.map((airport) => (
              <option key={airport.code} value={airport.code}>
                {airport.city} ({airport.code})
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Departure date</span>
          <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </label>
        <label>
          <span>Departure time (local)</span>
          <input type="time" value={time} onChange={(event) => setTime(event.target.value)} />
        </label>
        <label>
          <span>Flight duration from your ticket (optional)</span>
          <span style={{ display: 'flex', gap: 8 }}>
            <input
              type="number"
              min="0"
              max="30"
              placeholder="Hours"
              value={overrideHours}
              onChange={(event) => setOverrideHours(event.target.value)}
            />
            <input
              type="number"
              min="0"
              max="59"
              placeholder="Minutes"
              value={overrideMinutes}
              onChange={(event) => setOverrideMinutes(event.target.value)}
            />
          </span>
        </label>
      </form>

      {result && origin && destination ? (
        <div className="dates-results">
          <h2>
            {origin.code} → {destination.code}: {durationLabel(result.durationMinutes)}
            {result.isEstimate ? ' estimated' : ''}
          </h2>
          <div className="dates-list">
            <div className="dates-row">
              <div>
                <strong>Depart {origin.city}</strong>
                <small>{formatInZone(result.departureUtc, origin.timeZone)}</small>
              </div>
              <div className="dates-row-price">
                <strong>{origin.code}</strong>
              </div>
            </div>
            <div className="dates-row">
              <div>
                <strong>Arrive {destination.city}</strong>
                <small>
                  {formatInZone(result.arrivalUtc, destination.timeZone)} · {dayShiftLabel.toLowerCase()}
                </small>
              </div>
              <div className="dates-row-price">
                <strong>{destination.code}</strong>
              </div>
            </div>
          </div>
          <p className="dates-note" style={{ marginTop: 16 }}>
            {offsetDifferenceLabel(result.offsetDifference)}. Distance about{' '}
            {Math.round(result.distanceKm).toLocaleString()} km ({Math.round(result.distanceKm * 0.621371).toLocaleString()} miles)
            {result.isEstimate
              ? ` — duration estimated from distance at typical jet speed plus taxi and climb time. Enter the duration from your ticket above for an exact arrival.`
              : ` — using the duration you entered.`}
          </p>
        </div>
      ) : (
        <p className="dates-error">Pick two airports and a departure date and time.</p>
      )}
    </div>
  );
}
