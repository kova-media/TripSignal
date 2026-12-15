import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import '../legal.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description: "Notes from TripSignal on flight prices, fare alerts, and booking smarter.",
  path: "/blog",
  type: 'article',
});

const posts = [
  {
    href: '/blog/cheapest-month-to-fly-to-las-vegas',
    title: 'Cheapest month to fly to Las Vegas',
    description: 'It depends where you fly from. What our own fare checks show so far, with sample sizes, and where to see the live data.',
    date: 'December 15, 2026',
  },
  {
    href: '/blog/flight-price-dropped-after-booking',
    title: 'Flight price dropped after booking? Do this',
    description: 'Sometimes the difference is yours to claim as credit. Sometimes it is gone. How to tell, fast.',
    date: 'December 15, 2026',
  },
  {
    href: '/blog/what-to-do-on-a-long-layover',
    title: 'What to do on a long layover',
    description: 'A long layover is either a free city visit or an expensive mistake. The arithmetic that decides which.',
    date: 'December 15, 2026',
  },
  {
    href: '/blog/cheapest-flight-different-airport',
    title: 'The cheapest flight might leave from a different airport',
    description: 'If you only ever check your closest airport, you may be paying more than you need to. Here is how to check nearby airports without fooling yourself.',
    date: 'December 14, 2026',
  },
  {
    href: '/blog/before-you-book-that-cheap-fare',
    title: 'Before you book that cheap fare, check these five things',
    description: 'A low fare is only a good deal if the ticket actually works for your trip. Five things worth checking before you pay.',
    date: 'December 7, 2026',
  },
  {
    href: '/blog/why-flight-prices-change',
    title: 'Why flight prices change every day',
    description: 'The same seat can cost three different prices in a week. Here\u2019s what\u2019s moving it, and what you can actually do about it.',
    date: 'November 30, 2026',
  },
  {
    href: '/blog/when-your-fare-alert-fires',
    title: 'What to do when your fare alert fires',
    description: 'Your alert just fired and the fare is under your target. Here\u2019s how to turn that email into a booked ticket, fast.',
    date: 'November 30, 2026',
  },
];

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
      <article className="legal-content shell">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Blog</h1>
          <p>Notes on flight prices, fare alerts, and booking smarter. No hype, just what works.</p>
        </header>
        <div className="legal-body">
          {posts.map((post) => (
            <section key={post.href}>
              <h2><a href={post.href}>{post.title}</a></h2>
              <p style={{ color: 'var(--muted)', fontSize: 13 }}>{post.date}</p>
              <p>{post.description}</p>
            </section>
          ))}
          <p style={{ marginTop: 48 }}>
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
