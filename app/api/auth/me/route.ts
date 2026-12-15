import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb, ensureSchema } from '@/lib/db';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ authenticated: false, email: null, subscriptionActive: false });
  try {
    await ensureSchema();
    const sql = getDb();
    const result = await sql.query<{ subscription_status: string | null; search_credits: number; plan: string | null }>(
      'select subscription_status, plan, coalesce(search_credits, 0) as search_credits from users where id = $1 limit 1',
      [user.id],
    );
    const status = result.rows[0]?.subscription_status;
    return NextResponse.json({
      authenticated: true,
      email: user.email,
      isPro: (result.rows[0]?.plan != null && result.rows[0].plan !== 'free') || status === 'active' || status === 'trialing' || status === 'lifetime',
      subscriptionActive: status === 'active' || status === 'trialing' || status === 'lifetime',
      searchCredits: Number(result.rows[0]?.search_credits ?? 0),
    });
  } catch (error) {
    console.error('TripSignal auth/me lookup failed:', error);
    return NextResponse.json({ error: 'Account lookup is temporarily unavailable.' }, { status: 503 });
  }
}
