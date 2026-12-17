// Plan entitlements, one definition (Dec 17, 2026: daily fare-watch
// checks are Pro-only; Damian's order after batch 158 found frequency
// was never enforced).
//
// A user counts as Pro when their plan isn't 'free' (covers lifetime
// grants, which have no Stripe subscription) or their Stripe
// subscription is active/trialing/lifetime. This matches /api/auth/me,
// which the forms use to decide whether Daily is selectable.
export function isProAccount(row: { plan?: string | null; subscription_status?: string | null } | null | undefined) {
  if (!row) return false;
  return (row.plan != null && row.plan !== 'free')
    || row.subscription_status === 'active'
    || row.subscription_status === 'trialing'
    || row.subscription_status === 'lifetime';
}

export const DAILY_PRO_ERROR = 'Daily checks are part of TripSignal Pro. Free watches check weekly or monthly.';
