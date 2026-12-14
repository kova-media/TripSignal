import Image from 'next/image';
import { CITY_PHOTOS, cityPhotoUrl } from '@/lib/city-photos';

const FEATURED = ['LAS', 'MIA', 'CUN', 'DEN', 'BNA', 'MCO', 'SEA', 'ORD'] as const;

/** Photo strip of tracked destinations on the homepage. */
export default function HomeDestinations() {
  return (
    <section className="home-destinations shell" aria-label="Popular destinations">
      <div className="home-destinations-head">
        <div>
          <p className="section-kicker">Where to?</p>
          <h2>Destinations we watch every day.</h2>
          <p>
            Fare drops and cheapest origins for the places people actually fly. Pick one and set
            a target price.
          </p>
        </div>
        <a className="text-link" href="/destinations">
          All destinations
        </a>
      </div>
      <div className="home-dest-grid">
        {FEATURED.map((code) => {
          const photo = CITY_PHOTOS[code];
          return (
            <a className="home-dest-card" href={`/destinations/${code}`} key={code}>
              <Image
                src={cityPhotoUrl(photo, 720)}
                alt={photo.alt}
                width={720}
                height={405}
                sizes="(max-width: 640px) 100vw, 300px"
                loading="lazy"
              />
              <span>
                <strong>{photo.city}</strong>
                <small>{code} · cheap flights in</small>
              </span>
            </a>
          );
        })}
      </div>
      <p className="photo-credits">
        City photos via Pexels:{' '}
        {FEATURED.map((code, index) => {
          const photo = CITY_PHOTOS[code];
          return (
            <span key={code}>
              {index > 0 ? ' · ' : ''}
              {photo.city} by{' '}
              <a href={photo.source} target="_blank" rel="noopener noreferrer">
                {photo.photographer}
              </a>
            </span>
          );
        })}
        . Full credits on each destination page.
      </p>
    </section>
  );
}
