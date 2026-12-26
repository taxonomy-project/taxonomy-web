import { expect, it, vi } from 'vitest';
import {
  getArticleBySlug,
  getArticles,
  getBlogHubData,
  getRelatedArticles,
} from './blog';
import { ARTICLES } from '../articles';

vi.mock('../../lib/cms', () => ({
  publishedEntries: async (kind: string) => {
    expect(kind).toBe('article');
    const seed = {
      id: 'new',
      title: 'Bài viết từ CMS',
      category: 'Mẹo vệ sinh nhà bếp',
      description: '',
      body: '## Phần mở đầu\nNội dung',
      alt: 'Mặt bếp',
      image: '/cms/photo',
      updated_at: '2026-01-02T14:00:00Z',
    };
    return [
      { ...seed, path: '/bai-viet/bai-viet-tu-cms' },
      {
        ...seed,
        id: 'override',
        title: 'Bản thay thế',
        updated_at: '2026-01-01T14:00:00Z',
        path: '/bai-viet/' + ARTICLES[0].slug,
      },
      { ...seed, id: 'reserved', path: '/bai-viet/tat-ca' },
    ];
  },
}));

it('features the newest CMS post and deduplicates overrides', async () => {
  const hub = await getBlogHubData();
  expect(hub.featured.slug).toBe('bai-viet-tu-cms');
  expect(hub.totalArticles).toBe(ARTICLES.length + 1);
  expect((await getArticleBySlug(ARTICLES[0].slug))?.title).toBe(
    'Bản thay thế',
  );
  expect(await getArticleBySlug('tat-ca')).toBeNull();
});

it('supports CMS taxonomy, search, accessible cover images and headings', async () => {
  const results = await getArticles({
    category: 'meo-vat',
    subcategory: 'meo-ve-sinh-nha-bep',
    query: 'bai viet tu cms',
  });
  expect(results.total).toBe(1);
  const item = results.items[0];
  expect(item.blocks[0]).toEqual({
    type: 'image',
    src: '/cms/photo',
    alt: 'Mặt bếp',
  });
  expect(item.headings[0]).toEqual({
    id: 'muc-1',
    level: 1,
    label: 'Phần mở đầu',
  });
  expect(item.excerpt).toBe('Nội dung');
  expect(
    (await getRelatedArticles(item)).some(
      (article) => article.slug === item.slug,
    ),
  ).toBe(false);
});
