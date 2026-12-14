import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: "Anywhere fares — find cheap destinations",
  description: "Pick a home airport and a region. TripSignal scans the cheapest round-trip fares to major airports there and shows where your budget can take you.",
  path: "/anywhere",
});

export default function AnywhereLayout({ children }: { children: ReactNode }) {
  return children;
}
