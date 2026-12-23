import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import '../../legal.css';
import '../../article-hero.css';
import ArticleHero from '@/components/article-hero';
import { articleOgImage } from '@/lib/article-heroes';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "What to do on a long layover",
  description: "What to do on a long layover: when leaving the airport works, when to stay put, and layover guides for 104 airports with minimum times.",
  path: "/blog/what-to-do-on-a-long-layover",
  type: 'article',
  image: articleOgImage('what-to-do-on-a-long-layover'),
});

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'What to do on a long layover',
  description: 'What to do on a long layover: when leaving the airport works, when to stay put, and layover guides for 104 airports.',
  datePublished: '2026-12-15',
  mainEntityOfPage: 'https://tripsignal.travel/blog/what-to-do-on-a-long-layover',
  url: 'https://tripsignal.travel/blog/what-to-do-on-a-long-layover',
  image: articleOgImage('what-to-do-on-a-long-layover').url,
  author: { '@id': 'https://tripsignal.travel/#organization' },
  publisher: { '@id': 'https://tripsignal.travel/#organization' },
};
const breadcrumbJsonLdData = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: 'What to do on a long layover', path: '/blog/what-to-do-on-a-long-layover' },
]);

export default function WhatToDoOnALongLayoverPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal blog</p>
          <h1>What to do on a long layover</h1>
          <p>A long layover is either a free city visit or an expensive mistake. The difference is arithmetic, not enthusiasm.</p>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>December 15, 2026</p>
        </header>
        <ArticleHero slug="what-to-do-on-a-long-layover" />
        <div className="legal-body">
          <section>
            <h2>Do the arithmetic first</h2>
            <ul>
              <li>Start with the full layover length, then subtract getting off the plane and out of the airport.</li>
              <li>Subtract travel into the city, and the same travel back.</li>
              <li>Subtract security again, with a real buffer. Lines are not predictable.</li>
              <li>What is left is your visit. If it is under an hour, stay at the airport.</li>
            </ul>
            <p>
              Our <a href="/layovers">layover guides</a> do this math for 104 airports:
              how to get into the city, what fits in 4, 8, or 12 hours, and the
              minimum layover we would risk leaving on. Minimums are conservative on
              purpose. They assume you exit security, travel both ways, and re-clear
              security with time to spare.
            </p>
          </section>
          <section>
            <h2>Airports where leaving works well</h2>
            <ul>
              <li><a href="/layovers/ATL">Atlanta (ATL)</a>: 5 hours minimum. MARTA trains run from the domestic terminal to downtown in about 17 minutes.</li>
              <li><a href="/layovers/LAS">Las Vegas (LAS)</a>: 4 hours minimum. The Strip is minutes from the airport.</li>
              <li><a href="/layovers/SFO">San Francisco (SFO)</a>: 5 hours minimum. BART runs straight downtown in about 30 minutes.</li>
              <li><a href="/layovers/SEA">Seattle (SEA)</a>: 6 hours minimum. Light rail to downtown takes about 38 minutes.</li>
              <li><a href="/layovers/ORD">Chicago O&apos;Hare (ORD)</a>: 6 hours minimum. The train is predictable, but the Loop is 40-plus minutes each way.</li>
            </ul>
          </section>
          <section>
            <h2>Airports where you need real time</h2>
            <ul>
              <li><a href="/layovers/DEN">Denver (DEN)</a>: 6 hours minimum. Great train, long ride.</li>
              <li><a href="/layovers/DFW">Dallas-Fort Worth (DFW)</a>: 7 hours minimum. Two downtowns, both about 50 minutes by rail.</li>
              <li><a href="/layovers/LAX">Los Angeles (LAX)</a>: 7 hours minimum. Downtown is far and traffic exposed. The beach cities are the smarter exit.</li>
              <li><a href="/layovers/JFK">New York JFK</a>: 6 hours minimum. AirTrain plus LIRR reaches Midtown in about 30 minutes, if the layover is long enough for JFK itself.</li>
            </ul>
            <p>
              None of these are bad layovers. They are just honest about distance.
              A 5 hour layover at one of them is a lounge and a good meal, not a city.
            </p>
          </section>
          <section>
            <h2>If you stay at the airport</h2>
            <ul>
              <li>Check the <a href="/lounges">lounges at your airport</a> before you land, not after.</li>
              <li>Use the <a href="/lounge-access">lounge access checker</a> to see which ones your cards or memberships open.</li>
              <li>Walk the terminal, eat a real meal, and protect your sleep if the next flight is long.</li>
              <li>Keep your boarding pass, ID, and medication with you if you do leave. Checked bags usually stay checked on one ticket, but confirm at check-in.</li>
            </ul>
          </section>
          <section>
            <h2>Before you leave, confirm three things</h2>
            <ul>
              <li>Your next flight departs from the same airport you landed at.</li>
              <li>You are allowed to enter the country or city you are connecting through, if that applies.</li>
              <li>You know the last train or ride back that still gets you through security in time.</li>
            </ul>
            <p>
              Then pick one plan, not three. One neighborhood, one meal, one sight.
              The layover you remember fondly is the one that ended with you at the
              gate early, not the one that squeezed in a second stop. Start with the{' '}
              <a href="/layovers">layover guide for your airport</a> and build from
              its 4, 8, or 12 hour plan.
            </p>
          </section>
        </div>
      </article>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <JsonLd data={breadcrumbJsonLdData} />
    </main>
  );
}
