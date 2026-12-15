import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import JsonLd from '@/components/json-ld';
import '../legal.css';
import '../design-polish.css';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Embed live fare drops on your site",
  description: "Add a free TripSignal widget showing current flight fare drops to your blog or website. One iframe snippet, updates automatically.",
  path: "/embed",
});

const SNIPPET = `<iframe src="https://tripsignal.travel/embed/deals" width="360" height="430" style="border:0;border-radius:16px;max-width:100%" title="Flight fare drops by TripSignal" loading="lazy"></iframe>`;

const SNIPPET_LIGHT = `<iframe src="https://tripsignal.travel/embed/deals?theme=light" width="360" height="430" style="border:0;border-radius:16px;max-width:100%" title="Flight fare drops by TripSignal" loading="lazy"></iframe>`;

export default function EmbedPage() {
  return (
    <main className="legal-page">
      <SiteHeader />
      <article className="legal-content shell tool-wide">
        <header className="legal-heading">
          <p className="section-kicker">TripSignal</p>
          <h1>Embed fare drops on your site</h1>
          <p>
            A free widget showing the flight fare drops TripSignal has actually spotted this week.
            Paste one snippet into your page and it updates itself — no account, no API key.
          </p>
        </header>
        <div className="legal-body">
          <div className="embed-layout">
          <div>
          <h2>Preview</h2>
          <iframe
            src="/embed/deals"
            width="360"
            height="430"
            style={{ border: 0, borderRadius: 16, maxWidth: '100%' }}
            title="Flight fare drops by TripSignal"
            loading="lazy"
          />

          </div>
          <div>
          <h2>Add it to your site</h2>
          <p>Copy this snippet into your page where you want the widget to appear:</p>
          <pre className="embed-snippet">{SNIPPET}</pre>
          <p>
            On a light background, use the light theme instead:
          </p>
          <pre className="embed-snippet">{SNIPPET_LIGHT}</pre>
          <p>
            The widget works at any width from about 320 pixels up — set the width to fit your
            layout, or leave it at 360. Every fare links back to its price history on TripSignal,
            and the list refreshes automatically as new drops are spotted. Fares are real
            observations from TripSignal&rsquo;s own checks, never made-up deals.
          </p>
          </div>
          </div>
          <p className="tool-next">
            Want alerts for your own routes instead? <a href="/alerts">Create a fare watch</a> and
            we&rsquo;ll email you when a price drops. The full list lives on the{' '}
            <a href="/deals">fare drops page</a>, with <a href="/routes">price history</a> behind
            every route.
          </p>
        </div>
      </article>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Embed deals', path: '/embed' }])} />
      <style dangerouslySetInnerHTML={{ __html: `
        .legal-body h2{font-size:22px;margin:28px 0 8px}.embed-layout{display:grid;grid-template-columns:400px minmax(0,1fr);gap:36px;align-items:start}.embed-layout h2:first-child{margin-top:0}@media(max-width:860px){.embed-layout{grid-template-columns:1fr}}
        .embed-snippet{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;font-size:13px;line-height:1.6;overflow-x:auto;white-space:pre-wrap;word-break:break-all}
      ` }} />
    </main>
  );
}
