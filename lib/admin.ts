import { getCurrentUser } from '@/lib/auth';
import { ensureSchema, getDb } from '@/lib/db';

function configuredAdminEmails() {
  const value = process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || '';
  return value.split(',').map((email) => email.trim().toLowerCase()).filter(Boolean);
}

export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || !configuredAdminEmails().includes(user.email.toLowerCase())) {
    throw new Error('ADMIN_UNAUTHORIZED');
  }
  return user;
}

export async function recordAdminAction(
  adminEmail: string,
  action: string,
  targetType?: string,
  targetId?: string,
  details?: Record<string, unknown>,
) {
  await ensureSchema();
  await getDb().query(
    `insert into admin_audit_log (admin_email, action, target_type, target_id, details)
     values ($1, $2, $3, $4, $5::jsonb)`,
    [adminEmail, action, targetType ?? null, targetId ?? null, details ? JSON.stringify(details) : null],
  );
}

export function isAdminError(error: unknown) {
  return error instanceof Error && error.message === 'ADMIN_UNAUTHORIZED';
}

// Single definition of a Pro account, shared by the Operations and Health
// pages: any plan other than 'free' counts as Pro, regardless of Stripe
// subscription_status (lifetime grants have no Stripe subscription).
export function isProUser(row: { plan: string }) {
  return row.plan !== 'free';
}

// "7 offers" alone reads as broken when no email follows (Dec 17, 2026:
// lowest was $524 against a $200 target). Say what the run found.
export function formatRunDetails(run:{status:string;error_message:string|null;offers_found:number;email_sent:boolean;lowest_price?:string|number|null;qualifying_found?:number|null;target_price?:string|number|null}) {
  if (run.status==='error') return run.error_message || 'Unknown error';
  const parts=[`${run.offers_found} offers`];
  const low=run.lowest_price==null?null:Number(run.lowest_price);
  const target=run.target_price==null?null:Number(run.target_price);
  if (low) parts.push(`lowest $${Math.round(low).toLocaleString()}`);
  const q=run.qualifying_found ?? (low && target && low>=target ? 0 : null);
  if (q!=null && target) parts.push(`${q} under $${Math.round(target).toLocaleString()} target`);
  if (run.email_sent) parts.push('email sent'); else if (q) parts.push('already emailed earlier');
  return parts.join(' · ');
}
