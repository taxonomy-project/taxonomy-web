import { z } from 'zod';
import {
  orderStatus,
  orderStatusLabels,
  reportingTimeZone,
} from '@taxonomy/shared';
import type { Database } from '@taxonomy/shared/database';

const amount = z.int().nonnegative();
const checkoutSchema = z.object({
  checkout_items: z
    .array(
      z.object({
        product_id: z.string().min(1),
        variant_id: z.string().min(1),
        product_name: z.string(),
        variant_name: z.string(),
        quantity: z.int().positive(),
        unit_price: amount,
      }),
    )
    .nonempty(),
  subtotal: amount,
  discount_amount: amount,
  total: amount,
  voucher_code: z.string().nullable(),
});
export type Checkout = z.infer<typeof checkoutSchema>;
export function readCheckout(row: object): Checkout | null {
  if (!('checkout_items' in row) || row.checkout_items == null) return null;
  const parsed = checkoutSchema.safeParse(row);
  if (!parsed.success) throw new Error('Dữ liệu đơn hàng không hợp lệ.');
  return parsed.data;
}
export const checkoutFields =
  'checkout_items,subtotal,discount_amount,total,voucher_code';

export function orderCode(id: string, checkout: Checkout | null) {
  return checkout ? 'FW-' + id.slice(0, 8).toUpperCase() : '#' + id.slice(0, 8);
}
export function orderQuantity(quantity: number, checkout: Checkout | null) {
  return checkout
    ? checkout.checkout_items.reduce((total, line) => total + line.quantity, 0)
    : quantity;
}
export function currency(value: number) {
  return value.toLocaleString('vi-VN') + ' ₫';
}

export type Order = Pick<
  Database['public']['Tables']['orders']['Row'],
  | 'id'
  | 'created_at'
  | 'customer_name'
  | 'phone'
  | 'email'
  | 'product_name'
  | 'variant_name'
  | 'quantity'
  | 'status'
> & { checkout: Checkout | null };

const date = z.union([
  z.literal(''),
  z.iso
    .date()
    .min(10)
    .refine((d) => d >= '0001-01-01' && d < '9999-12-31'),
]);
export const filters = z
  .object({
    search: z.string().trim().max(254),
    status: orderStatus.optional(),
    from: date,
    to: date,
    page: z.int().min(1).max(10000000),
  })
  .refine((f) => !f.from || !f.to || f.from <= f.to);
export type Filters = z.infer<typeof filters>;

export const orderTime = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: reportingTimeZone,
});
export const columns = [
  'Mã đơn',
  'Thời gian gửi',
  'Khách hàng',
  'Số điện thoại',
  'Sản phẩm',
  'SL',
  'Thu hộ COD',
  'Trạng thái',
];

export function cells(o: Order) {
  const { checkout } = o;
  return [
    orderCode(o.id, checkout),
    orderTime.format(new Date(o.created_at)),
    o.customer_name,
    o.phone,
    checkout
      ? checkout.checkout_items
          .map(
            (item) =>
              item.product_name +
              ' · ' +
              item.variant_name +
              ' × ' +
              item.quantity,
          )
          .join('\n')
      : o.product_name + ' · ' + o.variant_name,
    String(orderQuantity(o.quantity, checkout)),
    checkout ? currency(checkout.total) : '',
    orderStatusLabels[o.status],
  ];
}

const exportColumns = [
  'Mã đơn',
  'ID',
  'Thời gian gửi',
  'Họ tên',
  'Số điện thoại',
  'Email',
  'Sản phẩm',
  'Kích cỡ',
  'SL',
  'Đơn giá',
  'Thành tiền',
  'Tạm tính',
  'Mã giảm giá',
  'Giảm giá',
  'Tổng đơn',
  'Thanh toán',
  'Trạng thái',
];

function exportLines(o: Order) {
  const lines = o.checkout?.checkout_items ?? [{ ...o, unit_price: null }];
  return lines.map((line, i) => {
    // Financial totals occur only once per checkout, even if it spans multiple rows.
    const summary = i === 0 ? o.checkout : null;
    return [
      orderCode(o.id, o.checkout),
      o.id,
      orderTime.format(new Date(o.created_at)),
      o.customer_name,
      o.phone,
      o.email ?? '',
      line.product_name,
      line.variant_name,
      String(line.quantity),
      String(line.unit_price ?? ''),
      line.unit_price === null ? '' : String(line.quantity * line.unit_price),
      String(summary?.subtotal ?? ''),
      summary?.voucher_code ?? '',
      String(summary?.discount_amount ?? ''),
      String(summary?.total ?? ''),
      o.checkout ? 'COD' : '',
      orderStatusLabels[o.status],
    ];
  });
}

export function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('đ', 'd')
    .trim();
}
export function matches(o: Order, needle: string) {
  return [
    o.id,
    orderCode(o.id, o.checkout),
    o.customer_name,
    o.phone,
    o.email,
    o.product_name,
    o.variant_name,
    o.checkout?.voucher_code,
    ...(o.checkout?.checkout_items.flatMap((item) => [
      item.product_name,
      item.variant_name,
    ]) ?? []),
  ].some((field) => field && normalize(field).includes(needle));
}

// Use explicit SpreadsheetML String cells, including for numbers and formulas.
export function workbook(orders: Order[]) {
  const row = (values: string[]) =>
    '<Row>' +
    values
      .map(
        (value) =>
          '<Cell><Data ss:Type="String">' +
          value
            .replace(
              /[^\t\r\n\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu,
              '',
            )
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;') +
          '</Data></Cell>',
      )
      .join('') +
    '</Row>';
  return (
    '<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="Đơn hàng"><Table>' +
    row(exportColumns) +
    orders.flatMap(exportLines).map(row).join('') +
    '</Table></Worksheet></Workbook>'
  );
}
