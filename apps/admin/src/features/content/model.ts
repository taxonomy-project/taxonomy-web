import { z } from 'zod';

export const kinds = z.enum(['article', 'page', 'menu', 'banner', 'seo']);
export type Kind = z.infer<typeof kinds>;
export const routes = {
  article: '/articles',
  page: '/pages',
  menu: '/pages',
  banner: '/media',
  seo: '/seo',
};
export const labels = {
  article: 'Bài viết',
  page: 'Trang',
  menu: 'Mục menu',
  banner: 'Banner',
  seo: 'SEO',
};
export const ARTICLE_CATEGORIES = [
  'Sản phẩm tẩy rửa',
  'Đánh giá an toàn',
  'Mẹo vệ sinh nhà bếp',
  'Mẹo dọn dẹp nhà cửa',
  'Mẹo giặt giũ và chăm sóc quần áo',
  'Tin tức - Sự kiện',
] as const;

export const contentSchema = z
  .object({
    kind: kinds,
    title: z.string().trim().min(1, 'Nhập tiêu đề.').max(180),
    path: z
      .string()
      .trim()
      .max(200)
      .regex(
        /^\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]*$/,
        'Đường dẫn nội bộ không hợp lệ.',
      ),
    category: z.string().trim().max(100),
    parent: z.string().trim().max(180),
    og_title: z.string().trim().max(180),
    og_description: z.string().trim().max(500),
    description: z.string().trim().max(500),
    body: z.string().trim().max(50000),
    image: z.string().regex(/^(?:[a-f0-9-]{36}\.(?:jpg|png|webp))?$/),
    alt: z.string().trim().max(200),
    position: z.coerce.number().int().min(0).max(9999),
    published: z.boolean(),
    tags: z.array(z.string().trim().min(1).max(60)).max(20).optional(),
    read_time_minutes: z.coerce.number().int().min(1).max(120).optional(),
    author: z.string().trim().max(120).optional(),
    published_label: z.string().trim().max(80).optional(),
  })
  .refine(
    (row) =>
      row.kind !== 'article' || /^\/bai-viet\/[a-z0-9-]+$/.test(row.path),
    'Đường dẫn bài viết cần có dạng /bai-viet/ten-bai-viet.',
  )
  .refine(
    (row) =>
      row.kind !== 'article' ||
      !/^\/bai-viet\/(?:tat-ca|cam-nang|meo-vat|tin-tuc)$/.test(row.path),
    'Đường dẫn này đã dành cho danh mục bài viết.',
  )
  .refine(
    (row) =>
      !['page', 'menu'].includes(row.kind) ||
      ['Điều hướng', 'Footer'].includes(row.category),
    'Chọn vị trí menu.',
  )
  .refine((row) => row.kind !== 'banner' || row.image, 'Chọn ảnh cho banner.');

export type Content = z.infer<typeof contentSchema>;
export type Entry = Content & { id: string; updated_at: string };
export type Asset = { name: string; url: string };
export function slug(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
