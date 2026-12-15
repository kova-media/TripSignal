import { getDb, ensureSchema } from './db';

// Airport sponsors (Dec 15, 2026): multiple sponsors per airport, shown
// together on the layover guide, airport hub, lounges and lounge-access
// pages for that airport, in signup order. Sold by inquiry first (no
// checkout yet); Damian creates sponsor records in /admin/sponsors after
// agreeing terms by email.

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
 * All sponsors to show for an airport right now: active, inside their date
 * windows, in signup order (first come, first shown). The slot component
 * caps how many render at once.
 */
export async function getActiveSponsors(code: string): Promise<Sponsor[]> {
  const airport = code.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(airport)) return [];
  try {
    await ensureSchema();
    const result = await getDb().query<Sponsor>(
      `select s.*, (select count(*)::int from sponsor_clicks c where c.sponsor_id = s.id) as clicks
       from sponsors s
       where s.airport_code = $1
         and s.status = 'active'
         and (s.starts_at is null or s.starts_at <= now())
         and (s.ends_at is null or s.ends_at >= now())
       order by s.created_at asc, s.id asc`,
      [airport],
    );
    return result.rows;
  } catch {
    // A sponsor lookup must never take a content page down.
    return [];
  }
}

/** Active sponsor count per airport code, for the /advertise availability list. */
export async function getSponsorCountsByAirport(): Promise<Map<string, number>> {
  try {
    await ensureSchema();
    const result = await getDb().query<{ airport_code: string; n: number }>(
      `select airport_code, count(*)::int as n from sponsors
       where status = 'active'
         and (starts_at is null or starts_at <= now())
         and (ends_at is null or ends_at >= now())
       group by airport_code`,
    );
    return new Map(result.rows.map((row) => [row.airport_code, row.n]));
  } catch {
    return new Map();
  }
}

/** Total active sponsors site-wide; founding pricing covers the first 10. */
export async function countActiveSponsors(): Promise<number> {
  try {
    await ensureSchema();
    const result = await getDb().query<{ n: number }>(
      `select count(*)::int as n from sponsors
       where status = 'active'
         and (starts_at is null or starts_at <= now())
         and (ends_at is null or ends_at >= now())`,
    );
    return result.rows[0]?.n ?? 0;
  } catch {
    return 0;
  }
}
