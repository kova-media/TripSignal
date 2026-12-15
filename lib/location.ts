import { headers } from 'next/headers';
import { getDb } from '@/lib/db';

// Coarse location only: city/region/country Vercel derives from the
// request IP and passes as headers. No external lookup, no GPS, no
// latitude/longitude stored. Headers are absent outside Vercel (local
// dev), which yields nulls and records nothing.
export type CoarseLocation = { city: string | null; region: string | null; country: string | null };

function clean(value: string | null): string | null {
  if (!value) return null;
  let decoded = value;
  try { decoded = decodeURIComponent(value); } catch { /* keep raw */ }
  const trimmed = decoded.trim().slice(0, 100);
  return trimmed || null;
}

export async function getCoarseLocation(): Promise<CoarseLocation> {
  try {
    const h = await headers();
    return {
      city: clean(h.get('x-vercel-ip-city')),
      region: clean(h.get('x-vercel-ip-country-region')),
      country: clean(h.get('x-vercel-ip-country')),
    };
  } catch {
    return { city: null, region: null, country: null };
  }
}

// Record coarse location for a user. Signup fields are only filled when
// still empty (first capture wins); last_* always refresh when we have
// any location at all. Never throws: location must not break auth.
export async function recordUserLocation(userId: string, opts: { signup?: boolean } = {}) {
  try {
    const loc = await getCoarseLocation();
    if (!loc.city && !loc.region && !loc.country) return;
    const db = getDb();
    if (opts.signup) {
      await db.query(
        `update users set
           signup_city = coalesce(signup_city, $2),
           signup_region = coalesce(signup_region, $3),
           signup_country = coalesce(signup_country, $4),
           last_city = $2, last_region = $3, last_country = $4, last_seen_at = now()
         where id = $1`,
        [userId, loc.city, loc.region, loc.country],
      );
    } else {
      await db.query(
        `update users set last_city = $2, last_region = $3, last_country = $4, last_seen_at = now()
         where id = $1`,
        [userId, loc.city, loc.region, loc.country],
      );
    }
  } catch (error) {
    console.error('TripSignal location record error:', error);
  }
}

export function formatLocation(city: string | null, region: string | null, country: string | null): string | null {
  const parts = [city, region, country].filter(Boolean);
  return parts.length ? parts.join(', ') : null;
}
