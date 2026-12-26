'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '../../utils';

export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavColumn {
  title?: string;
  href?: string;
  items: NavSubItem[];
}

export interface NavItem {
  key: string;
  label: string;
  href: string;
  children?: NavSubItem[];
  columns?: NavColumn[];
  footerLink?: NavSubItem;
}

export interface SiteNavbarProps {
  /** Primary nav items (used for single-row left-logo layout, or combined with leftItems/rightItems) */
  items?: NavItem[];
  /** Legacy symmetric left items (supported for backwards compatibility) */
  leftItems?: NavItem[];
  /** Legacy symmetric right items (supported for backwards compatibility) */
  rightItems?: NavItem[];
  /** Header layout variant: 'left-logo' matches Figma 300:439; 'centered-logo' splits left/right */
  layout?: 'left-logo' | 'centered-logo';
  homeHref?: string;
  activeKey?: string;
  cartCount?: number;
  userLabel?: string | null;
  showSearch?: boolean;
  sticky?: boolean;
  onNavigate?: (href: string, key: string) => void;
  onSearchClick?: () => void;
  onAccountClick?: () => void;
  onLogoutClick?: () => void;
  onCartClick?: () => void;
  className?: string;
}

export const DEFAULT_NAV_ITEMS: NavItem[] = [
  {
    key: 'products',
    label: 'Sản phẩm',
    href: '/san-pham',
    columns: [
      {
        title: 'VỆ SINH NHÀ CỬA',
        href: '/san-pham/ve-sinh-nha-cua',
        items: [
          { label: 'Nước lau sàn Fuwa3e', href: '/san-pham/nuoc-lau-san' },
          { label: 'Lau đa năng Fuwa3e', href: '/san-pham/lau-da-nang' },
          {
            label: 'Nước lau bàn thờ Fuwa3e',
            href: '/san-pham/nuoc-lau-ban-tho',
          },
          {
            label: 'Vệ sinh nhà tắm và toilet Fuwa3e',
            href: '/san-pham/ve-sinh-nha-tam-toilet',
          },
        ],
      },
      {
        title: 'VỆ SINH NHÀ BẾP',
        href: '/san-pham/ve-sinh-nha-bep',
        items: [
          { label: 'Nước rửa chén Fuwa3e', href: '/san-pham/nuoc-rua-chen' },
          {
            label: 'Gel rửa chén cho máy Fuwa3e',
            href: '/san-pham/gel-rua-chen-cho-may',
          },
          {
            label: 'Muối rửa chén cho máy Fuwa3e',
            href: '/san-pham/muoi-rua-chen-cho-may',
          },
          {
            label: 'Nước hỗ trợ xả & làm bóng Fuwa3e',
            href: '/san-pham/nuoc-ho-tro-xa-lam-bong',
          },
          {
            label: 'Nước ngâm rửa thực phẩm Fuwa3e',
            href: '/san-pham/nuoc-ngam-rua-thuc-pham',
          },
        ],
      },
      {
        title: 'VỆ SINH HÀNG NGÀY',
        href: '/san-pham/ve-sinh-hang-ngay',
        items: [
          { label: 'Nước rửa tay Fuwa3e', href: '/san-pham/nuoc-rua-tay' },
          {
            label: 'Nước rửa tay Fuwa3e dạng bọt',
            href: '/san-pham/nuoc-rua-tay-dang-bot',
          },
          {
            label: 'Nước giặt đồ lót Fuwa3e',
            href: '/san-pham/nuoc-giat-do-lot',
          },
          {
            label: 'Nước giặt Fuwa3e hương cam',
            href: '/san-pham/nuoc-giat-huong-cam',
          },
          {
            label: 'Nước giặt Fuwa3e hương bạc hà',
            href: '/san-pham/nuoc-giat-huong-bac-ha',
          },
        ],
      },
    ],
    footerLink: {
      label: 'Xem tất cả 14 sản phẩm',
      href: '/san-pham/tat-ca',
    },
  },
  {
    key: 'about',
    label: 'Về FUWA3E',
    href: '/ve-fuwa3e/cau-chuyen',
    columns: [
      {
        title: 'THƯƠNG HIỆU',
        href: '/ve-fuwa3e/cau-chuyen',
        items: [
          { label: 'Câu chuyện thương hiệu', href: '/ve-fuwa3e/cau-chuyen' },
          {
            label: 'Tầm nhìn - Sứ mệnh - Giá trị cốt lõi',
            href: '/ve-fuwa3e/tam-nhin',
          },
          { label: 'Lịch sử phát triển', href: '/ve-fuwa3e/lich-su' },
        ],
      },
      {
        title: 'SỨC MẠNH CỦA ENZYMES',
        href: '/eco-enzyme/khoi-nguon',
        items: [
          {
            label: 'Cách thức hoạt động của enzymes',
            href: '/eco-enzyme/khoi-nguon',
          },
          { label: 'Quy trình lên men', href: '/eco-enzyme/quy-trinh' },
        ],
      },
      {
        title: 'CHỨNG NHẬN VÀ GIẢI THƯỞNG',
        href: '/ve-fuwa3e/chung-nhan',
        items: [
          { label: 'Chứng nhận', href: '/ve-fuwa3e/chung-nhan' },
          { label: 'Giải thưởng', href: '/ve-fuwa3e/giai-thuong' },
        ],
      },
    ],
  },
  {
    key: 'offers',
    label: 'Special Offers',
    href: '/special-offers',
  },
  {
    key: 'articles',
    label: 'Bài viết',
    href: '/bai-viet',
    columns: [
      {
        title: 'Cẩm nang sản phẩm tẩy rửa',
        href: '/bai-viet/cam-nang',
        items: [
          {
            label: 'Sản phẩm tẩy rửa',
            href: '/bai-viet/cam-nang?sub=san-pham-tay-rua',
          },
          {
            label: 'Đánh giá an toàn',
            href: '/bai-viet/cam-nang?sub=danh-gia-an-toan',
          },
        ],
      },
      {
        title: 'Mẹo vệ sinh nhà cửa',
        href: '/bai-viet/meo-vat',
        items: [
          {
            label: 'Mẹo vệ sinh nhà bếp',
            href: '/bai-viet/meo-vat?sub=meo-ve-sinh-nha-bep',
          },
          {
            label: 'Mẹo dọn dẹp nhà cửa',
            href: '/bai-viet/meo-vat?sub=meo-don-dep-nha-cua',
          },
          {
            label: 'Mẹo giặt giũ và chăm sóc quần áo',
            href: '/bai-viet/meo-vat?sub=meo-giat-giu',
          },
        ],
      },
      {
        title: 'TIN TỨC - SỰ KIỆN',
        href: '/bai-viet/tin-tuc',
        items: [
          { label: 'Tin tức - Sự kiện', href: '/bai-viet/tin-tuc' },
          { label: 'Tất cả bài viết', href: '/bai-viet/tat-ca' },
        ],
      },
    ],
  },
  {
    key: 'contact',
    label: 'Liên hệ',
    href: '/lien-he',
    columns: [
      {
        items: [
          { label: 'Hỏi đáp', href: '/chinh-sach/hoi-dap' },
          {
            label: 'Hướng dẫn mua hàng',
            href: '/chinh-sach/huong-dan-mua-hang',
          },
          {
            label: 'Chính sách bán hàng',
            href: '/chinh-sach/chinh-sach-ban-hang',
          },
          {
            label: 'Chính sách giải quyết khiếu nại',
            href: '/chinh-sach/giai-quyet-khieu-nai',
          },
          { label: 'Liên hệ chúng tôi', href: '/lien-he' },
        ],
      },
    ],
  },
];

