import Image from 'next/image';
import { cityPhotoUrl, getCityPhoto } from '@/lib/city-photos';

/** Hero banner for destination / airport hub / layover detail pages. */
export function CityHero({ code, label }: { code: string; label?: string }) {
  const photo = getCityPhoto(code);
  if (!photo) return null;
  return (
    <figure className="city-hero">
      <Image
        src={cityPhotoUrl(photo, 1600)}
        alt={photo.alt}
        width={1600}
        height={900}
        sizes="(max-width: 900px) 100vw, 1200px"
        priority={false}
        style={{ objectPosition: photo.focal }}
      />
      <figcaption>
        <strong>{label ?? photo.city}</strong>
        <span className="city-credit">
          Photo by{' '}
          <a href={photo.source} target="_blank" rel="noopener noreferrer">
            {photo.photographer}
          </a>{' '}
          · Pexels
        </span>
      </figcaption>
    </figure>
  );
}

/** Card-top thumbnail with overlaid "City · CODE" label; gradient fallback. */
export function CardPhoto({ code, label }: { code: string; label?: string }) {
  const photo = getCityPhoto(code);
  const text = label ? `${label} · ${code}` : code;
  return (
    <span className="card-photo">
      {photo ? (
        <Image
          src={cityPhotoUrl(photo, 640)}
          alt={photo.alt}
          width={640}
          height={360}
          sizes="(max-width: 700px) 50vw, 320px"
          loading="lazy"
          style={{ objectPosition: photo.focal }}
        />
      ) : (
        <span className="card-photo-fallback" aria-hidden="true">{code}</span>
      )}
      <span className="card-photo-label">{text}</span>
    </span>
  );
}

/** Small thumb for layover index rows. */
export function LayoverThumb({ code }: { code: string }) {
  const photo = getCityPhoto(code);
  if (!photo) return null;
  return (
    <span className="layover-thumb">
      <Image
        src={cityPhotoUrl(photo, 320)}
        alt={photo.alt}
        width={320}
        height={180}
        sizes="104px"
        loading="lazy"
        style={{ objectPosition: photo.focal }}
      />
    </span>
  );
}
