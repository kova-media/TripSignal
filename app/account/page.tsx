import { redirect } from 'next/navigation';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import AlertActions from './alert-actions';
import BillingButton from './billing-button';
import { getCurrentUser } from '@/lib/auth';
import { getDb, ensureSchema } from '@/lib/db';
import { isActiveWatch, isValidWatch } from '@/lib/watch';
import { formatDateCT } from '@/lib/format-date';
import styles from './account.module.css';

export const dynamic = 'force-dynamic';

function countryName(code: unknown) {
  const value = String(code ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(value)) return String(code ?? 'Not set');
  return new Intl.DisplayNames(['en'], { type: 'region' }).of(value) ?? value;
}

function summarizeCriteria(criteria: Record<string, unknown>) {
  const origin = String(criteria.origin ?? 'Not set');
  const rawDestination = String(criteria.destination ?? 'Not set');
  const destination = criteria.destinationMode === 'country' ? countryName(rawDestination) : rawDestination;
  const cabin = criteria.cabin === 'premium_economy' ? 'Premium economy' : criteria.cabin === 'business' ? 'Business' : criteria.cabin === 'first' ? 'First class' : 'Economy';
  const price = Number(criteria.maxPrice ?? 0).toLocaleString();
  return `${origin} → ${destination} · ${cabin} · under $${price}`;
}

function firstName(name: string | null, email: string) {
  const value = name?.trim();
  if (value) return value.split(/\s+/)[0];
  return email.split('@')[0];
}

export default async function AccountPage({ searchParams }: { searchParams?: Promise<{ billing?: string }> }) {
  const params = (await searchParams) ?? {};
  const user = await getCurrentUser();
  if (!user) redirect('/signin');

  await ensureSchema();
  const db = getDb();
  const result = await db.query<{ id: string; criteria: Record<string, unknown>; frequency: string; active: boolean; created_at: string; deleted_at: string | null; pending_verification: boolean | null }>(
    `select id, criteria, frequency, active, created_at, deleted_at, pending_verification
     from alerts
     where user_id = $1 and deleted_at is null
     order by created_at desc`,
    [user.id],
  );
  // Same watch definitions as profile and GET /api/watches (lib/watch.ts):
  // the list shows valid watches (paused ones included), the counts use
  // the shared active-watch definition.
  const watches = result.rows.filter(isValidWatch);
  const planResult = await db.query<{ plan: string; subscription_status: string; subscription_current_period_end: string | null }>('select plan, subscription_status, subscription_current_period_end from users where id = $1 limit 1', [user.id]);
  const plan = planResult.rows[0]?.plan ?? 'free';
  const christmasPro = planResult.rows[0]?.subscription_status === 'christmas_2026';
  const christmasProEnd = planResult.rows[0]?.subscription_current_period_end;

  const activeCount = watches.filter(isActiveWatch).length;
  const pausedCount = watches.length - activeCount;

  return (
    <main className={styles.page}>
      <SiteHeader authenticated primaryHref="/alerts" primaryLabel="Create alert" />
      <section className="shell">
        <div className={styles.main}>
          <div className={styles.masthead}>
            <div>
              <p className={styles.eyebrow}>TripSignal account</p>
              <h1 className={styles.title}>Welcome back, {firstName(user.name, user.email)}.</h1>
              <p className={styles.email}>{user.email}</p>
            </div>
            <div className={styles.mastheadAction}>
              <a className="button button-primary" href="/alerts">Create alert</a>
            </div>
          </div>

          <div className={styles.stats}>
            <div><span>Active watches</span><strong>{activeCount}</strong></div>
            <div><span>Total alerts</span><strong>{watches.length}</strong></div>
            <div><span>Paused</span><strong>{pausedCount}</strong></div>
          </div>

          {params.billing === 'error' ? (
            <p className={styles.error} style={{ marginTop: 18 }}>We couldn&rsquo;t confirm your Pro payment. If you were charged, it should still go through — check back in a few minutes or try again. If it keeps failing, contact support.</p>
          ) : null}

          <section className={styles.section}>
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.eyebrow}>Your searches</p>
                <h2 className={styles.sectionTitle}>{watches.length ? 'Fare watches' : 'Start your first fare watch'}</h2>
              </div>
            </div>

            {watches.length === 0 ? (
              <div className={styles.empty}>
                <div className={styles.emptyIcon}>↗</div>
                <h3 className={styles.emptyTitle}>Nothing is being watched yet.</h3>
                <p className={styles.emptyText}>Tell TripSignal what a great fare looks like. Set your destination, price, dates, airlines, stops, and trip length, then let us do the searching.</p>
                <a className="button button-primary" href="/alerts">Create your first alert</a>
              </div>
            ) : (
              <div className={styles.alerts}>
                {watches.map((alert) => (
                  <article className={styles.alert} key={alert.id}>
                    <div className={styles.alertMain}>
                      <p className={styles.route}>{summarizeCriteria(alert.criteria)}</p>
                      <div className={styles.meta}><span>{alert.frequency}</span><span>·</span><span>Created {formatDateCT(alert.created_at)}</span></div>
                    </div>
                    <div className={styles.alertRight}>
                      <span className={`${styles.status} ${!alert.active ? styles.paused : ''}`}><i className={styles.dot} />{alert.active ? 'Watching' : 'Paused'}</span>
                      <AlertActions id={alert.id} active={alert.active} />
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.eyebrow}>TripSignal plan</p>
                <h2 className={styles.sectionTitle}>{plan === 'pro' ? 'TripSignal Pro' : 'Free plan'}</h2>
              </div>
            </div>
            <div className={styles.empty}>
              <h3 className={styles.emptyTitle}>{plan === 'pro' ? 'Pro is active.' : 'Upgrade to TripSignal Pro.'}</h3>
              <p className={styles.emptyText}>{christmasPro && christmasProEnd ? `Pro is free for your first year, until ${new Date(christmasProEnd).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/Chicago' })}. Unlimited alerts with daily, weekly, or monthly checks. No card on file, and nothing renews on its own.` : plan === 'pro' ? 'Your account has unlimited alerts with daily, weekly, or monthly checks.' : 'Get unlimited alerts with daily, weekly, or monthly checks for $19.99 per year.'}</p>
              {plan !== 'pro' && <BillingButton active={false} />}
            </div>
          </section>
        </div>
      </section>
        <SiteFooter />
</main>
  );
}
