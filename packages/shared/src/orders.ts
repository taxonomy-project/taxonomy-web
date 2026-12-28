import { z } from 'zod';

export const orderStatus = z.enum(['pending', 'contacted', 'completed']);
export type OrderStatus = z.infer<typeof orderStatus>;
export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: 'Mới tiếp nhận',
  contacted: 'Đã liên hệ',
  completed: 'Hoàn tất',
};

export const permissions = {
  readOrders: 'orders.read',
  readAnalytics: 'analytics.read',
  updateOrders: 'orders.update',
  manageProducts: 'products.manage',
  manageContent: 'content.manage',
  manageAccounts: 'accounts.manage',
} as const;
export type Permission = (typeof permissions)[keyof typeof permissions];

export const maximumQuantity = 99;
export const orderInput = z.strictObject({
  productId: z.uuid(),
  variantId: z.uuid(),
  idempotencyKey: z.uuid(),
  quantity: z
    .number()
    .int()
    .min(1, 'Chọn ít nhất 1 sản phẩm.')
    .max(maximumQuantity, 'Tối đa 99 sản phẩm.'),
  name: z.string().trim().min(1, 'Nhập họ tên.').max(120, 'Tối đa 120 ký tự.'),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, 'Nhập số điện thoại gồm 10 chữ số.'),
  email: z
    .string()
    .trim()
    .max(254, 'Tối đa 254 ký tự.')
    .refine(
      (value) => value === '' || z.email().safeParse(value).success,
      'Email chưa hợp lệ.',
    ),
  address: z
    .string()
    .trim()
    .min(1, 'Nhập địa chỉ.')
    .max(300, 'Tối đa 300 ký tự.'),
  note: z.string().trim().max(500, 'Tối đa 500 ký tự.'),
});

export type OrderInput = z.infer<typeof orderInput>;
export type ProductSummary = {
  id: string;
  slug: string;
  name: string;
  description: string;
  is_sample: boolean;
};
export type ProductVariant = { id: string; name: string };
