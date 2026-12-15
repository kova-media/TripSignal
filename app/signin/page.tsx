import type { Metadata } from 'next';
import SignInForm from './signin-form';

export async function generateMetadata({ searchParams }: { searchParams?: Promise<{ next?: string }> }): Promise<Metadata> {
  const next = (await searchParams)?.next ?? '';
  if (next === '/admin' || next.startsWith('/admin/')) {
    return {
      title: { absolute: 'TripSignal Admin' },
      applicationName: 'TripSignal Admin',
      manifest: '/admin-manifest.webmanifest',
      themeColor: '#0B0F14',
      appleWebApp: { capable: true, title: 'TripSignal Admin', statusBarStyle: 'black-translucent' },
      icons: { apple: '/admin-apple-touch-icon.png', icon: '/admin-icon-192.png', shortcut: '/admin-icon-192.png' },
      robots: { index: false, follow: false },
    };
  }
  return { title: 'Sign in', robots: { index: false, follow: true } };
}

export default function SignInPage() {
  return <SignInForm />;
}
