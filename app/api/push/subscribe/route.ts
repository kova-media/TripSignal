import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb, ensureSchema } from '@/lib/db';

export const dynamic = 'force-dynamic';

type SubscribeBody = {
  endpoint?: unknown;
  keys?: { p256dh?: unknown; auth?: unknown };
  email?: unknown;
};

function parseSubscription(body: SubscribeBody) {
  const endpoint = typeof body.endpoint === 'string' ? body.endpoint.trim() : '';
  const p256dh = typeof body.keys?.p256dh === 'string' ? body.keys.p256dh.trim() : '';
  const auth = typeof body.keys?.auth === 'string' ? body.keys.auth.trim() : '';
  let validUrl = false;
  try { validUrl = new URL(endpoint).protocol === 'https:'; } catch { validUrl = false; }
  if (!validUrl || endpoint.length > 2000 || !p256dh || p256dh.length > 500 || !auth || auth.length > 500) return null;
  return { endpoint, p256dh, auth };
}

export async function POST(request: Request) {
  let body: SubscribeBody;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  const subscription = parseSubscription(body);
  if (!subscription) return NextResponse.json({ error: 'Invalid push subscription.' }, { status: 400 });

  const user = await getCurrentUser().catch(() => null);
  const rawEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const email = user?.email ?? (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail) ? rawEmail : null);

  await ensureSchema();
  const db = getDb();
  await db.query(
    `insert into push_subscriptions (endpoint, p256dh, auth, user_id, email, user_agent)
     values ($1, $2, $3, $4, $5, $6)
     on conflict (endpoint) do update
       set p256dh = excluded.p256dh,
           auth = excluded.auth,
           user_id = coalesce(excluded.user_id, push_subscriptions.user_id),
           email = coalesce(excluded.email, push_subscriptions.email),
           user_agent = excluded.user_agent`,
    [subscription.endpoint, subscription.p256dh, subscription.auth, user?.id ?? null, email, request.headers.get('user-agent')?.slice(0, 500) ?? null],
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  let body: { endpoint?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  const endpoint = typeof body.endpoint === 'string' ? body.endpoint.trim() : '';
  if (!endpoint) return NextResponse.json({ error: 'Missing endpoint.' }, { status: 400 });
  await ensureSchema();
  await getDb().query('delete from push_subscriptions where endpoint = $1', [endpoint]);
  return NextResponse.json({ ok: true });
}
