// CSS stylesheet for the RSS feed, served as text/css. Chrome 158
// (Nov 17, 2026) removed XSLT in the browser, so the XSL stylesheet
// that used to style this feed no longer runs — the xml-stylesheet
// processing instruction with type="text/css" is the supported
// replacement. CSS cannot make the <link> elements clickable, but it
// turns the raw XML into a readable page: the channel title as a
// heading, each deal as a card, and the guid/link noise hidden.
// Feed readers ignore the stylesheet and parse the XML as before.
const css = `rss { display: block; background: #0b0f14; color: #e8ecf1; font-family: system-ui, -apple-system, sans-serif; padding: 40px 20px; }
channel { display: block; max-width: 640px; margin: 0 auto; }
channel > title { display: block; font-size: 28px; font-weight: 700; letter-spacing: -.02em; margin-bottom: 8px; }
channel > description { display: block; color: #9aa5b1; margin-bottom: 24px; }
channel > link { display: none; }
item { display: block; background: #131a22; border: 1px solid #232d38; border-radius: 12px; padding: 16px 18px; margin-top: 12px; }
item > title { display: block; font-size: 17px; font-weight: 600; }
item > pubDate { display: block; color: #9aa5b1; font-size: 13px; margin-top: 4px; }
item > description { display: none; }
item > link { display: none; }
guid { display: none; }
`;

export async function GET() {
  return new Response(css, {
    headers: { 'Content-Type': 'text/css; charset=utf-8' },
  });
}
