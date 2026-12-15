import webpush from 'web-push';
import { getDb, ensureSchema } from './db';

// Web push fare alerts (Dec 15, 2026). Env-gated: without VAPID keys
// every send is a no-op and nothing blocks email or cron.
export function isPushConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
    && process.env.VAPID_PRIVATE_KEY
    && process.env.VAPID_SUBJECT,
  );
}

let vapidReady = false;
function configureVapid(): boolean {
  if (!isPushConfigured()) return false;
  if (!vapidReady) {
    webpush.setVapidDetails(
      process.env.VAPID_SUBJECT!,
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
      process.env.VAPID_PRIVATE_KEY!,
    );
    vapidReady = true;
  }
  return true;
}

export type PushPayload = { title: string; body: string; url: string; tag?: string };

type SubscriptionRow = { id: string; endpoint: string; p256dh: string; auth: string };

// Send to every device subscription belonging to this user (matched by
// user_id or email, since a device may subscribe before sign-in).
// Dead subscriptions (404/410) are pruned. Never throws.
export async function sendPushToUser(
  identity: { userId?: string | null; email?: string | null },
  payload: PushPayload,
): Promise<number> {
  try {
    if (!configureVapid()) return 0;
    if (!identity.userId && !identity.email) return 0;
    await ensureSchema();
    const db = getDb();
    const result = await db.query<SubscriptionRow>(
      `select id, endpoint, p256dh, auth from push_subscriptions
       where ($1::uuid is not null and user_id = $1)
          or ($2::text is not null and lower(email) = lower($2))`,
      [identity.userId ?? null, identity.email ?? null],
    );
    let sent = 0;
    for (const row of result.rows) {
      try {
        await webpush.sendNotification(
          { endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth } },
          JSON.stringify(payload),
          { TTL: 60 * 60 * 24 },
        );
        sent += 1;
      } catch (error) {
        const status = (error as { statusCode?: number })?.statusCode;
        if (status === 404 || status === 410) {
          await db.query('delete from push_subscriptions where id = $1', [row.id]).catch(() => undefined);
        } else {
          console.error('TripSignal push send failed:', error);
        }
      }
    }
    return sent;
  } catch (error) {
    console.error('TripSignal push failed:', error);
    return 0;
  }
}
