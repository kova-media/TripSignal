import { redirect } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '@/components/site-header';
import { getDb, ensureSchema } from '@/lib/db';
import { requireAdmin, isAdminError, formatRunDetails } from '@/lib/admin';
import { formatDateTimeCT as formatDate } from '@/lib/format-date';
import styles from '../admin.module.css';
export const dynamic = 'force-dynamic';
export default async function AdminRunsPage() {
  try {
    await requireAdmin(); await ensureSchema(); const db = getDb();
    const [runs, rates] = await Promise.all([
      db.query<{ id: string; alert_id: string; status: string; started_at: string; finished_at: string | null; offers_found: number; email_sent: boolean; error_message: string | null; lowest_price: string | null; qualifying_found: number | null; target_price: string | null; email: string }>(
        `select r.id, r.alert_id, r.status, r.started_at, r.finished_at, r.offers_found, r.email_sent, r.error_message, r.lowest_price::text, r.qualifying_found, (a.criteria->>'maxPrice') as target_price, a.email from alert_runs r join alerts a on a.id = r.alert_id order by r.started_at desc limit 100`),
      db.query<{ d7: string; d7ok: string; d30: string; d30ok: string }>(
        `select count(*) filter (where started_at >= now() - interval '7 days' and status <> 'running')::text d7, count(*) filter (where started_at >= now() - interval '7 days' and status = 'success')::text d7ok, count(*) filter (where started_at >= now() - interval '30 days' and status <> 'running')::text d30, count(*) filter (where started_at >= now() - interval '30 days' and status = 'success')::text d30ok from alert_runs`),
    ]);
    const rate = rates.rows[0];
    const pct = (ok: string, total: string) => Number(total) ? `${Math.round((Number(ok) / Number(total)) * 100)}%` : '—';
    return <main className={styles.page}><SiteHeader authenticated /><section className="shell"><div className={styles.main}>
      <div className={styles.masthead}><div><p className={styles.eyebrow}><Link href="/admin">← Operations</Link></p><h1 className={styles.title}>Search runs</h1><p className={styles.subhead}>Success {pct(rate?.d7ok ?? '0', rate?.d7 ?? '0')} last 7d · {pct(rate?.d30ok ?? '0', rate?.d30 ?? '0')} last 30d · <Link href="/admin/health">system health</Link></p></div><span className={styles.adminBadge}>ADMIN</span></div>
      <section className={styles.section}><div className={styles.table}><div className={styles.tableHead}><span>Account</span><span>Result</span><span>Started</span><span>Details</span></div>
      {runs.rows.map((run) => <Link href={`/admin/alerts/${run.alert_id}`} className={styles.tableRowLink} key={run.id}><div className={styles.tableRow}><div><strong>{run.email}</strong><small>{run.alert_id}</small></div><span className={run.status === 'error' ? styles.error : run.status === 'success' ? styles.success : ''}>{run.status}</span><span>{formatDate(run.started_at)}</span><span>{formatRunDetails(run)}</span></div></Link>)}
      {!runs.rows.length && <div className={styles.empty}>No search runs recorded yet.</div>}</div></section>
    </div></section></main>;
  } catch (error) { if (isAdminError(error)) redirect('/admin/signin?next=/admin/runs'); throw error; }
}
