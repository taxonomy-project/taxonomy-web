'use client';

import { useState } from 'react';
import { cn } from '../../utils';

export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  key: string;
  label: string;
  href: string;
  children?: NavSubItem[];
}

export interface SiteNavbarProps {
  leftItems?: NavItem[];
  rightItems?: NavItem[];
  homeHref?: string;
  activeKey?: string;
  cartCount?: number;
  sticky?: boolean;
  onNavigate?: (href: string, key: string) => void;
  onSearchClick?: () => void;
  onAccountClick?: () => void;
  onCartClick?: () => void;
  className?: string;
}

const DEFAULT_LEFT_ITEMS: NavItem[] = [
  {
    key: 'products',
    label: 'Sản phẩm',
    href: '/san-pham',
    children: [
      {
        label: 'Tất cả sản phẩm',
        href: '/san-pham/tat-ca',
        description: 'Toàn bộ 14 chế phẩm tẩy rửa sinh học Eco-Enzyme',
      },
      {
        label: 'Vệ sinh nhà cửa',
        href: '/san-pham/ve-sinh-nha-cua',
        description: 'Lau sàn, lau đa năng, nhà tắm & bàn thờ',
      },
      {
        label: 'Vệ sinh nhà bếp',
        href: '/san-pham/ve-sinh-nha-bep',
        description: 'Rửa chén thủ công, máy rửa chén, ngâm rửa thực phẩm',
      },
      {
        label: 'Vệ sinh hàng ngày',
        href: '/san-pham/ve-sinh-hang-ngay',
        description: 'Nước giặt sinh học, nước rửa tay tự nhiên',
      },
    ],
  },
  {
    key: 'offers',
    label: 'Special Offers',
    href: '/special-offers',
  },
  {
    key: 'about',
    label: 'Về FUWA3E',
    href: '/ve-fuwa3e/cau-chuyen',
    children: [
      {
        label: 'Câu chuyện thương hiệu',
        href: '/ve-fuwa3e/cau-chuyen',
        description: 'Hành trình tái sinh vỏ dứa thành Eco-Enzyme',
      },
      {
        label: 'Tầm nhìn - Sứ mệnh',
        href: '/ve-fuwa3e/tam-nhin',
        description: 'Chiến binh trái cây vì hệ sinh thái xanh',
      },
      {
        label: 'Chứng nhận & Giải thưởng',
        href: '/ve-fuwa3e/chung-nhan',
        description: 'ISO 9001, HACCP, The Vegan Society, OCOP',
      },
      {
        label: 'Quy trình Eco-Enzyme',
        href: '/eco-enzyme/quy-trinh',
        description: '90 ngày lên men tự nhiên',
      },
    ],
  },
];

const DEFAULT_RIGHT_ITEMS: NavItem[] = [
  {
    key: 'articles',
    label: 'Bài viết',
    href: '/bai-viet',
    children: [
      { label: 'Tất cả bài viết', href: '/bai-viet/tat-ca' },
      { label: 'Cẩm nang sản phẩm tẩy rửa', href: '/bai-viet/cam-nang' },
      { label: 'Mẹo vặt vệ sinh', href: '/bai-viet/meo-vat' },
      { label: 'Tin tức & Sự kiện', href: '/bai-viet/tin-tuc' },
    ],
  },
  {
    key: 'contact',
    label: 'Liên hệ',
    href: '/lien-he',
    children: [
      { label: 'Liên hệ với chúng tôi', href: '/lien-he' },
      { label: 'Hỏi đáp (FAQ)', href: '/chinh-sach/hoi-dap' },
      { label: 'Hướng dẫn mua hàng', href: '/chinh-sach/huong-dan-mua-hang' },
      { label: 'Chính sách mua hàng', href: '/chinh-sach/chinh-sach-mua-hang' },
    ],
  },
];

