import type { Metadata } from 'next';
import AdminAppChrome from './admin-app-chrome';

export const metadata: Metadata = {
  title: 'TripSignal Admin',
  manifest: '/admin-manifest.webmanifest',
  themeColor: '#0B0F14',
  appleWebApp: { capable: true, title: 'TS Admin', statusBarStyle: 'black-translucent' },
  icons: { apple: '/admin-apple-touch-icon.png', icon: '/admin-icon-192.png' },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}<AdminAppChrome /></>;
}
