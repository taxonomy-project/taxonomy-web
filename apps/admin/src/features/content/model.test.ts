import { expect, it } from 'vitest';
import { contentSchema, slug } from './model';

const draft = {
  kind: 'article',
  title: 'Đặc sản xứ Thanh',
  path: '/bai-viet/dac-san-xu-thanh',
  description: '',
  category: '',
  body: '',
  image: '',
  alt: '',
  position: 0,
  published: false,
  parent: '',
  og_title: '',
  og_description: '',
};

it('builds Vietnamese slugs and strips attempted server-only fields', () => {
  expect(slug(draft.title)).toEqual('dac-san-xu-thanh');
  expect(
    contentSchema.parse({ ...draft, data_scope: 'live', id: 'foreign' }),
  ).toEqual(draft);
});

it('restricts article paths and internal URLs', () => {
  for (const path of [
    'https://example.org',
    '//example.org',
    '/../dashboard',
    '/trang',
  ]) {
    expect(contentSchema.safeParse({ ...draft, path }).success).toBe(false);
  }
  expect(
    contentSchema.safeParse({ ...draft, kind: 'seo', path: '/' }).success,
  ).toBe(true);
});

it('requires an image for banners and validates its storage key', () => {
  const banner = { ...draft, kind: 'banner' };
  expect(contentSchema.safeParse(banner).success).toBe(false);
  expect(
    contentSchema.safeParse({ ...banner, image: '../live/example.jpg' })
      .success,
  ).toBe(false);
  expect(
    contentSchema.safeParse({
      ...banner,
      image: 'ca1639e0-872a-41c9-9b3a-9908be896c04.jpg',
    }).success,
  ).toBe(true);
});

it('keeps menu placement and order within the permitted range', () => {
  const menu = { ...draft, kind: 'menu' };
  expect(contentSchema.safeParse(menu).success).toBe(false);
  expect(contentSchema.safeParse({ ...menu, category: 'Footer' }).success).toBe(
    true,
  );
  expect(
    contentSchema.safeParse({ ...menu, category: 'Footer', position: -1 })
      .success,
  ).toBe(false);
});

it('keeps blog category routes available', () => {
  for (const slug of ['tat-ca', 'cam-nang', 'meo-vat', 'tin-tuc']) {
    expect(
      contentSchema.safeParse({ ...draft, path: '/bai-viet/' + slug }).success,
    ).toBe(false);
  }
});

it('chấp nhận metadata 001300 của bài viết', () => {
  const rich = {
    ...draft,
    category: 'Sản phẩm tẩy rửa',
    tags: ['Eco-Enzyme', 'FUWA3E'],
    read_time_minutes: 6,
    author: 'FUWA3E',
    published_label: '28/12/2026',
  };
  expect(contentSchema.safeParse(rich).success).toBe(true);
  expect(
    contentSchema.safeParse({ ...rich, read_time_minutes: 0 }).success,
  ).toBe(false);
});
