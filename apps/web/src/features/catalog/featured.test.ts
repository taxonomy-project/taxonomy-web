import { describe, expect, it } from 'vitest';
import type { CatalogProduct } from './model';
import { pickFeaturedProducts } from './featured';

function makeProduct(
  slug: string,
  name: string,
  isBestSeller: boolean,
): CatalogProduct {
  return {
    id: crypto.randomUUID(),
    slug,
    name,
    category: 've-sinh-nha-bep',
    categoryLabel: 'Vệ sinh nhà bếp',
    shortDescription: '',
    description: '',
    imageUrl: '/images/products/' + slug + '.webp',
    functionCodes: [],
    isBestSeller,
    variants: [],
    tabs: { info: '', ingredients: '', usage: '' },
  };
}

describe('pickFeaturedProducts', () => {
  it('ưu tiên các sản phẩm isBestSeller theo đúng thứ tự Figma thay vì chữ cái', () => {
    const items = [
      makeProduct('gel-rua-chen-cho-may', 'Gel rửa chén cho máy', false),
      makeProduct('lau-da-nang', 'Lau đa năng FUWA3E', false),
      makeProduct(
        'nuoc-rua-tay-dang-bot',
        'Nước rửa tay dạng bọt FUWA3E',
        true,
      ),
      makeProduct('nuoc-giat-huong-cam', 'Nước giặt FUWA3E Hương cam', true),
      makeProduct('nuoc-rua-chen', 'Nước rửa chén FUWA3E', true),
    ];
    const picked = pickFeaturedProducts(items, 3);
    expect(picked.map((p) => p.slug)).toEqual([
      'nuoc-rua-chen',
      'nuoc-giat-huong-cam',
      'nuoc-rua-tay-dang-bot',
    ]);
  });
});
