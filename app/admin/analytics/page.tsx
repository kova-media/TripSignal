import { redirect } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '@/components/site-header';
import { requireAdmin, isAdminError } from '@/lib/admin';
import AnalyticsDashboard from './analytics-client';
import styles from '../admin.module.css';

export const dynamic = 'force-dynamic';

// The masthead and the admin gate render on the server; everything with a
// number in it comes from /api/admin/analytics, because the range picker
// and the 15-second live refresh both need the client anyway.
export default async function AdminAnalyticsPage() {
  try {
    const admin = await requireAdmin();
    return (
      <main className={styles.page}>
        <SiteHeader authenticated />
        <section className="shell">
          <div className={styles.main}>
            <div className={styles.masthead}>
              <div>
                <p className={styles.eyebrow}><Link href="/admin">← Operations</Link> · Traffic</p>
                <h1 className={styles.title}>Analytics</h1>
                <p className={styles.subhead}>
                  <span className={styles.statusLine}><span className={styles.pulseDot} /> FIRST-PARTY SINCE DEC 19, 2026</span>
                  <span className={styles.statusEmail}>Signed in as {admin.email}</span>
                </p>
                <p className={styles.adminNav}>
                  <Link href="/admin">Operations</Link>
                  <Link href="/admin/users">Users</Link>
                  <Link href="/admin/alerts">Alerts</Link>
                  <Link href="/admin/signals">Signals</Link>
                  <Link href="/admin/runs">Runs</Link>
                  <Link href="/admin/health">Health</Link>
                  <Link href="/admin/sponsors">Sponsors</Link>
                </p>
              </div>
              <span className={styles.adminBadge}>ADMIN</span>
            </div>
            <AnalyticsDashboard />
          </div>
        </section>
      </main>
    );
  } catch (error) {
    if (isAdminError(error)) redirect('/admin/signin?next=/admin/analytics');
    throw error;
  }
}
