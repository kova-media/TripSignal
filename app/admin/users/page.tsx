import { redirect } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '@/components/site-header';
import { getDb, ensureSchema } from '@/lib/db';
import { requireAdmin, isAdminError, isProUser } from '@/lib/admin';
import { formatLocation } from '@/lib/location';
import { formatDateTimeCT as formatDate } from '@/lib/format-date';
import styles from '../admin.module.css';
export const dynamic = 'force-dynamic';
export default async function AdminUsersPage({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  try {
    await requireAdmin(); await ensureSchema(); const db = getDb();
    const { plan } = await searchParams;
    const proOnly = plan === 'pro';
    const users = await db.query<{ id: string; email: string; name: string | null; plan: string; subscription_status: string; created_at: string; last_seen_at: string | null; last_city: string | null; last_region: string | null; last_country: string | null; signup_city: string | null; signup_region: string | null; signup_country: string | null; watches: string }>(
      `select u.id, u.email, u.name, u.plan, u.subscription_status, u.created_at, u.last_seen_at, u.last_city, u.last_region, u.last_country, u.signup_city, u.signup_region, u.signup_country, (select count(*) from alerts a where a.user_id = u.id and a.deleted_at is null)::text as watches from users u ${proOnly ? "where u.plan <> 'free'" : ''} order by u.created_at desc limit 200`);
    return <main className={styles.page}><SiteHeader authenticated /><section className="shell"><div className={styles.main}>
      <div className={styles.masthead}><div><p className={styles.eyebrow}><Link href="/admin">← Operations</Link></p><h1 className={styles.title}>{proOnly ? 'Pro users' : 'Users'}</h1><p className={styles.subhead}>{users.rows.length} accounts · <Link href="/admin/users">all</Link> · <Link href="/admin/users?plan=pro">Pro only</Link></p></div><span className={styles.adminBadge}>ADMIN</span></div>
      <section className={styles.section}><div className={styles.table}><div className={styles.tableHead}><span>Account</span><span>Plan</span><span>Watches</span><span>Last seen</span></div>
      {users.rows.map((user) => <Link href={`/admin/users/${user.id}`} className={styles.tableRowLink} key={user.id}><div className={styles.tableRow}><div><strong>{user.name || user.email.split('@')[0]}</strong><small>{user.email}</small>{(formatLocation(user.last_city, user.last_region, user.last_country) || formatLocation(user.signup_city, user.signup_region, user.signup_country)) && <small>{formatLocation(user.last_city, user.last_region, user.last_country) || formatLocation(user.signup_city, user.signup_region, user.signup_country)}</small>}</div><span>{isProUser(user) ? 'Pro' : 'Free'} · {user.subscription_status}</span><span>{user.watches}</span><span>{user.last_seen_at ? formatDate(user.last_seen_at) : `joined ${formatDate(user.created_at)}`}</span></div></Link>)}
      {!users.rows.length && <div className={styles.empty}>No accounts{proOnly ? ' on Pro' : ''} yet.</div>}</div></section>
    </div></section></main>;
  } catch (error) { if (isAdminError(error)) redirect('/admin/signin?next=/admin/users'); throw error; }
}
