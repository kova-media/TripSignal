import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import WeekendForm from './form';
import { SEED_ORIGINS } from '@/lib/seed-routes';
import { findAirportByCode } from '@/lib/airports';
import '../legal.css';
import '../design-polish.css';
import { PhotoStrip } from '@/components/photo-strip';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import { compareAirportPopularity } from '@/lib/airport-popularity';

export const metadata: Metadata = pageMetadata({
  title: "Cheap weekend getaways",
  description: "The cheapest Friday-to-Sunday round trips from your airport — real fares from live checks, ranked cheapest first.",
  path: "/weekend-getaways",
});

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function nextFriday(fromIso: string) {
  const d = new Date(`${fromIso}T00:00:00Z`);
  while (d.getUTCDay() !== 5) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

function weekendLabel(fridayIso: string) {
  const fri = new Date(`${fridayIso}T12:00:00`);
  const sun = new Date(`${addDays(fridayIso, 2)}T12:00:00`);
  const fmt = (d: Date) => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  return `Fri ${fmt(fri)} – Sun ${fmt(sun)}`;
}

export default async function WeekendGetawaysPage({ searchParams }: { searchParams?: Promise<{ origin?: string }> }) {
  const params = (await searchParams) ?? {};
  const origin = /^[A-Za-z]{3}$/.test(params.origin ?? '') ? params.origin!.toUpperCase() : 'ATL';

  const origins = [...new Set(SEED_ORIGINS)].sort(compareAirportPopularity);
  const originOptions = await Promise.all(origins.map(async (code) => {
    const airport = await findAirportByCode(code).catch(() => null);
    return { code, label: airport?.municipality ? `${airport.municipality} (${code})` : code };
  }));

  const today = new Date().toISOString().slice(0, 10);
  const firstFriday = nextFriday(today);
  const weekends = [
    { value: '0', label: weekendLabel(firstFriday) },
    { value: '1', label: weekendLabel(addDays(firstFriday, 7)) },
  ];

  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell tool-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Cheap weekend getaways</h1>
          <p>Friday out, Sunday back. Pick your home airport and a weekend and we&rsquo;ll rank the cheapest round trips we track from there — every price a real fare from a live check.</p>
        </header>
        <div className="legal-body">
          <PhotoStrip codes={['BNA', 'LAS', 'MCO', 'DEN']} hrefFor={(code) => `/destinations/${code}`} />
          <WeekendForm origins={originOptions} weekends={weekends} initialOrigin={origin} />
          <p className="tool-next">
            Want a longer trip instead? <a href="/cheapest-dates">Find the cheapest dates</a> for any route, or <a href="/anywhere">see where your budget can take you</a>.
          </p>
        </div>
      </article>
      <SiteFooter />
      <style dangerouslySetInnerHTML={{ __html: `
        .weekend-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;align-items:end;background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:26px;margin-bottom:26px}
        .weekend-form label{display:flex;flex-direction:column;gap:8px}
        .weekend-form label>span{font-size:12px;font-weight:600}
        .weekend-form select{border:1px solid var(--line-strong);background:var(--bg);border-radius:11px;padding:13px 14px;color:var(--ink);outline:none;font-size:15px;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238a94a6' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;padding-right:44px}
        .weekend-form select:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
        .weekend-form button{padding:14px 18px;white-space:nowrap}
        .weekend-error{color:#a24f4f;font-size:13px;margin:0 0 18px}
        .weekend-note{color:var(--muted);font-size:13px;line-height:1.7;margin:0 0 18px}
        .weekend-results h2{font-family:'Space Grotesk',sans-serif;font-size:clamp(22px,3vw,30px);letter-spacing:-.03em;margin:34px 0 10px}
        .weekend-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;margin-top:18px}
        .weekend-card{background:var(--surface);border:1px solid var(--line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column}.weekend-card-body{padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1}.weekend-card .card-thumb{height:110px}
        .weekend-card-top{display:flex;align-items:baseline;justify-content:space-between}
        .weekend-card-top strong{font-family:'Space Grotesk',sans-serif;font-size:26px;letter-spacing:-.02em}
        .weekend-price{font-size:20px;font-weight:700;color:var(--accent,#2f7de1)}
        .weekend-card small{color:var(--muted);font-size:12px}
        .weekend-card .text-link{font-size:13px;font-weight:600;margin-top:4px}
        @media(max-width:560px){.weekend-form{grid-template-columns:1fr}}
      ` }} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Cheap weekend getaways', path: '/weekend-getaways' }])} />
    </main>
  );
}
