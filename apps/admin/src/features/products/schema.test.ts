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
});
