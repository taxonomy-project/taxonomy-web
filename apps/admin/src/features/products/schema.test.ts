import { describe, it, expect } from 'vitest';
import { productSchema } from './schema';

const draft = {
  name: 'Sản phẩm',
  slug: 'san-pham',
  description: '',
  ingredients: '',
  instructions: '',
  image_path: null,
  is_sample: false,
  published: false,
  category_id: null,
  removed: [],
  variants: [{ name: '1L', price: 12000, available: true }],
};
describe('admin catalog', () => {
  it('validates variant prices and names', () => {
    expect(productSchema.safeParse(draft).success).toBe(true);
    for (const price of [-10, 1.3, 2147483648])
      expect(
        productSchema.safeParse({
          ...draft,
          variants: [{ name: '1L', price, available: true }],
        }).success,
      ).toBe(false);
    expect(
      productSchema.safeParse({
        ...draft,
        variants: [...draft.variants, ...draft.variants],
      }).success,
    ).toBe(false);
  });
  it('rejects external images and malformed IDs', () => {
    for (const patch of [
      { image_path: 'https://example.org/a.png' },
      { slug: 'abc/123' },
      { removed: ['broken'] },
      { category_id: 'bad' },
    ])
      expect(productSchema.safeParse({ ...draft, ...patch }).success).toBe(
        false,
      );
  });
  it('chấp nhận các trường mở rộng 001300 của sản phẩm và biến thể', () => {
    const rich = {
      ...draft,
      is_best_seller: true,
      sold_label: 'Đã bán 10k+',
      function_codes: ['FNC-01', 'FNC-03'],
      highlights: ['Lành tính dịu nhẹ'],
      gallery_paths: ['/images/products/nuoc-rua-chen.webp'],
      faqs: [{ question: 'Dùng được cho da nhạy cảm?', answer: 'Có.' }],
      variants: [
        {
          name: '500ml - Hương cam',
          price: 89000,
          original_price: 105000,
          volume: '500ml',
          scent: 'Hương cam',
          available: true,
        },
      ],
    };
    expect(productSchema.safeParse(rich).success).toBe(true);
    expect(
      productSchema.safeParse({
        ...rich,
        function_codes: ['FNC-99'],
      }).success,
    ).toBe(false);
  });
});
