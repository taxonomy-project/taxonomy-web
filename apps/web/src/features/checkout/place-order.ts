'use server';
import { z } from 'zod';
import { orderAnalytics, trafficSource } from '@taxonomy/shared';
import { queuePostHog } from '@/features/analytics/posthog';
import { analyticsEnabled, ingestionClient, webScope } from '@/lib/supabase';
import { getCurrentWebUser } from '@/lib/supabase-auth';
import { checkoutSchema } from './checkout';
import type { OrderConfirmation } from '@/data/types';

const receipt = z.object({
  attributedSource: trafficSource.optional(),
  attributedProduct: z.uuid().optional(),
  outcome: z.literal('saved'),
  id: z.uuid(),
  createdAt: z.string(),
  total: z.int().positive(),
  itemCount: z.int().positive(),
});
export async function placeOrder(
  input: unknown,
  analytics?: unknown,
): Promise<{ receipt: OrderConfirmation } | { error: string }> {
  const user = await getCurrentWebUser();
  if (!user)
    return { error: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' };
  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success || parsed.data.userId !== user.id)
    return {
      error:
        'Kiểm tra thông tin nhận hàng và thêm lại sản phẩm từ danh mục hiện tại.',
    };
  const { customer, requestKey, items, total, voucherCode } = parsed.data;
  const tracking = orderAnalytics.safeParse(analytics);
  const context = analyticsEnabled() && tracking.success ? tracking.data : null;
  const db = ingestionClient();
  const args = {
    requested_scope: webScope(),
    buyer: user.id,
    request_key: requestKey,
    shipping: customer,
    lines: items,
    expected_total: total,
    voucher: voucherCode,
  };
  const { data, error } = context
    ? await db.rpc('checkout_with_attempt', {
        ...args,
        attempt: context.attemptId,
        visitor: context.visitorId,
        visit_session: context.sessionId,
      })
    : await db.rpc('checkout_cart', args);
  if (error)
    return {
      error: 'Chưa thể xác nhận đơn. Vui lòng thử lại với thông tin vừa nhập.',
    };
  const result = receipt.safeParse(data);
  if (!result.success) {
    if (z.object({ outcome: z.literal('conflict') }).safeParse(data).success)
      return {
        error:
          'Yêu cầu này đã tạo một đơn khác. Vui lòng kiểm tra đơn trước khi đặt lại.',
      };
    return {
      error:
        'Giá, ưu đãi hoặc tình trạng bán đã thay đổi. Vui lòng xóa và thêm lại sản phẩm từ danh mục.',
    };
  }
  const { id, attributedSource, attributedProduct, ...saved } = result.data;
  if (context && attributedSource && attributedProduct) {
    queuePostHog('order_form_submitted', context.visitorId, {
      source: attributedSource,
      productId: attributedProduct,
    });
  }
  return {
    receipt: {
      orderCode: 'FW-' + id.slice(0, 8).toUpperCase(),
      createdAt: saved.createdAt,
      itemCount: saved.itemCount,
      total: saved.total,
    },
  };
}
