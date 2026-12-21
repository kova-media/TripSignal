// IndexNow (Dec 21, 2026): tell Bing, Yandex, Naver and the other
// participating engines when pages change, instead of waiting for a crawl.
// The key is public by design; the matching file sits in public/ and proves
// we control the domain. One submission to api.indexnow.org is shared with
// every participant, so we never submit the same URL to each engine.

export const INDEXNOW_KEY = 'abef786a2c30494db042fdc64b38ee3e';
const HOST = 'tripsignal.travel';

export type IndexNowResult = {
  submitted: number;
  status: number | null;
  body: string;
};

export async function submitIndexNow(urls: string[]): Promise<IndexNowResult> {
  const unique = [...new Set(urls)].filter((u) => {
    try {
      return new URL(u).hostname === HOST;
    } catch {
      return false;
    }
  });
  if (unique.length === 0) return { submitted: 0, status: null, body: 'nothing to submit' };

  // IndexNow allows 10,000 URLs per POST; our sitemap is far smaller.
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`,
      urlList: unique,
    }),
  });
  const body = (await response.text()).slice(0, 500);
  return { submitted: unique.length, status: response.status, body };
}

/** URLs from our own sitemap whose lastmod is within the given window. */
export async function recentlyChangedUrls(withinDays = 2): Promise<string[]> {
  const response = await fetch(`https://${HOST}/sitemap.xml`, { cache: 'no-store' });
  if (!response.ok) throw new Error(`sitemap fetch failed: ${response.status}`);
  const xml = await response.text();
  const cutoff = Date.now() - withinDays * 24 * 60 * 60 * 1000;
  const urls: string[] = [];
  for (const match of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const block = match[1];
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim();
    if (!loc || !lastmod) continue;
    const when = Date.parse(lastmod);
    if (!Number.isNaN(when) && when >= cutoff) urls.push(loc);
  }
  return urls;
}
