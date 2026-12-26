import { z } from 'zod';

const name = z
  .string()
  .trim()
  .min(1, 'Hãy nhập tên.')
  .max(180, 'Tên dài tối đa 180 ký tự.');
const slug = z
  .string()
  .trim()
  .max(180, 'Đường dẫn dài tối đa 180 ký tự.')
  .regex(
    /^[a-z0-9]+(-[a-z0-9]+)*$/,
    'Đường dẫn chỉ gồm chữ thường không dấu, số và dấu gạch nối.',
  );
const text = z.string().trim().max(10000);
export const categorySchema = z.object({ id: z.uuid().optional(), name, slug });
export const productSchema = categorySchema
  .extend({
    description: text,
    ingredients: text,
    instructions: text,
    published: z.boolean(),
    is_sample: z.boolean(),
    category_id: z.uuid().nullable(),
    image_path: z
      .string()
      .regex(/^[a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+\.(webp|png|jpg|jpeg)$/)
      .nullable(),
    variants: z.array(
      z.object({
        id: z.uuid().optional(),
        name,
        available: z.boolean(),
        price: z.number().int().min(0).max(2147483647).nullable(),
      }),
    ),
    removed: z.array(z.uuid()),
  })
  .refine(
    (p) => new Set(p.variants.map((v) => v.name)).size === p.variants.length,
    'Tên các tùy chọn phải khác nhau.',
  );
export type ProductInput = z.infer<typeof productSchema>;
export const money = (value: number | null) =>
  value === null ? 'Chưa có giá' : value.toLocaleString('vi-VN') + ' ₫';
