'use client';
import { useEffect, useRef, useState } from 'react';

export type AirportOption = { code: string; city: string; name?: string };

/** Airport picker: type a city, airport name, or code; pick from the list.
 *  Value/onChange carry the 3-letter code only. With `name`, a hidden input
 *  submits the code with the surrounding form. With `options`, searches that
 *  local list instead of /api/airports. */
export default function AirportInput({
  value,
  onChange,
  name,
  placeholder = 'City or airport code',
  required = false,
  options,
  ariaLabel,
}: {
  value?: string;
  onChange?: (code: string) => void;
  name?: string;
  placeholder?: string;
  required?: boolean;
  options?: AirportOption[];
  ariaLabel?: string;
}) {
  const [internalCode, setInternalCode] = useState(value ?? '');
  // Controlled only when the parent owns the state via onChange. A plain
  // form passes value as the initial code (often ''); treating that as
  // controlled froze the hidden input at '' and broke every submit.
  const code = onChange ? (value ?? internalCode) : internalCode;
  const emit = (c: string) => { setInternalCode(c); onChange?.(c); };
  const [query, setQuery] = useState(value ?? '');
  const [results, setResults] = useState<AirportOption[]>([]);
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const [picked, setPicked] = useState(Boolean(value));
  const inputRef = useRef<HTMLInputElement>(null);
  const lastValue = useRef(value);

  // Reflect outside changes (prefill, reset) without clobbering typing.
  useEffect(() => {
    if (value !== undefined && value !== lastValue.current) {
      lastValue.current = value;
      setQuery(value);
      setPicked(Boolean(value));
    }
  }, [value]);

  useEffect(() => {
    const q = query.trim();
    if (!open || q.length < 2 || picked) { setResults([]); return; }
    if (options) {
      const needle = q.toLowerCase();
      setResults(options.filter((o) => `${o.city} ${o.code} ${o.name ?? ''}`.toLowerCase().includes(needle)).slice(0, 12));
      setHighlight(0);
      return;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/airports?q=${encodeURIComponent(q)}`, { signal: controller.signal });
        const data = await res.json();
        const list = (Array.isArray(data.airports) ? data.airports : []).map((a: { iata_code: string; municipality?: string; name: string }) => ({
          code: a.iata_code,
          city: a.municipality || a.name,
          name: a.name,
        }));
        setResults(list.slice(0, 12));
        setHighlight(0);
      } catch { /* aborted or offline: keep typing */ }
    }, 120);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [query, open, picked, options]);

  function select(option: AirportOption) {
    lastValue.current = option.code;
    emit(option.code);
    setQuery(`${option.city} (${option.code})`);
    setPicked(true);
    setOpen(false);
    inputRef.current?.setCustomValidity('');
  }

  function handleChange(text: string) {
    setQuery(text);
    setPicked(false);
    setOpen(true);
    const trimmed = text.trim();
    if (/^[A-Za-z]{3}$/.test(trimmed) && (!options || options.some((o) => o.code === trimmed.toUpperCase()))) {
      // A bare code is acceptable; the search list still offers the city.
      lastValue.current = trimmed.toUpperCase();
      emit(trimmed.toUpperCase());
      inputRef.current?.setCustomValidity('');
    } else {
      lastValue.current = '';
      emit('');
      inputRef.current?.setCustomValidity(required && trimmed ? 'Pick an airport from the list.' : '');
    }
  }

  return (
    <span className="airport-input">
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        onFocus={() => { if (!picked && query.trim().length >= 2) setOpen(true); }}
        onBlur={() => window.setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setHighlight((h) => Math.min(h + 1, results.length - 1)); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); setHighlight((h) => Math.max(h - 1, 0)); }
          else if (e.key === 'Enter' && open && results[highlight]) { e.preventDefault(); select(results[highlight]); }
          else if (e.key === 'Escape') setOpen(false);
        }}
        placeholder={placeholder}
        autoComplete="off"
        required={required}
        aria-label={ariaLabel}
        aria-autocomplete="list"
        aria-expanded={open && results.length > 0}
        role="combobox"
      />
      {name ? <input type="hidden" name={name} value={code} /> : null}
      {open && results.length > 0 ? (
        <span className="airport-input-results" role="listbox">
          {results.map((option, i) => (
            <button
              type="button"
              key={`${option.code}-${option.name ?? option.city}`}
              className={`airport-input-result${i === highlight ? ' is-highlighted' : ''}`}
              role="option"
              aria-selected={i === highlight}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setHighlight(i)}
              onClick={() => select(option)}
            >
              <strong>{option.city}</strong>
              <span>{option.code}{option.name && option.name !== option.city ? ` · ${option.name}` : ''}</span>
            </button>
          ))}
        </span>
      ) : null}
      <style>{`
        .airport-input{position:relative;display:block}
        .airport-input>input{width:100%}
        .airport-input-results{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:60;display:block;background:var(--surface,#121a26);border:1px solid var(--line,#2a3648);border-radius:14px;overflow:hidden;box-shadow:0 18px 44px rgba(0,0,0,.45);max-height:340px;overflow-y:auto}
        .airport-input-result{display:flex;justify-content:space-between;gap:14px;align-items:baseline;width:100%;text-align:left;padding:12px 16px;background:transparent;border:0;color:inherit;cursor:pointer;font-size:15px;min-height:48px}
        .airport-input-result span{opacity:.65;font-size:13px;text-align:right}
        .airport-input-result.is-highlighted,.airport-input-result:hover{background:rgba(63,134,255,.16)}
      `}</style>
    </span>
  );
}
