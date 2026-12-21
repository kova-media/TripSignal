import { Resend } from 'resend';
import type { FlightOffer } from './flights/types';

const ALERT_FROM_EMAIL = 'TripSignal Alerts <alerts@tripsignal.travel>';
const BLUE = '#5b8def';
const LIGHT_BG = '#f6f5f1';
const CARD = '#fffefa';
const INK = '#151817';
const MUTED = '#6f7471';
const LINE = '#dedfda';

type AlertEmailCriteria = {
  maxPrice: number;
  cabin: 'economy' | 'premium_economy' | 'business' | 'first';
  airlineMode: string;
  maxStops: string;
  tripLength: string;
  tripType?: 'round-trip' | 'one-way';
};

export function getResend() {
  if (!process.env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is not configured.');
  return new Resend(process.env.RESEND_API_KEY);
}

function getFrom() { return ALERT_FROM_EMAIL; }

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character] ?? character));
}


// The one brand lockup every TripSignal email uses: the real logo (the
// two-arc plane from public/icon-512.png, shrunk to email size) beside
// the wordmark as live text. The text is the point — clients that block
// images by default still show "TripSignal" set properly, not a broken
// image with alt text standing in for the whole brand.
export const EMAIL_LOGO_URL = 'https://tripsignal.travel/email-logo.png';

export function brandLockup(ink: string = INK, logoSize = 34): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding-right:11px;vertical-align:middle"><img src="${EMAIL_LOGO_URL}" width="${logoSize}" height="${logoSize}" alt="" style="display:block;width:${logoSize}px;height:${logoSize}px;border:0;border-radius:9px"></td><td style="vertical-align:middle;color:${ink};font-size:20px;line-height:24px;letter-spacing:-.03em"><strong style="font-weight:800">Trip</strong><span style="font-weight:500">Signal</span></td></tr></table>`;
}

export function escapeEmailHtml(value: string) {
  return escapeHtml(value);
}

function cabinLabel(cabin: AlertEmailCriteria['cabin']) {
  if (cabin === 'premium_economy') return 'Premium economy';
  if (cabin === 'business') return 'Business';
  if (cabin === 'first') return 'First class';
  return 'Economy';
}

function stopLabel(stops: number) {
  return stops === 0 ? 'Nonstop' : `${stops} stop${stops === 1 ? '' : 's'}`;
}

function airlineLabel(offer: FlightOffer) {
  const airline = offer.segments.find((segment) => segment.marketingCarrier)?.marketingCarrier ?? 'Airline unavailable';
  return airline.replace(/,\s*/g, ' / ');
}

function formatDateRange(departureDate: string, returnDate: string, oneWay = false) {
  const departure = new Date(`${departureDate}T12:00:00Z`);
  const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
  const day = new Intl.DateTimeFormat('en-US', { day: 'numeric', timeZone: 'UTC' });
  const year = new Intl.DateTimeFormat('en-US', { year: 'numeric', timeZone: 'UTC' });
  // One-way offers have no return date (the provider fills the placeholder
  // with the departure date) — never render "Jan 5–Jan 5".
  if (oneWay) return `${month.format(departure)} ${day.format(departure)}, ${year.format(departure)}`;
  const returned = new Date(`${returnDate}T12:00:00Z`);
  const departureMonth = month.format(departure);
  const returnMonth = month.format(returned);
  const departureYear = year.format(departure);
  const returnYear = year.format(returned);
  if (departureMonth === returnMonth && departureYear === returnYear) return `${departureMonth} ${day.format(departure)}–${day.format(returned)}, ${departureYear}`;
  if (departureYear === returnYear) return `${departureMonth} ${day.format(departure)}–${returnMonth} ${day.format(returned)}, ${departureYear}`;
  return `${departureMonth} ${day.format(departure)}, ${departureYear}–${returnMonth} ${day.format(returned)}, ${returnYear}`;
}

function formatDuration(minutes?: number) {
  if (!minutes || minutes <= 0) return 'Duration unavailable';
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  return remaining ? `${hours}h ${remaining}m` : `${hours}h`;
}

