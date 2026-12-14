import type { Metadata } from 'next';
import Image from 'next/image';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { CITY_PHOTOS, cityPhotoUrl } from '@/lib/city-photos';
import '../legal.css';

export const metadata: Metadata = {
  alternates: { canonical: 'https://tripsignal.travel/credits' },
  title: 'Photo credits — TripSignal',
  description:
    'Credits for the city photography used across TripSignal destination, airport, and layover pages, with photographer names and source links.',
};

export default function CreditsPage() {
  const photos = Object.entries(CITY_PHOTOS).sort((a, b) =>
    a[1].city.localeCompare(b[1].city),
  );

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal · Credits</p>
          <h1>Photo credits</h1>
          <p>
            The city photos on our destination, airport, and layover pages come from Pexels
            photographers. Here is every photo we use, with credit to the person who took it.
          </p>
        </header>
        <div className="legal-body">
          <ul className="credits-list">
            {photos.map(([code, photo]) => (
              <li key={code} className="credits-item">
                <span className="credits-thumb">
                  <Image
                    src={cityPhotoUrl(photo, 320)}
                    alt={photo.alt}
                    width={320}
                    height={180}
                    sizes="120px"
                    loading="lazy"
                    style={{ objectPosition: photo.focal }}
                  />
                </span>
                <span>
                  <strong>
                    {photo.city} ({code})
                  </strong>
                  <span className="credits-meta">
                    Photo by{' '}
                    <a href={photo.source} target="_blank" rel="noopener noreferrer">
                      {photo.photographer}
                    </a>{' '}
                    · Pexels
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </article>
      <SiteFooter />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Credits', path: '/credits' },
        ])}
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .credits-list{list-style:none;padding:0;margin:0;display:grid;gap:14px}
        .credits-item{display:flex;gap:16px;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 16px 12px 12px}
        .credits-thumb{flex:none;width:120px;height:68px;border-radius:10px;overflow:hidden}
        .credits-thumb img{display:block;width:100%;height:100%;object-fit:cover}
        .credits-item strong{display:block;color:var(--ink);font-size:15px}
        .credits-meta{display:block;color:var(--muted);font-size:13px;margin-top:3px}
      `,
        }}
      />
    </main>
  );
}
