import { it, expect } from 'vitest';
import { availableOffers, dailyCategory } from './promotions';
const item = {
  category: dailyCategory,
  variants: [{ inStock: true, price: 25000 }],
};
it('omits offers for unavailable and unpriced variants', () => {
  expect(availableOffers([])).toEqual([]);
  expect(
    availableOffers([
      {
        ...item,
        variants: [
          { inStock: true, price: null },
          { inStock: false, price: 35000 },
        ],
      },
    ]),
  ).toEqual([]);
});
it('surfaces FUWA10 for ordinary products, adding 15% only for daily care', () => {
  expect(
    availableOffers([{ ...item, category: 'nha-bep' }]).map(
      (o) => o.voucherCode,
    ),
  ).toEqual(['FUWA10']);
  expect(availableOffers([item]).map((o) => o.discountText)).toEqual([
    'Giảm 10%',
    'Giảm 15%',
  ]);
});
