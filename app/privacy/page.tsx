import type { Metadata } from 'next';
import Brand from '@/components/brand';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import '../legal.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "TripSignal privacy policy covering account information, flight watch criteria, alerts, billing and service data.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Privacy Policy</h1>
          <p>This policy explains what information TripSignal collects, how it is used, and the choices available to you when you use the service.</p>
        </header>
        <div className="legal-body">
          <h2>1. Information we collect</h2>
          <p>When you use TripSignal, we may collect information you provide directly and information generated while the service operates.</p>
          <ul>
            <li>Account information, such as your email address and name if you provide one.</li>
            <li>Flight watch information, such as origin, destination, dates or travel windows, cabin, stop preferences and target price.</li>
            <li>Alert and service history, such as when a watch was checked and when a qualifying signal was sent.</li>
            <li>Subscription and billing information needed to manage paid access. Payment card details are handled by the payment provider rather than stored directly by TripSignal.</li>
            <li>Technical information needed to operate and secure the service, such as session information and limited request or device information.</li>
            <li>Analytics about how the site gets used, which we collect ourselves: the pages you view, the tools you use, the site or campaign that sent you, your device type, browser and screen size, and approximate location. Section 8 explains exactly how this works and how to turn it off.</li>
            <li>Approximate location (city, region and country) derived from your IP address, stored when you sign up, sign in or create a watch, for operations and analytics. TripSignal does not store precise GPS location; the optional "Use my location" airport finder runs in your browser and your coordinates are not sent to or stored by TripSignal.</li>
          </ul>

          <h2>2. How we use information</h2>
          <p>We use information to create and operate your account, monitor the flight criteria you choose, send requested alerts, provide paid features, process billing, maintain security, troubleshoot the service, and improve TripSignal.</p>

          <h2>3. Email alerts</h2>
          <p>If you create a flight watch, we use your email address to deliver the alerts associated with that watch and other necessary service communications. TripSignal does not need your email address for unrelated marketing unless you separately choose to receive such communications.</p>

          <h2>4. Payments</h2>
          <p>Paid subscriptions are processed through our payment provider. TripSignal receives the information necessary to identify the customer and subscription status, but payment card information is handled by the payment provider.</p>

          <h2>5. Service providers</h2>
          <p>TripSignal uses third-party providers to operate parts of the service, including payment processing, transactional email, hosting and infrastructure, and flight or fare data. Those providers may process information as necessary to provide their services to TripSignal.</p>
          <p>Pages also load Google Analytics 4, Vercel Analytics, and a Travelpayouts script that handles travel affiliate links. Those are other companies&rsquo; scripts running in your browser, and what they collect is governed by their own privacy policies. We mention them here rather than pretending our own analytics are the only thing on the page.</p>

          <h2>6. Data retention</h2>
          <p>We retain account, watch and service information for as long as reasonably necessary to provide the service, maintain records, resolve disputes, enforce our terms, and meet legal or security requirements. You may request deletion of your account information, subject to information we are required or permitted to retain.</p>

          <h2>7. Security</h2>
          <p>TripSignal uses reasonable technical and organizational measures intended to protect account and service information. No internet service can guarantee absolute security.</p>

          <h2>8. Cookies, sessions and analytics</h2>
          <p>TripSignal may use cookies or similar browser storage mechanisms that are necessary to keep you signed in, maintain sessions, remember service preferences, and protect the service. Disabling required browser storage may prevent parts of the service from working correctly.</p>
          <p>We also run our own analytics, on our own server, so we can tell which pages and tools people actually use without handing that question to an ad company. Here is what it does, plainly:</p>
          <ul>
            <li>Your browser invents a random anonymous id and keeps it in browser storage, along with a second id for the current visit that disappears when you close the tab. We store only a one-way hash of the anonymous id, so the value in our database can&rsquo;t be turned back into the id in your browser. Clearing your browser storage erases it, and the next visit simply looks like a new visitor.</li>
            <li>We record the page path, the tool or filter you used, the referring site or campaign tags that brought you in, your device type, browser, operating system and screen width, and whether a watch, account or subscription was created. A quiet once-a-minute signal while a page is visible tells us how many people are on the site right now.</li>
            <li>We do not store your IP address. Location is approximate only — city, region and country, worked out by our host from the connection — never coordinates and never GPS.</li>
            <li>Page paths are stored without their query strings, and analytics records don&rsquo;t carry your email address, name, or payment details. The price you type into a tool and the text you type into a search box aren&rsquo;t recorded either.</li>
          </ul>
          <p>If your browser sends Do Not Track or Global Privacy Control, our analytics respect it completely: nothing is recorded, and the anonymous id isn&rsquo;t even created. That promise covers the analytics we run ourselves. Google Analytics and the other third-party scripts named in section 5 make their own decisions about those signals, and a browser or extension that blocks trackers is the reliable way to stop them.</p>

          <h2>9. Your choices</h2>
          <p>You can stop using TripSignal at any time. You may also contact us to request access to, correction of, or deletion of personal information associated with your account, subject to applicable law and legitimate retention requirements.</p>

          <h2>10. Children's privacy</h2>
          <p>TripSignal is not directed to children under 13, and we do not knowingly collect personal information from children under 13.</p>

          <h2>11. Changes to this policy</h2>
          <p>We may update this Privacy Policy when the service or applicable requirements change. The current version will be published on this page.</p>

          <h2>12. Contact</h2>
          <p>Privacy questions or requests can be sent through the <a href="/contact">TripSignal contact form</a>.</p>
        </div>
      </article>
            <SiteFooter />
    </main>
  );
}
