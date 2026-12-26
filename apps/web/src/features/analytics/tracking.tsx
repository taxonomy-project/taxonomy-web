'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { analyticsIdentity, classifyTraffic } from '@taxonomy/shared';
import type { AnalyticsEvent, AnalyticsIdentity } from '@taxonomy/shared';

type EventPayload<T = AnalyticsEvent> = T extends AnalyticsEvent
  ? Omit<T, keyof AnalyticsIdentity | 'eventId'>
  : never;

let memoryIdentity: AnalyticsIdentity | undefined;

export function getIdentity(): AnalyticsIdentity {
  if (memoryIdentity) return memoryIdentity;
  const campaign = new URLSearchParams(location.search).get('utm_campaign');
  const current = {
    visitorId: crypto.randomUUID(),
    sessionId: crypto.randomUUID(),
    source: classifyTraffic(campaign, document.referrer, location.origin),
  };
  try {
    const storedVisitor = localStorage.getItem('taxonomy.visitor');
    const storedSession = sessionStorage.getItem('taxonomy.session');
    try {
      const stored = analyticsIdentity.safeParse({
        visitorId: storedVisitor,
        sessionId: storedSession ? JSON.parse(storedSession).id : null,
        source: storedSession ? JSON.parse(storedSession).source : null,
      });
      if (stored.success) {
        memoryIdentity = stored.data;
        return memoryIdentity;
      }
    } catch {
      // Replace invalid session storage with a fresh entry.
    }
    const visitor = analyticsIdentity.shape.visitorId.safeParse(storedVisitor);
    if (visitor.success) current.visitorId = visitor.data;
    localStorage.setItem('taxonomy.visitor', current.visitorId);
    sessionStorage.setItem(
      'taxonomy.session',
      JSON.stringify({ id: current.sessionId, source: current.source }),
    );
  } catch {
    // Storage can be unavailable in private or restricted browsing contexts.
  }
  memoryIdentity = current;
  return memoryIdentity;
}

export async function track(event: EventPayload) {
  try {
    await fetch('/api/analytics', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      keepalive: true,
      signal: AbortSignal.timeout(2200),
      body: JSON.stringify({
        ...getIdentity(),
        eventId: crypto.randomUUID(),
        ...event,
      }),
    });
  } catch {
    // Tracking failures must not interrupt browsing.
  }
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
