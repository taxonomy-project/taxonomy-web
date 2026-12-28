'use client';

import { useEffect, useRef, useState } from 'react';
import { cn, formatVnd } from '../../utils';

export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
  heading?: boolean;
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
  highlights?: (NavSubItem & { imageUrl: string; price?: number })[];
}

export interface SiteNavbarProps {
  /** Primary nav items (used for single-row left-logo layout, or combined with leftItems/rightItems) */
  items?: NavItem[];
  /** Legacy symmetric left items (supported for backwards compatibility) */
  leftItems?: NavItem[];
  /** Legacy symmetric right items (supported for backwards compatibility) */
  rightItems?: NavItem[];
  /** Header layout variant: centered logo in FRONT-END WEBSITE, left logo for custom menus */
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
          { label: 'Nước lau sàn FUWA3E', href: '/san-pham/nuoc-lau-san' },
          { label: 'Lau đa năng FUWA3E', href: '/san-pham/lau-da-nang' },
          {
            label: 'Nước lau bàn thờ FUWA3E',
            href: '/san-pham/nuoc-lau-ban-tho',
          },
          {
            label: 'Vệ sinh nhà tắm và toilet FUWA3E',
            href: '/san-pham/ve-sinh-nha-tam-toilet',
          },
        ],
      },
      {
        title: 'VỆ SINH NHÀ BẾP',
        href: '/san-pham/ve-sinh-nha-bep',
        items: [
          { label: 'Nước rửa chén FUWA3E', href: '/san-pham/nuoc-rua-chen' },
          {
            label: 'Gel rửa chén cho máy FUWA3E',
            href: '/san-pham/gel-rua-chen-cho-may',
          },
          {
            label: 'Muối rửa chén cho máy FUWA3E',
            href: '/san-pham/muoi-rua-chen-cho-may',
          },
          {
            label: 'Nước hỗ trợ xả & làm bóng FUWA3E',
            href: '/san-pham/nuoc-ho-tro-xa-lam-bong',
          },
          {
            label: 'Nước ngâm rửa thực phẩm FUWA3E',
            href: '/san-pham/nuoc-ngam-rua-thuc-pham',
          },
        ],
      },
      {
        title: 'VỆ SINH HÀNG NGÀY',
        href: '/san-pham/ve-sinh-hang-ngay',
        items: [
          { label: 'Nước rửa tay FUWA3E', href: '/san-pham/nuoc-rua-tay' },
          {
            label: 'Nước rửa tay FUWA3E dạng bọt',
            href: '/san-pham/nuoc-rua-tay-dang-bot',
          },
          {
            label: 'Nước giặt đồ lót FUWA3E',
            href: '/san-pham/nuoc-giat-do-lot',
          },
          {
            label: 'Nước giặt FUWA3E hương cam',
            href: '/san-pham/nuoc-giat-huong-cam',
          },
          {
            label: 'Nước giặt FUWA3E hương bạc hà',
            href: '/san-pham/nuoc-giat-huong-bac-ha',
          },
        ],
      },
    ],
    footerLink: {
      label: 'Tất cả sản phẩm',
      href: '/san-pham/tat-ca',
    },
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
          {
            label: 'CAM KẾT PHÁT TRIỂN BỀN VỮNG',
            href: '/ve-fuwa3e/trach-nhiem',
            heading: true,
          },
        ],
      },
      {
        title: 'CHỨNG NHẬN & GIẢI THƯỞNG',
        href: '/ve-fuwa3e/chung-nhan',
        items: [
          { label: 'Chứng nhận', href: '/ve-fuwa3e/chung-nhan' },
          { label: 'Giải thưởng', href: '/ve-fuwa3e/giai-thuong' },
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
          {
            label: 'Phân hủy sinh học',
            href: '/eco-enzyme/phan-huy',
          },
        ],
      },
    ],
  },
  {
    key: 'articles',
    label: 'Bài viết',
    href: '/bai-viet',
    columns: [
      {
        title: 'TẤT CẢ BÀI VIẾT',
        href: '/bai-viet/tat-ca',
        items: [
          {
            label: 'TIN TỨC - SỰ KIỆN',
            href: '/bai-viet/tin-tuc',
            heading: true,
          },
        ],
      },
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
    ],
  },
  {
    key: 'contact',
    label: 'Liên hệ',
    href: '/lien-he',
    columns: [
      {
        items: [
          { label: 'Liên hệ chúng tôi', href: '/lien-he' },
          { label: 'Hỏi đáp', href: '/chinh-sach/hoi-dap' },
          {
            label: 'Hướng dẫn mua hàng',
            href: '/chinh-sach/huong-dan-mua-hang',
          },
          {
            label: 'Chính sách mua hàng',
            href: '/chinh-sach/chinh-sach-ban-hang',
          },
          {
            label: 'Chính sách giải quyết khiếu nại',
            href: '/chinh-sach/giai-quyet-khieu-nai',
          },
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
  layout = 'centered-logo',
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
      <span
        aria-hidden="true"
        className="aspect-[178/53] w-[clamp(5rem,calc(100cqw-14rem),10rem)] bg-contain bg-center bg-no-repeat @min-[70rem]/site:w-[clamp(10rem,11.7cqw,14rem)]"
        style={{ backgroundImage: 'url(/logo.png)' }}
      />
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
            'inline-flex items-center px-2.5 py-2 text-[clamp(0.875rem,1.16cqw,1.375rem)] font-extrabold whitespace-nowrap transition-colors',
            item.href === '/special-offers'
              ? isActive
                ? 'bg-white text-[var(--color-brand-yellow)] ring-2 ring-[var(--color-brand-yellow)]'
                : 'bg-[var(--color-brand-yellow)] text-white hover:bg-white hover:text-[var(--color-brand-yellow)] hover:ring-2 hover:ring-[var(--color-brand-yellow)]'
              : isActive
                ? 'text-[var(--color-brand-green)] underline decoration-[var(--color-brand-green)] decoration-2 underline-offset-8'
                : isHoveredOpen
                  ? 'bg-[var(--color-brand-yellow-soft)] text-[var(--color-brand-green)]'
                  : 'text-[var(--color-brand-brown)] hover:bg-[var(--color-brand-yellow-soft)]/70 hover:text-[var(--color-brand-green)]',
          )}
        >
          <span>{item.label}</span>
        </a>
      </div>
    );
  };

  const renderUtilityIcons = () => (
    <div className="flex items-center @min-[70rem]/site:gap-2 @min-[70rem]/site:[&_svg]:size-[clamp(1.5rem,2cqw,2.5rem)]">
      {showSearch && (
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            setAccountMenuOpen(false);
            setOpenMenuKey(null);
            onSearchClick?.();
          }}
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
            'inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 @min-[70rem]/site:px-1 text-[var(--color-brand-brown)] transition-all duration-200 hover:bg-[var(--color-brand-yellow-soft)] hover:text-[var(--color-brand-green)] active:scale-95',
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
            <circle fill="currentColor" cx="12" cy="7" r="4" />
            <path fill="currentColor" d="M20 21a8 8 0 0 0-16 0Z" />
          </svg>
          {userLabel && (
            <span className="hidden max-w-24 truncate text-xs font-bold @min-[38rem]/site:inline">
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
                className="block w-full cursor-pointer rounded-[var(--radius-sm)] px-3 py-2 text-left text-sm font-semibold text-[var(--color-sale)] transition-colors hover:bg-[var(--color-brand-yellow-soft)]"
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
          <path fill="currentColor" d="M4 8h16l1 13H3Z" />
          <path d="M8 9V6a4 4 0 0 1 8 0v3" />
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
        '@container/site relative z-30 w-full bg-[var(--color-bg-page)] transition-shadow duration-200',
        sticky && 'sticky top-0',
        className,
      )}
      style={{
        boxShadow: 'var(--shadow-nav)',
        fontFamily: 'var(--font-nav)',
      }}
      onMouseLeave={scheduleCloseMenu}
    >
      <div className="mx-auto flex h-[76px] max-w-[1920px] items-center justify-between gap-1 px-2 @min-[70rem]/site:h-[var(--header-navbar-h)] @min-[70rem]/site:px-[4.5%] @min-[28rem]/site:px-4">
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
              className="hidden min-w-0 flex-1 items-center gap-[clamp(1rem,3.15cqw,4rem)] @min-[70rem]/site:flex"
            >
              {resolvedLeftItems.map(renderNavLink)}
            </nav>

            {renderBrandLogo()}

            <div className="flex items-center justify-end @min-[70rem]/site:min-w-0 @min-[70rem]/site:flex-1 @min-[70rem]/site:gap-[4%]">
              <nav
                aria-label="Điều hướng chính phải"
                className="hidden flex-1 items-center justify-evenly @min-[70rem]/site:flex"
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
            'absolute top-full right-0 left-0 z-30 hidden h-dvh bg-[var(--color-brand-brown)]/15 backdrop-blur-[1px] transition-opacity duration-200 ease-[var(--ease-standard)] @min-[70rem]/site:block',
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
          'absolute top-full right-0 left-0 z-40 hidden max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain origin-top border-t-2 border-[var(--color-brand-yellow)] bg-[var(--color-bg-surface)] transition-[opacity,transform] duration-200 ease-[var(--ease-standard)] @min-[70rem]/site:block',
          renderedDropdown?.key === 'contact' &&
            'left-auto! right-[13%]! w-[18rem] text-center',
          isMenuOpen && renderedDropdown
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0',
        )}
        style={{ boxShadow: 'var(--shadow-popover)' }}
      >
        {renderedDropdown && (
          <div
            className={cn(
              'mx-auto max-w-[1920px] py-6',
              renderedDropdown.key === 'contact' ? 'px-3' : 'px-[6%]',
            )}
          >
            {renderedDropdown.columns?.length ? (
              <div
                className={cn(
                  'grid gap-6',
                  renderedDropdown.columns.length === 1 &&
                    'max-w-sm grid-cols-1',
                  renderedDropdown.columns.length === 2 && 'grid-cols-2',
                  renderedDropdown.columns.length >= 3 && 'grid-cols-3',
                  !!renderedDropdown.highlights?.length &&
                    (renderedDropdown.columns.length === 3
                      ? 'grid-cols-[repeat(3,minmax(0,1fr))_17%]!'
                      : 'grid-cols-4!'),
                )}
              >
                {renderedDropdown.columns.map((col, idx) => (
                  <div key={col.title ?? `col-${idx}`} className="space-y-3">
                    {idx === 0 &&
                      renderedDropdown.key === 'products' &&
                      renderedDropdown.footerLink && (
                        <a
                          href={renderedDropdown.footerLink.href}
                          tabIndex={isMenuOpen ? 0 : -1}
                          className="block text-[clamp(0.95rem,1.2cqw,1.5rem)] font-bold uppercase text-[var(--color-brand-green)] hover:underline"
                        >
                          {renderedDropdown.footerLink.label}
                        </a>
                      )}
                    {col.title &&
                      (col.href ? (
                        <a
                          href={col.href}
                          tabIndex={isMenuOpen ? 0 : -1}
                          onClick={(e) =>
                            handleLinkClick(e, col.href!, renderedDropdown.key)
                          }
                          className="inline-block pb-1 text-[clamp(0.95rem,1.2cqw,1.5rem)] font-bold text-[var(--color-brand-brown)] uppercase transition-colors duration-150 hover:text-[var(--color-brand-green)]"
                        >
                          {col.title}
                        </a>
                      ) : (
                        <p className="inline-block pb-1 text-[clamp(0.95rem,1.2cqw,1.5rem)] font-bold text-[var(--color-brand-brown)] uppercase">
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
                            className={cn(
                              'block py-1.5 transition-colors hover:text-[var(--color-brand-green)]',
                              sub.heading
                                ? 'mt-5 text-[clamp(0.95rem,1.2cqw,1.5rem)] font-bold text-[var(--color-brand-brown)]'
                                : 'text-[clamp(0.875rem,1.04cqw,1.25rem)] text-[var(--color-text-body)]',
                            )}
                          >
                            {sub.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                {renderedDropdown.highlights?.map((card) => (
                  <a
                    key={card.href}
                    href={card.href}
                    tabIndex={isMenuOpen ? 0 : -1}
                    onClick={(e) =>
                      handleLinkClick(e, card.href, renderedDropdown.key)
                    }
                    className="self-start overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-brand-yellow-soft)] text-[var(--color-brand-brown)] hover:underline"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.imageUrl}
                      alt=""
                      className="aspect-[3/2] w-full bg-[var(--color-bg-subtle)] object-contain"
                    />
                    <span className="block px-4 py-3 text-sm font-bold uppercase xl:text-base">
                      {card.label}
                      {card.price !== undefined && (
                        <span className="mt-1 block text-[var(--color-sale)] normal-case">
                          {formatVnd(card.price)}
                        </span>
                      )}
                    </span>
                  </a>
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

            {renderedDropdown.footerLink &&
              (renderedDropdown.key !== 'products' ||
                !renderedDropdown.columns?.length) && (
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
          <div className="max-h-[calc(100dvh-10rem)] space-y-2 overflow-y-auto overscroll-contain px-4 py-4">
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
                          ? item.href === '/special-offers'
                            ? 'bg-white text-[var(--color-brand-yellow)] ring-2 ring-[var(--color-brand-yellow)]'
                            : 'bg-[var(--color-brand-green)] text-white'
                          : item.href === '/special-offers'
                            ? 'bg-[var(--color-brand-yellow)] text-white hover:bg-white hover:text-[var(--color-brand-yellow)] hover:ring-2 hover:ring-[var(--color-brand-yellow)]'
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
                      aria-hidden={!isExpanded}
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
                                    <a
                                      href={col.href}
                                      tabIndex={
                                        mobileOpen && isExpanded && col.href
                                          ? 0
                                          : -1
                                      }
                                      onClick={(e) =>
                                        col.href &&
                                        handleLinkClick(e, col.href, item.key)
                                      }
                                      className="block pt-1 text-xs font-bold text-[var(--color-brand-green)] uppercase"
                                    >
                                      {col.title}
                                    </a>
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
