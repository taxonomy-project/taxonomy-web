import { describe, expect, it, vi } from 'vitest';
import { parseArticleMarkdown } from './blog';
import { isUuid, ROUTES } from '../../lib/routes';

vi.mock('../../lib/cms', () => ({
  publishedEntries: async () => [],
}));

describe('parseArticleMarkdown', () => {
  it('extracts level 1/2 headings, tables, lists, and captioned images', () => {
    const md = [
      '## Nhãn thành phần FUWA3E Bio',
      '### Bốn nhóm chức năng',
      'Nội dung **đậm** và *nghiêng*.',
      '',
      '- Mục A',
      '- Mục B',
      '',
      '1. Bước 1',
      '2. Bước 2',
      '',
      '| Nhóm | Vai trò |',
      '| --- | --- |',
      '| Eco-Enzyme | Phân giải vết bẩn |',
      '',
      '![Minh họa FUWA3E](/images/blog/body/demo.webp)',
    ].join('\n');

    const { headings, blocks } = parseArticleMarkdown(md);
    expect(headings).toEqual([
      { id: 'muc-1', label: 'Nhãn thành phần FUWA3E Bio', level: 1 },
      { id: 'muc-1-1', label: 'Bốn nhóm chức năng', level: 2 },
    ]);
    expect(blocks.map((b) => b.type)).toEqual([
      'heading',
      'heading',
      'paragraph',
      'list',
      'list',
      'table',
      'image',
    ]);
    const tableBlock = blocks.find((b) => b.type === 'table');
    expect(tableBlock).toEqual({
      type: 'table',
      headers: ['Nhóm', 'Vai trò'],
      rows: [['Eco-Enzyme', 'Phân giải vết bẩn']],
    });
    const imgBlock = blocks.find((b) => b.type === 'image');
    expect(imgBlock).toEqual({
      type: 'image',
      src: '/images/blog/body/demo.webp',
      alt: 'Minh họa FUWA3E',
      caption: 'Minh họa FUWA3E',
    });
  });
});

describe('UUID product routes', () => {
  it('recognizes valid product UUIDs and builds detail paths', () => {
    const sampleUuid = '6e5ebc14-cb47-4940-80d4-4531498daf7c';
    expect(isUuid(sampleUuid)).toBe(true);
    expect(isUuid('nuoc-lau-san')).toBe(false);
    expect(ROUTES.PRODUCT_DETAIL(sampleUuid)).toBe(`/san-pham/${sampleUuid}`);
  });
});
