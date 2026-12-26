import type { ReactNode } from 'react';
import { getCatalog } from '@/data/repositories/commerce';
import { availableOffers } from '@/data/promotions';
import { ROUTES } from '@/lib/routes';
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
  const productMenu = {
    key: 'products',
    label: 'Sản phẩm',
    href: ROUTES.PRODUCTS,
    columns: categories.map(({ key, label, href }) => ({
      title: label,
      href,
      items: products
        .filter((item) => item.category === key)
        .slice(0, 5)
        .map((item) => ({
          label: item.name,
          href:
            item.slug === 'tat-ca'
              ? ROUTES.PRODUCTS_ALL + '?product=tat-ca'
              : ROUTES.PRODUCT_DETAIL(item.slug),
        })),
    })),
    footerLink: { label: 'Xem tất cả sản phẩm', href: ROUTES.PRODUCTS_ALL },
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
