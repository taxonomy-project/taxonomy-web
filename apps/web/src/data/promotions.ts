import type { PromoBanner } from './types';
import { ROUTES } from '../lib/routes';

export const dailyCategory = 've-sinh-hang-ngay';
type OfferProduct = {
  category: string;
  variants: ReadonlyArray<{ price: number | null; inStock: boolean }>;
};
export function purchasable(product: OfferProduct) {
  return product.variants.some(
    (variant) => variant.inStock && variant.price !== null && variant.price > 0,
  );
}

export function availableOffers(
  products: readonly OfferProduct[],
): PromoBanner[] {
  const eligible = products.filter(purchasable);
  if (!eligible.length) return [];
  const offers: PromoBanner[] = [
    {
      id: 'voucher',
      title: 'Nhập mã FUWA10',
      discountText: 'Giảm 10%',
      subtitle: 'Áp dụng khi đặt hàng',
      voucherCode: 'FUWA10',
      ctaLabel: 'Chọn sản phẩm',
      ctaHref: ROUTES.PRODUCTS_ALL,
    },
  ];
  if (eligible.some((product) => product.category === dailyCategory)) {
    offers.push({
      id: 'daily',
      title: 'Mua từ 3 sản phẩm',
      discountText: 'Giảm 15%',
      subtitle: 'Chỉ áp dụng cho nhóm Vệ sinh hàng ngày',
      ctaLabel: 'Xem sản phẩm',
      ctaHref: ROUTES.PRODUCTS_ALL + '?category=' + dailyCategory,
    });
  }
  return offers;
}