function outboundDuration(offer: FlightOffer) {
  const outbound = offer.segments.filter((segment) => segment.departure.startsWith(offer.departureDate));
  if (!outbound.length) return offer.totalDurationMinutes;
  return outbound.reduce((total, segment) => {
    const departure = new Date(segment.departure).getTime();
    const arrival = new Date(segment.arrival).getTime();
    return total + Math.max(0, Math.round((arrival - departure) / 60000));
  }, 0);
}

function flightUrl(offer: FlightOffer, criteria: AlertEmailCriteria) {
  const cabin = criteria.cabin === 'business' ? ' business class' : criteria.cabin === 'first' ? ' first class' : '';
  const query = criteria.tripType === 'one-way'
    ? `Flights from ${offer.origin} to ${offer.destination} on ${offer.departureDate}${cabin}`
    : `Flights from ${offer.origin} to ${offer.destination} on ${offer.departureDate} returning ${offer.returnDate}${cabin}`;
  return `https://www.google.com/travel/flights?q=${encodeURIComponent(query)}&hl=en&curr=USD&gl=us`;
}

function offerText(offer: FlightOffer, oneWay = false) {
  return `${offer.origin} → ${offer.destination} · ${formatDateRange(offer.departureDate, offer.returnDate, oneWay)} · ${stopLabel(offer.stops)} · $${offer.price.toLocaleString()}`;
}

export async function sendCronFailureEmail(detail: string) {
  const recipient = process.env.CONTACT_EMAIL;
  if (!recipient) {
    console.error('TripSignal cron failure email NOT sent: CONTACT_EMAIL is not set, so nobody was notified. Failure detail:', detail);
    return;
  }
  try {
    const resend = getResend();
    await resend.emails.send({
      from: getFrom(),
      to: [recipient],
      subject: 'TripSignal alert worker failed',
      text: `The scheduled fare-check run failed.\n\n${detail}\n\nCheck the Vercel function logs for the full trace.`,
    });
  } catch (emailError) {
    console.error('TripSignal ops alert email failed:', emailError);
  }
}

export async function sendMagicLinkEmail(email: string, url: string) {
  const resend = getResend();
  const safeUrl = escapeHtml(url);
  const { error } = await resend.emails.send({
    from: getFrom(),
    to: [email],
    subject: 'Your TripSignal sign-in link',
    text: `Sign in to TripSignal.\n\n${url}\n\nThis link expires in 15 minutes and can only be used once.`,
    html: `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sign in to TripSignal</title></head><body style="margin:0;background:${LIGHT_BG};color:${INK};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${LIGHT_BG}"><tr><td align="center" style="padding:40px 18px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${CARD};border:1px solid ${LINE}"><tr><td style="height:5px;background:${BLUE};font-size:0;line-height:0">&nbsp;</td></tr><tr><td style="padding:34px 36px 12px">${brandLockup()}<div style="margin-top:9px;color:${BLUE};font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Account access</div></td></tr><tr><td style="padding:16px 36px 36px"><h1 style="margin:0;color:${INK};font-size:38px;line-height:1.05;letter-spacing:-.055em">Sign in to TripSignal.</h1><p style="margin:18px 0 0;color:${MUTED};font-size:16px;line-height:1.65">Use the button below to open your account and manage your fare alerts.</p><p style="margin:28px 0 0"><a href="${safeUrl}" style="display:inline-block;background:${BLUE};color:#fff;text-decoration:none;padding:14px 22px;border-radius:7px;font-size:14px;font-weight:700">Sign in to TripSignal</a></p><p style="margin:28px 0 0;padding-top:20px;border-top:1px solid ${LINE};color:${MUTED};font-size:12px;line-height:1.6">This link expires in 15 minutes and can only be used once. If you did not request it, you can ignore this email.</p></td></tr><tr><td style="padding:20px 36px;border-top:1px solid ${LINE};color:#969b98;font-size:11px;line-height:1.5">TripSignal · automated fare monitoring<br>tripsignal.travel</td></tr></table></td></tr></table></body></html>`,
  });
  if (error) throw new Error(error.message);
}

