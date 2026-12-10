import 'server-only';
import { after } from 'next/server';
import { PostHog } from 'posthog-node';
import type { EventName, TrafficSource } from '@taxonomy/shared';
import { analyticsEnabled, webScope } from '@/lib/supabase';

export function queuePostHog(
  event: EventName,
  visitorId: string,
  properties: {
    source: TrafficSource;
    productId?: string;
    ctaId?: 'home-products';
    page?: 'home' | 'products' | 'product';
  },
) {
  const key = process.env.POSTHOG_PROJECT_KEY;
  const host = URL.parse(process.env.POSTHOG_HOST ?? '');
  if (
    !analyticsEnabled() ||
    webScope() !== 'live' ||
    process.env.POSTHOG_ENABLED !== 'true' ||
    !key?.startsWith('phc_') ||
    host?.protocol !== 'https:'
  )
    return;

  after(async () => {
    const client = new PostHog(key, {
      host: host.origin,
      requestTimeout: 3000,
      fetchRetryCount: 0,
    });
    try {
      await client.captureImmediate({
        distinctId: visitorId,
        event,
        properties: {
          $process_person_profile: false,
          data_scope: 'live',
          traffic_source: properties.source,
          product_id: properties.productId,
          cta_id: properties.ctaId,
          page: properties.page,
        },
      });
    } catch {
      // The first-party event is already stored.
    } finally {
      await client.shutdown().catch(() => undefined);
    }
  });
}
