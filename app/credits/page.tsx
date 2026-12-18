import type { Metadata } from 'next';
import Image from 'next/image';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { CITY_PHOTOS, cityPhotoUrl } from '@/lib/city-photos';
import '../legal.css';
import '../listing-cards.css';
import { TOPIC_PHOTOS, topicPhotoUrl } from '@/lib/topic-photos';
import { SMALL_AIRPORT_PHOTOS } from '@/lib/small-airport-photos';
import { SMALL_AIRPORT_GUIDES } from '@/lib/small-airport-guides';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Photo credits",
  description: "Credits for the city photography used across TripSignal destination, airport, and layover pages, with photographer names and source links.",
  path: "/credits",
});

export default function CreditsPage() {
  const photos = Object.entries(CITY_PHOTOS).sort((a, b) =>
    a[1].city.localeCompare(b[1].city),
  );

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell listing-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal · Credits</p>
          <h1>Photo credits</h1>
          <p>
            The city photos across TripSignal come from Pexels photographers, and the small-airport
            terminal photos come from Wikimedia Commons. Here is every photo we use, with credit
            to the person who took it.
          </p>
        </header>
        <div className="legal-body listing-body">
          <ul className="credits-list">
            {photos.map(([code, photo]) => (
              <li key={code} className="credits-item">
                <span className="credits-thumb">
                  <Image
                    src={cityPhotoUrl(photo, 128)}
                    alt={photo.alt}
                    width={128}
                    height={96}
                    sizes="64px"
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
          <h2 style={{ marginTop: 44 }}>Small airport terminals</h2>
          <ul className="credits-list">
            {Object.entries(SMALL_AIRPORT_PHOTOS).map(([code, photo]) => {
              const g = SMALL_AIRPORT_GUIDES.find((x) => x.code === code);
              return (
                <li key={code} className="credits-item">
                  <span className="credits-thumb">
                    <Image src={photo.image} alt={photo.alt} width={128} height={96} sizes="64px" loading="lazy" style={{ objectPosition: photo.focal }} />
                  </span>
                  <span>
                    <strong>{g ? `${g.city}, ${g.state}` : code} ({code})</strong>
                    <span className="credits-meta">Photo by <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.photographer}</a> · {photo.license} · Wikimedia Commons</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <h2 style={{ marginTop: 44 }}>Guides and blog</h2>
          <ul className="credits-list">
            {Object.values(TOPIC_PHOTOS).map((photo) => (
              <li key={photo.source} className="credits-item">
                <span className="credits-thumb">
                  <Image src={topicPhotoUrl(photo, 128)} alt={photo.alt} width={128} height={96} sizes="64px" loading="lazy" style={{ objectPosition: photo.focal }} />
                </span>
                <span>
                  <strong>{photo.label}</strong>
                  <span className="credits-meta">
                    Photo by{' '}
                    <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.photographer}</a>{' '}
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
        /* Dense credit rows (Dec 17, 2026): this page is a reference list,
           and with photos for every covered airport it runs past a
           hundred entries. Small thumbs, tight rows, no big cards. */
        .credits-list{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:28px}
        .credits-item{display:flex;align-items:center;gap:12px;padding:7px 0;border-bottom:1px solid var(--line);min-width:0}
        .credits-thumb{flex:0 0 64px;width:64px;height:44px;border-radius:7px;overflow:hidden}
        .credits-thumb img{display:block;width:100%;height:100%;object-fit:cover}
        .credits-item strong{display:block;color:var(--ink);font-size:13.5px;line-height:1.3}
        .credits-meta{display:block;color:var(--muted);font-size:12px;line-height:1.35;margin-top:1px}
        @media(max-width:720px){.credits-list{grid-template-columns:1fr}.credits-thumb{flex-basis:56px;width:56px;height:40px}}
      `,
        }}
      />
    </main>
  );
}