export async function sendPasswordResetEmail(email: string, url: string) {
  const resend = getResend();
  const safeUrl = escapeHtml(url);
  const { error } = await resend.emails.send({
    from: getFrom(),
    to: [email],
    subject: 'Reset your TripSignal password',
    text: `Reset your TripSignal password.\n\n${url}\n\nThis link expires in 15 minutes and can only be used once. If you did not request a password reset, you can ignore this email.`,
    html: `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Reset your TripSignal password</title></head><body style="margin:0;background:${LIGHT_BG};color:${INK};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${LIGHT_BG}"><tr><td align="center" style="padding:40px 18px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${CARD};border:1px solid ${LINE}"><tr><td style="height:5px;background:${BLUE};font-size:0;line-height:0">&nbsp;</td></tr><tr><td style="padding:34px 36px 12px">${brandLockup()}<div style="margin-top:9px;color:${BLUE};font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Account access</div></td></tr><tr><td style="padding:16px 36px 36px"><h1 style="margin:0;color:${INK};font-size:38px;line-height:1.05;letter-spacing:-.055em">Reset your password.</h1><p style="margin:18px 0 0;color:${MUTED};font-size:16px;line-height:1.65">Use the button below to set a new password for your TripSignal account.</p><p style="margin:28px 0 0"><a href="${safeUrl}" style="display:inline-block;background:${BLUE};color:#fff;text-decoration:none;padding:14px 22px;border-radius:7px;font-size:14px;font-weight:700">Set a new password</a></p><p style="margin:28px 0 0;padding-top:20px;border-top:1px solid ${LINE};color:${MUTED};font-size:12px;line-height:1.6">This link expires in 15 minutes and can only be used once. If you did not request a password reset, you can ignore this email.</p></td></tr><tr><td style="padding:20px 36px;border-top:1px solid ${LINE};color:#969b98;font-size:11px;line-height:1.5">TripSignal &middot; automated fare monitoring<br>tripsignal.travel</td></tr></table></td></tr></table></body></html>`,
  });
  if (error) throw new Error(error.message);
}

export async function sendAlertCreatedEmail(email: string, summary: string) {
  const resend = getResend();
  const safeSummary = escapeHtml(summary);
  const { error } = await resend.emails.send({
    from: getFrom(),
    to: [email],
    subject: 'Your TripSignal alert is active',
    text: `Your TripSignal alert is active.\n\n${summary}\n\nTripSignal will keep checking this route on your chosen schedule and email you when a qualifying fare appears.`,
    html: `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Your TripSignal alert is active</title></head><body style="margin:0;background:${LIGHT_BG};color:${INK};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${LIGHT_BG}"><tr><td align="center" style="padding:40px 18px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${CARD};border:1px solid ${LINE}"><tr><td style="height:5px;background:${BLUE};font-size:0;line-height:0">&nbsp;</td></tr><tr><td style="padding:34px 36px 12px">${brandLockup()}<div style="margin-top:9px;color:${BLUE};font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Alert active</div></td></tr><tr><td style="padding:16px 36px 36px"><h1 style="margin:0;color:${INK};font-size:38px;line-height:1.05;letter-spacing:-.055em">Your alert is active.</h1><p style="margin:18px 0 0;color:${MUTED};font-size:16px;line-height:1.65">TripSignal is now watching the fare using the rules you selected.</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;border:1px solid ${LINE};background:#f9f9f5"><tr><td style="padding:20px 22px;color:${INK};font-size:17px;line-height:1.55;font-weight:700">${safeSummary}</td></tr></table><p style="margin:24px 0 0;color:${MUTED};font-size:14px;line-height:1.65">We’ll keep checking on your chosen schedule and email you when a qualifying fare appears.</p><p style="margin:26px 0 0"><a href="https://tripsignal.travel" style="display:inline-block;background:${BLUE};color:#fff;text-decoration:none;padding:13px 20px;border-radius:7px;font-size:14px;font-weight:700">Open TripSignal</a></p></td></tr><tr><td style="padding:20px 36px;border-top:1px solid ${LINE};color:#969b98;font-size:11px;line-height:1.5">TripSignal · automated fare monitoring<br>tripsignal.travel</td></tr></table></td></tr></table></body></html>`,
  });
  if (error) throw new Error(error.message);
}

