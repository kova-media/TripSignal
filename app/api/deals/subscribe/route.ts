import { NextRequest, NextResponse } from 'next/server';
import { subscribeDealsEmail, validEmail } from '@/lib/deal-digest';
import { getResend } from '@/lib/email';

// Sign up for the weekly deals email. No account needed — just an email.
export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Send an email address.' }, { status: 400 });
  }
  const email = typeof (body as { email?: unknown })?.email === 'string' ? (body as { email: string }).email : '';
  if (!validEmail(email)) {
    return NextResponse.json({ error: 'That email address does not look right.' }, { status: 400 });
  }
  try {
    const { already } = await subscribeDealsEmail(email);
    if (!already) {
      try {
        await getResend().emails.send({
          from: 'TripSignal Alerts <alerts@tripsignal.travel>',
          to: email.trim().toLowerCase(),
          subject: "You're on the TripSignal deals list",
          html: `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;padding:24px">
            <h1 style="font-size:22px;margin:0 0 8px">TripSignal</h1>
            <p style="font-size:15px;line-height:1.6">You're on the list. Every Monday we'll email you the biggest fare drops we spotted — real fares from live checks, no made-up deals.</p>
            <p><a href="https://tripsignal.travel/deals">See this week's deals</a></p>
          </div>`,
          text: `You're on the TripSignal deals list. Every Monday we'll email you the biggest fare drops we spotted.\n\nSee this week's deals: https://tripsignal.travel/deals`,
        });
      } catch {
        // The signup counts even if the welcome email fails.
      }
    }
    return NextResponse.json({ ok: true, already });
  } catch (error) {
    console.error('TripSignal deals subscribe error:', error);
    return NextResponse.json({ error: 'Could not save that email. Try again.' }, { status: 500 });
  }
}
