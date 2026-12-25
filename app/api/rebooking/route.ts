import { NextResponse, after } from 'next/server';
import { getDb, ensureSchema } from '@/lib/db';
import { createMagicLink, getCurrentUser } from '@/lib/auth';
import { sendMagicLinkEmail, sendRebookingWatchCreatedEmail } from '@/lib/email';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { isProAccount } from '@/lib/entitlements';
import { recordEvent } from '@/lib/analytics';

type RebookingInput = {
  origin?: string;
  destination?: string;
  departureDate?: string;
  returnDate?: string;
  cabin?: string;
  pricePaid?: number;
  email?: string;
};

function validEmail(email: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RebookingInput;
    const origin = String(body.origin ?? '').trim().toUpperCase();
    const destination = String(body.destination ?? '').trim().toUpperCase();
    const departureDate = String(body.departureDate ?? '').trim();
    const returnDateRaw = String(body.returnDate ?? '').trim();
    const returnDate = returnDateRaw ? returnDateRaw : null;
    const cabin = String(body.cabin ?? 'economy').trim();
    const pricePaid = Number(body.pricePaid);

    if (!/^[A-Z]{3}$/.test(origin)) return NextResponse.json({ error: 'Origin must be a three-letter airport code.' }, { status: 400 });
    if (!/^[A-Z]{3}$/.test(destination)) return NextResponse.json({ error: 'Destination must be a three-letter airport code.' }, { status: 400 });
    if (origin === destination) return NextResponse.json({ error: 'Origin and destination cannot be the same airport.' }, { status: 400 });
    if (!validDate(departureDate)) return NextResponse.json({ error: 'Enter a valid departure date.' }, { status: 400 });
    const today = new Date().toISOString().slice(0, 10);
    if (departureDate < today) return NextResponse.json({ error: 'The departure date cannot be in the past.' }, { status: 400 });
    const maxDeparture = new Date();
    maxDeparture.setUTCFullYear(maxDeparture.getUTCFullYear() + 1);
    if (departureDate > maxDeparture.toISOString().slice(0, 10)) {
      return NextResponse.json({ error: 'The departure date is too far out — airlines only sell about a year ahead.' }, { status: 400 });
    }
    if (returnDate !== null) {
      if (!validDate(returnDate)) return NextResponse.json({ error: 'Enter a valid return date, or leave it blank for a one-way flight.' }, { status: 400 });
      if (returnDate <= departureDate) return NextResponse.json({ error: 'The return date must be after the departure date.' }, { status: 400 });
    }
    if (!['economy', 'premium_economy', 'business', 'first'].includes(cabin)) return NextResponse.json({ error: 'Choose a valid cabin.' }, { status: 400 });
    if (!Number.isFinite(pricePaid) || pricePaid <= 0 || pricePaid > 100000) return NextResponse.json({ error: 'Enter the price you paid.' }, { status: 400 });

    await ensureSchema();
    const currentUser = await getCurrentUser();
    let userId = currentUser?.id;
    let signInEmailSent = false;
    const email = currentUser?.email ?? String(body.email ?? '').trim().toLowerCase();
    if (!validEmail(email)) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });

    // Same anonymous throttle as alert creation: a signed-out caller must
    // not mint accounts and watches for any email address at will.
    if (!userId) {
      const ip = getClientIp(request);
      if (!checkRateLimit(`rebooking-anon-email:${email}`, 5, 60 * 60 * 1000) || !checkRateLimit(`rebooking-anon-ip:${ip}`, 10, 60 * 60 * 1000)) {
        return NextResponse.json({ error: 'Too many rebooking watch requests. Try again later.' }, { status: 429 });
      }
    }

    // Signed-out creation follows the alerts flow: the watch is created
    // inactive and pending verification, and only becomes active when the
    // owner clicks the magic link. No confirmation email and no fare check
    // until then, so nothing is sent to an unverified address.
    const isAnonymous = !userId;
    if (isAnonymous) {
      const account = await createMagicLink(email);
      await sendMagicLinkEmail(email, account.url);
      userId = account.userId;
      signInEmailSent = true;
      // Same as fare watches: a signed-out rebooking watch creates the
      // account, so it counts as the signup it is.
      if (account.isNewUser) {
        await recordEvent({ eventType: 'signup', request, props: { source: 'rebooking_watch', method: 'magic_link' } });
      }
    }

    const db = getDb();
    // Cadence is by plan (free weekly, Pro daily) and enforced in the
    // worker; it's read here only so the confirmation says the truth.
    const account = await db.query<{ plan: string; subscription_status: string; subscription_current_period_end: string | null }>('select plan, subscription_status, subscription_current_period_end from users where id = $1 limit 1', [userId]);
    const checkFrequency = isProAccount(account.rows[0]) ? 'daily' : 'weekly';
    const inserted = await db.query<{ id: string }>(
      isAnonymous
        ? `insert into rebooking_watches (email, user_id, origin, destination, departure_date, return_date, cabin, price_paid, active, pending_verification)
           values ($1, $2, $3, $4, $5, $6, $7, $8, false, true) returning id`
        : `insert into rebooking_watches (email, user_id, origin, destination, departure_date, return_date, cabin, price_paid)
           values ($1, $2, $3, $4, $5, $6, $7, $8) returning id`,
      [email, userId, origin, destination, departureDate, returnDate, cabin, pricePaid],
    );
    const watchId = inserted.rows[0]?.id ?? '';
    if (!watchId) throw new Error('Could not create rebooking watch.');

    // One watch_created type for both kinds, split by props.kind. The
    // price they paid stays out of analytics; it's their ticket, not a
    // target they picked for us to watch.
    await recordEvent({
      eventType: 'watch_created',
      request,
      props: {
        kind: 'rebooking',
        origin,
        destination,
        cabin,
        check_frequency: checkFrequency,
        round_trip: returnDate !== null,
        anonymous: isAnonymous,
        pending_verification: isAnonymous,
      },
    });

    if (isAnonymous) {
      return NextResponse.json({ watchId, active: false, pendingVerification: true, accountCreated: true, signInEmailSent, confirmationSent: false, checkFrequency });
    }

    // Confirmation email after the response, same as alert creation. No
    // immediate fare check — the worker picks the watch up on its plan's
    // cadence, which keeps provider searches bounded per watch.
    after(async () => {
      try {
        await sendRebookingWatchCreatedEmail(email, {
          origin,
          destination,
          departureDate,
          returnDate,
          cabin: cabin as 'economy' | 'premium_economy' | 'business' | 'first',
          pricePaid,
          checkFrequency,
        });
      } catch (error) {
        console.error('TripSignal rebooking confirmation email error:', error);
      }
    });

    return NextResponse.json({ watchId, active: true, accountCreated: !currentUser, signInEmailSent, checkFrequency });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not create rebooking watch.';
    console.error('TripSignal rebooking watch creation error:', error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
