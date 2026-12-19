'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './admin.module.css';

type BeforeInstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export default function AdminAppChrome() {
  const pathname = usePathname();
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [standalone, setStandalone] = useState(false);
  const [dismissed, setDismissed] = useState(true);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    setStandalone(window.matchMedia('(display-mode: standalone)').matches || Boolean((navigator as unknown as { standalone?: boolean }).standalone));
    setIsIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
    try { setDismissed(localStorage.getItem('ts-admin-install-dismissed') === '1'); } catch { setDismissed(false); }
    const handler = (e: Event) => { e.preventDefault(); setInstallEvent(e as BeforeInstallPromptEvent); };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const dismiss = () => { setDismissed(true); try { localStorage.setItem('ts-admin-install-dismissed', '1'); } catch { /* ignore */ } };
  const tabs = [
    { href: '/admin', label: 'Operations', short: 'Ops', active: pathname === '/admin' },
    { href: '/admin/analytics', label: 'Analytics', active: pathname.startsWith('/admin/analytics') },
    { href: '/admin/health', label: 'Health', active: pathname.startsWith('/admin/health') },
    { href: '/admin/users', label: 'Users', active: pathname.startsWith('/admin/users') },
    { href: '/admin/alerts', label: 'Alerts', active: pathname.startsWith('/admin/alerts') },
  ];
  return <>
    {!standalone && !dismissed && (installEvent || isIos) && (
      <div className={styles.installBanner}>
        <span>{installEvent ? 'Install TripSignal Admin as its own app.' : 'Install: Share → Add to Home Screen. Separate icon from the main app.'}</span>
        {installEvent && <button type="button" onClick={async () => { await installEvent.prompt(); const choice = await installEvent.userChoice; if (choice.outcome === 'accepted') dismiss(); }}>Install</button>}
        <button type="button" aria-label="Dismiss" onClick={dismiss}>×</button>
      </div>
    )}
    <nav className={styles.adminTabBar} aria-label="Admin">
      {tabs.map((tab) => <Link key={tab.href} href={tab.href} aria-label={tab.label} aria-current={tab.active ? 'page' : undefined} className={tab.active ? styles.tabActive : ''}>{'short' in tab ? <><span className={styles.tabFull}>{tab.label}</span><span className={styles.tabShort}>{tab.short}</span></> : tab.label}</Link>)}
    </nav>
  </>;
}