export async function sendMonthlyDigestEmail(email: string, summary: string, lowestPrice: number | null, maxPrice: number) {
  const resend = getResend();
  const safeSummary = escapeHtml(summary);
  const lowestLine = lowestPrice == null
    ? 'We have not recorded a fare for this route yet.'
    : `The lowest fare we saw was $${lowestPrice.toLocaleString()}.`;
  const { error } = await resend.emails.send({
    from: getFrom(),
    to: [email],
    subject: `Still watching: no fares under $${maxPrice.toLocaleString()} yet`,
    text: `Still watching — nothing under your target yet.\n\n${summary}\n\nTripSignal checked this route over the past month and no fares came in under your target of $${maxPrice.toLocaleString()}. ${lowestLine}\n\nWe will keep checking and email you when a check finds a qualifying fare.`,
    html: `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Still watching</title></head><body style="margin:0;background:${LIGHT_BG};color:${INK};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${LIGHT_BG}"><tr><td align="center" style="padding:40px 18px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${CARD};border:1px solid ${LINE}"><tr><td style="height:5px;background:${BLUE};font-size:0;line-height:0">&nbsp;</td></tr><tr><td style="padding:34px 36px 12px">${brandLockup()}<div style="margin-top:9px;color:${BLUE};font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Monthly check-in</div></td></tr><tr><td style="padding:16px 36px 36px"><h1 style="margin:0;color:${INK};font-size:38px;line-height:1.05;letter-spacing:-.055em">Still watching. Nothing under your target yet.</h1><p style="margin:18px 0 0;color:${MUTED};font-size:16px;line-height:1.65">TripSignal checked this route over the past month and no fares came in under your target.</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;border:1px solid ${LINE};background:#f9f9f5"><tr><td style="padding:20px 22px;color:${INK};font-size:17px;line-height:1.55;font-weight:700">${safeSummary}</td></tr></table><p style="margin:24px 0 0;color:${MUTED};font-size:14px;line-height:1.65">${escapeHtml(lowestLine)} We&rsquo;ll keep checking and email you when a check finds a qualifying fare.</p><p style="margin:26px 0 0"><a href="https://tripsignal.travel" style="display:inline-block;background:${BLUE};color:#fff;text-decoration:none;padding:13px 20px;border-radius:7px;font-size:14px;font-weight:700">Open TripSignal</a></p></td></tr><tr><td style="padding:20px 36px;border-top:1px solid ${LINE};color:#969b98;font-size:11px;line-height:1.5">TripSignal &middot; automated fare monitoring<br>tripsignal.travel</td></tr></table></td></tr></table></body></html>`,
  });
  if (error) throw new Error(error.message);
}

