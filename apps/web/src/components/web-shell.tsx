'use client';

import type { ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  AnnouncementBar,
  DEFAULT_NAV_ITEMS,
  SiteFooter,
  SiteNavbar,
} from '@taxonomy/ui';
import { withReturn } from '@/features/account/navigation';
import { useAuth } from '@/features/auth/auth-context';
import { useCart } from '@/features/cart/cart-context';
import { resolveActiveNavKey, ROUTES } from '@/lib/routes';

export const ANNOUNCEMENT_MESSAGES = [
  'Miễn phí vận chuyển với đơn hàng 1,500,000đ',
  'Đăng kí tài khoản để nhận ngay voucher 5% cho đơn hàng đầu tiên',
  'Cảnh giác lừa đảo, chỉ thanh toán khi trực tiếp nhận hàng',
];

export function WebShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { totalCount } = useCart();

  const activeKey = resolveActiveNavKey(pathname);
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

      <AnnouncementBar messages={ANNOUNCEMENT_MESSAGES} />

      <SiteNavbar
        items={DEFAULT_NAV_ITEMS}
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

      <SiteFooter onNavigate={handleNavigate} />
    </div>
  );
}
