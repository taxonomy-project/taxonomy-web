import { describe, it, expect } from 'vitest';
import { mapCatalog } from './model';
import { cartInput, cheapest, priced } from './product-choices';

const product = {
  id: 'p',
  slug: 'nuoc-rua-chen',
  name: 'Nước rửa chén',
  category_id: 'kitchen',
  published: true,
  is_sample: false,
  description: 'Dùng cho bát đĩa',
  ingredients: 'Dứa',
  instructions: 'Pha loãng',
  image_path: 'catalog/item.webp',
};
const category = { id: 'kitchen', slug: 'nha-bep', name: 'Nhà bếp' };
const option = {
  id: 'v',
  product_id: 'p',
  name: '1 lít',
  available: true,
  price: null,
};
const image = (path: string) => '/images/' + path;

describe('published catalog', () => {
  it('excludes drafts and live samples, exposes categories only for visible products', () => {
    const rows = [
      { ...product, published: false },
      { ...product, is_sample: true },
    ];
    expect(mapCatalog(rows, [category], [], true, image)).toEqual({
      products: [],
      categories: [],
    });
    expect(
      mapCatalog(rows, [category], [], false, image).products,
    ).toHaveLength(1);
  });
  it('keeps missing prices visible without treating them as zero', () => {
    const { products } = mapCatalog(
      [product],
      [category],
      [option, { ...option, available: false, price: 10 }],
      true,
      image,
    );
    expect(products[0].variants).toHaveLength(1);
    expect(priced(products[0].variants[0])).toBe(false);
    expect(cheapest(products[0])).toBeUndefined();
    expect(cheapest({ ...products[0], variants: [] })).toBeUndefined();
  });
  it('uses the cheapest available priced variant, excluding zero, and preserves category and image', () => {
    const { products, categories } = mapCatalog(
      [product],
      [category],
      [
        option,
        { ...option, id: 'B', price: 15000 },
        { ...option, id: 'C', price: 0 },
      ],
      true,
      image,
    );
    const best = cheapest(products[0]);
    expect(best?.id).toBe('B');
    expect(cartInput(products[0], best!, 1)).toMatchObject({
      unitPrice: 15000,
      categorySlug: 'nha-bep',
      imageUrl: '/images/catalog/item.webp',
    });
    expect(categories[0].href).toBe('/san-pham/nha-bep');
    expect(products[0].tabs?.usage).toBe('Pha loãng');
  });
  it('keeps a category reachable when its slug matches a product', () => {
    const { categories } = mapCatalog(
      [product],
      [{ ...category, slug: product.slug }],
      [],
      true,
      image,
    );
    expect(categories[0].href).toBe('/san-pham/tat-ca?category=nuoc-rua-chen');
  });
});
