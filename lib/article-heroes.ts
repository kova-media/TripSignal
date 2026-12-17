// Article hero photos (Dec 17, 2026). Each guide/blog article reuses the
// exact verified photo its listing card shows, so the click feels
// continuous. The Las Vegas post's card uses the verified LAS city photo,
// so its hero does too. Credits stay only on /credits.
import { TOPIC_PHOTOS } from './topic-photos';
import { CITY_PHOTOS } from './city-photos';

export interface ArticleHeroPhoto {
  image: string;
  alt: string;
  focal: string;
}

export const ARTICLE_HEROES: Record<string, ArticleHeroPhoto> = {
  ...TOPIC_PHOTOS,
  'cheapest-month-to-fly-to-las-vegas': CITY_PHOTOS.LAS,
};

/** 1200x630 crop for Open Graph / Twitter cards. */
export function articleOgImage(slug: string) {
  const photo = ARTICLE_HEROES[slug];
  return {
    url: `${photo.image}?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop`,
    width: 1200,
    height: 630,
    alt: photo.alt,
  };
}
