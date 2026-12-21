import { NextRequest, NextResponse } from 'next/server';
import { recentlyChangedUrls, submitIndexNow } from '@/lib/indexnow';

// Daily IndexNow ping for pages whose sitemap lastmod moved in the last
// two days (new blog posts, guides, routes with fresh sightings). The
// two-day window overlaps runs on purpose, so a missed day doesn't lose
// a page; IndexNow tolerates an occasional repeat far better than it
// tolerates resubmitting the whole site, which this never does.
export const maxDuration = 60;

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const authorization = request.headers.get('authorization');
  if (!secret || authorization !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }
  try {
    const urls = await recentlyChangedUrls(2);
    const result = await submitIndexNow(urls);
    return NextResponse.json({ ok: result.status === 200 || result.status === 202 || result.submitted === 0, ...result });
  } catch (error) {
    console.error('TripSignal IndexNow error:', error);
    return NextResponse.json({ error: 'IndexNow failed.' }, { status: 500 });
  }
}
