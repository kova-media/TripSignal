import { NextResponse } from 'next/server';
import { runSeedChecks } from '@/lib/seed-routes';
import { ensureSchema } from '@/lib/db';
import { sendCronFailureEmail } from '@/lib/email';

export const runtime = 'nodejs';
export const maxDuration = 300;

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const authorization = request.headers.get('authorization');
  if (!secret || authorization !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    await ensureSchema();
    const summary = await runSeedChecks();
    if (summary.recorded === 0 && summary.errors > 0) {
      await sendCronFailureEmail(
        `Seed route check failed on every route (${summary.errors} errors): ${summary.failures.join('; ')}`,
      );
    }
    return NextResponse.json({ ok: true, ...summary });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Seed route check failed.';
    console.error('TripSignal seed route worker error:', error);
    const stack = error instanceof Error && error.stack ? `\n\n${error.stack}` : '';
    await sendCronFailureEmail(`${message}${stack}`);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
