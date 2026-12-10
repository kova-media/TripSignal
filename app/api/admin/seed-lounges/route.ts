import { NextResponse } from 'next/server';
import { getDb, ensureSchema } from '@/lib/db';
import { requireAdmin, isAdminError, recordAdminAction } from '@/lib/admin';
import { LOUNGE_SEED_DATA } from '@/lib/lounge-seed-data';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Admin-only, idempotent: replaces the stored lounge records for every
// airport in the seed file with the verified data in lib/lounge-seed-data.ts.
// GET so it can be run by navigating to the URL while signed in as admin.
export async function GET() {
  try {
    const admin = await requireAdmin();
    await ensureSchema();
    const db = getDb();
    const airports = [...new Set(LOUNGE_SEED_DATA.map((lounge) => lounge.airport))];

    const client = await db.connect();
    try {
      await client.query('BEGIN');
      await client.query('delete from airport_lounges where airport = any($1)', [airports]);
      for (const lounge of LOUNGE_SEED_DATA) {
        await client.query(
          `insert into airport_lounges
             (airport, name, terminal, location, airside, access_methods, membership_required,
              day_pass_price, hourly_price, max_stay, amenities, guest_policy, hours,
              source_name, source_url, last_verified_at)
           values ($1, $2, $3, $4, $5, $6::jsonb, $7, $8, $9, $10, $11::jsonb, $12, $13, $14, $15, $16)`,
          [
            lounge.airport,
            lounge.name,
            lounge.terminal,
            lounge.location,
            lounge.airside,
            JSON.stringify(lounge.access_methods),
            lounge.membership_required,
            lounge.day_pass_price,
            lounge.hourly_price,
            lounge.max_stay,
            JSON.stringify(lounge.amenities),
            lounge.guest_policy,
            lounge.hours,
            lounge.source_name,
            lounge.source_url,
            lounge.last_verified_at,
          ],
        );
      }
      await client.query('COMMIT');
    } catch (error) {
      try {
        await client.query('ROLLBACK');
      } catch {}
      throw error;
    } finally {
      client.release();
    }

    await recordAdminAction(admin.email, 'seed_lounges', 'airport_lounges', undefined, {
      inserted: LOUNGE_SEED_DATA.length,
      airports,
    });
    return NextResponse.json({ ok: true, inserted: LOUNGE_SEED_DATA.length, airports });
  } catch (error) {
    if (isAdminError(error)) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    return NextResponse.json({ error: 'Seed failed.' }, { status: 500 });
  }
}
