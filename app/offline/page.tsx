import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';

export const metadata: Metadata = {
  title: 'Offline',
  description: 'TripSignal is offline on this device. Fare alerts keep watching on our servers.',
  alternates: { canonical: 'https://tripsignal.travel/offline' },
  robots: { index: false, follow: true },
};

export default function OfflinePage() {
  return (
    <main>
      <SiteHeader />
      <section className="shell" style={{ padding: '72px 0', textAlign: 'center' }}>
        <img src="/icon-192.png" alt="" width={72} height={72} style={{ borderRadius: 18 }} />
        <h1>You&rsquo;re offline.</h1>
        <p>Your fare alerts still watch on our servers, and the email still goes out when a fare drops. Reconnect and this page will load normally.</p>
        <p><a className="button button-primary" href="/">Back to TripSignal</a></p>
      </section>
      <SiteFooter />
    </main>
  );
}
