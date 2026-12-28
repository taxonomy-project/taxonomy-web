import { z } from 'zod';

export const FUNCTION_OPTIONS = [
  { code: 'FNC-01', label: 'Lau sàn & bề mặt' },
  { code: 'FNC-02', label: 'Vệ sinh nhà tắm & toilet' },
  { code: 'FNC-03', label: 'Rửa chén thủ công' },
  { code: 'FNC-04', label: 'Dùng cho máy rửa chén' },
  { code: 'FNC-05', label: 'Ngâm rửa thực phẩm' },
  { code: 'FNC-06', label: 'Giặt giũ quần áo' },
  { code: 'FNC-07', label: 'Vệ sinh cá nhân (rửa tay)' },
] as const;

export const functionCodeSchema = z.enum([
  'FNC-01',
  'FNC-02',
  'FNC-03',
  'FNC-04',
  'FNC-05',
  'FNC-06',
  'FNC-07',
]);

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
const galleryPath = z
  .string()
  .trim()
  .min(1)
  .max(300)
  .regex(
    /^(?:\/images\/[a-zA-Z0-9/_-]+\.(?:webp|png|jpg|jpeg)|[a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+\.(?:webp|png|jpg|jpeg))$/,
    'Đường dẫn ảnh phụ không hợp lệ.',
  );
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
    gallery_paths: z.array(galleryPath).max(12).optional(),
    function_codes: z.array(functionCodeSchema).max(7).optional(),
    sold_label: z.string().trim().max(120).optional(),
    highlights: z.array(z.string().trim().min(1).max(240)).max(10).optional(),
    is_best_seller: z.boolean().optional(),
    faqs: z
      .array(
        z.object({
          question: z.string().trim().min(1).max(400),
          answer: z.string().trim().min(1).max(2000),
        }),
      )
      .max(20)
      .optional(),
    variants: z.array(
      z.object({
        id: z.uuid().optional(),
        name,
        available: z.boolean(),
        price: z.number().int().min(0).max(2147483647).nullable(),
        original_price: z
          .number()
          .int()
          .min(0)
          .max(2147483647)
          .nullable()
          .optional(),
        volume: z.string().trim().max(80).optional(),
        scent: z.string().trim().max(80).optional(),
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
