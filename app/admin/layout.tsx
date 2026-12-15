import type { Metadata } from 'next';
import AdminAppChrome from './admin-app-chrome';

// Admin must render per-request so root generateMetadata sees x-pathname
// and emits the admin manifest; a prerendered admin page bakes in the
// root manifest and iOS captures start_url "/".
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'TripSignal Admin' },
  applicationName: 'TripSignal Admin',
  manifest: '/admin-manifest-v3.webmanifest',
  themeColor: '#0B0F14',
  appleWebApp: { capable: true, title: 'TripSignal Admin', statusBarStyle: 'black-translucent' },
  icons: { apple: '/admin-apple-touch-icon.png', icon: '/admin-icon-192.png', shortcut: '/admin-icon-192.png' },
  robots: { index: false, follow: false },
  other: { 'mobile-web-app-capable': 'yes', 'apple-mobile-web-app-capable': 'yes' },
};

const adminIdentityScript = `(() => { var m=document.querySelector('link[rel="manifest"]'); if(m) m.setAttribute('href','/admin-manifest-v3.webmanifest'); var a=document.querySelector('link[rel="apple-touch-icon"]'); if(a) a.setAttribute('href','/admin-apple-touch-icon.png'); var t=document.querySelector('meta[name="apple-mobile-web-app-title"]'); if(t) t.setAttribute('content','TripSignal Admin'); })();`;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <><script dangerouslySetInnerHTML={{ __html: adminIdentityScript }} /><AdminAppChrome />{children}</>;
}
