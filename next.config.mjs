/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: 'd1ldvf68ux039x.cloudfront.net' },
      { protocol: 'https', hostname: 'live.staticflickr.com' },
    ],
  },
  async redirects() {
    // Search Console Dec 16, 2026: malformed /& and /$ 404s (no such href
    // renders anywhere in the sitemap crawl; likely scraped JS/regex text).
    // Permanently redirect them home so Google drops them.
    return [
      { source: '/&', destination: '/', permanent: true },
      { source: '/$', destination: '/', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [
          { key: 'Content-Type', value: 'application/javascript; charset=utf-8' },
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
    ];
  },
};

export default nextConfig;
