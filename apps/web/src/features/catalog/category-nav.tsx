import { SubNavBar } from '@taxonomy/ui';
import { ROUTES } from '@/lib/routes';
import type { CatalogCategory } from './model';

export function CategoryNav({
  active,
  categories,
}: {
  active?: string;
  categories: CatalogCategory[];
}) {
  return (
    <SubNavBar
      activeKey={active || 'all-products'}
      items={[
        {
          key: 'all-products',
          label: 'Tất cả sản phẩm',
          href: ROUTES.PRODUCTS_ALL,
        },
        ...categories.map(({ key, label, href }) => ({
          key: 'category-' + key,
          label,
          href,
        })),
      ]}
      className="[&>div]:justify-start! lg:[&>div]:justify-center!"
    />
  );
}
