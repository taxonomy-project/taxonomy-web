import { describe, expect, it } from 'vitest';
import {
  checkoutSchema,
  checkoutProductIds,
  sameProductSet,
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

it('đổi tập sản phẩm cần lượt mở mới, đổi thứ tự và số biến thể thì giữ lượt cũ', () => {
  const ids = (...names: string[]) =>
    checkoutProductIds(names.map((productId) => ({ productId })));
  expect(ids('a', 'a', 'b')).toEqual(['a', 'b']);
  expect(sameProductSet(ids('a', 'b'), ids('b', 'a', 'a'))).toBe(true);
  for (const other of [ids('a'), ids('a', 'c'), ids('a', 'b', 'c'), []])
    expect(sameProductSet(ids('a', 'b'), other)).toBe(false);
});
it.each([1, 2, 3, 4, 99])('áp dụng ngưỡng ưu đãi với %i đơn vị', (quantity) => {
  const daily = dailyDiscount([
    { ...item, quantity },
    { ...item, selected: false },
    { ...item, categorySlug: 'other' },
  ]);
  expect(daily).toBe(quantity >= 3 ? 1500 * quantity : 0);
  expect(discountFor(' fuwa10 ', quantity * 10000 - daily)).toBe(
    quantity * 1000 - daily / 10,
  );
});
it.each([0, 1, 99, 100, 101])('kiểm tra giới hạn %i dòng', (n) => {
  const items = Array.from({ length: n }, () => ({
    ...order.items[0],
    variant_id: crypto.randomUUID(),
  }));
  expect(checkoutSchema.safeParse({ ...order, items }).success).toBe(
    n >= 1 && n <= 100,
  );
});

it.each([
  { address: '       ' },
  { address: 'x'.repeat(301) },
  { note: 'x'.repeat(501) },
  { phone: '0900' },
  { email: 'invalid' },
  { fullName: '   ' },
])('từ chối giao hàng không hợp lệ %o', (change) => {
  expect(
    checkoutSchema.safeParse({
      ...order,
      customer: { ...order.customer, ...change },
    }).success,
  ).toBe(false);
});
it('chấp nhận giới hạn địa chỉ và ghi chú', () =>
  expect(
    checkoutSchema.safeParse({
      ...order,
      customer: {
        ...order.customer,
        address: 'x'.repeat(300),
        note: 'x'.repeat(500),
      },
    }).success,
  ).toBe(true));
it('không gộp biến thể cùng tên thuộc hai sản phẩm', () => {
  const other = {
    ...item,
    productId: crypto.randomUUID(),
    variantId: crypto.randomUUID(),
  };
  expect(orderLines([item, other])).toHaveLength(2);
});
it('chặn hai dòng gộp vượt 99', () => {
  expect(
    checkoutSchema.safeParse({
      ...order,
      items: orderLines([item, { ...item, quantity: 98 }]),
    }).success,
  ).toBe(false);
});
