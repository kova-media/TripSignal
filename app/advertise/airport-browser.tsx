'use client';

import { useMemo, useState } from 'react';
import styles from './advertise.module.css';
import type { AdvertiseAirport } from './advertise-form';

/** Busiest airports first for the default view. */
const TOP_CODES = ['ATL', 'DFW', 'DEN', 'ORD', 'LAX', 'JFK', 'LAS', 'MIA', 'CLT', 'SEA', 'EWR', 'SFO'];
const DEFAULT_SHOWN = 12;

export default function AirportBrowser({ airports }: { airports: AdvertiseAirport[] }) {
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const ordered = useMemo(() => {
    const byCode = new Map(airports.map((a) => [a.code, a]));
    const top = TOP_CODES.map((code) => byCode.get(code)).filter(Boolean) as AdvertiseAirport[];
    const rest = airports.filter((a) => !TOP_CODES.includes(a.code));
    return [...top, ...rest];
  }, [airports]);

  const q = query.trim().toLowerCase();
  const matches = (a: AdvertiseAirport) =>
    !q || a.city.toLowerCase().includes(q) || a.code.toLowerCase().includes(q);

  return (
    <div>
      <input
        className={styles.airportSearch}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search ${airports.length} airports by city or code`}
        aria-label="Search airports"
      />
      <ul className={styles.chipGrid}>
        {ordered.map((airport, index) => {
          const visible = q ? matches(airport) : showAll || index < DEFAULT_SHOWN;
          return (
            <li key={airport.code} hidden={!visible}>
              <a href={`/layovers/${airport.code}`} className={styles.airportChip}>
                <span className={styles.chipCity}>
                  {airport.city} <strong>{airport.code}</strong>
                </span>
                <span className={styles.chipCount}>
                  {airport.spotsLeft > 0
                    ? `${airport.sponsorCount}/${airport.capacity} sponsors · ${airport.spotsLeft} spot${airport.spotsLeft === 1 ? '' : 's'} left`
                    : `${airport.sponsorCount}/${airport.capacity} sponsors · Full, waitlist`}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      {q && !ordered.some(matches) ? <p>No airport matches “{query}”.</p> : null}
      {!q ? (
        <button type="button" className={styles.showAllBtn} onClick={() => setShowAll((v) => !v)}>
          {showAll ? 'Show fewer airports' : `Show all ${airports.length} airports`}
        </button>
      ) : null}
    </div>
  );
}
