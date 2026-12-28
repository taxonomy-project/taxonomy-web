'use client';

import Link from 'next/link';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { identityOf, sharedSession } from './session';
export { getIdentity } from './session';
import type {
  AnalyticsEvent,
  AnalyticsIdentity,
  CtaId,
  TrackedPage,
} from '@taxonomy/shared';

type EventPayload<T = AnalyticsEvent> = T extends AnalyticsEvent
  ? Omit<T, keyof AnalyticsIdentity | 'eventId'>
  : never;

const AnalyticsEnabledContext = createContext(false);

export function AnalyticsProvider({
  enabled,
  children,
}: {
  enabled: boolean;
  children: ReactNode;
}) {
  return (
    <AnalyticsEnabledContext.Provider value={enabled}>
      {children}
    </AnalyticsEnabledContext.Provider>
  );
}

export function useAnalyticsEnabled() {
  return useContext(AnalyticsEnabledContext);
}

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

export function useTrackCta() {
  const enabled = useAnalyticsEnabled();
  return useCallback(
    (ctaId: CtaId) => {
      if (!enabled) return;
      void track({ name: 'cta_clicked', ctaId });
    },
    [enabled],
  );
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
  page: TrackedPage;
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

export function TrackedLink({
  ctaId,
  href,
  children,
  className,
  style,
  trackingEnabled,
}: {
  ctaId: CtaId;
  href: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  trackingEnabled?: boolean;
}) {
  const contextEnabled = useAnalyticsEnabled();
  const enabled = trackingEnabled ?? contextEnabled;
  const handleClick = () => {
    if (enabled) void track({ name: 'cta_clicked', ctaId });
  };
  if (href.startsWith('#')) {
    return (
      <a href={href} className={className} style={style} onClick={handleClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} style={style} onClick={handleClick}>
      {children}
    </Link>
  );
}

export function HomeBannerLink({
  trackingEnabled,
  href,
  ctaId = 'buy-now',
  children,
  className,
}: {
  trackingEnabled: boolean;
  href: string;
  ctaId?: CtaId;
  children: ReactNode;
  className?: string;
}) {
  return (
    <TrackedLink
      ctaId={ctaId}
      href={href}
      trackingEnabled={trackingEnabled}
      className={className}
    >
      {children}
    </TrackedLink>
  );
}
