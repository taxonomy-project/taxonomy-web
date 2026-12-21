import type { ComboDeal, PromoBanner } from './types';
import { createPlaceholderImage } from '../lib/placeholder-image';
import { ROUTES } from '../lib/routes';

// Demo campaign ends at midnight on Monday in Vietnam.
export function campaignDeadline(now: Date) {
  const offset = 7 * 3600000;
  const local = new Date(now.getTime() + offset);
  local.setUTCHours(0, 0, 0, 0);
  local.setUTCDate(local.getUTCDate() + 7 - ((local.getUTCDay() + 6) % 7));
  return local.getTime() - offset;
}

export function campaignSeconds(now: Date) {
  return Math.ceil((campaignDeadline(now) - now.getTime()) / 1000);
}

export const combos: ComboDeal[] = [
  {
    id: 'combo-kitchen',
    slug: 'combo-nha-bep',
    title: 'Combo 1',
    price: 195000,
    originalPrice: 320000,
    priceRangeText: '195.000đ',
    description: 'Bộ làm sạch nhà bếp từ Eco-Enzyme vỏ dứa.',
    savingsAmount: 125000,
    optionA: 'Nước rửa chén 3,5L + Ngâm rửa thực phẩm 500ml',
    optionB: 'Gel rửa chén cho máy 2L + Muối rửa chén 2kg',
    giftText: 'Lau đa năng 500ml',
    imageUrl: createPlaceholderImage({ label: 'Bộ nhà bếp', tone: 'green' }),
  },
  {
    id: 'combo-home',
    slug: 'combo-nha-cua',
    title: 'Combo 2',
    price: 389000,
    originalPrice: 529000,
    priceRangeText: '389.000đ',
    description: 'Bộ chăm sóc nhà cửa và giặt giũ cho gia đình.',
    savingsAmount: 140000,
    optionA: 'Nước giặt hương cam 3,5L + Lau sàn 2L',
    optionB: 'Nước giặt bạc hà 3,5L + Vệ sinh nhà tắm 500ml',
    giftText: 'Nước rửa tay dạng bọt 300ml',
    imageUrl: createPlaceholderImage({ label: 'Bộ nhà cửa', tone: 'cream' }),
  },
];

export const slides = combos.map((deal) => ({
  id: deal.id,
  title:
    deal.id === 'combo-kitchen'
      ? 'Sạch tự nhiên, tiết kiệm cho cả nhà'
      : deal.description,
  price: deal.priceRangeText,
  gift: deal.giftText,
  imageUrl: deal.imageUrl,
}));

export const banners: PromoBanner[] = [
  {
    id: 'combo',
    title: 'Tiết kiệm đến',
    discountText: '39%',
    subtitle: 'Cho combo ưu đãi',
    ctaLabel: 'Xem combo',
    ctaHref: '#combo',
  },
  {
    id: 'daily',
    title: 'Mua 3 sản phẩm',
    discountText: 'Giảm thêm 15%',
    subtitle: 'Vệ sinh hàng ngày',
    ctaLabel: 'Xem sản phẩm',
    ctaHref: ROUTES.PRODUCT_CATEGORY('ve-sinh-hang-ngay'),
  },
  {
    id: 'month',
    title: 'Tháng hạnh phúc',
    discountText: 'Giảm 10%',
    subtitle: 'Nhập mã FUWA10 khi đặt hàng',
    voucherCode: 'FUWA10',
    ctaLabel: 'Mua ngay',
    ctaHref: ROUTES.PRODUCTS_ALL,
  },
];
