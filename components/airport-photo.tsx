'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';

// A failed photo load must never become a black box with alt text across it
// (Damian found Harrisburg that way, Dec 18, 2026: its host wasn't in
// next.config remotePatterns). On error we swap in the designed panel the
// no-photo airports already use.
export default function AirportPhoto({
  src, alt, width, height, sizes, eager, focal, fallback, children,
}: {
  src: string; alt: string; width: number; height: number; sizes: string;
  eager?: boolean; focal: string; fallback: ReactNode; children?: ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        quality={88}
        style={{ objectPosition: focal }}
        onError={() => setFailed(true)}
      />
      {children}
    </>
  );
}