export async function sendFareSignalEmail(email: string, offers: FlightOffer[], criteria: AlertEmailCriteria, options?: { test?: boolean; reminder?: boolean }) {
  const resend = getResend();
  const first = offers[0];
  if (!first) return;

  const belowTarget = Math.max(0, criteria.maxPrice - first.price);
  const oneWay = criteria.tripType === 'one-way';
  const testNotice = options?.test
    ? `<tr><td style="padding:14px 16px;background:#3a2b12;border:1px solid #8a6d2b;border-radius:12px;color:#f5d98a;font-size:13px;line-height:20px">This is a test alert — no fare was actually found. It shows what a real signal email looks like, using the last fare we saw for one of your watches.</td></tr>`
    : '';
  const details = `${escapeHtml(airlineLabel(first))} <span style="color:#7d8792">·</span> ${escapeHtml(cabinLabel(criteria.cabin))} <span style="color:#7d8792">·</span> ${escapeHtml(stopLabel(first.stops))} <span style="color:#7d8792">·</span> ${escapeHtml(formatDuration(outboundDuration(first)))}`;
  const card = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:separate;background:#151d27;border:1px solid #2b3542;border-radius:24px"><tr><td style="padding:22px 24px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="font-size:14px;font-weight:700;color:${BLUE}"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${BLUE};margin-right:10px"></span>${options?.test ? 'Test signal' : options?.reminder ? 'Still under your target' : 'Signal found'}</td><td align="right" style="font-size:13px;color:#8f9995">Just now</td></tr></table><div class="price" style="font-size:72px;line-height:.95;font-weight:800;letter-spacing:-4px;color:#f2f4f1;margin-top:30px"><span style="font-size:26px;letter-spacing:0;color:#7d8783;vertical-align:20px;margin-right:4px">$</span>${first.price.toLocaleString()}</div><div class="route" style="font-size:31px;line-height:38px;font-weight:800;letter-spacing:-1.2px;color:#f2f4f1;margin-top:26px">${escapeHtml(first.origin)} <span style="color:#7f8985;font-weight:400">→</span> ${escapeHtml(first.destination)}</div><div style="font-size:16px;line-height:24px;color:#a9b0ad;margin-top:10px">${escapeHtml(formatDateRange(first.departureDate, first.returnDate, oneWay))}${oneWay ? ' · One way' : ''}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px"><tr><td class="details" style="padding:18px 0;border-top:1px solid #2b3542;border-bottom:1px solid #2b3542;font-size:14px;line-height:20px;color:#aeb5b2">${details}</td></tr><tr><td style="padding:20px 0 19px;border-top:1px solid #2b3542"><span style="color:#98a19e;font-size:14px;line-height:20px">Your target</span></td><td align="right" style="padding:20px 0 19px;border-top:1px solid #2b3542"><strong style="color:#f2f4f1;font-size:18px;line-height:24px">$${criteria.maxPrice.toLocaleString()}</strong><span style="color:${BLUE};font-size:14px;font-weight:700;margin-left:14px">$${belowTarget.toLocaleString()} below target</span></td></tr></table><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="cta-cell" align="right" style="padding:18px 0 22px"><a class="cta-button" href="${escapeHtml(flightUrl(first, criteria))}" style="display:inline-block;background:#f2f4f1;color:#101413;text-decoration:none;padding:13px 18px;border-radius:999px;font-size:14px;font-weight:700;line-height:18px">View signal</a></td></tr></table></td></tr></table>`;

  const moreSignals = offers.length > 1
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px"><tr><td style="padding:0 0 12px;color:#e7ebe8;font-size:18px;font-weight:700">More signals</td></tr>${offers.slice(1, 4).map((offer) => `<tr><td style="padding:14px 0;border-top:1px solid #2b3542"><a href="${escapeHtml(flightUrl(offer, criteria))}" style="color:#f2f4f1;text-decoration:none;font-weight:700">${escapeHtml(offer.origin)} → ${escapeHtml(offer.destination)}</a><br><span style="color:#8f9995;font-size:13px;line-height:21px">${escapeHtml(formatDateRange(offer.departureDate, offer.returnDate, oneWay))} · $${offer.price.toLocaleString()} · ${escapeHtml(stopLabel(offer.stops))}</span></td></tr>`).join('')}</table>`
    : '';

  const text = `${options?.test ? 'This is a test alert from TripSignal — no fare was actually found. It shows what a real signal email looks like, using the last fare we saw for one of your watches.\n\n' : ''}${options?.reminder ? `Still there. We emailed you about this fare about a week ago, and the latest check found it under your target again, so it was still bookable as of today. Fares don't usually wait around — this is the only reminder we'll send for it.` : 'TripSignal found a qualifying fare.'}\n\n${offers.map((offer) => offerText(offer, oneWay)).join('\n')}\n\nPrices and availability can change. View the signal to continue to Google Flights.`;
  const html = `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark light"><meta name="supported-color-schemes" content="dark light"><style>:root{color-scheme:dark light}@media only screen and (max-width:600px){.email-shell{padding:18px 12px!important}.price{font-size:58px!important;letter-spacing:-3px!important}.route{font-size:27px!important;line-height:34px!important}.details{font-size:12px!important}.cta-cell{display:block!important;text-align:left!important;padding-top:6px!important}.cta-button{display:block!important;text-align:center!important}.footer-copy{font-size:11px!important}}</style></head><body bgcolor="#0b0f0e" style="margin:0;padding:0;background:#0b0f0e;color:#f2f4f1;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0b0f0e" style="width:100%;background:#0b0f0e"><tr><td class="email-shell" align="center" style="padding:32px 16px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px"><tr><td style="padding:0 2px 22px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td>${brandLockup('#f2f4f1', 38)}</td><td align="right" style="color:${BLUE};font-size:12px;font-weight:700;letter-spacing:.02em">${options?.test ? 'TEST SIGNAL' : options?.reminder ? 'STILL THERE' : 'SIGNAL FOUND'}</td></tr></table></td></tr>${testNotice}<tr><td>${card}</td></tr><tr><td>${moreSignals}</td></tr><tr><td style="padding:20px 4px 0;color:#79837f;font-size:12px;line-height:19px">${options?.reminder ? 'We first emailed you about this fare about a week ago. The latest check found it under your target again, so this is a one-time reminder — we won\'t nag you about it again. ' : ''}Prices and availability can change. Open the signal as soon as possible to see the current fare. TripSignal does not sell tickets or guarantee fare availability.</td></tr><tr><td class="footer-copy" style="padding:24px 4px 4px;color:#5f6965;font-size:12px;line-height:18px">You received this email because an active TripSignal alert matched a qualifying fare.<br><a href="https://tripsignal.travel" style="color:${BLUE};text-decoration:none">tripsignal.travel</a></td></tr></table></td></tr></table></body></html>`;

  const { error } = await resend.emails.send({
    from: getFrom(),
    to: [email],
    subject: options?.reminder ? `Still there: $${first.price.toLocaleString()} · ${first.origin} → ${first.destination}` : `${options?.test ? '[Test] ' : ''}TripSignal found $${first.price.toLocaleString()} · ${first.origin} → ${first.destination}`,
    text,
    html,
  });
  if (error) throw new Error(error.message);
}

