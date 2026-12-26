import { describe, expect, it } from 'vitest';
import {
  checkoutSchema,
  dailyDiscount,
  discountFor,
  orderLines,
} from './checkout';
import type { CartItem } from '../../data/types';
const item: CartItem = {
  productId: crypto.randomUUID(),
  variantId: crypto.randomUUID(),
  quantity: 2,
  unitPrice: 10000,
  selected: true,
  slug: 'qa',
  key: 'k',
  variantLabel: 'S',
  imageUrl: '',
  name: 'Sản phẩm',
  categorySlug: 've-sinh-hang-ngay',
};
const order = {
  requestKey: crypto.randomUUID(),
  userId: crypto.randomUUID(),
  customer: {
    fullName: 'Khách thử',
    email: 'qa@example.org',
    phone: '+84900000000',
    address: 'Địa chỉ kiểm thử',
    note: '',
  },
  items: orderLines([item]),
  total: 20000,
};
describe('checkout', () => {
  it('chỉ gửi mã, số lượng và giá cần đối chiếu', () => {
    expect(order.items).toEqual([
      {
        product_id: item.productId,
        variant_id: item.variantId,
        quantity: 2,
        unit_price: 10000,
      },
    ]);
    expect(checkoutSchema.parse(order).customer.phone).toBe('0900000000');
  });
  it('gộp dòng mua ngay với cùng biến thể', () => {
    expect(orderLines([item, { ...item, key: 'direct' }])[0].quantity).toBe(4);
  });
  it('chặn giỏ cũ, giá thiếu, số lượng vượt hạn mức và voucher lạ', () => {
    for (const change of [
      { variant_id: 'mock' },
      { unit_price: 0 },
      { quantity: 100 },
      { quantity: 1.5 },
    ])
      expect(
        checkoutSchema.safeParse({
          ...order,
          items: [{ ...order.items[0], ...change }],
        }).success,
      ).toBe(false);
    expect(
      checkoutSchema.safeParse({ ...order, voucherCode: 'OTHER' }).success,
    ).toBe(false);
  });
  it('chỉ giảm giá đúng nhóm và đủ số lượng', () => {
    expect(dailyDiscount([item, { ...item, selected: false }])).toBe(0);
    expect(
      dailyDiscount([
        item,
        { ...item, quantity: 1 },
        { ...item, categorySlug: 'other' },
      ]),
    ).toBe(4500);
    expect(discountFor(' fuwa10 ', 25500)).toBe(2550);
    expect(discountFor('X', 25500)).toBe(0);
  });
  it('từ chối giao hàng thiếu thông tin', () => {
    expect(
      checkoutSchema.safeParse({
        ...order,
        customer: { ...order.customer, phone: '123' },
      }).success,
    ).toBe(false);
  });
});
