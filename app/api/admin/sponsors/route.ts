import { NextResponse } from 'next/server';
import { getDb, ensureSchema } from '@/lib/db';
import { requireAdmin, isAdminError, recordAdminAction } from '@/lib/admin';
import { SPONSOR_CATEGORIES, SPONSOR_STATUSES } from '@/lib/sponsors';
import { sponsorCapacity } from '@/lib/sponsor-capacity';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function clean(value: unknown, max: number) {
  const text = String(value ?? '').trim().slice(0, max);
  return text || null;
}

function sponsorFields(body: Record<string, unknown>) {
  const airportCode = String(body.airportCode ?? '').trim().toUpperCase();
  const businessName = clean(body.businessName, 120);
  const category = String(body.category ?? 'restaurant').trim().toLowerCase();
  const status = String(body.status ?? 'pending').trim().toLowerCase();
  const linkUrl = clean(body.linkUrl, 500);
  const imageUrl = clean(body.imageUrl, 500);
  const priceDollars = Number(body.monthlyPriceDollars);
  return {
    airportCode,
    businessName,
    category: (SPONSOR_CATEGORIES as readonly string[]).includes(category) ? category : 'restaurant',
    status: (SPONSOR_STATUSES as readonly string[]).includes(status) ? status : 'pending',
    tagline: clean(body.tagline, 160),
    description: clean(body.description, 600),
    terminal: clean(body.terminal, 120),
    hours: clean(body.hours, 120),
    imageUrl: imageUrl && /^https?:\/\//i.test(imageUrl) ? imageUrl : null,
    linkUrl: linkUrl && /^https?:\/\//i.test(linkUrl) ? linkUrl : null,
    couponText: clean(body.couponText, 120),
    contactEmail: clean(body.contactEmail, 254),
    startsAt: clean(body.startsAt, 40),
    endsAt: clean(body.endsAt, 40),
    monthlyPriceCents: Number.isFinite(priceDollars) && priceDollars >= 0 ? Math.round(priceDollars * 100) : null,
  };
}

export async function POST(request: Request) {
  try {
    const admin = await requireAdmin();
    const body = await request.json();
    const f = sponsorFields(body);
    if (!/^[A-Z]{3}$/.test(f.airportCode) || !f.businessName) {
      return NextResponse.json({ error: 'Airport code and business name are required.' }, { status: 400 });
    }
    await ensureSchema();
    if (f.status === 'active') {
      const cap = sponsorCapacity(f.airportCode);
      const active = await getDb().query<{ n: number }>(
        `select count(*)::int as n from sponsors where airport_code=$1 and status='active'`, [f.airportCode]);
      if ((active.rows[0]?.n ?? 0) >= cap) {
        return NextResponse.json({ error: `${f.airportCode} is full (${cap} sponsor spots). Waitlist or pause one first.` }, { status: 409 });
      }
    }
    const result = await getDb().query<{ id: string }>(
      `insert into sponsors (airport_code, business_name, category, tagline, description, terminal, hours,
         image_url, link_url, coupon_text, contact_email, status, starts_at, ends_at, monthly_price_cents)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) returning id`,
      [f.airportCode, f.businessName, f.category, f.tagline, f.description, f.terminal, f.hours,
       f.imageUrl, f.linkUrl, f.couponText, f.contactEmail, f.status, f.startsAt, f.endsAt, f.monthlyPriceCents],
    );
    await recordAdminAction(admin.email, 'sponsor_create', 'sponsor', result.rows[0].id, {
      airport: f.airportCode, business: f.businessName, status: f.status,
    });
    return NextResponse.json({ ok: true, id: result.rows[0].id });
  } catch (error) {
    if (isAdminError(error)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    console.error('Admin sponsor create failed:', error);
    return NextResponse.json({ error: 'Could not create sponsor.' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const admin = await requireAdmin();
    const body = await request.json();
    await ensureSchema();
    const db = getDb();

    if (body.action === 'inquiry_handled' && typeof body.id === 'string') {
      await db.query(`update sponsor_inquiries set handled = $2 where id = $1`, [body.id, body.handled !== false]);
      return NextResponse.json({ ok: true });
    }

    if (typeof body.id !== 'string') {
      return NextResponse.json({ error: 'Missing sponsor id.' }, { status: 400 });
    }
    const f = sponsorFields(body);
    if (!/^[A-Z]{3}$/.test(f.airportCode) || !f.businessName) {
      return NextResponse.json({ error: 'Airport code and business name are required.' }, { status: 400 });
    }
    if (f.status === 'active') {
      const cap = sponsorCapacity(f.airportCode);
      const active = await db.query<{ n: number }>(
        `select count(*)::int as n from sponsors where airport_code=$1 and status='active' and id<>$2`,
        [f.airportCode, body.id]);
      if ((active.rows[0]?.n ?? 0) >= cap) {
        return NextResponse.json({ error: `${f.airportCode} is full (${cap} sponsor spots). Waitlist or pause one first.` }, { status: 409 });
      }
    }
    await db.query(
      `update sponsors set airport_code=$2, business_name=$3, category=$4, tagline=$5, description=$6,
         terminal=$7, hours=$8, image_url=$9, link_url=$10, coupon_text=$11, contact_email=$12,
         status=$13, starts_at=$14, ends_at=$15, monthly_price_cents=$16
       where id=$1`,
      [body.id, f.airportCode, f.businessName, f.category, f.tagline, f.description, f.terminal, f.hours,
       f.imageUrl, f.linkUrl, f.couponText, f.contactEmail, f.status, f.startsAt, f.endsAt, f.monthlyPriceCents],
    );
    await recordAdminAction(admin.email, 'sponsor_update', 'sponsor', body.id, {
      airport: f.airportCode, business: f.businessName, status: f.status,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (isAdminError(error)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    console.error('Admin sponsor update failed:', error);
    return NextResponse.json({ error: 'Could not update sponsor.' }, { status: 500 });
  }
}
