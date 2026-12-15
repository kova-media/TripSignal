'use client';
import { Children, cloneElement, isValidElement, useState, type ReactElement, type ReactNode } from 'react';

/** Index grid that shows the first `initial` cards by default, with search +
 *  expand. Every card/link stays in the HTML; collapsed ones are only hidden.
 *  Cards carry their search text in a data-search attribute. */
export default function CollapsibleGrid({
  children,
  initial = 15,
  noun = 'airports',
  gridClassName,
}: {
  children: ReactNode;
  initial?: number;
  noun?: string;
  gridClassName: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const cards = Children.toArray(children).filter(isValidElement) as ReactElement<Record<string, unknown>>[];
  const q = query.trim().toLowerCase();
  const searching = q.length > 0;
  const matchCount = searching
    ? cards.filter((c) => String(c.props['data-search'] ?? '').toLowerCase().includes(q)).length
    : cards.length;
  return (
    <div className="index-grid-wrap">
      {cards.length > initial ? (
        <div className="chip-wall-tools">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${cards.length} ${noun}…`}
            aria-label={`Search ${noun}`}
            className="chip-wall-search"
          />
          {!searching ? (
            <button type="button" className="chip-wall-toggle" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
              {open ? 'Show fewer' : `Show all ${cards.length}`}
            </button>
          ) : null}
        </div>
      ) : null}
      <div className={gridClassName}>
        {cards.map((card, i) => {
          const visible = searching
            ? String(card.props['data-search'] ?? '').toLowerCase().includes(q)
            : open || i < initial;
          return cloneElement(card, { hidden: !visible });
        })}
      </div>
      {searching && matchCount === 0 ? <p className="chip-wall-none">No match. Try a city or airport code.</p> : null}
      <style>{`
        .chip-wall-tools{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:4px 0 16px}
        .chip-wall-search{flex:1 1 240px;max-width:380px;padding:12px 16px;border-radius:999px;border:1px solid var(--line);background:var(--panel,transparent);color:inherit;font-size:16px}
        .chip-wall-toggle{padding:12px 20px;border-radius:999px;border:1px solid var(--line);background:transparent;color:inherit;font-weight:700;cursor:pointer;min-height:46px}
        .chip-wall-toggle:hover{border-color:var(--accent,#3f86ff)}
        .chip-wall-none{opacity:.75;margin:4px 0}
        .index-grid-wrap [hidden]{display:none!important}
      `}</style>
    </div>
  );
}
