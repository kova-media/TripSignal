import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import '../legal.css';
import '../listing-cards.css';
import Image from 'next/image';
import { TOPIC_PHOTOS, topicPhotoUrl } from '@/lib/topic-photos';
import { CITY_PHOTOS, cityPhotoUrl } from '@/lib/city-photos';
import { pageMetadata } from '@/lib/seo';
import { BLOG_POSTS } from '@/lib/blog-posts';

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description: "Notes from TripSignal on flight prices, fare alerts, and booking smarter.",
  path: "/blog",
  type: 'article',
});
metadata.alternates = {
  ...metadata.alternates,
  types: { 'application/rss+xml': [{ url: '/blog/rss.xml', title: 'TripSignal blog and airport guide updates' }] },
};

const posts = BLOG_POSTS.map((post) => ({
  href: `/blog/${post.slug}`,
  photo: post.photo,
  title: post.title,
  description: post.description,
  date: new Date(`${post.date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
}));

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'TripSignal Blog',
  url: 'https://tripsignal.travel/blog',
  description: 'Notes from TripSignal on flight prices, fare alerts, and booking smarter.',
  blogPost: posts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: `https://tripsignal.travel${post.href}`,
  })),
};

export default function BlogPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell listing-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Blog</h1>
          <p>Notes on flight prices, fare alerts, and booking smarter. <a href="/blog/rss.xml">Subscribe by RSS</a> for new posts and airport guide updates.</p>
        </header>
        <div className="legal-body listing-body">
          {(() => {
            const [featured, ...rest] = posts;
            const featuredPhoto = featured.photo ? TOPIC_PHOTOS[featured.photo] : CITY_PHOTOS.LAS;
            return (
              <>
                <a className="article-card article-featured" href={featured.href}>
                  <span className="article-card-photo">
                    <Image src={featured.photo ? topicPhotoUrl(TOPIC_PHOTOS[featured.photo], 1080) : cityPhotoUrl(CITY_PHOTOS.LAS, 1080)} alt={featuredPhoto.alt} width={1080} height={608} sizes="(max-width: 980px) 100vw, 680px" loading="lazy" style={{ objectPosition: featuredPhoto.focal }} />
                    <span className="article-chip">Latest</span>
                  </span>
                  <span className="article-card-body">
                    <h2>{featured.title}</h2>
                    <p>{featured.description}</p>
                    <span className="article-meta"><span>{featured.date}</span><b>Read →</b></span>
                  </span>
                </a>
                <div className="article-grid">
                  {rest.map((post) => {
                    const photo = post.photo ? TOPIC_PHOTOS[post.photo] : CITY_PHOTOS.LAS;
                    return (
                      <a className="article-card" key={post.href} href={post.href}>
                        <span className="article-card-photo">
                          <Image src={post.photo ? topicPhotoUrl(TOPIC_PHOTOS[post.photo], 720) : cityPhotoUrl(CITY_PHOTOS.LAS, 720)} alt={photo.alt} width={720} height={405} sizes="(max-width: 640px) 112px, (max-width: 980px) 50vw, 400px" loading="lazy" style={{ objectPosition: photo.focal }} />
                        </span>
                        <span className="article-card-body">
                          <h2>{post.title}</h2>
                          <p>{post.description}</p>
                          <span className="article-meta"><span>{post.date}</span><b>Read →</b></span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </>
            );
          })()}
          <p style={{ marginTop: 36 }}>
            More depth in the <a href="/guides">guides</a>; tools include the{' '}
            <a href="/good-price-checker">good price checker</a> and{' '}
            <a href="/baggage-fees">baggage fee comparison</a>. Questions?{' '}
            <a href="/faq">Read the FAQ</a> or <a href="/contact">contact us</a>.
          </p>
        </div>
      </article>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])} />
    </main>
  );
}
