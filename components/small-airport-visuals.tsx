import AirportPhoto from './airport-photo';
import { SMALL_AIRPORT_PHOTOS } from '@/lib/small-airport-photos';
import type { SmallAirportGuide } from '@/lib/small-airport-guides';

// Visual language for the small-airport guides (Dec 18, 2026 redesign).
// Presentation only: every badge below is derived from the wording of a
// verified quick fact, never from a new claim. "Free" pops only when the
// fact itself starts with free, so "$5 a day, first hour free" never gets
// a FREE badge it didn't earn.

const PATHS: Record<string, React.ReactNode> = {
  food: (<><path d="M7 3v7a2 2 0 0 0 2 2v9" /><path d="M7 3v5M4.5 3v4a2.5 2.5 0 0 0 5 0V3" /><path d="M18 3c-1.6 1.8-2.4 4-2.4 6.2 0 1.9 1 2.8 2.4 2.8v9" /><path d="M18 3v9" /></>),
  parking: (<><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M10 17V7h3.4a3 3 0 0 1 0 6H10" /></>),
  clock: (<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3.2 2" /></>),
  plane: (<><path d="M3 12.5 21 5l-5.5 14-3.8-5.8L6 15l-3-2.5Z" /><path d="M11.7 13.2 21 5" /></>),
  route: (<><circle cx="5.5" cy="18.5" r="2.3" /><circle cx="18.5" cy="5.5" r="2.3" /><path d="M7.5 17C11 15 9 9.5 13 7.6" strokeDasharray="2.5 3" /></>),
  wifi: (<><path d="M4 10a12 12 0 0 1 16 0M7 13.5a7.5 7.5 0 0 1 10 0M9.8 17a3.4 3.4 0 0 1 4.4 0" /><circle cx="12" cy="19.6" r=".8" fill="currentColor" /></>),
  terminal: (<><path d="M4 21V9l8-5 8 5v12" /><path d="M2.5 21h19M9 21v-6h6v6M12 4v3" /></>),
  car: (<><path d="M5 16 6.6 9.5A2 2 0 0 1 8.5 8h7a2 2 0 0 1 1.9 1.5L19 16" /><path d="M4 16h16v4h-2.5v-1.5h-11V20H4v-4Z" /><circle cx="7.5" cy="13.5" r=".8" fill="currentColor" /><circle cx="16.5" cy="13.5" r=".8" fill="currentColor" /></>),
  pin: (<><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" /><circle cx="12" cy="10" r="2.6" /></>),
  shield: (<><path d="M12 3.5 5 6v5.5c0 4.6 3 7.7 7 9 4-1.3 7-4.4 7-9V6l-7-2.5Z" /><path d="m9 11.8 2.2 2.2L15.4 9.6" /></>),
  bag: (<><rect x="6" y="8" width="12" height="12" rx="2.5" /><path d="M9.5 8V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V8M9.5 12v4M14.5 12v4" /></>),
  coffee: (<><path d="M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9Z" /><path d="M16 10.5h1.6a2.7 2.7 0 0 1 0 5.4H16M8.5 3.5c0 1.2-1 1.4-1 2.6M12.5 3.5c0 1.2-1 1.4-1 2.6" /></>),
  bed: (<><path d="M3 18v-7M3 15h18v3M3 15a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3" /><circle cx="7" cy="9" r="1.8" /></>),
  alert: (<><circle cx="12" cy="12" r="8.5" /><path d="M12 8v5" /><circle cx="12" cy="16.2" r=".8" fill="currentColor" /></>),
  check: (<path d="m5 12.5 4.5 4.5L19 7.5" />),
  users: (<><circle cx="9" cy="8.5" r="3.2" /><path d="M3.5 20a5.5 5.5 0 0 1 11 0M16 5.8a3.2 3.2 0 0 1 0 5.7M17.8 14.9a5.5 5.5 0 0 1 2.7 5.1" /></>),
};

export function GuideIcon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name] ?? PATHS.pin}
    </svg>
  );
}

export function sectionIcon(id: string): string {
  return ({ food: 'food', parking: 'parking', arrival: 'clock', airlines: 'plane', 'rental-cars': 'car', 'getting-there': 'pin', terminal: 'terminal', delays: 'alert' } as Record<string, string>)[id] ?? 'pin';
}

export function factIcon(label: string): string {
  const l = label.toLowerCase();
  if (/food/.test(l)) return 'food';
  if (/coffee/.test(l)) return 'coffee';
  if (/parking|first hour/.test(l)) return 'parking';
  if (/nonstop|flights/.test(l)) return 'route';
  if (/airline|united|delta/.test(l)) return 'plane';
  if (/arrive|hours|check-in|counter|checkpoint|tsa|security|overnight/.test(l)) return /tsa|security|checkpoint/.test(l) ? 'shield' : 'clock';
  if (/wi-fi/.test(l)) return 'wifi';
  if (/rental|taxi|bus|transit|pickup/.test(l)) return 'car';
  if (/bag/.test(l)) return 'bag';
  if (/hotel|lounge/.test(l)) return 'bed';
  if (/passenger/.test(l)) return 'users';
  if (/terminal|construction|after security/.test(l)) return 'terminal';
  if (/base access/.test(l)) return 'shield';
  return 'pin';
}