export type RebookingEmailDetails = {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string | null;
  cabin: AlertEmailCriteria['cabin'];
  pricePaid: number;
  checkFrequency?: 'daily' | 'weekly';
};

function rebookingSummary(details: RebookingEmailDetails) {
  const dates = details.returnDate
    ? formatDateRange(details.departureDate, details.returnDate)
    : formatDateRange(details.departureDate, details.departureDate, true);
  return `${details.origin} → ${details.destination} · ${dates}${details.returnDate ? '' : ' · One way'} · ${cabinLabel(details.cabin)} · paid $${Math.round(details.pricePaid).toLocaleString()}`;
}

export async function sendRebookingWatchCreatedEmail(email: string, details: RebookingEmailDetails) {
  const resend = getResend();
  const summary = rebookingSummary(details);
  const safeSummary = escapeHtml(summary);
  const cadence = details.checkFrequency === 'daily' ? 'once a day' : 'once a week';
  const { error } = await resend.emails.send({
    from: getFrom(),
    to: [email],
    subject: 'Your TripSignal rebooking watch is active',
    text: `Your TripSignal rebooking watch is active.\n\n${summary}\n\nTripSignal will check this exact route, dates and cabin ${cadence}. If the fare drops at least $25 below what you paid, we will email you so you can look at rebooking for credit. Whether you get credit or a refund depends on your airline's policy.`,
    html: `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Your TripSignal rebooking watch is active</title></head><body style="margin:0;background:${LIGHT_BG};color:${INK};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${LIGHT_BG}"><tr><td align="center" style="padding:40px 18px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${CARD};border:1px solid ${LINE}"><tr><td style="height:5px;background:${BLUE};font-size:0;line-height:0">&nbsp;</td></tr><tr><td style="padding:34px 36px 12px">${brandLockup()}<div style="margin-top:9px;color:${BLUE};font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Rebooking watch active</div></td></tr><tr><td style="padding:16px 36px 36px"><h1 style="margin:0;color:${INK};font-size:38px;line-height:1.05;letter-spacing:-.055em">We&rsquo;re watching your booked flight.</h1><p style="margin:18px 0 0;color:${MUTED};font-size:16px;line-height:1.65">TripSignal will check this exact route, dates and cabin ${cadence}.</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;border:1px solid ${LINE};background:#f9f9f5"><tr><td style="padding:20px 22px;color:${INK};font-size:17px;line-height:1.55;font-weight:700">${safeSummary}</td></tr></table><p style="margin:24px 0 0;color:${MUTED};font-size:14px;line-height:1.65">If the fare drops at least $25 below what you paid, we&rsquo;ll email you so you can look at rebooking for credit. Whether you get credit or a refund depends on your airline&rsquo;s policy.</p><p style="margin:26px 0 0"><a href="https://tripsignal.travel/profile" style="display:inline-block;background:${BLUE};color:#fff;text-decoration:none;padding:13px 20px;border-radius:7px;font-size:14px;font-weight:700">Manage your watches</a></p></td></tr><tr><td style="padding:20px 36px;border-top:1px solid ${LINE};color:#969b98;font-size:11px;line-height:1.5">TripSignal · automated fare monitoring<br>tripsignal.travel</td></tr></table></td></tr></table></body></html>`,
  });
  if (error) throw new Error(error.message);
}

