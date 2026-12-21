import { stat } from 'node:fs/promises';
import path from 'node:path';
import { BLOG_POSTS } from '@/lib/blog-posts';
import { SMALL_AIRPORT_GUIDES } from '@/lib/small-airport-guides';
import { articleOgImage } from '@/lib/article-heroes';

// The blog feed (Dec 21, 2026). /rss.xml carries fare drops; this one
// carries what we publish. A weekly blog alone can't meet Flipboard's
// rule of 20 items inside 90 days, so the feed also carries the study
// and the small-airport guides, each dated when we checked it. Those
// dates come straight from the guide data. A guide whose checked date
// won't parse stays out rather than getting a date we made up, and a
// correction that updates a guide's checked date brings it back to the
// top on its own.
export const dynamic = 'force-static';

const BASE = 'https://tripsignal.travel';
const CONTACT = 'tripsignal.travel@proton.me';

type FeedItem = {
  title: string;
  link: string;
  guid: string;
  date: Date;
  category: string;
  description: string;
  content: string;
  image: string;
  imageAlt: string;
  /** Same-day ordering: study, then blog posts, then guides. */
  rank: number;
};

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cdata(value: string) {
  return `<![CDATA[${value.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
}

/** Midday UTC, so a date never slides into the day before in a reader. */
function parseDate(value: string): Date | null {
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00Z` : `${value} 12:00:00 UTC`;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

function blogItems(): FeedItem[] {
  return BLOG_POSTS.flatMap((post) => {
    const date = parseDate(post.date);
    if (!date) return [];
    const image = articleOgImage(post.slug);
    const link = `${BASE}/blog/${post.slug}`;
    return [{
      title: post.title,
      link,
      guid: link,
      date,
      category: 'Blog',
      description: post.feedDescription,
      content: `<p><img src="${image.url}" alt="${escapeXml(image.alt)}" /></p><p>${escapeXml(post.feedDescription)}</p><p><a href="${link}">Read the post on TripSignal</a></p>`,
      image: image.url,
      imageAlt: image.alt,
      rank: 1,
    }];
  });
}

function studyItem(): FeedItem[] {
  const date = parseDate('2026-12-21');
  if (!date) return [];
  const link = `${BASE}/airports/small/study`;
  const description =
    'We read the websites of 100 small airports in December 2026 and counted what they publish. Parking is free at 52 of the 98 that publish a price. Sixty-six of the 100 have only one airline, and none of those has a restaurant past security that we could confirm. Twenty-six airports ask you to arrive an hour before your flight, while 36 say when the ticket counter closes. The study also compares popular airport guide sites with the airports\u2019 own websites, where one guide invents a caf\u00e9 at Joplin and another misses the only airline at Presque Isle.';
  return [{
    title: 'Parking, food, and ticket counter hours at 100 small airports',
    link,
    guid: link,
    date,
    category: 'Small airport guides',
    description,
    content: `<p><img src="${BASE}/og/airports/small.jpg" alt="Small airport parking, food and arrival times" /></p><p>${escapeXml(description)}</p><p><a href="${link}">Read the study on TripSignal</a></p>`,
    image: `${BASE}/og/airports/small.jpg`,
    imageAlt: 'Small airport parking, food and arrival times',
    rank: 0,
  }];
}

function guideItems(): FeedItem[] {
  return SMALL_AIRPORT_GUIDES.flatMap((guide) => {
    const date = parseDate(guide.checked);
    if (!date) return [];
    const link = `${BASE}/airports/${guide.code}/guide`;
    const image = `${BASE}/og/airports/${guide.code}.jpg`;
    const facts = guide.quickFacts.map((fact) => `${fact.label}: ${fact.value}.`).join(' ');
    const sections = guide.sections
      .map((section) => {
        const paragraphs = section.paragraphs.map((p) => `<p>${escapeXml(p)}</p>`).join('');
        const bullets = section.bullets.length
          ? `<ul>${section.bullets.map((b) => `<li>${escapeXml(b)}</li>`).join('')}</ul>`
          : '';
        const sources = section.sources.length
          ? `<p>Sources: ${section.sources.map((s) => `<a href="${escapeXml(s.url)}">${escapeXml(s.label)}</a>`).join(', ')}</p>`
          : '';
        return `<h2>${escapeXml(section.heading)}</h2><p>${escapeXml(section.shortAnswer)}</p>${paragraphs}${bullets}${sources}`;
      })
      .join('');
    return [{
      title: `${guide.name} (${guide.code}) in ${guide.city}, ${guide.state}: parking, food, and counter hours`,
      link,
      // The checked date is part of the GUID on purpose. A correction
      // should reach subscribers as an update, not sit silent because
      // their reader already saw the URL.
      guid: `${link}#checked-${date.toISOString().slice(0, 10)}`,
      date,
      category: 'Small airport guides',
      description: `${guide.tagline} ${facts} We checked this guide on ${guide.checked} against the airport's own website.`,
      content:
        `<p><img src="${image}" alt="${escapeXml(guide.name)}" /></p>` +
        `<p>${escapeXml(guide.tagline)}</p>` +
        `<ul>${guide.quickFacts.map((f) => `<li><strong>${escapeXml(f.label)}:</strong> ${escapeXml(f.value)}</li>`).join('')}</ul>` +
        sections +
        `<p>Checked ${escapeXml(guide.checked)}. <a href="${link}">Read the guide on TripSignal</a></p>`,
      image,
      imageAlt: guide.name,
      rank: 2,
    }];
  });
}

/**
 * Flipboard reads covers from <enclosure>, not media:content, so items
 * carry both (Dec 21, 2026). The length has to be the real byte count:
 * our own cards are measured on disk, and remote blog photos are fetched
 * once at build time because their host doesn't send Content-Length on a
 * HEAD. If a length can't be measured honestly, the item keeps
 * media:content and goes out without an enclosure rather than a made-up
 * number.
 */
async function enclosureTag(image: string): Promise<string> {
  let length: number | null = null;
  let type = 'image/jpeg';
  try {
    if (image.startsWith(`${BASE}/`)) {
      const file = path.join(process.cwd(), 'public', image.slice(BASE.length + 1));
      length = (await stat(file)).size;
    } else {
      const res = await fetch(image, { signal: AbortSignal.timeout(10000) });
      if (res.ok) {
        type = res.headers.get('content-type')?.split(';')[0] || type;
        length = (await res.arrayBuffer()).byteLength;
      }
    }
  } catch {
    length = null;
  }
  if (!length) return '';
  return `\n      <enclosure url="${escapeXml(image)}" length="${length}" type="${escapeXml(type)}" />`;
}

export async function GET() {
  const items = [...studyItem(), ...blogItems(), ...guideItems()].sort(
    (a, b) => b.date.getTime() - a.date.getTime() || a.rank - b.rank || a.title.localeCompare(b.title),
  );
  const updated = items[0]?.date ?? new Date();

  const enclosures = await Promise.all(items.map((item) => enclosureTag(item.image)));
  const body = items
    .map((item, i) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="false">${escapeXml(item.guid)}</guid>
      <pubDate>${item.date.toUTCString()}</pubDate>
      <dc:creator>TripSignal</dc:creator>
      <author>${CONTACT} (TripSignal)</author>
      <category>${escapeXml(item.category)}</category>
      <description>${escapeXml(item.description)}</description>
      <media:content url="${escapeXml(item.image)}" medium="image" type="image/jpeg" width="1200" height="630" />
      <media:thumbnail url="${escapeXml(item.image)}" width="1200" height="630" />${enclosures[i]}
      <content:encoded>${cdata(item.content)}</content:encoded>
    </item>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>TripSignal blog and airport guide updates</title>
    <link>${BASE}/blog</link>
    <atom:link href="${BASE}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>Flight fares and small airports. TripSignal records fares it checks across the United States, writes about when they move, and publishes guides to small airports, checked against each airport's own pages. It doesn't sell tickets.</description>
    <language>en-us</language>
    <lastBuildDate>${updated.toUTCString()}</lastBuildDate>
    <managingEditor>${CONTACT} (TripSignal)</managingEditor>
    <webMaster>${CONTACT} (TripSignal)</webMaster>
    <image><url>${BASE}/icon-512.png</url><title>TripSignal</title><link>${BASE}/blog</link></image>
${body}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
