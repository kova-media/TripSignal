'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { SITE_NAV_COLUMNS } from '@/lib/site-nav';

/**
 * Header Menu (Damian, Dec 16, 2026): the four footer groups — Product,
 * Tools, Explore, Company — reachable from the top of every page, not just
 * the footer. Opens a dropdown panel; each group expands accordion-style
 * to its links. Link data is shared with the footer via lib/site-nav.ts.
 *
 * Sits outside .site-header-actions on purpose: mobile CSS hides the
 * actions block (bottom tab bar covers Profile/Create), but the Menu must
 * stay visible top-right on phones too.
 *
 * The panel and every group's links always render in the DOM, hidden by
 * CSS when closed (Damian, Dec 16, 2026): after the footer columns were
 * condensed away, click-only rendering meant crawlers no longer saw the
 * Product/Tools/Explore links in served HTML. Closed state is
 * display:none plus aria-hidden and tabIndex -1, so it is invisible,
 * non-interactive, and out of the tab order until opened.
 */
export default function HeaderMenu() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  function close(refocus = false) {
    setOpen(false);
    setExpanded(null);
    if (refocus) buttonRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        close();
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') close(true);
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className="header-menu" ref={wrapRef}>
      <button
        ref={buttonRef}
        type="button"
        className="header-menu-button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={panelId}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <svg
          className="header-menu-icon"
          viewBox="0 0 24 24"
          width="17"
          height="17"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        Menu
        <svg
          className={`header-menu-chevron${open ? ' is-open' : ''}`}
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div
        className={`header-menu-panel${open ? '' : ' is-closed'}`}
        id={panelId}
        role="navigation"
        aria-label="Site menu"
        aria-hidden={!open}
      >
        {SITE_NAV_COLUMNS.map((column) => {
          const isExpanded = expanded === column.heading;
          const groupId = `${panelId}-${column.heading.toLowerCase()}`;
          return (
            <div className="header-menu-group" key={column.heading}>
              <button
                type="button"
                className="header-menu-group-button"
                aria-expanded={isExpanded}
                aria-controls={groupId}
                tabIndex={open ? 0 : -1}
                onClick={() => setExpanded(isExpanded ? null : column.heading)}
              >
                {column.heading}
                <svg
                  className={`header-menu-chevron${isExpanded ? ' is-open' : ''}`}
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <ul
                className={`header-menu-links${isExpanded ? '' : ' is-collapsed'}`}
                id={groupId}
                aria-hidden={!isExpanded}
              >
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      tabIndex={open && isExpanded ? 0 : -1}
                      onClick={() => close()}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
