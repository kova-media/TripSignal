// Pure fare-guidance types and copy, safe for client components.
export const GUIDANCE_WINDOW_DAYS = 90;
export const GUIDANCE_MIN_OBSERVATIONS = 5;

export type FareGuidance = {
  available: boolean;
  matchLevel: 'matching' | 'route' | null;
  observations: number;
  windowDays: number;
  // Rounded observed prices, oldest first, so the form can answer
  // "$250 beats 8 of 12 fares we've seen" while someone types.
  prices: number[];
  lowest: number | null;
  lowestAt: string | null;
  latest: number | null;
  lastObservedAt: string | null;
  // Null under GUIDANCE_MIN_OBSERVATIONS.
  median: number | null;
  typicalLow: number | null; // 25th percentile
  typicalHigh: number | null; // 75th percentile
  dealUnder: number | null; // rounded 25th percentile: under this has been rare
};


// Plain-words read on a target against history, shared by the form
// hint and the post-creation card so they can't disagree.
export function targetRead(guidance: FareGuidance, target: number): string | null {
  if (!guidance.available || !(target > 0)) return null;
  const beats = guidance.prices.filter((price) => price > target).length;
  const total = guidance.prices.length;
  if (total < GUIDANCE_MIN_OBSERVATIONS) return null;
  if (guidance.lowest != null && target <= guidance.lowest) {
    return `$${target.toLocaleString()} is at or under the lowest fare we've ever seen on this route ($${guidance.lowest.toLocaleString()}). It may never fire.`;
  }
  if (beats === 0) return `Every fare we've seen was under $${target.toLocaleString()}, so this should fire fast. A lower target would save you more.`;
  return `$${target.toLocaleString()} beats ${beats} of ${total} fares we've seen.`;
}
