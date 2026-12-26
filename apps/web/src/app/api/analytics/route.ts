import { analyticsEvent } from '@taxonomy/shared';
import { analyticsEnabled, ingestionClient, webScope } from '@/lib/supabase';
import { queuePostHog } from '@/features/analytics/posthog';

const maxBodyBytes = 5120; // Up to 100 distinct product UUIDs.

async function readPayload(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let size = 0;
  let body = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBodyBytes) {
        void reader.cancel().catch(() => undefined);
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
    return JSON.parse(body + decoder.decode());
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (!analyticsEnabled()) return new Response(null, { status: 204 });
  if (
    request.headers.get('content-type')?.split(';')[0] !== 'application/json'
  ) {
    return new Response(null, { status: 415 });
  }
  const parsed = analyticsEvent.safeParse(await readPayload(request));
  if (!parsed.success) return new Response(null, { status: 400 });
  const event = parsed.data;
  const productId = 'productId' in event ? event.productId : undefined;
  const ctaId = 'ctaId' in event ? event.ctaId : undefined;
  const page = 'page' in event ? event.page : undefined;
  try {
    const context = {
      scope: webScope(),
      event_id: event.eventId,
      visitor: event.visitorId,
      session_id: event.sessionId,
      source: event.source,
    };
    const db = ingestionClient();
    const { data, error } =
      event.name === 'order_form_opened' && event.checkoutProducts
        ? await db.rpc('record_checkout_open', {
            ...context,
            products: event.checkoutProducts,
            attempt: event.attemptId,
          })
        : await db.rpc('record_event', {
            ...context,
            event_name: event.name,
            product: productId,
            cta: ctaId,
            attempt: 'attemptId' in event ? event.attemptId : undefined,
            page_name: page,
          });
    if (error) return new Response(null, { status: 503 });
    if (data)
      queuePostHog(event.name, event.visitorId, {
        source: event.source,
        productId,
        ctaId,
        page,
      });
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
