import { redirect } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '@/components/site-header';
import { getDb, ensureSchema } from '@/lib/db';
import { requireAdmin, isAdminError } from '@/lib/admin';
import { formatDateTimeCT as formatDate } from '@/lib/format-date';
import styles from '../admin.module.css';
export const dynamic = 'force-dynamic';
export default async function AdminSignalsPage() {
  try {
    await requireAdmin(); await ensureSchema(); const db = getDb();
    const signals = await db.query<{ id: string; alert_id: string; email: string; sent_at: string; offer: Record<string, unknown> }>(
      `select s.id, s.alert_id, a.email, s.sent_at, s.offer from signals s join alerts a on a.id = s.alert_id order by s.sent_at desc limit 100`);
    const label = (o: Record<string, unknown>) => {
      const price = o.price ?? o.totalPrice ?? o.amount;
      const route = [o.origin, o.destination].filter(Boolean).join(' → ');
      const airline = typeof o.airline === 'string' ? o.airline : '';
      return [route, price ? `$${Number(price).toLocaleString()}` : '', airline].filter(Boolean).join(' · ') || 'Fare signal';
    };
    return <main className={styles.page}><SiteHeader authenticated /><section className="shell"><div className={styles.main}>
      <div className={styles.masthead}><div><p className={styles.eyebrow}><Link href="/admin">← Operations</Link></p><h1 className={styles.title}>Fare signals</h1><p className={styles.subhead}>Latest {signals.rows.length} sent</p></div><span className={styles.adminBadge}>ADMIN</span></div>
      <section className={styles.section}><div className={styles.table}><div className={styles.tableHead}><span>Signal</span><span>Sent to</span><span>Sent</span><span>Alert</span></div>
      {signals.rows.map((s) => <Link href={`/admin/alerts/${s.alert_id}`} className={styles.tableRowLink} key={s.id}><div className={styles.tableRow}><div><strong>{label(s.offer || {})}</strong></div><span>{s.email}</span><span>{formatDate(s.sent_at)}</span><span>view →</span></div></Link>)}
      {!signals.rows.length && <div className={styles.empty}>No fare signals sent yet.</div>}</div></section>
    </div></section></main>;
  } catch (error) { if (isAdminError(error)) redirect('/admin/signin?next=/admin/signals'); throw error; }
}
