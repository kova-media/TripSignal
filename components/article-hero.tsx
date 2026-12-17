import Image from 'next/image';
import { ARTICLE_HEROES } from '@/lib/article-heroes';

/** Modest banner under the article title. Reading pages stay reading
 * pages: the photo never pushes the text far down, on a phone least. */
export default function ArticleHero({ slug }: { slug: string }) {
  const photo = ARTICLE_HEROES[slug];
  if (!photo) return null;
  return (
    <figure className="article-hero">
      <Image
        src={`${photo.image}?auto=compress&cs=tinysrgb&w=1280&h=520&fit=crop`}
        alt={photo.alt}
        width={1280}
        height={520}
        sizes="(max-width: 900px) 100vw, 820px"
        priority
        style={{ objectPosition: photo.focal }}
      />
    </figure>
  );
}
