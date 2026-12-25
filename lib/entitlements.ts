// Plan entitlements, one definition (Dec 17, 2026: daily fare-watch
// checks are Pro-only; Damian's order after batch 158 found frequency
// was never enforced).
//
// A user counts as Pro when their plan isn't 'free' (covers lifetime
// grants, which have no Stripe subscription) or their Stripe
// subscription is active/trialing/lifetime. This matches /api/auth/me,
// which the forms use to decide whether Daily is selectable.
export function isProAccount(row: { plan?: string | null; subscription_status?: string | null; subscription_current_period_end?: string | Date | null } | null | undefined) {
  if (!row) return false;
  // Christmas 2026 free year: Pro until the period end stored at
  // signup, then free again. The ensureSchema sweep flips the plan
  // back, and this guard covers the gap before that sweep runs.
  if (row.subscription_status === CHRISTMAS_PRO_STATUS) {
    return row.subscription_current_period_end != null
      && new Date(row.subscription_current_period_end).getTime() > Date.now();
  }
  return (row.plan != null && row.plan !== 'free')
    || row.subscription_status === 'active'
    || row.subscription_status === 'trialing'
    || row.subscription_status === 'lifetime';
}

// Christmas offer (Damian, Dec 25, 2026): everyone who signs up this
// week gets Pro free for a year. This week is Dec 25 through Dec 31,
// 2026 Central Time. Central is on standard time then (UTC-6), so
// the window in UTC is Dec 25 06:00 to Jan 1 06:00, end exclusive.
// No card, no Stripe subscription. Expiry is one year from signup,
// stored in subscription_current_period_end.
export const CHRISTMAS_PRO_STATUS = 'christmas_2026';
export const CHRISTMAS_PRO_START_UTC = Date.UTC(2026, 11, 25, 6, 0, 0);
export const CHRISTMAS_PRO_END_UTC = Date.UTC(2027, 0, 1, 6, 0, 0);

export function isChristmasProWindow(now: Date = new Date()) {
  const t = now.getTime();
  return t >= CHRISTMAS_PRO_START_UTC && t < CHRISTMAS_PRO_END_UTC;
}

export const DAILY_PRO_ERROR = 'Daily checks are part of TripSignal Pro. Free watches check weekly or monthly.';
