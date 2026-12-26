import { z } from 'zod';

import type { CartItem, VoucherCode } from '@/data/types';
import { registerInputSchema } from '../auth/schemas';
import { computeCartTotals } from '../cart/cart-state';

export const shippingSchema = registerInputSchema
  .pick({ fullName: true, phone: true, email: true })
  .extend({
    phone: z
      .string()
      .trim()
      .transform((v) => v.replace(/^\+84/, '0'))
      .pipe(
        z
          .string()
          .regex(/^0\d{9}$/, 'Vui lòng nhập số điện thoại gồm 10 chữ số.'),
      ),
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
      item.categorySlug === 've-sinh-hang-ngay',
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

export function orderLines(items: CartItem[]) {
  const lines = new Map<
    string,
    {
      product_id: string;
      variant_id: string;
      quantity: number;
      unit_price: number;
    }
  >();
  for (const item of items) {
    const key = [item.productId, item.variantId, item.unitPrice].join(':');
    const line = lines.get(key);
    if (line) line.quantity += item.quantity;
    else
      lines.set(key, {
        product_id: item.productId,
        variant_id: item.variantId,
        quantity: item.quantity,
        unit_price: item.unitPrice,
      });
  }
  return Array.from(lines.values());
}
export const checkoutSchema = z.object({
  userId: z.uuid(),
  requestKey: z.uuid(),
  customer: shippingSchema,
  items: z
    .array(
      z.object({
        product_id: z.uuid(),
        variant_id: z.uuid(),
        quantity: z.int().min(1).max(99),
        unit_price: z.int().positive().max(2147483647),
      }),
    )
    .min(1)
    .max(100),
  total: z.int().positive(),
  voucherCode: z.literal(voucher.code).optional(),
});

export function checkoutProductIds(items: Pick<CartItem, 'productId'>[]) {
  return [...new Set(items.map((item) => item.productId))];
}
export function sameProductSet(previous: string[], next: string[]) {
  const unique = new Set(previous);
  return previous.length === next.length && next.every((id) => unique.has(id));
}
