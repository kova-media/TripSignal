'use client';
import { useMemo, useState } from 'react';

export type ChipItem = { href: string; label: string; code?: string; ariaLabel?: string };

/** Chip wall that shows the first `initial` by default, with search + expand.
 *  Every link stays in the HTML; collapsed ones are only hidden visually. */
export default function CollapsibleChips({ items, initial = 12, noun = 'airports' }: { items: ChipItem[]; initial?: number; noun?: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const matches = useMemo(
    () => (q ? items.filter((i) => `${i.label} ${i.code ?? ''}`.toLowerCase().includes(q)) : items),
    [items, q],
  );
  const searching = q.length > 0;
  return (
    <div className="chip-wall">
      {items.length > initial ? (
        <div className="chip-wall-tools">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${items.length} ${noun}…`}
            aria-label={`Search ${noun}`}
            className="chip-wall-search"
          />
          {!searching ? (
            <button type="button" className="chip-wall-toggle" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
              {open ? 'Show fewer' : `Show all ${items.length}`}
            </button>
          ) : null}
        </div>
      ) : null}
      <div className="link-chips">
        {items.map((item, i) => {
          const visible = searching ? matches.includes(item) : open || i < initial;
          return (
            <a
              key={item.href}
              className="link-chip"
              href={item.href}
              aria-label={item.ariaLabel}
              title={item.ariaLabel}
              hidden={!visible}
            >
              {item.label}{item.code ? <span>{item.code}</span> : null}
            </a>
          );
        })}
        {searching && matches.length === 0 ? <p className="chip-wall-none">No match. Try a city or airport code.</p> : null}
      </div>
      <style>{`
        .chip-wall-tools{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:4px 0 12px}
        .chip-wall-search{flex:1 1 220px;max-width:340px;padding:10px 14px;border-radius:999px;border:1px solid var(--line);background:var(--panel,transparent);color:inherit;font-size:15px}
        .chip-wall-toggle{padding:10px 18px;border-radius:999px;border:1px solid var(--line);background:transparent;color:inherit;font-weight:700;cursor:pointer;min-height:42px}
        .chip-wall-toggle:hover{border-color:var(--accent,#3f86ff)}
        .chip-wall-none{opacity:.75;margin:4px 0}
        .link-chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 16px}
        .link-chip{display:inline-flex;gap:6px;align-items:center;padding:8px 13px;border:1px solid var(--line);border-radius:999px;font-size:14px;text-decoration:none;color:inherit;background:var(--panel,transparent)}
        .link-chip[hidden]{display:none}
        .link-chip span{opacity:.6;font-size:12px;letter-spacing:.04em}
        .link-chip:hover{border-color:var(--accent,#3f86ff)}
      `}</style>
    </div>
  );
}
