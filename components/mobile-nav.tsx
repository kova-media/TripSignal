'use client';

import { usePathname } from 'next/navigation';

const HIDDEN_PREFIXES = ['/admin', '/signin', '/signup', '/reset', '/embed', '/offline'];

function Icon({ d, plus }: { d?: string; plus?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {plus ? <path d="M12 5v14M5 12h14" /> : <path d={d} />}
    </svg>
  );
}

const ITEMS = [
  { href: '/', label: 'Home', d: 'm3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' },
  { href: '/deals', label: 'Deals', d: 'M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z' },
  { href: '/alerts', label: 'Create', plus: true },
  { href: '/destinations', label: 'Places', d: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z' },
  { href: '/profile', label: 'Profile', d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z' },
] as const;

/** App-style bottom tab bar, mobile only (CSS hides it above 820px). */
export default function MobileNav() {
  const pathname = usePathname() || '/';
  if (HIDDEN_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <nav className="mobile-tabbar" aria-label="Primary">
      {ITEMS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className={`mobile-tab${'plus' in item && item.plus ? ' mobile-tab-create' : ''}${isActive(item.href) ? ' is-active' : ''}`}
          aria-current={isActive(item.href) ? 'page' : undefined}
        >
          <span className="mobile-tab-icon">
            <Icon d={'d' in item ? item.d : undefined} plus={'plus' in item ? item.plus : false} />
                      </span>
          <span className="mobile-tab-label">{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
