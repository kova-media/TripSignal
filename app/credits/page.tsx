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
            The photos across TripSignal come from Pexels photographers. Here is every photo we
            use, with credit to the person who took it.
          </p>
        </header>
        <div className="legal-body listing-body">
          <ul className="credits-list">
            {photos.map(([code, photo]) => (
              <li key={code} className="credits-item">
                <span className="credits-thumb">
                  <Image
                    src={cityPhotoUrl(photo, 320)}
                    alt={photo.alt}
                    width={320}
                    height={180}
                    sizes="(max-width: 640px) 50vw, 400px"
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
          <h2 style={{ marginTop: 44 }}>Guides and blog</h2>
          <ul className="credits-list">
            {Object.values(TOPIC_PHOTOS).map((photo) => (
              <li key={photo.source} className="credits-item">
                <span className="credits-thumb">
                  <Image src={topicPhotoUrl(photo, 480)} alt={photo.alt} width={480} height={270} sizes="(max-width: 640px) 100vw, 400px" loading="lazy" style={{ objectPosition: photo.focal }} />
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
        .credits-list{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
        .credits-item{display:flex;flex-direction:column;gap:0;background:var(--surface);border:1px solid var(--line);border-radius:16px;overflow:hidden}.credits-item>span:last-child{padding:13px 16px 15px}
        .credits-thumb{display:block;height:150px;overflow:hidden}@media(max-width:980px){.credits-list{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:640px){.credits-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.credits-thumb{height:84px}.credits-item>span:last-child{padding:10px 12px}}
        .credits-thumb img{display:block;width:100%;height:100%;object-fit:cover}
        .credits-item strong{display:block;color:var(--ink);font-size:15px}
        .credits-meta{display:block;color:var(--muted);font-size:13px;margin-top:3px}
      `,
        }}
      />
    </main>
  );
}