export function SiteNavbar({
  leftItems = DEFAULT_LEFT_ITEMS,
  rightItems = DEFAULT_RIGHT_ITEMS,
  homeHref = '/',
  activeKey,
  cartCount = 0,
  sticky = true,
  onNavigate,
  onSearchClick,
  onAccountClick,
  onCartClick,
  className,
}: SiteNavbarProps) {
  const [openMenuKey, setOpenMenuKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const allItems = [...leftItems, ...rightItems];
  const activeDropdown = allItems.find(
    (item) => item.key === openMenuKey && item.children?.length,
  );

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    key: string,
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href, key);
      setOpenMenuKey(null);
      setMobileOpen(false);
    }
  };

  const renderNavLink = (item: NavItem) => {
    const isActive = activeKey === item.key;
    const hasMenu = Boolean(item.children?.length);

    return (
      <div
        key={item.key}
        className="relative"
        onMouseEnter={() => hasMenu && setOpenMenuKey(item.key)}
      >
        <a
          href={item.href}
          onClick={(e) => {
            if (hasMenu && !onNavigate) {
              e.preventDefault();
              setOpenMenuKey((prev) => (prev === item.key ? null : item.key));
              return;
            }
            handleLinkClick(e, item.href, item.key);
          }}
          className={cn(
            'inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-3.5 py-2 text-base font-extrabold whitespace-nowrap transition duration-200',
            isActive
              ? 'bg-[var(--color-brand-yellow)] text-[var(--color-bg-page)]'
              : 'text-[var(--color-brand-brown)] hover:text-[var(--color-brand-green)]',
          )}
        >
          <span>{item.label}</span>
          {hasMenu && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className={cn(
                'transition-transform duration-200',
                openMenuKey === item.key && 'rotate-180',
              )}
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          )}
        </a>
      </div>
    );
  };

  return (
    <header
      className={cn(
        'relative z-30 w-full bg-[var(--color-bg-page)]',
        sticky && 'sticky top-0',
        className,
      )}
      style={{
        boxShadow: 'var(--shadow-nav)',
        fontFamily: 'var(--font-nav)',
      }}
      onMouseLeave={() => setOpenMenuKey(null)}
    >
      <div className="mx-auto flex h-[76px] max-w-[var(--container-max)] items-center justify-between gap-4 px-4 sm:px-8">
        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Mở menu điều hướng"
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-brand-brown)] hover:bg-[var(--color-brand-yellow-soft)] lg:hidden"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        {/* Left Nav */}
        <nav
          aria-label="Điều hướng chính trái"
          className="hidden flex-1 items-center gap-2 lg:flex"
        >
          {leftItems.map(renderNavLink)}
        </nav>

        {/* Center Brand Logo */}
        <a
          href={homeHref}
          onClick={(e) => handleLinkClick(e, homeHref, 'home')}
          className="inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-sm)] px-2 py-1"
          aria-label="FUWA3E Trang chủ"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-brand-yellow)] text-lg font-extrabold text-[var(--color-brand-brown)]">
            3E
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-xl font-extrabold tracking-tight text-[var(--color-brand-green)]">
              FUWA<span className="text-[var(--color-brand-yellow)]">3E</span>
            </span>
            <span className="text-[10px] font-semibold tracking-wider text-[var(--color-brand-brown)] uppercase">
              Eco-Enzyme
            </span>
          </span>
        </a>

        {/* Right Nav + Utility Icons */}
        <div className="flex flex-1 items-center justify-end gap-2">
          <nav
            aria-label="Điều hướng chính phải"
            className="hidden items-center gap-2 lg:flex"
          >
            {rightItems.map(renderNavLink)}
          </nav>

          <div className="flex items-center gap-1.5 pl-1">
            <button
              type="button"
              onClick={onSearchClick}
              aria-label="Tìm kiếm"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-brand-brown)] transition hover:bg-[var(--color-brand-yellow-soft)] hover:text-[var(--color-brand-green)]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            <button
              type="button"
              onClick={onAccountClick}
              aria-label="Tài khoản"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-[var(--color-brand-brown)] transition hover:bg-[var(--color-brand-yellow-soft)] hover:text-[var(--color-brand-green)] sm:inline-flex"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M20 21a8 8 0 0 0-16 0" />
              </svg>
            </button>

            <button
              type="button"
              onClick={onCartClick}
              aria-label={`Giỏ hàng (${cartCount} sản phẩm)`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-brand-brown)] transition hover:bg-[var(--color-brand-yellow-soft)] hover:text-[var(--color-brand-green)]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 inline-flex min-w-[18px] items-center justify-center rounded-full bg-[var(--color-brand-green)] px-1 text-[11px] font-bold text-white">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mega-menu dropdown */}
      {activeDropdown && activeDropdown.children && (
        <div
          className="hidden border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] lg:block"
          style={{ boxShadow: 'var(--shadow-popover)' }}
        >
          <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-2 gap-4 px-8 py-6 xl:grid-cols-4">
            {activeDropdown.children.map((sub) => (
              <a
                key={sub.href}
                href={sub.href}
                onClick={(e) =>
                  handleLinkClick(e, sub.href, activeDropdown.key)
                }
                className="group rounded-[var(--radius-md)] border border-transparent p-3.5 transition hover:border-[var(--color-border-subtle)] hover:bg-[var(--color-brand-green-tint)]"
              >
                <p className="text-sm font-bold text-[var(--color-brand-brown)] group-hover:text-[var(--color-brand-green)]">
                  {sub.label}
                </p>
                {sub.description && (
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-body)]">
                    {sub.description}
                  </p>
                )}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-4 py-4 lg:hidden">
          <div className="space-y-3">
            {allItems.map((item) => (
              <div key={item.key} className="space-y-1.5">
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href, item.key)}
                  className={cn(
                    'block rounded-[var(--radius-sm)] px-3 py-2 text-sm font-extrabold',
                    activeKey === item.key
                      ? 'bg-[var(--color-brand-yellow)] text-white'
                      : 'text-[var(--color-brand-brown)] hover:bg-[var(--color-brand-yellow-soft)]',
                  )}
                >
                  {item.label}
                </a>
                {item.children && (
                  <div className="grid gap-1 pl-4">
                    {item.children.map((sub) => (
                      <a
                        key={sub.href}
                        href={sub.href}
                        onClick={(e) => handleLinkClick(e, sub.href, item.key)}
                        className="rounded px-2 py-1 text-xs font-medium text-[var(--color-text-body)] hover:text-[var(--color-brand-green)]"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
