import { NextRequest, NextResponse } from 'next/server';
import { sendWeeklyDealsDigest } from '@/lib/deal-digest';

// Weekly deals digest. Vercel Hobby only allows daily crons, so this runs
// every day and only sends on Mondays (America/Chicago) — the digest day.
export const maxDuration = 300;

function isMondayInChicago(now: Date): boolean {
  const weekday = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short' }).format(now);
  return weekday === 'Mon';
}

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const authorization = request.headers.get('authorization');
  if (!secret || authorization !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }
  if (!isMondayInChicago(new Date())) {
    return NextResponse.json({ ok: true, skipped: 'not Monday' });
  }
  try {
    const result = await sendWeeklyDealsDigest();
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    console.error('TripSignal deals digest error:', error);
    return NextResponse.json({ error: 'Digest failed.' }, { status: 500 });
  }
}
