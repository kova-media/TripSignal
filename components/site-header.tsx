'use client';

import { useEffect, useState } from 'react';
import Brand from '@/components/brand';
import HeaderMenu from '@/components/header-menu';

type SiteHeaderProps = { backHref?: string; backLabel?: string; primaryHref?: string; primaryLabel?: string; authenticated?: boolean; hideProfile?: boolean; pro?: boolean };

// Header auth state is centralized here: pages that already know the
// session pass `authenticated`/`pro`; every other page resolves the real
// session from /api/auth/me. Until that resolves, render a neutral
// placeholder — never "Sign in" — so signed-in users never see a
// signed-out header flash on any page.
export default function SiteHeader({ backHref, backLabel, primaryHref, primaryLabel, authenticated, hideProfile = false, pro }: SiteHeaderProps) {
  const [auth, setAuth] = useState<boolean | null>(authenticated ?? null);
  const [isPro, setIsPro] = useState<boolean>(pro ?? false);

  useEffect(() => {
    if (authenticated !== undefined && pro !== undefined) return;
    let cancelled = false;
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (authenticated === undefined) setAuth(Boolean(data?.authenticated));
        if (pro === undefined) setIsPro(Boolean(data?.isPro));
      })
      .catch(() => { if (!cancelled && authenticated === undefined) setAuth(false); });
    return () => { cancelled = true; };
  }, [authenticated, pro]);

  return <nav className="nav shell site-header"><a className="brand-link site-header-brand" href="/" aria-label="TripSignal home"><Brand pro={isPro} /></a><div className="nav-actions site-header-actions">{backHref && backLabel ? <a className="text-link site-header-back" href={backHref}>{backLabel}</a> : null}{auth === true && !hideProfile ? <a className="text-link site-header-account" href="/profile">Profile</a> : null}{auth === true ? <form method="post" action="/api/auth/signout" style={{ display: 'contents' }}><button className="text-button site-header-signin" type="submit">Sign out</button></form> : auth === false ? <a className="text-button site-header-signin" href="/signin">Sign in</a> : <span className="text-button site-header-signin" aria-hidden="true" style={{ visibility: 'hidden' }}>Sign in</span>}{primaryHref && primaryLabel && primaryLabel !== 'Profile' ? <a className="button button-primary site-header-primary" href={primaryHref}>{primaryLabel}</a> : !backHref && auth === false ? <a className="button button-primary site-header-primary" href="/alerts">Create alert</a> : null}</div><HeaderMenu /></nav>;
}
