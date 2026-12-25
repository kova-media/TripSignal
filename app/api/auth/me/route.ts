import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb, ensureSchema } from '@/lib/db';
import { isProAccount } from '@/lib/entitlements';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ authenticated: false, email: null, subscriptionActive: false });
  try {
    await ensureSchema();
    const sql = getDb();
    const result = await sql.query<{ subscription_status: string | null; subscription_current_period_end: string | null; search_credits: number; plan: string | null }>(
      'select subscription_status, subscription_current_period_end, plan, coalesce(search_credits, 0) as search_credits from users where id = $1 limit 1',
      [user.id],
    );
    return NextResponse.json({
      authenticated: true,
      email: user.email,
      isPro: isProAccount(result.rows[0]),
      subscriptionActive: isProAccount(result.rows[0]),
      searchCredits: Number(result.rows[0]?.search_credits ?? 0),
    });
  } catch (error) {
    console.error('TripSignal auth/me lookup failed:', error);
    return NextResponse.json({ error: 'Account lookup is temporarily unavailable.' }, { status: 503 });
  }
}
