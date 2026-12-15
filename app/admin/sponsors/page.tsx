import { redirect } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '@/components/site-header';
import { getDb, ensureSchema } from '@/lib/db';
import { requireAdmin, isAdminError } from '@/lib/admin';
import type { Sponsor, SponsorInquiry } from '@/lib/sponsors';
import AdminSponsorsClient from './admin-sponsors-client';
import styles from '../admin.module.css';

export const dynamic = 'force-dynamic';

export default async function AdminSponsorsPage() {
  try {
    const admin = await requireAdmin();
    await ensureSchema();
    const db = getDb();
    const [sponsors, inquiries] = await Promise.all([
      db.query<Sponsor>(
        `select s.*, (select count(*)::int from sponsor_clicks c where c.sponsor_id = s.id) as clicks
         from sponsors s order by s.airport_code asc, s.created_at asc`,
      ),
      db.query<SponsorInquiry>(
        `select * from sponsor_inquiries order by handled asc, created_at desc limit 100`,
      ),
    ]);
    const active = sponsors.rows.filter((s) => s.status === 'active').length;
    const unhandled = inquiries.rows.filter((i) => !i.handled).length;
    const clicks = sponsors.rows.reduce((sum, s) => sum + Number(s.clicks || 0), 0);

    return (
      <main className={styles.page}>
        <SiteHeader authenticated />
        <section className="shell">
          <div className={styles.main}>
            <div className={styles.masthead}>
              <div>
                <p className={styles.eyebrow}><Link href="/admin">← Operations</Link></p>
                <h1 className={styles.title}>Airport sponsors</h1>
                <p className={styles.subhead}>
                  {active} active · {unhandled} unhandled inquiries · {clicks} clicks all time ·
                  signed in as {admin.email} · pitch page <Link href="/advertise">/advertise</Link>
                </p>
              </div>
              <span className={styles.adminBadge}>ADMIN</span>
            </div>
            <section className={styles.section}>
              <AdminSponsorsClient sponsors={sponsors.rows} inquiries={inquiries.rows} />
            </section>
          </div>
        </section>
      </main>
    );
  } catch (error) {
    if (isAdminError(error)) redirect('/admin/signin?next=/admin/sponsors');
    throw error;
  }
}
