import { redirect } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '@/components/site-header';
import { getDb, ensureSchema } from '@/lib/db';
import { requireAdmin, isAdminError } from '@/lib/admin';
import { formatDateTimeCT as formatDate } from '@/lib/format-date';
import AdminAlertActions from '../admin-alert-actions';
import styles from '../admin.module.css';
export const dynamic = 'force-dynamic';
function formatCriteria(criteria: Record<string, unknown>) { const cabin = criteria.cabin === 'premium_economy' ? 'Premium economy' : criteria.cabin === 'business' ? 'Business' : criteria.cabin === 'first' ? 'First' : 'Economy'; return `${String(criteria.origin ?? '?')} → ${String(criteria.destination ?? criteria.destinationAirport ?? 'Anywhere')} · ${cabin} · $${Number(criteria.maxPrice ?? 0).toLocaleString()}`; }
export default async function AdminAlertsPage() {
  try {
    await requireAdmin(); await ensureSchema(); const db = getDb();
    const alerts = await db.query<{ id: string; email: string; criteria: Record<string, unknown>; frequency: string; active: boolean; pending_verification: boolean; last_checked_at: string | null; created_at: string; runs: string; signals: string }>(
      `select a.id, a.email, a.criteria, a.frequency, a.active, a.pending_verification, a.last_checked_at, a.created_at, (select count(*) from alert_runs r where r.alert_id = a.id)::text as runs, (select count(*) from signals s where s.alert_id = a.id)::text as signals from alerts a where a.deleted_at is null order by a.active desc, a.created_at desc limit 200`);
    const active = alerts.rows.filter((x) => x.active).length;
    return <main className={styles.page}><SiteHeader authenticated /><section className="shell"><div className={styles.main}>
      <div className={styles.masthead}><div><p className={styles.eyebrow}><Link href="/admin">← Operations</Link></p><h1 className={styles.title}>Alerts</h1><p className={styles.subhead}>{active} active · {alerts.rows.length} total</p></div><span className={styles.adminBadge}>ADMIN</span></div>
      <section className={styles.section}><div className={styles.table}><div className={styles.tableHead}><span>Alert</span><span>Frequency</span><span>Last checked</span><span>Action</span></div>
      {alerts.rows.map((alert) => <Link href={`/admin/alerts/${alert.id}`} className={styles.tableRowLink} key={alert.id}><div className={styles.tableRow}><div><strong>{formatCriteria(alert.criteria)}</strong><small>{alert.email}{alert.pending_verification ? ' · pending verification' : ''}{alert.active ? '' : ' · paused'} · {alert.runs} runs · {alert.signals} signals</small></div><span>{alert.frequency}</span><span>{formatDate(alert.last_checked_at)}</span><span><AdminAlertActions id={alert.id} active={alert.active} /></span></div></Link>)}
      {!alerts.rows.length && <div className={styles.empty}>No alerts yet.</div>}</div></section>
    </div></section></main>;
  } catch (error) { if (isAdminError(error)) redirect('/admin/signin?next=/admin/alerts'); throw error; }
}
