'use client';

import type { ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  AnnouncementBar,
  DEFAULT_NAV_ITEMS,
  type NavItem,
  SiteFooter,
  SiteNavbar,
} from '@taxonomy/ui';
import { withReturn } from '@/features/account/navigation';
import { useAuth } from '@/features/auth/auth-context';
import { useCart } from '@/features/cart/cart-context';
import { resolveActiveNavKey, ROUTES } from '@/lib/routes';

export function WebShellClient({
  children,
  navigation,
  productMenu,
  announcements,
  footer,
}: {
  children: ReactNode;
  navigation: NavItem[];
  productMenu: NavItem;
  announcements: string[];
  footer: NavItem[];
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { totalCount } = useCart();

  const shopLinks = [
    { label: 'Tất cả sản phẩm', href: ROUTES.PRODUCTS_ALL },
    ...(productMenu.columns ?? []).flatMap((col) =>
      col.title && col.href ? [{ label: col.title, href: col.href }] : [],
    ),
    { label: 'Ưu đãi nổi bật', href: ROUTES.SPECIAL_OFFERS },
  ];
  const activeKey = navigation.length
    ? navigation.find(
        (item) =>
          item.href === pathname ||
          item.children?.some((child) => child.href === pathname),
      )?.key
    : resolveActiveNavKey(pathname);
  const userLabel = user ? (user.fullName ?? user.email.split('@')[0]) : null;

  const handleNavigate = (href: string) => {
    router.push(href);
  };

  const handleLogout = () => {
    void logout().then(() => {
      router.push(ROUTES.HOME);
    });
  };

  return (
    <div className="fuwa-scope flex min-h-dvh flex-col">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--color-brand-green)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        href="#main"
      >
        Đến nội dung chính
      </a>

      <AnnouncementBar messages={announcements} />

      <SiteNavbar
        className={
          navigation.length
            ? '[&_nav]:min-w-0 [&_nav]:overflow-x-auto [&_a]:wrap-anywhere'
            : undefined
        }
        items={
          navigation.length
            ? navigation
            : DEFAULT_NAV_ITEMS.map((item) =>
                item.key === 'products' ? productMenu : item,
              )
        }
        homeHref={ROUTES.HOME}
        activeKey={activeKey}
        cartCount={totalCount}
        userLabel={userLabel}
        onNavigate={handleNavigate}
        onAccountClick={() =>
          window.location.assign(
            user
              ? ROUTES.ACCOUNT
              : withReturn(ROUTES.ACCOUNT, pathname + window.location.search),
          )
        }
        onLogoutClick={user ? handleLogout : undefined}
        onCartClick={() => router.push(ROUTES.CART)}
      />

      <main id="main" className="w-full flex-1">
        {children}
      </main>

      <SiteFooter
        shopLinks={shopLinks}
        groups={footer}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
