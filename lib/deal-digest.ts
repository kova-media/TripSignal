// Weekly deals email list — subscribers, tokens, and the digest send.
// Subscribers are just an email list (no account needed). Unsubscribe links
// carry an HMAC of the email keyed on CRON_SECRET, so only the holder of
// the link can remove an address.

import { createHmac } from 'crypto';
import { getDb, ensureSchema } from '@/lib/db';
import { getResend } from '@/lib/email';
import { getDeals, getRecentDeals, type Deal } from '@/lib/deals';

const FROM = 'TripSignal Alerts <alerts@tripsignal.travel>';

export function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function unsubscribeToken(email: string): string {
  const secret = process.env.CRON_SECRET ?? '';
  return createHmac('sha256', secret).update(email.trim().toLowerCase()).digest('hex').slice(0, 32);
}

function unsubscribeUrl(email: string): string {
  const base = process.env.SITE_URL ?? 'https://tripsignal.travel';
  return `${base}/api/deals/unsubscribe?email=${encodeURIComponent(email)}&token=${unsubscribeToken(email)}`;
}

export async function subscribeDealsEmail(email: string): Promise<{ ok: boolean; already: boolean }> {
  await ensureSchema();
  const normalized = email.trim().toLowerCase();
  const existing = await getDb().query<{ unsubscribed_at: string | null }>(
    'select unsubscribed_at from deal_subscribers where email = $1',
    [normalized],
  );
  if (existing.rows.length > 0) {
    if (existing.rows[0].unsubscribed_at) {
      await getDb().query('update deal_subscribers set unsubscribed_at = null where email = $1', [normalized]);
    }
    return { ok: true, already: true };
  }
  await getDb().query('insert into deal_subscribers (email) values ($1)', [normalized]);
  return { ok: true, already: false };
}

export async function unsubscribeDealsEmail(email: string, token: string): Promise<boolean> {
  if (token !== unsubscribeToken(email)) return false;
  await ensureSchema();
  const result = await getDb().query(
    'update deal_subscribers set unsubscribed_at = now() where email = $1 and unsubscribed_at is null',
    [email.trim().toLowerCase()],
  );
  return (result.rowCount ?? 0) > 0;
}

export async function listDealSubscribers(): Promise<string[]> {
  await ensureSchema();
  const result = await getDb().query<{ email: string }>(
    'select email from deal_subscribers where unsubscribed_at is null order by created_at asc',
  );
  return result.rows.map((row) => row.email);
}

function dealLine(deal: Deal): string {
  const dest = deal.destinationMode === 'country' ? deal.destination : deal.destination.toUpperCase();
  const trip = deal.tripType === 'one-way' ? 'One way' : 'Round trip';
  return `${deal.origin} → ${dest} · ${trip} · $${Math.round(deal.latestPrice)} (was $${Math.round(deal.previousPrice)}, down ${deal.dropPercent}%)`;
}

export async function sendWeeklyDealsDigest(): Promise<{ sent: number; deals: number }> {
  const subscribers = await listDealSubscribers();
  if (subscribers.length === 0) return { sent: 0, deals: 0 };
  let deals = await getDeals();
  if (deals.length === 0) deals = await getRecentDeals();
  if (deals.length === 0) return { sent: 0, deals: 0 };

  const resend = getResend();
  const items = deals.map((deal) => `<li>${dealLine(deal)}</li>`).join('');
  let sent = 0;
  for (const email of subscribers) {
    const { error } = await resend.emails.send({
      from: FROM,
      to: email,
      subject: `This week's fare drops — ${deals[0].origin} to ${deals.length > 1 ? `${deals.length} destinations` : deals[0].destination}`,
      html: `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;padding:24px">
        <h1 style="font-size:22px;margin:0 0 8px">TripSignal</h1>
        <p style="color:#666;font-size:14px;margin:0 0 20px">The biggest fare drops we spotted this week. Real fares from live checks.</p>
        <ul style="line-height:1.9;font-size:15px;padding-left:20px">${items}</ul>
        <p style="margin-top:24px"><a href="https://tripsignal.travel/deals">See all deals on TripSignal</a></p>
        <p style="color:#999;font-size:12px;margin-top:32px">You're getting this because you signed up for the TripSignal weekly deals email. <a href="${unsubscribeUrl(email)}">Unsubscribe</a></p>
      </div>`,
      text: `TripSignal — this week's fare drops\n\n${deals.map((deal) => `- ${dealLine(deal)}`).join('\n')}\n\nSee all deals: https://tripsignal.travel/deals\n\nUnsubscribe: ${unsubscribeUrl(email)}`,
    });
    if (!error) sent += 1;
  }
  return { sent, deals: deals.length };
}
