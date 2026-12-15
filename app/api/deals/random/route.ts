import { NextResponse } from 'next/server';
import { getDeals, getRecentDeals } from '@/lib/deals';

// Footer easter egg: one random real fare drop. Never invents a fare.
export async function GET() {
  try {
    let deals = await getDeals();
    if (deals.length === 0) deals = await getRecentDeals();
    if (deals.length === 0) return NextResponse.json({ deal: null });
    const d = deals[Math.floor(Math.random() * deals.length)] as unknown as Record<string, unknown>;
    return NextResponse.json({
      deal: {
        origin: d.origin, destination: d.destination,
        price: d.latestPrice ?? null,
        url: '/deals',
      },
    });
  } catch {
    return NextResponse.json({ deal: null });
  }
}
