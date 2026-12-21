import { NextRequest, NextResponse } from 'next/server';
import { subscribeDealsEmail, validEmail, renderDealsWelcome } from '@/lib/deal-digest';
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
          ...renderDealsWelcome(),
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