// Vending-only wording counts as no restaurant too (Dec 18, 2026 batch 2:
// "Vending machines only" and "Restaurant space in transition" were earning
// a Food on site badge they had not earned).
const NO_RESTAURANT = /no (?:\w+ )?restaurant|lists no|vending (?:machines )?only|restaurant space in transition|^(?:snack and drink )?vending\b/i;

/** Badge earned by the fact's own wording, or null. */
export function factBadge(label: string, value: string): { text: string; tone: 'good' | 'warn' } | null {
  const l = label.toLowerCase();
  if (/parking/.test(l) && /^(always\s+)?free\b/i.test(value.trim())) return { text: 'Free', tone: 'good' };
  if (/food/.test(l)) {
    if (NO_RESTAURANT.test(value)) return { text: 'No restaurant', tone: 'warn' };
    return { text: 'Food on site', tone: 'good' };
  }
  if (/wi-fi/.test(l) && /^free/i.test(value.trim())) return { text: 'Free', tone: 'good' };
  if (/base access/.test(l)) return { text: 'Pass needed', tone: 'warn' };
  return null;
}

export type GuideSlim = Pick<SmallAirportGuide,'code'|'name'|'city'|'state'|'quickFacts'>;
export function parkingIsFree(g: GuideSlim): boolean {
  const f = g.quickFacts.find((x) => /parking/i.test(x.label));
  return !!f && /^(always\s+)?free\b/i.test(f.value.trim());
}
export function foodState(g: GuideSlim): 'none' | 'yes' | 'unknown' {
  const f = g.quickFacts.find((x) => /food/i.test(x.label));
  if (!f) return 'unknown';
  return NO_RESTAURANT.test(f.value) ? 'none' : 'yes';
}

// Designed treatment for fields with no honest photo: a deep teal panel,
// the code set big over a ghosted repeat of itself. Hue shifts a little
// per code so a grid of them doesn't look stamped out.
function hueFor(code: string): number {
  let h = 0;
  for (const c of code) h = (h * 31 + c.charCodeAt(0)) % 360;
  return 165 + (h % 55) - 18; // stay in the teal/slate family
}

function DesignedPanel({ guide, variant }: { guide: GuideSlim; variant: 'hero' | 'card' }) {
  const h = hueFor(guide.code);
  return (
    <span
      className={`sa-art sa-art-${variant} sa-art-designed`}
      style={{ background: `linear-gradient(135deg, hsl(${h} 32% 16%) 0%, hsl(${h + 14} 28% 26%) 58%, hsl(${h - 22} 30% 34%) 100%)` }}
      aria-hidden="true"
    >
      <span className="sa-art-ghost" aria-hidden="true">{guide.code}</span>
      <span className="sa-art-pin"><GuideIcon name="pin" size={variant === 'hero' ? 30 : 20} /></span>
      <span className="sa-art-bigcode">{guide.code}</span>
      <span className="sa-art-place">{guide.city}, {guide.state}</span>
    </span>
  );
}

export function AirportArt({ guide, variant }: { guide: GuideSlim; variant: 'hero' | 'card' }) {
  const photo = SMALL_AIRPORT_PHOTOS[guide.code];
  if (!photo) return <DesignedPanel guide={guide} variant={variant} />;
  return (
    <span className={`sa-art sa-art-${variant}`}>
      <AirportPhoto
        src={photo.image}
        alt={photo.alt}
        width={variant === 'hero' ? 1100 : 640}
        height={variant === 'hero' ? 700 : 400}
        sizes={variant === 'hero' ? '(max-width: 860px) 100vw, 580px' : '(max-width: 640px) 100vw, 380px'}
        eager={variant === 'hero'}
        focal={photo.focal}
        fallback={<DesignedPanel guide={guide} variant={variant} />}
      >
        {variant === 'card' ? <span className="sa-art-code">{guide.code}</span> : <a className="sa-art-credit" href={photo.source} target="_blank" rel="noopener noreferrer">Photo: {photo.photographer}, {photo.license}</a>}
      </AirportPhoto>
    </span>
  );
}

/** Nonstop chips, only when a verified fact lists them cleanly. */
export function nonstopChips(g: GuideSlim): string[] {
  const f = g.quickFacts.find((x) => /^nonstops?$/i.test(x.label));
  if (!f) return [];
  const parts = f.value
    .split(/;|,(?![^()]*\))/)
    .flatMap((p) => p.split(/\s+and\s+/i))
    .map((p) => p.trim())
    .filter((p) => p && !/^daily$/i.test(p) && p.length > 2);
  return parts.length && parts.length <= 8 ? parts : [];
}
