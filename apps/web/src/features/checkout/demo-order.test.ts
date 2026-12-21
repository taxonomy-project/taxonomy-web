import { describe, expect, it, vi } from 'vitest';
import type { OrderPayload } from '../../data/types';
import { dailyDiscount, discountFor, saveDemoOrder } from './demo-order';

const sample: OrderPayload = {
  customer: {
    fullName: 'Khách thử',
    email: 'demo@example.com',
    phone: '0900000000',
    address: 'Địa chỉ nhận hàng',
    note: '',
  },
  items: [
    {
      key: 'floor::1',
      productId: 'floor',
      variantId: '1',
      slug: 'nuoc-lau-san',
      name: 'Nước lau sàn',
      variantLabel: '100ml',
      imageUrl: '',
      unitPrice: 19000,
      quantity: 2,
      selected: true,
    },
  ],
  paymentMethod: 'cod',
  subtotal: 38000,
  discountAmount: 3800,
  voucherCode: 'FUWA10',
  total: 34200,
};

describe('demo checkout', () => {
  it('applies the public code only', () => {
    expect(discountFor(' fuwa10 ', 38000)).toBe(3800);
    expect(discountFor('OTHER', 38000)).toBe(0);
  });
  it('discounts only three or more selected daily care units', () => {
    const daily = {
      ...sample.items[0],
      slug: 'nuoc-rua-tay',
      unitPrice: 86000,
    };
    expect(dailyDiscount([daily, { ...daily, selected: false }])).toBe(0);
    expect(dailyDiscount([...sample.items, { ...daily, quantity: 3 }])).toBe(
      38700,
    );
  });
  it('writes only receipt fields', () => {
    const setItem = vi.fn();
    const receipt = saveDemoOrder(sample, { setItem });
    expect(setItem).toHaveBeenCalledOnce();
    expect(JSON.parse(setItem.mock.calls[0][1])).toEqual({
      orderCode: receipt.orderCode,
      createdAt: receipt.createdAt,
      total: 34200,
      itemCount: 2,
    });
  });
  it('rejects invalid shipping details or inconsistent totals before saving', () => {
    const setItem = vi.fn();
    expect(() =>
      saveDemoOrder(
        { ...sample, customer: { ...sample.customer, phone: '123' } },
        { setItem },
      ),
    ).toThrow();
    expect(() => saveDemoOrder({ ...sample, total: 1 }, { setItem })).toThrow();
    expect(setItem).not.toHaveBeenCalled();
  });
  it('propagates storage failures without modifying order lines', () => {
    const items = structuredClone(sample.items);
    expect(() =>
      saveDemoOrder(sample, {
        setItem() {
          throw new Error('quota');
        },
      }),
    ).toThrow('quota');
    expect(sample.items).toEqual(items);
  });
});
