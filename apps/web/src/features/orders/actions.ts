'use server';

import { z } from 'zod';
import { orderAnalytics, orderInput } from '@taxonomy/shared';
import { analyticsEnabled, ingestionClient, webScope } from '@/lib/supabase';
import { queuePostHog } from '@/features/analytics/posthog';

const registrationResult = z.discriminatedUnion('outcome', [
  z.object({ outcome: z.literal('unavailable') }),
  z.object({ outcome: z.literal('conflict') }),
  z.object({ outcome: z.enum(['created', 'duplicate']), id: z.uuid() }),
]);

export async function submitOrder(input: unknown, analytics?: unknown) {
  const parsed = orderInput.safeParse(input);
  if (!parsed.success) return { error: 'Kiểm tra lại thông tin đăng ký.' };
  const order = parsed.data;
  const tracking = orderAnalytics.safeParse(analytics);
  const context = analyticsEnabled() && tracking.success ? tracking.data : null;

  try {
    const { data, error } = await ingestionClient().rpc('register_order', {
      scope: webScope(),
      request_key: order.idempotencyKey,
      product: order.productId,
      variant: order.variantId,
      units: order.quantity,
      full_name: order.name,
      phone_number: order.phone,
      email_address: order.email,
      delivery_address: order.address,
      customer_note: order.note,
      attempt: context?.attemptId,
      visitor: context?.visitorId,
      session_id: context?.sessionId,
      source: context?.source,
    });
    const saved = registrationResult.safeParse(data);
    if (error || !saved.success)
      return { error: 'Chưa thể xác nhận đăng ký. Hãy thử lại.' };
    const result = saved.data;
    if (result.outcome === 'unavailable')
      return { error: 'Sản phẩm hoặc phiên bản hiện đã ngừng nhận đăng ký.' };
    if (result.outcome === 'conflict')
      return {
        error:
          'Thông tin khác với lần gửi trước. Tải trang để tạo lượt đăng ký mới.',
      };
    if (result.outcome === 'created' && context) {
      queuePostHog('order_form_submitted', context.visitorId, {
        source: context.source,
        productId: order.productId,
      });
    }
    return { id: result.id };
  } catch {
    return { error: 'Chưa thể xác nhận đăng ký. Hãy thử lại.' };
  }
}
