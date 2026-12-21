import { NextResponse } from 'next/server';
import { requireAdmin, isAdminError, recordAdminAction } from '@/lib/admin';
import { sendWeeklyDealsDigestTest } from '@/lib/deal-digest';
import { checkRateLimit } from '@/lib/rate-limit';

// Send one test copy of the weekly deals email to the signed-in admin and
// nobody else. The recipient comes from the session, never from the
// request, so this can't be pointed at anyone else. The cron route is
// the only path that mails subscribers.
export async function POST() {
  try {
    const admin = await requireAdmin();
    if (!checkRateLimit(`test-digest:${admin.id}`, 3, 10 * 60 * 1000)) {
      return NextResponse.json({ error: 'Test digests are limited to 3 every 10 minutes. Please try again shortly.' }, { status: 429 });
    }
    const result = await sendWeeklyDealsDigestTest(admin.email);
    await recordAdminAction(admin.email, 'test_digest_sent', 'email', undefined, { ...result }).catch(() => {});
    return NextResponse.json({ ok: true, to: admin.email, ...result });
  } catch (error) {
    if (isAdminError(error)) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    console.error('TripSignal test digest error:', error);
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Test digest failed.' }, { status: 500 });
  }
}