export async function sendRebookingDropEmail(email: string, details: RebookingEmailDetails, currentPrice: number) {
  const resend = getResend();
  const summary = rebookingSummary(details);
  const safeSummary = escapeHtml(summary);
  const paid = Math.round(details.pricePaid);
  const now = Math.round(currentPrice);
  const difference = paid - now;
  const cabinQuery = details.cabin === 'business' ? ' business class' : details.cabin === 'first' ? ' first class' : '';
  const query = details.returnDate
    ? `Flights from ${details.origin} to ${details.destination} on ${details.departureDate} returning ${details.returnDate}${cabinQuery}`
    : `Flights from ${details.origin} to ${details.destination} on ${details.departureDate}${cabinQuery}`;
  const flightsUrl = `https://www.google.com/travel/flights?q=${encodeURIComponent(query)}&hl=en&curr=USD&gl=us`;
  const { error } = await resend.emails.send({
    from: getFrom(),
    to: [email],
    subject: `Your booked flight dropped to $${now.toLocaleString()} · ${details.origin} → ${details.destination}`,
    text: `The fare for your booked flight dropped.\n\n${summary}\n\nYou paid $${paid.toLocaleString()}. The same route, dates and cabin are now $${now.toLocaleString()} — $${difference.toLocaleString()} less.\n\nDepending on your airline's policy, rebooking the same flight may get you the difference back as credit or a refund. Check your airline's change policy before you cancel or rebook, and never cancel a ticket you still need until the new booking is confirmed.\n\nSee the current fare: ${flightsUrl}\nManage your watches: https://tripsignal.travel/profile\n\nPrices and availability can change. TripSignal does not sell tickets or guarantee fare availability.`,
    html: `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Your booked flight dropped in price</title></head><body style="margin:0;background:${LIGHT_BG};color:${INK};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${LIGHT_BG}"><tr><td align="center" style="padding:40px 18px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${CARD};border:1px solid ${LINE}"><tr><td style="height:5px;background:${BLUE};font-size:0;line-height:0">&nbsp;</td></tr><tr><td style="padding:34px 36px 12px">${brandLockup()}<div style="margin-top:9px;color:${BLUE};font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Rebooking alert</div></td></tr><tr><td style="padding:16px 36px 36px"><h1 style="margin:0;color:${INK};font-size:38px;line-height:1.05;letter-spacing:-.055em">Your booked flight is $${difference.toLocaleString()} cheaper now.</h1><p style="margin:18px 0 0;color:${MUTED};font-size:16px;line-height:1.65">You paid $${paid.toLocaleString()}. The same route, dates and cabin are now $${now.toLocaleString()}.</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;border:1px solid ${LINE};background:#f9f9f5"><tr><td style="padding:20px 22px;color:${INK};font-size:17px;line-height:1.55;font-weight:700">${safeSummary}</td></tr></table><p style="margin:24px 0 0;color:${MUTED};font-size:14px;line-height:1.65">Depending on your airline&rsquo;s policy, rebooking the same flight may get you the difference back as credit or a refund. Check your airline&rsquo;s change policy before you cancel or rebook, and never cancel a ticket you still need until the new booking is confirmed.</p><p style="margin:26px 0 0"><a href="${escapeHtml(flightsUrl)}" style="display:inline-block;background:${BLUE};color:#fff;text-decoration:none;padding:13px 20px;border-radius:7px;font-size:14px;font-weight:700">See the current fare</a></p><p style="margin:18px 0 0;color:${MUTED};font-size:13px;line-height:1.6"><a href="https://tripsignal.travel/profile" style="color:${BLUE};text-decoration:none">Manage your watches</a> · Prices and availability can change. TripSignal does not sell tickets or guarantee fare availability.</p></td></tr><tr><td style="padding:20px 36px;border-top:1px solid ${LINE};color:#969b98;font-size:11px;line-height:1.5">TripSignal · automated fare monitoring<br>tripsignal.travel</td></tr></table></td></tr></table></body></html>`,
  });
  if (error) throw new Error(error.message);
}
