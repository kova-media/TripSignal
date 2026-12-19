import { NextResponse } from 'next/server';
import { consumeMagicLink } from '@/lib/auth';
import { grantPendingReferral } from '@/lib/referrals';
import { activatePendingAlerts } from '@/lib/alerts';
import { activatePendingRebookingWatches } from '@/lib/rebooking';
import { recordEvent } from '@/lib/analytics';

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const token = params.get('token');
  if (!token) return NextResponse.redirect(new URL('/signin?error=missing', request.url));

  try {
    const user = await consumeMagicLink(token);
    if (!user) return NextResponse.redirect(new URL('/signin?error=expired', request.url));

    // First successful verification: grant any referral bonus the user signed
    // up with, and activate alerts created while signed out (they were
    // pending until the email was proven). Best-effort: a failure here must
    // not block sign-in.
    try {
      await grantPendingReferral(user.id);
    } catch (error) {
      console.error('TripSignal referral grant error:', error);
    }
    // watch_verified lives here rather than inside the activation
    // helpers: this route has the request (device, coarse location),
    // it covers both kinds of watch, and the helpers already say how
    // many rows they flipped. One event per watch, so counting events
    // counts watches. A repeat sign-in flips nothing and records
    // nothing, which is exactly right.
    let verifiedFareWatches = 0;
    try {
      verifiedFareWatches = await activatePendingAlerts(user.id);
    } catch (error) {
      console.error('TripSignal pending-alert activation error:', error);
    }
    let verifiedRebookingWatches = 0;
    try {
      verifiedRebookingWatches = await activatePendingRebookingWatches(user.id);
    } catch (error) {
      console.error('TripSignal pending-rebooking activation error:', error);
    }
    for (let i = 0; i < Math.min(verifiedFareWatches, 50); i += 1) {
      await recordEvent({ eventType: 'watch_verified', request, props: { kind: 'fare_watch' } });
    }
    for (let i = 0; i < Math.min(verifiedRebookingWatches, 50); i += 1) {
      await recordEvent({ eventType: 'watch_verified', request, props: { kind: 'rebooking' } });
    }

    const next = params.get('next');
    const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : null;
    const destination = safeNext ?? (user.hasPassword ? '/account' : '/account/setup');
    const response = NextResponse.redirect(new URL(destination, request.url));
    response.headers.set('Cache-Control', 'no-store, max-age=0');
    return response;
  } catch (error) {
    console.error('TripSignal sign-in verification error:', error);
    return NextResponse.redirect(new URL('/signin?error=failed', request.url));
  }
}