function hasDropdownMenu(item: NavItem): boolean {
  return Boolean(item.columns?.length || item.children?.length);
}

const HOVER_CLOSE_DELAY_MS = 140;

export function SiteNavbar({
  items,
  leftItems,
  rightItems,
  layout = 'left-logo',
  homeHref = '/',
  activeKey,
  cartCount = 0,
  userLabel,
  showSearch = false,
  sticky = true,
  onNavigate,
  onSearchClick,
  onAccountClick,
  onLogoutClick,
  onCartClick,
  className,
}: SiteNavbarProps) {
  const [openMenuKey, setOpenMenuKey] = useState<string | null>(null);
  const [displayedMenuKey, setDisplayedMenuKey] = useState<string | null>(null);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedKey, setMobileExpandedKey] = useState<string | null>(
    null,
  );

  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const resolvedAllItems: NavItem[] =
    items ??
    (leftItems || rightItems
      ? [...(leftItems ?? []), ...(rightItems ?? [])]
      : DEFAULT_NAV_ITEMS);

  const resolvedLeftItems = leftItems ?? resolvedAllItems.slice(0, 3);
  const resolvedRightItems = rightItems ?? resolvedAllItems.slice(3);

  const isMenuOpen = Boolean(openMenuKey);
  const renderedDropdown = resolvedAllItems.find(
    (item) =>
      item.key === (openMenuKey ?? displayedMenuKey) && hasDropdownMenu(item),
  );

  const cancelScheduledClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (key: string) => {
    cancelScheduledClose();
    setAccountMenuOpen(false);
    setOpenMenuKey(key);
    setDisplayedMenuKey(key);
  };

  const scheduleCloseMenu = () => {
    cancelScheduledClose();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenuKey(null);
      closeTimerRef.current = null;
    }, HOVER_CLOSE_DELAY_MS);
  };

  const closeAllMenus = () => {
    cancelScheduledClose();
    setOpenMenuKey(null);
    setAccountMenuOpen(false);
    setMobileOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        cancelScheduledClose();
        setOpenMenuKey(null);
        setAccountMenuOpen(false);
        setMobileOpen(false);
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setAccountMenuOpen(false);
        setOpenMenuKey(null);
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handlePointerDown);
    return () => {
      cancelScheduledClose();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    key: string,
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href, key);
    }
    closeAllMenus();
  };

  const renderBrandLogo = () => (
    <a
      href={homeHref}
      onClick={(e) => handleLinkClick(e, homeHref, 'home')}
      className="group inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-sm)] px-1.5 py-1 transition-transform duration-200 active:scale-[0.98]"
      aria-label="FUWA3E Trang chủ"
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-brand-yellow)] text-lg font-extrabold text-[var(--color-brand-brown)] transition-transform duration-200 group-hover:scale-105">
        3E
      </span>
      <span className="hidden flex-col leading-none @min-[19rem]/site:flex">
        <span className="text-xl font-extrabold tracking-tight text-[var(--color-brand-green)]">
          FUWA<span className="text-[var(--color-brand-yellow)]">3E</span>
        </span>
        <span className="text-[10px] font-semibold tracking-wider text-[var(--color-brand-brown)] uppercase">
          Eco-Enzyme
        </span>
      </span>
    </a>
  );

  const renderNavLink = (item: NavItem) => {
    const isActive = activeKey === item.key;
    const isHoveredOpen = openMenuKey === item.key;
    const hasMenu = hasDropdownMenu(item);

    return (
      <div
        key={item.key}
        className="relative"
        onMouseEnter={() => {
          if (hasMenu) {
            openMenu(item.key);
          } else {
            cancelScheduledClose();
            setAccountMenuOpen(false);
            setOpenMenuKey(null);
          }
        }}
      >
        <a
          href={item.href}
          onClick={(e) => handleLinkClick(e, item.href, item.key)}
          onFocus={() => {
            if (hasMenu) openMenu(item.key);
            else setOpenMenuKey(null);
          }}
          aria-expanded={hasMenu ? isHoveredOpen : undefined}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3.5 py-2 text-sm font-extrabold whitespace-nowrap transition-all duration-200 ease-[var(--ease-standard)] xl:px-4 xl:text-base',
            isActive
              ? 'bg-[var(--color-brand-yellow)] text-[var(--color-bg-page)] shadow-xs'
              : isHoveredOpen
                ? 'bg-[var(--color-brand-yellow-soft)] text-[var(--color-brand-green)]'
                : 'text-[var(--color-brand-brown)] hover:bg-[var(--color-brand-yellow-soft)]/70 hover:text-[var(--color-brand-green)]',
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
                'transition-transform duration-200 ease-[var(--ease-standard)]',
                isHoveredOpen && 'rotate-180',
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

  const renderUtilityIcons = () => (
    <div className="flex items-center gap-1.5 pl-1">
      {showSearch && (
        <button
          type="button"
          onClick={onSearchClick}
          aria-label="Tìm kiếm"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--color-brand-brown)] transition-all duration-200 hover:bg-[var(--color-brand-yellow-soft)] hover:text-[var(--color-brand-green)] active:scale-95"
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
      )}

      {/* Account icon / logged-in menu */}
      <div className="relative">
        <button
          type="button"
          onClick={() => {
            if (userLabel && onLogoutClick) {
              cancelScheduledClose();
              setOpenMenuKey(null);
              setMobileOpen(false);
              setAccountMenuOpen((prev) => !prev);
              return;
            }
            onAccountClick?.();
          }}
          aria-label={userLabel ? `Tài khoản: ${userLabel}` : 'Tài khoản'}
          aria-expanded={
            userLabel && onLogoutClick ? accountMenuOpen : undefined
          }
          className={cn(
            'inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 text-[var(--color-brand-brown)] transition-all duration-200 hover:bg-[var(--color-brand-yellow-soft)] hover:text-[var(--color-brand-green)] active:scale-95',
            !userLabel && 'w-10 px-0',
            accountMenuOpen &&
              'bg-[var(--color-brand-yellow-soft)] text-[var(--color-brand-green)]',
          )}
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
          {userLabel && (
            <span className="hidden max-w-[110px] truncate text-xs font-bold sm:inline">
              {userLabel}
            </span>
          )}
        </button>

        {userLabel && (
          <div
            role="menu"
            aria-hidden={!accountMenuOpen}
            className={cn(
              'absolute top-12 right-0 z-50 max-h-[calc(100dvh-8rem)] w-48 max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain origin-top-right rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-1.5 transition-all duration-200 ease-[var(--ease-standard)]',
              accountMenuOpen
                ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
                : 'pointer-events-none -translate-y-1.5 scale-95 opacity-0',
            )}
            style={{ boxShadow: 'var(--shadow-popover)' }}
          >
            <button
              type="button"
              role="menuitem"
              tabIndex={accountMenuOpen ? 0 : -1}
              onClick={() => {
                setAccountMenuOpen(false);
                onAccountClick?.();
              }}
              className="block w-full cursor-pointer rounded-[var(--radius-sm)] px-3 py-2 text-left text-sm font-semibold text-[var(--color-brand-brown)] transition-colors hover:bg-[var(--color-brand-green-tint)] hover:text-[var(--color-brand-green)]"
            >
              Thông tin tài khoản
            </button>
            {onLogoutClick && (
              <button
                type="button"
                role="menuitem"
                tabIndex={accountMenuOpen ? 0 : -1}
                onClick={() => {
                  setAccountMenuOpen(false);
                  onLogoutClick();
                }}
                className="block w-full cursor-pointer rounded-[var(--radius-sm)] px-3 py-2 text-left text-sm font-semibold text-[var(--color-sale)] transition-colors hover:bg-red-50"
              >
                Đăng xuất
              </button>
            )}
          </div>
        )}
      </div>

      {/* Cart icon */}
      <button
        type="button"
        onClick={onCartClick}
        aria-label={`Giỏ hàng (${cartCount} sản phẩm)`}
        className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--color-brand-brown)] transition-all duration-200 hover:bg-[var(--color-brand-yellow-soft)] hover:text-[var(--color-brand-green)] active:scale-95"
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
          <span className="absolute top-0.5 right-0.5 inline-flex min-w-[18px] items-center justify-center rounded-full bg-[var(--color-brand-green)] px-1 text-[11px] font-bold text-white tabular-nums transition-transform duration-200">
            {cartCount > 99 ? '99+' : cartCount}
          </span>
        )}
      </button>
    </div>
  );

  return (
    <header
      ref={headerRef}
      className={cn(
        '@container/site relative z-30 w-full bg-[var(--color-bg-page)]/95 backdrop-blur-md transition-shadow duration-200',
        sticky && 'sticky top-0',
        className,
      )}
      style={{
        boxShadow: 'var(--shadow-nav)',
        fontFamily: 'var(--font-nav)',
      }}
      onMouseLeave={scheduleCloseMenu}
    >
      <div className="mx-auto flex h-[76px] max-w-[var(--container-max)] items-center justify-between gap-1 px-2 @min-[22rem]/site:gap-4 @min-[22rem]/site:px-4 sm:px-8">
        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => {
            setAccountMenuOpen(false);
            setMobileOpen((prev) => !prev);
          }}
          aria-label={
            mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'
          }
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-brand-brown)] transition-colors duration-200 hover:bg-[var(--color-brand-yellow-soft)] active:scale-95 @min-[70rem]/site:hidden"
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

        {layout === 'left-logo' ? (
          <>
            {renderBrandLogo()}

            <nav
              aria-label="Điều hướng chính"
              className="hidden items-center gap-1 @min-[70rem]/site:flex xl:gap-1.5"
            >
              {resolvedAllItems.map(renderNavLink)}
            </nav>

            {renderUtilityIcons()}
          </>
        ) : (
          <>
            <nav
              aria-label="Điều hướng chính trái"
              className="hidden flex-1 items-center gap-2 @min-[70rem]/site:flex"
            >
              {resolvedLeftItems.map(renderNavLink)}
            </nav>

            {renderBrandLogo()}

            <div className="flex flex-1 items-center justify-end gap-2">
              <nav
                aria-label="Điều hướng chính phải"
                className="hidden items-center gap-2 @min-[70rem]/site:flex"
              >
                {resolvedRightItems.map(renderNavLink)}
              </nav>

              {renderUtilityIcons()}
            </div>
          </>
        )}
      </div>

      {/* Subtle backdrop scrim on desktop when sticky Mega-Menu is open */}
      {sticky && (
        <div
          aria-hidden="true"
          onMouseEnter={scheduleCloseMenu}
          onClick={closeAllMenus}
          className={cn(
            'absolute top-full right-0 left-0 z-30 hidden h-dvh bg-black/15 backdrop-blur-[1px] transition-opacity duration-200 ease-[var(--ease-standard)] @min-[70rem]/site:block',
            isMenuOpen
              ? 'pointer-events-auto opacity-100'
              : 'pointer-events-none opacity-0',
          )}
        />
      )}

      {/* Floating Desktop Mega-Menu Dropdown (absolute = zero layout shift) */}
      <div
        onMouseEnter={cancelScheduledClose}
        onMouseLeave={scheduleCloseMenu}
        aria-hidden={!isMenuOpen}
        className={cn(
          'absolute top-full right-0 left-0 z-40 hidden max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain origin-top border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] transition-[opacity,transform] duration-200 ease-[var(--ease-standard)] @min-[70rem]/site:block',
          isMenuOpen && renderedDropdown
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0',
        )}
        style={{ boxShadow: 'var(--shadow-popover)' }}
      >
        {renderedDropdown && (
          <div className="mx-auto max-w-[var(--container-max)] px-8 py-6">
            {renderedDropdown.columns?.length ? (
              <div
                className={cn(
                  'grid gap-8',
                  renderedDropdown.columns.length === 1 &&
                    'max-w-sm grid-cols-1',
                  renderedDropdown.columns.length === 2 && 'grid-cols-2',
                  renderedDropdown.columns.length >= 3 && 'grid-cols-3',
                )}
              >
                {renderedDropdown.columns.map((col, idx) => (
                  <div key={col.title ?? `col-${idx}`} className="space-y-3">
                    {col.title &&
                      (col.href ? (
                        <a
                          href={col.href}
                          tabIndex={isMenuOpen ? 0 : -1}
                          onClick={(e) =>
                            handleLinkClick(e, col.href!, renderedDropdown.key)
                          }
                          className="inline-block border-b-2 border-[var(--color-brand-yellow)] pb-1 text-xs font-extrabold tracking-wider text-[var(--color-brand-brown)] uppercase transition-colors duration-150 hover:text-[var(--color-brand-green)]"
                        >
                          {col.title}
                        </a>
                      ) : (
                        <p className="inline-block border-b-2 border-[var(--color-brand-yellow)] pb-1 text-xs font-extrabold tracking-wider text-[var(--color-brand-brown)] uppercase">
                          {col.title}
                        </p>
                      ))}

                    <ul className="space-y-1">
                      {col.items.map((sub) => (
                        <li key={`${sub.href}-${sub.label}`}>
                          <a
                            href={sub.href}
                            tabIndex={isMenuOpen ? 0 : -1}
                            onClick={(e) =>
                              handleLinkClick(e, sub.href, renderedDropdown.key)
                            }
                            className="block rounded-[var(--radius-sm)] px-2.5 py-1.5 text-sm font-medium text-[var(--color-text-strong)] transition-all duration-150 hover:translate-x-1 hover:bg-[var(--color-brand-green-tint)] hover:text-[var(--color-brand-green)]"
                          >
                            {sub.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                {renderedDropdown.children?.map((sub) => (
                  <a
                    key={sub.href}
                    href={sub.href}
                    tabIndex={isMenuOpen ? 0 : -1}
                    onClick={(e) =>
                      handleLinkClick(e, sub.href, renderedDropdown.key)
                    }
                    className="group rounded-[var(--radius-md)] border border-transparent p-3.5 transition-all duration-150 hover:border-[var(--color-border-subtle)] hover:bg-[var(--color-brand-green-tint)]"
                  >
                    <p className="text-sm font-bold text-[var(--color-brand-brown)] transition-colors group-hover:text-[var(--color-brand-green)]">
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
            )}

            {renderedDropdown.footerLink && (
              <div className="mt-5 flex justify-end border-t border-[var(--color-border-subtle)] pt-3.5">
                <a
                  href={renderedDropdown.footerLink.href}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={(e) =>
                    handleLinkClick(
                      e,
                      renderedDropdown.footerLink!.href,
                      renderedDropdown.key,
                    )
                  }
                  className="group inline-flex items-center gap-1.5 text-sm font-bold text-[var(--color-brand-green)] transition-colors hover:text-[var(--color-brand-green-hover)]"
                >
                  <span>{renderedDropdown.footerLink.label}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Floating Mobile Drawer with smooth CSS Grid animation */}
      <div
        aria-hidden={!mobileOpen}
        className={cn(
          'absolute top-full right-0 left-0 z-40 grid border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] transition-[grid-template-rows,opacity] duration-250 ease-[var(--ease-standard)] @min-[70rem]/site:hidden',
          mobileOpen
            ? 'pointer-events-auto grid-rows-[1fr] opacity-100'
            : 'pointer-events-none grid-rows-[0fr] opacity-0',
        )}
        style={{ boxShadow: mobileOpen ? 'var(--shadow-popover)' : undefined }}
      >
        <div className="overflow-hidden">
          <div className="max-h-[calc(100dvh-118px)] space-y-2 overflow-y-auto overscroll-contain px-4 py-4">
            {resolvedAllItems.map((item) => {
              const hasMenu = hasDropdownMenu(item);
              const isExpanded = mobileExpandedKey === item.key;

              return (
                <div
                  key={item.key}
                  className="rounded-[var(--radius-sm)] border border-transparent"
                >
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={item.href}
                      tabIndex={mobileOpen ? 0 : -1}
                      onClick={(e) => handleLinkClick(e, item.href, item.key)}
                      className={cn(
                        'block flex-1 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-extrabold transition-colors duration-150',
                        activeKey === item.key
                          ? 'bg-[var(--color-brand-yellow)] text-white'
                          : 'text-[var(--color-brand-brown)] hover:bg-[var(--color-brand-yellow-soft)]',
                      )}
                    >
                      {item.label}
                    </a>
                    {hasMenu && (
                      <button
                        type="button"
                        tabIndex={mobileOpen ? 0 : -1}
                        onClick={() =>
                          setMobileExpandedKey((prev) =>
                            prev === item.key ? null : item.key,
                          )
                        }
                        aria-label={`Mở danh mục con ${item.label}`}
                        aria-expanded={isExpanded}
                        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-brand-brown)] transition-colors hover:bg-[var(--color-brand-yellow-soft)]"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          className={cn(
                            'transition-transform duration-200 ease-[var(--ease-standard)]',
                            isExpanded && 'rotate-180',
                          )}
                          aria-hidden="true"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                    )}
                  </div>

                  {hasMenu && (
                    <div
                      className={cn(
                        'grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-standard)]',
                        isExpanded
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0',
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="mt-1.5 space-y-3 border-l-2 border-[var(--color-brand-yellow)] pb-2 pl-4">
                          {item.columns?.length
                            ? item.columns.map((col, idx) => (
                                <div
                                  key={col.title ?? `m-col-${idx}`}
                                  className="space-y-1"
                                >
                                  {col.title && (
                                    <p className="pt-1 text-[11px] font-extrabold tracking-wider text-[var(--color-brand-green)] uppercase">
                                      {col.title}
                                    </p>
                                  )}
                                  {col.items.map((sub) => (
                                    <a
                                      key={`${sub.href}-${sub.label}`}
                                      href={sub.href}
                                      tabIndex={
                                        mobileOpen && isExpanded ? 0 : -1
                                      }
                                      onClick={(e) =>
                                        handleLinkClick(e, sub.href, item.key)
                                      }
                                      className="block rounded px-2 py-1 text-xs font-medium text-[var(--color-text-body)] transition-colors hover:bg-[var(--color-brand-green-tint)] hover:text-[var(--color-brand-green)]"
                                    >
                                      {sub.label}
                                    </a>
                                  ))}
                                </div>
                              ))
                            : item.children?.map((sub) => (
                                <a
                                  key={sub.href}
                                  href={sub.href}
                                  tabIndex={mobileOpen && isExpanded ? 0 : -1}
                                  onClick={(e) =>
                                    handleLinkClick(e, sub.href, item.key)
                                  }
                                  className="block rounded px-2 py-1 text-xs font-medium text-[var(--color-text-body)] transition-colors hover:text-[var(--color-brand-green)]"
                                >
                                  {sub.label}
                                </a>
                              ))}

                          {item.footerLink && (
                            <a
                              href={item.footerLink.href}
                              tabIndex={mobileOpen && isExpanded ? 0 : -1}
                              onClick={(e) =>
                                handleLinkClick(
                                  e,
                                  item.footerLink!.href,
                                  item.key,
                                )
                              }
                              className="block px-2 pt-1 text-xs font-bold text-[var(--color-brand-green)]"
                            >
                              {item.footerLink.label} &rarr;
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Mobile Account Quick Action */}
            <div className="border-t border-[var(--color-border-subtle)] pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2 px-3">
                <button
                  type="button"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => {
                    closeAllMenus();
                    onAccountClick?.();
                  }}
                  className="cursor-pointer text-sm font-bold text-[var(--color-brand-brown)] transition-colors hover:text-[var(--color-brand-green)]"
                >
                  {userLabel
                    ? `Tài khoản: ${userLabel}`
                    : 'Đăng nhập / Đăng ký'}
                </button>
                {userLabel && onLogoutClick && (
                  <button
                    type="button"
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => {
                      closeAllMenus();
                      onLogoutClick();
                    }}
                    className="cursor-pointer text-xs font-bold text-[var(--color-sale)]"
                  >
                    Đăng xuất
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
