import type { ReactNode } from 'react';
import { getCatalog } from '@/data/repositories/commerce';
import { cheapest } from '@/features/catalog/product-choices';
import { availableOffers } from '@/data/promotions';
import { ROUTES, PRODUCT_CATEGORY_SLUGS } from '@/lib/routes';
import { publishedEntries } from '@/lib/cms';
import { menuGroups } from './menu-groups';
import { WebShellClient } from './web-shell-client';

export async function WebShell({ children }: { children: ReactNode }) {
  const [pages, menu, { products, categories }] = await Promise.all([
    publishedEntries('page'),
    publishedEntries('menu'),
    getCatalog(),
  ]);
  const entries = [...pages, ...menu];
  const order = new Map<string, number>(
    PRODUCT_CATEGORY_SLUGS.map((key, i) => [key, i]),
  );
  const sorted = [...categories].sort(
    (a, b) => (order.get(a.key) ?? 99) - (order.get(b.key) ?? 99),
  );
  const featured = products.find(
    (p) => p.imageUrl && /^nước rửa chén\b/iu.test(p.name) && cheapest(p),
  );
  const productMenu = {
    highlights:
      featured?.imageUrl && sorted.length === 3
        ? [
            {
              label: featured.name,
              href:
                featured.slug === 'tat-ca'
                  ? ROUTES.PRODUCTS_ALL + '?product=tat-ca'
                  : ROUTES.PRODUCT_DETAIL(featured.slug),
              imageUrl: featured.imageUrl,
              price: cheapest(featured)?.price,
            },
          ]
        : [],
    key: 'products',
    label: 'Sản phẩm',
    href: ROUTES.PRODUCTS,
    columns: sorted.map(({ key, label, href }) => ({
      title: label,
      href,
      items: products
        .filter((item) => item.category === key)
        .slice(0, 5)
        .map((item) => ({
          label: item.name.replace(/\bfuwa3e\b/gi, 'FUWA3E'),
          href:
            item.slug === 'tat-ca'
              ? ROUTES.PRODUCTS_ALL + '?product=tat-ca'
              : ROUTES.PRODUCT_DETAIL(item.slug),
        })),
    })),
    footerLink: { label: 'Tất cả sản phẩm', href: ROUTES.PRODUCTS_ALL },
  };
  const announcements: string[] = availableOffers(products).map((offer) =>
    offer.id === 'daily'
      ? 'Giảm 15% khi mua từ 3 sản phẩm vệ sinh hàng ngày'
      : 'Nhập mã FUWA10 để giảm 10% khi đặt hàng',
  );
  announcements.push(
    'Cảnh giác lừa đảo, chỉ thanh toán khi trực tiếp nhận hàng',
  );
  return (
    <WebShellClient
      announcements={announcements}
      productMenu={productMenu}
      navigation={menuGroups(entries, 'Điều hướng')}
      footer={menuGroups(entries, 'Footer')}
    >
      {children}
    </WebShellClient>
  );
}
