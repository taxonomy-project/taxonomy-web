import { z } from 'zod';

export const loginInputSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Vui lòng nhập email.')
    .email('Địa chỉ email không hợp lệ.'),
  password: z
    .string()
    .min(6, 'Mật khẩu phải có ít nhất 6 ký tự.')
    .max(128, 'Mật khẩu quá dài.'),
});

export const registerInputSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Vui lòng nhập họ tên (tối thiểu 2 ký tự).')
    .max(120, 'Họ tên quá dài.'),
  phone: z
    .string()
    .trim()
    .regex(
      /^(0|\+84)[0-9]{8,10}$/,
      'Số điện thoại không hợp lệ (ví dụ: 0912345678).',
    ),
  email: z
    .string()
    .trim()
    .min(1, 'Vui lòng nhập email.')
    .email('Địa chỉ email không hợp lệ.'),
  password: z
    .string()
    .min(6, 'Mật khẩu phải có ít nhất 6 ký tự.')
    .max(128, 'Mật khẩu quá dài.'),
});

export type LoginInput = z.infer<typeof loginInputSchema>;
export type RegisterInput = z.infer<typeof registerInputSchema>;
