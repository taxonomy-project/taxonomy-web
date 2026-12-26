import { describe, expect, it } from 'vitest';
import {
  cells,
  readCheckout,
  orderCode,
  filters,
  matches,
  normalize,
  workbook,
  type Order,
} from './list';
const order: Order = {
  id: '12345678',
  checkout: null,
  customer_name: 'Nguyễn Đạt',
  phone: '0901000000',
  email: 'test@example.org',
  product_name: '=1+1<&>',
  variant_name: '1L',
  created_at: '2026-01-01T00:00:00Z',
  status: 'pending',
  quantity: 1,
};
describe('Đơn đăng ký', () => {
  it('cho phép tìm không dấu và trích đoạn thông tin liên hệ', () => {
    for (const keyword of ['nguyen dat', '0901', 'EXAMPLE', '1234'])
      expect(matches(order, normalize(keyword))).toBe(true);
    expect(matches(order, 'khác')).toBe(false);
  });
  it('kiểm tra bộ lọc phía máy chủ', () => {
    const args = { search: '', from: '2026-01-02', to: '2026-01-01', page: 1 };
    expect(filters.safeParse(args).success).toBe(false);
    expect(filters.safeParse({ ...args, from: '' }).success).toBe(true);
    expect(
      filters.safeParse({ ...args, from: '2026-02-30', to: '' }).success,
    ).toBe(false);
  });
  it('xuất dữ liệu dưới dạng chuỗi XML, không tạo công thức', () => {
    const xml = workbook([order]);
    expect(xml).toContain('ss:Type="String">=1+1&lt;&amp;&gt;</Data>');
    expect(xml).toContain('ss:Type="String">0901000000</Data>');
    expect(xml).not.toContain('ss:Formula');
  });
});

const checkout = readCheckout({
  checkout_items: [
    {
      product_id: 'p1',
      variant_id: 'v1',
      product_name: 'Dầu gội',
      variant_name: '250ml',
      quantity: 2,
      unit_price: 45000,
    },
    {
      product_id: 'p2',
      variant_id: 'v2',
      product_name: 'Nước rửa chén',
      variant_name: '500ml',
      quantity: 3,
      unit_price: 60000,
    },
  ],
  subtotal: 270000,
  discount_amount: 27000,
  total: 243000,
  voucher_code: 'FUWA10',
});
const cart = {
  ...order,
  id: 'abcdef01-0000-4000-8000-000000000001',
  product_name: 'Dầu gội',
  checkout,
};
it('tìm theo mã FW, mã giảm giá và các sản phẩm sau dòng đầu', () => {
  expect(orderCode(cart.id, cart.checkout)).toBe('FW-ABCDEF01');
  expect(cells(cart)[5]).toBe('5');
  for (const keyword of ['FW-ABCDEF01', 'rua chen', 'FUWA10'])
    expect(matches(cart, normalize(keyword))).toBe(true);
});
it('xuất mỗi sản phẩm một dòng và không cộng trùng tổng đơn', () => {
  const xml = workbook([cart]);
  expect(xml.match(/<Row>/g)).toHaveLength(3);
  expect(xml.match(/243000/g)).toHaveLength(1);
  expect(xml).toContain('180000');
  expect(xml).toContain('90000');
  expect(xml).toContain('Nước rửa chén');
  expect(xml).toContain('FUWA10');
});
it('không gán phí COD giả cho đăng ký cũ hoặc chấp nhận hàng lỗi', () => {
  expect(readCheckout(order)).toBeNull();
  expect(cells(order)[6]).toBe('');
  expect(() => readCheckout({ checkout_items: [] })).toThrow();
});
