import Image from 'next/image';
import { cityPhotoUrl, getCityPhoto, type CityPhoto } from '@/lib/city-photos';

// Shared imagery for the tool/guide pages (Dec 15, 2026 design polish).
// Only verified photos from lib/city-photos.ts are ever shown, labelled
// with the city they actually depict; airports without a verified photo
// get a branded gradient + code, never another city's picture. Credits
// ride along in a small line under each strip and on /credits.

function uniquePhotos(codes: string[]): Array<{ code: string; photo: CityPhoto }> {
  const seen = new Set<string>();
  const out: Array<{ code: string; photo: CityPhoto }> = [];
  for (const raw of codes) {
    const code = raw.trim().toUpperCase();
    if (seen.has(code)) continue;
    const photo = getCityPhoto(code);
    if (!photo) continue;
    seen.add(code);
    out.push({ code, photo });
  }
  return out;
}

export function PhotoCreditLine({ codes }: { codes: string[] }) {
  const photos = uniquePhotos(codes);
  if (!photos.length) return null;
  return (
    <p className="photo-credit-line">
      Photos:{' '}
      {photos.map(({ code, photo }, i) => (
        <span key={code}>
          {i > 0 ? ' · ' : ''}
          {photo.city} by{' '}
          <a href={photo.source} target="_blank" rel="noopener noreferrer">
            {photo.photographer}
          </a>
        </span>
      ))}{' '}
      via Pexels — <a href="/credits">all photo credits</a>
    </p>
  );
}

/** Row of labelled city-photo tiles. Pass hrefFor to link each tile. */
export function PhotoStrip({
  codes,
  hrefFor,
  subFor,
}: {
  codes: string[];
  hrefFor?: (code: string) => string | null;
  subFor?: (code: string) => string | null;
}) {
  const photos = uniquePhotos(codes).slice(0, 4);
  if (!photos.length) return null;
  return (
    <>
      <div className="photo-strip" aria-label="Destination photos">
        {photos.map(({ code, photo }) => {
          const href = hrefFor?.(code) ?? `/destinations/${code}`;
          const sub = subFor?.(code) ?? code;
          const inner = (
            <>
              <Image
                src={cityPhotoUrl(photo, 640)}
                alt={photo.alt}
                width={640}
                height={360}
                sizes="(max-width: 900px) 50vw, 300px"
                loading="lazy"
                style={{ objectPosition: photo.focal }}
              />
              <span>
                {photo.city}
                {sub ? <small>{sub}</small> : null}
              </span>
            </>
          );
          return href ? (
            <a key={code} className="photo-strip-tile" href={href}>
              {inner}
            </a>
          ) : (
            <span key={code} className="photo-strip-tile">
              {inner}
            </span>
          );
        })}
      </div>
      <PhotoCreditLine codes={photos.map((p) => p.code)} />
    </>
  );
}

/**
 * Card-top thumbnail for a destination code, with an optional badge
 * (e.g. "-23%") and city caption. Falls back to a blue gradient with
 * the airport code when no verified photo exists for it.
 */
export function CardThumb({
  code,
  badge,
  caption,
}: {
  code: string;
  badge?: string | null;
  caption?: string | null;
}) {
  const normalized = code.trim().toUpperCase();
  const photo = /^[A-Z]{3}$/.test(normalized) ? getCityPhoto(normalized) : null;
  return (
    <span className="card-thumb">
      {photo ? (
        <Image
          src={cityPhotoUrl(photo, 800)}
          alt={photo.alt}
          width={800}
          height={450}
          sizes="(max-width: 900px) 100vw, 600px"
          loading="lazy"
          style={{ objectPosition: photo.focal }}
        />
      ) : (
        <span className="card-thumb-fallback" aria-hidden="true">
          {normalized}
        </span>
      )}
      {caption ? <span className="card-thumb-city">{caption}</span> : null}
      {badge ? <span className="card-thumb-badge">{badge}</span> : null}
    </span>
  );
}
