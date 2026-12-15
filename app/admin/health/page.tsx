import { redirect } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '@/components/site-header';
import RunButton from './run-button';
import { getDb, ensureSchema } from '@/lib/db';
import { requireAdmin, isAdminError, isProUser } from '@/lib/admin';
import { fallbackUsage } from '@/lib/flights/fallback-shared';
import { travelpayoutsConfigured } from '@/lib/flights/travelpayouts';
import { LOUNGE_SEED_DATA } from '@/lib/lounge-seed-data';
import { formatTimeCT } from '@/lib/format-date';
import styles from '../admin.module.css';

export const dynamic = 'force-dynamic';

type Check = { name: string; status: 'ok' | 'warning' | 'error'; detail: string };

export default async function AdminHealthPage() {
  try {
    await requireAdmin();
    const checks: Check[] = [];
    let db = getDb();

    try {
      await ensureSchema();
      await db.query('select 1');
      checks.push({ name: 'Database', status: 'ok', detail: 'Connection and schema are available.' });
    } catch (error) {
      checks.push({ name: 'Database', status: 'error', detail: error instanceof Error ? error.message : 'Database check failed.' });
    }

    const envChecks = [
      ['CRON_SECRET', Boolean(process.env.CRON_SECRET), 'Scheduled alert worker authentication'],
      ['RESEND_API_KEY', Boolean(process.env.RESEND_API_KEY), 'Fare and account email delivery'],
      ['STRIPE_SECRET_KEY', Boolean(process.env.STRIPE_SECRET_KEY), 'Stripe billing operations'],
      ['ADMIN_EMAILS', Boolean(process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL), 'Admin authorization'],
    ] as const;
    for (const [name, configured, purpose] of envChecks) {
      checks.push({ name, status: configured ? 'ok' : 'error', detail: configured ? `${purpose} configured.` : `${purpose} is not configured.` });
    }

    // Free-fallback search layer (Dec 15, 2026): SerpApi then HasData
    // rescue alert searches when the scraper is blocked. Unconfigured
    // is a warning, not an error — keys are pending support unblocks.
    for (const usage of await fallbackUsage().catch(() => [])) {
      checks.push({
        name: usage.provider === 'serpapi' ? 'SerpApi fallback' : 'HasData fallback',
        status: usage.configured ? 'ok' : 'warning',
        detail: usage.configured
          ? `Configured · ${usage.used} of ${usage.cap} free searches used in ${usage.month}.`
          : `Not configured yet · cap ${usage.cap} free searches/month once the key is set.`,
      });
    }
    checks.push({
      name: 'Travelpayouts cached',
      status: travelpayoutsConfigured() ? 'ok' : 'warning',
      detail: travelpayoutsConfigured()
        ? 'Configured · cached Aviasales prices back seed routes only, never alerts.'
        : 'Not configured yet · seed routes have no cached-price backup until the token is set.',
    });

    // Lounge seed freshness: recheck every 6 months (cron
    // tripsignal-lounge-recheck). Oldest verification drives status.
    {
      const airports = new Set(LOUNGE_SEED_DATA.map((l) => l.airport));
      const dates = LOUNGE_SEED_DATA.map((l) => l.last_verified_at).filter(Boolean).sort() as string[];
      const oldest = dates[0] ?? 'unknown';
      const ageDays = oldest !== 'unknown' ? Math.floor((Date.now() - Date.parse(oldest)) / 86400000) : 9999;
      checks.push({
        name: 'Lounge data',
        status: ageDays > 183 ? 'warning' : 'ok',
        detail: `${LOUNGE_SEED_DATA.length} verified lounges across ${airports.size} airports · oldest check ${oldest} (${ageDays} days ago) · recheck every 6 months.`,
      });
    }

    if (checks[0]?.status === 'ok') {
      const [runs, due, stuck, signals, users, alerts] = await Promise.all([
        db.query<{ total: string; errors: string; recent: string }>(`select count(*)::text total, count(*) filter (where status = 'error' and started_at >= now() - interval '24 hours')::text errors, count(*) filter (where started_at >= now() - interval '24 hours')::text recent from alert_runs`),
        db.query<{ count: string }>(`select count(*)::text count from alerts where deleted_at is null and active = true and (last_checked_at is null or (frequency = 'Daily' and last_checked_at <= now() - interval '24 hours') or (frequency = 'Weekly' and last_checked_at <= now() - interval '7 days') or (frequency = 'Monthly' and last_checked_at <= now() - interval '30 days'))`),
        db.query<{ count: string }>(`select count(*)::text count from alert_runs where status = 'running' and started_at <= now() - interval '30 minutes'`),
        db.query<{ total: string; recent: string }>(`select count(*)::text total, count(*) filter (where sent_at >= now() - interval '24 hours')::text recent from signals`),
        db.query<{ plan: string }>(`select plan from users`),
        db.query<{ total: string; active: string }>(`select count(*)::text total, count(*) filter (where active)::text active from alerts where deleted_at is null`),
      ]);
      const run = runs.rows[0];
      const dueCount = Number(due.rows[0]?.count ?? 0);
      const stuckCount = Number(stuck.rows[0]?.count ?? 0);
      const errorCount = Number(run?.errors ?? 0);
      checks.push({ name: 'Alert worker', status: stuckCount ? 'error' : errorCount ? 'warning' : 'ok', detail: `${run?.recent ?? 0} runs in the last 24 hours · ${errorCount} failures · ${dueCount} alerts currently due.` });
      checks.push({ name: 'Worker queue', status: stuckCount ? 'error' : 'ok', detail: stuckCount ? `${stuckCount} running searches have exceeded 30 minutes.` : 'No searches appear stuck.' });
      checks.push({ name: 'Fare signals', status: 'ok', detail: `${signals.rows[0]?.recent ?? 0} signals sent in the last 24 hours · ${signals.rows[0]?.total ?? 0} all time.` });
      checks.push({ name: 'Accounts', status: 'ok', detail: `${users.rows.length} total accounts · ${users.rows.filter(isProUser).length} Pro accounts.` });
      checks.push({ name: 'Alerts', status: dueCount ? 'warning' : 'ok', detail: `${alerts.rows[0]?.active ?? 0} active of ${alerts.rows[0]?.total ?? 0} total · ${dueCount} due.` });
    }

    const errorChecks = checks.filter((check) => check.status === 'error');
    const warningChecks = checks.filter((check) => check.status === 'warning');
    const overall = errorChecks.length ? 'Action required' : warningChecks.length ? 'Needs attention' : 'Operational';

    return <main className={styles.page}>
      <SiteHeader authenticated primaryHref="/profile" primaryLabel="Profile" />
      <section className="shell"><div className={styles.main}>
        <div className={styles.detailBack}><Link href="/admin">← Back to Operations</Link></div>
        <div className={styles.masthead}>
          <div><p className={styles.eyebrow}>System health</p><h1 className={styles.title}>Diagnostics</h1><p className={styles.subhead}>Live operational checks for TripSignal.</p></div>
          <span className={`${styles.adminBadge} ${errorChecks.length ? styles.error : warningChecks.length ? '' : styles.success}`}>{overall.toUpperCase()}</span>
        </div>

        <section className={styles.grid}>
          <div className={styles.metric}><span>Overall</span><strong>{overall}</strong><small>{errorChecks.length} errors · {warningChecks.length} warnings</small></div>
          <div className={styles.metric}><span>Checks</span><strong>{checks.length}</strong><small>Live diagnostics</small></div>
          <div className={styles.metric}><span>Errors</span><strong>{errorChecks.length}</strong><small>Require action</small></div>
          <div className={styles.metric}><span>Warnings</span><strong>{warningChecks.length}</strong><small>Worth reviewing</small></div>
          <div className={styles.metric}><span>Checked</span><strong>{formatTimeCT(new Date())}</strong><small>Central time</small></div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Diagnostics</p><h2>Service checks</h2></div><div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><span className={styles.sectionNote}>No secret values are displayed</span><RunButton /></div></div>
          <div className={styles.table}>
            <div className={styles.tableHead}><span>Service</span><span>Status</span><span>Check</span><span>Details</span></div>
            {checks.map((check) => <div className={styles.tableRow} key={check.name}><div><strong>{check.name}</strong></div><span className={check.status === 'error' ? styles.error : check.status === 'ok' ? styles.success : ''}>{check.status}</span><span>{check.status === 'ok' ? 'Healthy' : check.status === 'warning' ? 'Review' : 'Action required'}</span><span>{check.detail}</span></div>)}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Security</p><h2>Administrative controls</h2></div></div>
          <div className={styles.detailCard}>
            <div><span>Admin authorization</span><strong>Required on admin pages and admin API actions</strong></div>
            <div><span>Cron authentication</span><strong>Bearer secret required</strong></div>
            <div><span>Secrets</span><strong>Server-side only</strong></div>
            <div><span>Audit logging</span><strong>Administrative actions recorded</strong></div>
          </div>
        </section>

        <p className={styles.detailFootnote}>Diagnostics are read-only. The manual alert control runs due alerts and may execute flight searches and send fare emails.</p>
      </div></section>
    </main>;
  } catch (error) {
    if (isAdminError(error)) redirect('/admin/signin?next=/admin/health');
    throw error;
  }
}
