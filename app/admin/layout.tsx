import type { Metadata } from 'next';
import AdminAppChrome from './admin-app-chrome';

export const metadata: Metadata = {
  title: { absolute: 'TripSignal Admin' },
  applicationName: 'TripSignal Admin',
  manifest: '/admin-manifest.webmanifest',
  themeColor: '#0B0F14',
  appleWebApp: { capable: true, title: 'TripSignal Admin', statusBarStyle: 'black-translucent' },
  icons: { apple: '/admin-apple-touch-icon.png', icon: '/admin-icon-192.png', shortcut: '/admin-icon-192.png' },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <><AdminAppChrome />{children}</>;
}
