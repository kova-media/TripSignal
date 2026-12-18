'use client';

import { useMemo, useState } from 'react';
import { AirportArt, GuideIcon, foodState, parkingIsFree, type GuideSlim } from './small-airport-visuals';

type Filter = 'all' | 'free-parking' | 'food' | 'no-restaurant';

const FILTERS: Array<{ id: Filter; label: string; icon: string }> = [
  { id: 'all', label: 'Every guide', icon: 'pin' },
  { id: 'free-parking', label: 'Free parking', icon: 'parking' },
  { id: 'food', label: 'Food on site', icon: 'food' },
  { id: 'no-restaurant', label: 'No restaurant', icon: 'alert' },
];

export default function SmallAirportIndex({ guides }: { guides: GuideSlim[] }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((g) => {
      if (filter === 'free-parking' && !parkingIsFree(g)) return false;
      if (filter === 'food' && foodState(g) !== 'yes') return false;
      if (filter === 'no-restaurant' && foodState(g) !== 'none') return false;
      if (!q) return true;
      return `${g.code} ${g.city} ${g.state} ${g.name}`.toLowerCase().includes(q);
    });
  }, [guides, query, filter]);

  const states = useMemo(() => {
    const map = new Map<string, GuideSlim[]>();
    for (const g of [...shown].sort((a, b) => a.city.localeCompare(b.city))) {
      map.set(g.state, [...(map.get(g.state) ?? []), g]);
    }
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [shown]);

  return (
    <>
      <div className="sa-controls">
        <label className="sa-search">
          <GuideIcon name="pin" size={17} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a city, state or code, like Hays or MHK"
            aria-label="Search small airport guides"
          />
        </label>
        {FILTERS.map((f) => (
          <button key={f.id} type="button" className="sa-filter" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            <GuideIcon name={f.icon} size={15} />{f.label}
          </button>
        ))}
      </div>
      <p className="sa-count" aria-live="polite">
        {shown.length === guides.length ? `${guides.length} guides across ${new Set(guides.map((g) => g.state)).size} states.` : `${shown.length} of ${guides.length} guides match.`}
      </p>

      {states.length === 0 ? (
        <p className="sa-empty">No guide matches that yet. Try a city or a three-letter code, or clear the filter.</p>
      ) : states.map(([state, list]) => (
        <section className="sa-state" key={state}>
          <div className="sa-state-head"><h2>{state}</h2><span>{list.length} {list.length === 1 ? 'airport' : 'airports'}</span></div>
          <div className="sa-grid">
            {list.map((g) => {
              const food = g.quickFacts.find((f) => /food/i.test(f.label));
              const parking = g.quickFacts.find((f) => /parking/i.test(f.label));
              return (
                <a className="sa-card" href={`/airports/${g.code}/guide`} key={g.code}>
                  <AirportArt guide={g} variant="card" />
                  <span className="sa-card-body">
                    <strong>{g.city}</strong>
                    <span className="sa-card-name">{g.name} ({g.code})</span>
                    <span className="sa-card-facts">
                      {food ? <span className="sa-card-fact"><GuideIcon name="food" size={15} /><span>{foodState(g) === 'none' ? <b>No restaurant. </b> : null}{food.value}</span></span> : null}
                      {parking ? <span className="sa-card-fact"><GuideIcon name="parking" size={15} /><span>{parkingIsFree(g) ? <b>Free parking. </b> : null}{parking.value}</span></span> : null}
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
