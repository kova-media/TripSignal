import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import InstallApp from '@/components/install-app';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Install the TripSignal app',
  description: 'Install TripSignal on your phone for push fare alerts. Free, no app store needed.',
  path: '/install',
});

export default function InstallPage() {
  return (
    <main>
      <SiteHeader />
      <section className="shell" style={{ padding: '56px 0', maxWidth: 760 }}>
        <p className="section-kicker">TripSignal app</p>
        <h1>Install the app, get push fare alerts.</h1>
        <p>
          TripSignal installs straight from the browser, free, with no app store account.
          Once it is on your home screen, enable push alerts in your profile and fare drops
          land as notifications alongside the email.
        </p>
        <InstallApp alwaysShow />
        <h2>On iPhone or iPad</h2>
        <p>Tap the Share button in Safari, choose “Add to Home Screen”, then open TripSignal from the new icon and turn on push alerts in your profile. Apple only allows push for installed apps.</p>
        <h2>On Android</h2>
        <p>Tap Install above, or open the Chrome menu and choose “Install app”. Then enable push alerts in your profile.</p>
      </section>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Install the TripSignal app', path: '/install' }])} />
    </main>
  );
}
