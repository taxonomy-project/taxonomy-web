import { z } from 'zod';
import { getProductBySlug } from '../../data/repositories/commerce';
import type {
  CartItem,
  OrderConfirmation,
  OrderPayload,
  VoucherCode,
} from '@/data/types';
import { registerInputSchema } from '../auth/schemas';
import { computeCartTotals } from '../cart/cart-state';

export const shippingSchema = registerInputSchema
  .pick({ fullName: true, phone: true, email: true })
  .extend({
    address: z
      .string()
      .trim()
      .min(8, 'Vui lòng nhập đầy đủ địa chỉ giao hàng.')
      .max(300, 'Địa chỉ quá dài.'),
    note: z.string().trim().max(500, 'Ghi chú tối đa 500 ký tự.'),
  });
export const voucher: VoucherCode = {
  code: 'FUWA10',
  label: 'Giảm 10%',
  discountType: 'percent',
  discountValue: 10,
};
export function dailyDiscount(items: CartItem[]) {
  const eligible = items.filter(
    (item) =>
      item.selected &&
      item.kind !== 'combo' &&
      getProductBySlug(item.slug)?.category === 've-sinh-hang-ngay',
  );
  const totals = computeCartTotals(eligible);
  return totals.selectedCount >= 3
    ? Math.round(totals.selectedSubtotal * 0.15)
    : 0;
}

export function discountFor(code: string, subtotal: number) {
  return code.trim().toUpperCase() === voucher.code
    ? Math.round((subtotal * voucher.discountValue) / 100)
    : 0;
}

export function saveDemoOrder(
  order: OrderPayload,
  storage: Pick<Storage, 'setItem'>,
): OrderConfirmation {
  const promotion = dailyDiscount(order.items);
  const { selectedCount, selectedSubtotal } = computeCartTotals(order.items);
  if (
    (order.voucherCode && order.voucherCode !== voucher.code) ||
    !shippingSchema.safeParse(order.customer).success ||
    !selectedCount ||
    !order.items.every(
      (item) =>
        item.selected &&
        Number.isSafeInteger(item.quantity) &&
        item.quantity > 0 &&
        Number.isSafeInteger(item.unitPrice) &&
        item.unitPrice > 0,
    ) ||
    order.subtotal !== selectedSubtotal ||
    order.discountAmount !==
      promotion +
        discountFor(order.voucherCode ?? '', selectedSubtotal - promotion) ||
    order.total !== selectedSubtotal - order.discountAmount
  )
    throw new Error('Đơn hàng chưa hợp lệ.');
  const receipt: OrderConfirmation = {
    orderCode: 'FW-' + crypto.randomUUID().slice(0, 8).toUpperCase(),
    createdAt: new Date().toISOString(),
    total: order.total,
    itemCount: selectedCount,
  };
  // One key per receipt avoids rewriting other orders or storing the shipping form.
  storage.setItem(
    'fuwa3e-demo-order:' + receipt.orderCode,
    JSON.stringify(receipt),
  );
  return receipt;
}
