// All admin (and account) timestamps render in Central Time with an explicit
// CST/CDT label. Server components run in UTC on Vercel, so a bare
// toLocaleString() shows UTC unlabeled; client components would use the
// viewer's zone instead. Standardize on America/Chicago everywhere.
const TZ = 'America/Chicago';

function toDate(value: string | Date | null | undefined): Date | null {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** "12/15/2026, 9:14:24 AM CST" */
export function formatDateTimeCT(value: string | Date | null | undefined, fallback = 'Never'): string {
  const d = toDate(value);
  if (!d) return fallback;
  return d.toLocaleString('en-US', { timeZone: TZ, timeZoneName: 'short' });
}

/** "12/15/2026" in Central Time */
export function formatDateCT(value: string | Date | null | undefined, fallback = 'Never'): string {
  const d = toDate(value);
  if (!d) return fallback;
  return d.toLocaleDateString('en-US', { timeZone: TZ });
}

/** "9:14:24 AM CST" */
export function formatTimeCT(value: string | Date | null | undefined, fallback = 'Never'): string {
  const d = toDate(value);
  if (!d) return fallback;
  return d.toLocaleTimeString('en-US', { timeZone: TZ, timeZoneName: 'short' });
}

/** "Dec 15" in Central Time, for timestamps (not date-only travel dates). */
export function formatShortDateCT(value: string | Date | null | undefined, fallback = ''): string {
  const d = toDate(value);
  if (!d) return fallback;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: TZ });
}
