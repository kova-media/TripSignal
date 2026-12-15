import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Expose the pathname to the root layout so it can emit the correct PWA
// manifest server-side: admin pages must carry ONLY the admin manifest in
// the initial HTML, or iOS Add to Home Screen captures the regular app's
// start_url ("/") even when name/icon look right.
export function middleware(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set('x-pathname', request.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
