import { NextResponse } from 'next/server';
import { runDueAlerts } from '@/lib/alerts';
import { runRebookingChecks } from '@/lib/rebooking';
import { ensureSchema } from '@/lib/db';
import { sendCronFailureEmail } from '@/lib/email';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const authorization = request.headers.get('authorization');
  if (!secret || authorization !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    await ensureSchema();
    const summary = await runDueAlerts();
    // Per-alert errors are swallowed into a 200 with {errors: N}, so the
    // old "email only if runDueAlerts() throws" never fired. Email when
    // the run failed outright or badly: every checked alert failed, or at
    // least 5 alerts failed — EXCEPT the known daily failure, where
    // every error was only Google Flights rate-limiting the site's
    // server address (Damian's Nov 19 call: quiet just that one, keep
    // the email for anything else). A run with any non-rate-limit
    // error still emails, and so does a run where runDueAlerts throws.
    const allRateLimited = summary.errors > 0 && summary.rateLimitedErrors === summary.errors;
    if (!allRateLimited && summary.errors > 0 && (summary.errors >= summary.checked || summary.errors >= 5)) {
      await sendCronFailureEmail(
        `Alert worker completed with ${summary.errors} failed alert${summary.errors === 1 ? '' : 's'} out of ${summary.checked} checked (${summary.signals} signals, ${summary.emails} emails, ${summary.digests} digests).`,
      );
    }
    // Rebooking watches ride along after the alert run, in their own
    // try/catch: a rebooking failure must never break the alert run or
    // trigger the cron failure email. One provider search per watch.
    let rebooking: Awaited<ReturnType<typeof runRebookingChecks>> | { error: string };
    try {
      rebooking = await runRebookingChecks();
    } catch (error) {
      console.error('TripSignal rebooking worker error:', error);
      rebooking = { error: error instanceof Error ? error.message : 'Rebooking check failed.' };
    }
    return NextResponse.json({ ok: true, ...summary, rebooking });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Alert worker failed.';
    console.error('TripSignal alert worker error:', error);
    const stack = error instanceof Error && error.stack ? `\n\n${error.stack}` : '';
    await sendCronFailureEmail(`${message}${stack}`);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
