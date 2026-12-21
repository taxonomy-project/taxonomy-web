import { SubNavBar } from '@taxonomy/ui';
import {
  PRODUCT_CATEGORY_SLUGS,
  ROUTES,
  type ProductCategoryRouteSlug,
} from '@/lib/routes';

export const categories = PRODUCT_CATEGORY_SLUGS.map((key, index) => ({
  key,
  label: [
    'Tất cả sản phẩm',
    'Vệ sinh nhà cửa',
    'Vệ sinh nhà bếp',
    'Vệ sinh hàng ngày',
  ][index],
  href: ROUTES.PRODUCT_CATEGORY(key),
}));

export function CategoryNav({ active }: { active: ProductCategoryRouteSlug }) {
  return (
    <SubNavBar
      activeKey={active}
      items={categories}
      className="[&>div]:justify-start! lg:[&>div]:justify-center!"
    />
  );
}
