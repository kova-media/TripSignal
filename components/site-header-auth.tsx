import SiteHeader from '@/components/site-header';

// SiteHeader now resolves session/plan itself; this wrapper remains only
// so existing imports keep working.
export default function SiteHeaderAuth() {
  return <SiteHeader />;
}
