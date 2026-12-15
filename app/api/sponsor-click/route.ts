import { NextResponse } from 'next/server';
import { getDb, ensureSchema } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Counts the click, then sends the traveler to the sponsor's own site.
// Only ever redirects to the link_url stored on the sponsor record.
export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get('id') ?? '';
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return NextResponse.redirect('https://tripsignal.travel/advertise', 302);
  }
  try {
    await ensureSchema();
    const result = await getDb().query<{ link_url: string | null }>(
      `select link_url from sponsors where id = $1 and status = 'active'`,
      [id],
    );
    const linkUrl = result.rows[0]?.link_url;
    if (!linkUrl || !/^https?:\/\//i.test(linkUrl)) {
      return NextResponse.redirect('https://tripsignal.travel/advertise', 302);
    }
    await getDb().query(
      `insert into sponsor_clicks (sponsor_id, referrer, user_agent) values ($1, $2, $3)`,
      [id, request.headers.get('referer'), request.headers.get('user-agent')?.slice(0, 300) ?? null],
    );
    return NextResponse.redirect(linkUrl, 302);
  } catch {
    return NextResponse.redirect('https://tripsignal.travel/advertise', 302);
  }
}
