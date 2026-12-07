// XSLT stylesheet for the RSS feed, served with an XML content type so
// browsers apply it. A raw feed renders as a wall of XML in a browser;
// with this, /rss.xml shows as a readable page while feed readers keep
// parsing the underlying XML exactly as before.
const xsl = `<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/rss/channel">
    <html lang="en">
      <head>
        <title><xsl:value-of select="title"/> — TripSignal</title>
        <style>
          body { font-family: system-ui, -apple-system, sans-serif; background: #0b0f14; color: #e8ecf1; margin: 0; padding: 40px 20px; }
          main { max-width: 640px; margin: 0 auto; }
          .kicker { font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #3f86ff; margin: 0 0 8px; }
          h1 { font-size: 28px; margin: 0 0 8px; letter-spacing: -.02em; }
          .intro { color: #9aa5b1; margin: 0 0 24px; }
          ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
          li { background: #131a22; border: 1px solid #232d38; border-radius: 12px; padding: 16px 18px; }
          li a { color: #e8ecf1; font-weight: 600; font-size: 17px; text-decoration: none; }
          li a:hover { color: #3f86ff; }
          li span { display: block; color: #9aa5b1; font-size: 13px; margin-top: 4px; }
          .note { margin-top: 28px; color: #9aa5b1; font-size: 13px; }
          .note a { color: #3f86ff; }
        </style>
      </head>
      <body>
        <main>
          <p class="kicker">TripSignal</p>
          <h1><xsl:value-of select="title"/></h1>
          <p class="intro"><xsl:value-of select="description"/></p>
          <ul>
            <xsl:for-each select="item">
              <li>
                <a href="{link}"><xsl:value-of select="title"/></a>
                <span><xsl:value-of select="pubDate"/></span>
              </li>
            </xsl:for-each>
          </ul>
          <p class="note">This is an RSS feed — paste this page's address into any feed reader to follow it. <a href="/deals">See the deals on the site</a>.</p>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
`;

export async function GET() {
  return new Response(xsl, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
