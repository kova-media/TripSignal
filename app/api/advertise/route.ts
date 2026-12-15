import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { getDb, ensureSchema } from '@/lib/db';
import { SPONSOR_CATEGORIES, getSponsorCountsByAirport } from '@/lib/sponsors';
import { sponsorCapacity } from '@/lib/sponsor-capacity';
import { TRACKED_AIRPORTS } from '@/lib/airport-hubs';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export const runtime = 'nodejs';

function clean(value: unknown, max: number) {
  return String(value ?? '').trim().slice(0, max);
}

export async function POST(request: Request) {
  try {
    if (!checkRateLimit(`advertise:${getClientIp(request)}`, 5, 60 * 60 * 1000)) {
      return NextResponse.json({ error: 'Too many inquiries from this connection. Try again later.' }, { status: 429 });
    }
    const body = await request.json();
    if (clean(body.website, 200)) return NextResponse.json({ ok: true }); // honeypot

    const businessName = clean(body.businessName, 120);
    const airportCode = clean(body.airportCode, 3).toUpperCase();
    const category = clean(body.category, 20).toLowerCase();
    const contactEmail = clean(body.contactEmail, 254);
    const contactName = clean(body.contactName, 100);
    const message = clean(body.message, 2000);

    if (!businessName) return NextResponse.json({ error: 'Tell us the business name.' }, { status: 400 });
    if (!TRACKED_AIRPORTS.includes(airportCode)) {
      return NextResponse.json({ error: 'Pick one of the airports listed.' }, { status: 400 });
    }
    if (!(SPONSOR_CATEGORIES as readonly string[]).includes(category)) {
      return NextResponse.json({ error: 'Pick a category.' }, { status: 400 });
    }
    if (!contactName) return NextResponse.json({ error: 'Tell us your name.' }, { status: 400 });
    if (!message) {
      return NextResponse.json({ error: 'Tell us about your placement: terminal, hours, or the offer you want to run.' }, { status: 400 });
    }
    if (!/^\S+@\S+\.\S+$/.test(contactEmail)) {
      return NextResponse.json({ error: 'Enter a valid contact email.' }, { status: 400 });
    }

    const counts = await getSponsorCountsByAirport();
    const capacity = sponsorCapacity(airportCode);
    const waitlisted = capacity === 0 || (counts.get(airportCode) ?? 0) >= capacity;
    await ensureSchema();
    await getDb().query(
      `insert into sponsor_inquiries (business_name, airport_code, category, contact_email, contact_name, message)
       values ($1, $2, $3, $4, $5, $6)`,
      [businessName, airportCode, category, contactEmail, contactName, message],
    );

    // Notify Damian and confirm to the inquirer. Email failure never loses
    // the inquiry — it is already in the database and /admin/sponsors.
    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_EMAIL;
    if (apiKey && recipient) {
      const resend = new Resend(apiKey);
      const from = 'TripSignal Alerts <alerts@tripsignal.travel>';
      try {
        await resend.emails.send({
          from,
          to: [recipient],
          replyTo: contactEmail,
          subject: `Sponsor inquiry${waitlisted ? ' (WAITLIST, airport full)' : ''}: ${businessName} at ${airportCode}`,
          text: `New airport sponsor inquiry.\n\nBusiness: ${businessName}\nAirport: ${airportCode}\nCategory: ${category}\nContact: ${contactName} <${contactEmail}>\n\n${message}\n\nManage it at https://tripsignal.travel/admin/sponsors`,
        });
        await resend.emails.send({
          from,
          to: [contactEmail],
          subject: `Your TripSignal sponsor inquiry for ${airportCode}`,
          text: `Thanks — we got your inquiry about advertising at ${airportCode} on TripSignal for ${businessName}.\n\n${waitlisted ? `${airportCode} is full right now, so you are on the waitlist. We will reply when a spot opens.` : 'Sponsors at each airport are shown together in signup order. Price is $49/month. We will reply to this email with next steps.'}\n\nTripSignal\ntripsignal.travel/advertise`,
        });
      } catch (emailError) {
        console.error('Sponsor inquiry email failed (inquiry saved):', emailError);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Sponsor inquiry failed:', error);
    return NextResponse.json({ error: 'Something went wrong. Try again in a minute.' }, { status: 500 });
  }
}
