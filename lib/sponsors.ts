import { getDb, ensureSchema } from './db';

// Airport sponsor slots (Dec 15, 2026): one exclusive sponsor per airport,
// shown on the layover guide, airport hub, lounges and lounge-access pages
// for that airport. Sold by inquiry first (no checkout yet); Damian creates
// the sponsor record in /admin/sponsors after agreeing terms by email.

export const SPONSOR_CATEGORIES = ['restaurant', 'lounge', 'bar', 'shop', 'service'] as const;
export type SponsorCategory = (typeof SPONSOR_CATEGORIES)[number];

export const SPONSOR_STATUSES = ['active', 'paused', 'pending'] as const;
export type SponsorStatus = (typeof SPONSOR_STATUSES)[number];

export type Sponsor = {
  id: string;
  airport_code: string;
  business_name: string;
  category: string;
  tagline: string | null;
  description: string | null;
  terminal: string | null;
  hours: string | null;
  image_url: string | null;
  link_url: string | null;
  coupon_text: string | null;
  contact_email: string | null;
  status: string;
  starts_at: string | null;
  ends_at: string | null;
  monthly_price_cents: number | null;
  created_at: string;
  clicks: number;
};

export type SponsorInquiry = {
  id: string;
  business_name: string;
  airport_code: string;
  category: string;
  contact_email: string;
  contact_name: string | null;
  message: string | null;
  handled: boolean;
  created_at: string;
};

/**
 * The sponsor to show for an airport right now: active, inside its date
 * window. Exclusivity is the product, so normally one row; if several are
 * active (overlap during a handover), rotate deterministically by day so
 * every visitor that day sees the same sponsor.
 */
export async function getActiveSponsor(code: string): Promise<Sponsor | null> {
  const airport = code.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(airport)) return null;
  try {
    await ensureSchema();
    const result = await getDb().query<Sponsor>(
      `select s.*, (select count(*)::int from sponsor_clicks c where c.sponsor_id = s.id) as clicks
       from sponsors s
       where s.airport_code = $1
         and s.status = 'active'
         and (s.starts_at is null or s.starts_at <= now())
         and (s.ends_at is null or s.ends_at >= now())
       order by s.created_at asc`,
      [airport],
    );
    if (!result.rows.length) return null;
    const dayIndex = Math.floor(Date.now() / 86_400_000);
    return result.rows[dayIndex % result.rows.length];
  } catch {
    // A sponsor lookup must never take a content page down.
    return null;
  }
}

/** Airport codes with an active sponsor right now (slot taken). */
export async function getTakenSponsorAirports(): Promise<Set<string>> {
  try {
    await ensureSchema();
    const result = await getDb().query<{ airport_code: string }>(
      `select distinct airport_code from sponsors
       where status = 'active'
         and (starts_at is null or starts_at <= now())
         and (ends_at is null or ends_at >= now())`,
    );
    return new Set(result.rows.map((row) => row.airport_code));
  } catch {
    return new Set();
  }
}

export async function countActiveSponsors(): Promise<number> {
  try {
    await ensureSchema();
    const result = await getDb().query<{ n: number }>(
      `select count(distinct airport_code)::int as n from sponsors
       where status = 'active'
         and (starts_at is null or starts_at <= now())
         and (ends_at is null or ends_at >= now())`,
    );
    return result.rows[0]?.n ?? 0;
  } catch {
    return 0;
  }
}
