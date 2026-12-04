import { NextRequest, NextResponse } from 'next/server';
import { unsubscribeDealsEmail } from '@/lib/deal-digest';

// One-click unsubscribe from the weekly deals email. The link in each
// digest carries an HMAC token for that address; without it, nothing happens.
export async function GET(request: NextRequest) {
  const email = request.nextUrl.searchParams.get('email') ?? '';
  const token = request.nextUrl.searchParams.get('token') ?? '';
  const done = email && token ? await unsubscribeDealsEmail(email, token).catch(() => false) : false;
  const html = `<!doctype html><html><head><title>TripSignal deals email</title><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="font-family:system-ui,sans-serif;max-width:560px;margin:48px auto;padding:0 24px">
<h1 style="font-size:22px">TripSignal</h1>
<p style="font-size:15px;line-height:1.6">${done ? "You've been unsubscribed from the weekly deals email. Your fare alerts are untouched." : 'That unsubscribe link is not valid. Nothing was changed.'}</p>
<p><a href="https://tripsignal.travel/deals">Back to the deals</a></p>
</body></html>`;
  return new NextResponse(html, { headers: { 'Content-Type': 'text/html' } });
}
