'use client';

import { useRef, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  AnnouncementBar,
  FuwaButton,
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
  const search = useRef<HTMLDialogElement>(null);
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
        showSearch
        layout={
          navigation.length && navigation.length !== 5
            ? 'left-logo'
            : 'centered-logo'
        }
        onSearchClick={() => search.current?.showModal()}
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

      <dialog
        ref={search}
        aria-labelledby="product-search-title"
        className="m-auto w-[min(30rem,94vw)] rounded-[var(--radius-lg)] bg-white p-6 text-[var(--color-brand-brown)] backdrop:bg-[var(--color-overlay)]"
      >
        <form
          role="search"
          action={ROUTES.PRODUCTS_ALL}
          onSubmit={(event) => {
            event.preventDefault();
            const q = String(
              new FormData(event.currentTarget).get('q') ?? '',
            ).trim();
            if (!q) return;
            search.current?.close();
            router.push(ROUTES.PRODUCTS_ALL + '?' + new URLSearchParams({ q }));
          }}
        >
          <label
            id="product-search-title"
            htmlFor="product-query"
            className="font-bold"
          >
            Tìm kiếm sản phẩm
          </label>
          <input
            type="search"
            id="product-query"
            name="q"
            required
            pattern=".*\S.*"
            maxLength={100}
            className="my-4 min-h-11 w-full rounded-full border px-4"
          />
          <div className="flex flex-wrap justify-end gap-4">
            <button type="button" onClick={() => search.current?.close()}>
              Đóng
            </button>
            <FuwaButton variant="solid-green" type="submit">
              Tìm kiếm
            </FuwaButton>
          </div>
        </form>
      </dialog>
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
