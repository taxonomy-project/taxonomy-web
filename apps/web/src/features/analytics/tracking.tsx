'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { identityOf, sharedSession } from './session';
export { getIdentity } from './session';
import type { AnalyticsEvent, AnalyticsIdentity } from '@taxonomy/shared';

type EventPayload<T = AnalyticsEvent> = T extends AnalyticsEvent
  ? Omit<T, keyof AnalyticsIdentity | 'eventId'>
  : never;

export async function track(event: EventPayload, identity?: AnalyticsIdentity) {
  try {
    await fetch('/api/analytics', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      keepalive: true,
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        ...(identity ?? identityOf(await sharedSession())),
        eventId: crypto.randomUUID(),
        ...event,
      }),
    });
  } catch {
    // Tracking failures must not interrupt browsing.
  }
}

// Keep the inactivity timer current without sending interactions or field values.
export function SessionActivity() {
  useEffect(() => {
    let last = 0;
    function active() {
      const now = Date.now();
      if (now - last < 10000) return;
      last = now;
      void sharedSession();
    }
    const events = ['pointerdown', 'keydown', 'scroll'];
    events.forEach((name) =>
      window.addEventListener(name, active, { passive: true }),
    );
    return () =>
      events.forEach((name) => window.removeEventListener(name, active));
  }, []);
  return null;
}

export function PageTracking({
  page,
  productId,
}: {
  page: 'home' | 'products' | 'product';
  productId?: string;
}) {
  const recorded = useRef<string | null>(null);
  useEffect(() => {
    const key = productId ?? page;
    if (recorded.current === key) return;
    recorded.current = key;
    void track({ name: 'page_viewed', page });
    if (productId) void track({ name: 'product_viewed', productId });
  }, [page, productId]);
  return null;
}

export function HomeBannerLink({
  trackingEnabled,
  href,
  children,
  className,
}: {
  trackingEnabled: boolean;
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => {
        if (
          trackingEnabled &&
          (href === '/san-pham' || href.startsWith('/san-pham/'))
        )
          void track({ name: 'cta_clicked', ctaId: 'home-products' });
      }}
    >
      {children}
    </Link>
  );
}
