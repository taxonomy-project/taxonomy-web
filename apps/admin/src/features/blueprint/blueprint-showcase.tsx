'use client';

import { useState } from 'react';
import {
  AnnouncementBar,
  ArticleCard,
  ArticleTableOfContents,
  BlogCategoryCard,
  Breadcrumb,
  CartItemRow,
  ComboDealCard,
  CountdownTimer,
  CustomerReviewCard,
  FermentationTimeline,
  FuwaButton,
  FuwaCheckbox,
  NeedPosterCard,
  OrderSuccessModal,
  Pagination,
  PillInput,
  PillTextarea,
  PressQuoteSlider,
  PriceDisplay,
  ProductCard,
  ProductFilterOverlay,
  ProductInfoTabBar,
  PromoCouponBanner,
  QuantityStepper,
  RatingStars,
  ReviewCarousel,
  SearchInput,
  SectionHeading,
  SiteFooter,
  SiteNavbar,
  SubNavBar,
  UspBadgeCard,
  VariantChip,
  type CustomerReviewItem,
  type TocHeading,
} from '@taxonomy/ui';

interface BlueprintShowcaseProps {
  adminLabel: string;
}

const COLOR_SWATCHES = [
  { token: '--color-brand-yellow', hex: '#F9CC26', label: 'Vàng chính' },
  {
    token: '--color-brand-yellow-hover',
    hex: '#E5B81A',
    label: 'Vàng hover',
  },
  {
    token: '--color-brand-yellow-soft',
    hex: '#FFF8DB',
    label: 'Vàng nhạt',
  },
  { token: '--color-brand-green', hex: '#4E7A33', label: 'Xanh chính' },
  {
    token: '--color-brand-green-hover',
    hex: '#3F6528',
    label: 'Xanh hover',
  },
  {
    token: '--color-brand-green-light',
    hex: '#A9CB87',
    label: 'Xanh nhạt USP',
  },
  {
    token: '--color-brand-green-tint',
    hex: '#F5FAF0',
    label: 'Xanh tint',
  },
  { token: '--color-brand-brown', hex: '#552C2D', label: 'Nâu chính' },
  { token: '--color-bg-page', hex: '#FDFEFD', label: 'Nền trang' },
  { token: '--color-bg-subtle', hex: '#F5F5F5', label: 'Nền subtle' },
  { token: '--color-text-strong', hex: '#1F2E1A', label: 'Text strong' },
  { token: '--color-text-body', hex: '#635E5E', label: 'Text body' },
  { token: '--color-text-muted', hex: '#9D9D9D', label: 'Text muted' },
  { token: '--color-sale', hex: '#FF383C', label: 'Giá sale' },
];

const DEMO_REVIEWS: CustomerReviewItem[] = [
  {
    id: 'rev-1',
    productName: 'NƯỚC RỬA TAY DẠNG BỌT',
    price: 98000,
    originalPrice: 119000,
    reviewTitle: 'DỊU NHẸ CHO DA TAY NHẠY CẢM',
    reviewBody:
      'Nhà mình có bé nhỏ nên rất kỹ chuyện chọn nước rửa tay. Dùng FUWA3E gần nửa năm nay tay không hề bị khô ráp, mùi tinh dầu cam thoang thoảng dễ chịu.',
    rating: 5,
    reviewerName: 'Chị Minh Anh — TP.HCM',
  },
  {
    id: 'rev-2',
    productName: 'GEL RỬA CHÉN CHO MÁY',
    price: 175000,
    originalPrice: 180000,
    reviewTitle: 'SẠCH BÓNG KHÔNG MÙI HÓA CHẤT',
    reviewBody:
      'Chén đĩa thủy tinh rửa xong sáng bóng, mở máy rửa chén ra không bị nồng mùi tẩy công nghiệp như trước nữa.',
    rating: 5,
    reviewerName: 'Anh Hoàng Nam — Hà Nội',
  },
  {
    id: 'rev-3',
    productName: 'NƯỚC LAU SÀN ECO-ENZYME',
    price: 19000,
    originalPrice: 23800,
    reviewTitle: 'SÀN SẠCH NHANH KHÔ, AN TOÀN CHO BÉ',
    reviewBody:
      'Bé nhà mình hay bò chơi dưới sàn nên chuyển hẳn sang lau sàn vỏ dứa. Sàn sạch rít dầu mỡ mà không cần lau lại bằng nước.',
    rating: 5,
    reviewerName: 'Chị Thu Hà — Đà Nẵng',
  },
];

const DEMO_TOC: TocHeading[] = [
  {
    id: 'eco-enzyme-la-gi',
    label: '1. Eco-enzyme là gì và liên quan thế nào đến vỏ dứa?',
    level: 1,
  },
  {
    id: 'co-che-len-men',
    label: '1.1 Cơ chế lên men tự nhiên 90 ngày',
    level: 2,
  },
  {
    id: 'vai-tro-trong-cong-thuc',
    label: '2. Vai trò của enzyme trong công thức làm sạch',
    level: 1,
  },
  {
    id: 'so-sanh-tay-rua',
    label: '2.1 Khác biệt với chất tẩy rửa hóa dầu',
    level: 2,
  },
];

const PDP_TAB_CONTENT: Record<string, string> = {
  info: 'Nước rửa chén sinh học FUWA3E ứng dụng công nghệ lên men tự nhiên từ vỏ dứa suốt 90 ngày, giúp đánh bay dầu mỡ hiệu quả mà vẫn dịu nhẹ cho da tay.',
  ingredients:
    'Nước tinh khiết, dịch chiết Eco-Enzyme lên men từ vỏ dứa (90%), chất hoạt động bề mặt nguồn gốc thực vật (Cocamidopropyl Betaine từ dầu dừa), tinh dầu cam tự nhiên.',
  usage:
    'Pha loãng 1 nắp với nước sạch hoặc dùng trực tiếp lên miếng rửa chén ẩm. Tạo bọt nhẹ, rửa sạch chén đĩa và tráng lại nhanh với nước.',
  reviews:
    '4.9/5 sao từ 250 đánh giá đã xác minh — 98% khách hàng hài lòng về độ dịu nhẹ cho da tay.',
  faq: 'Sản phẩm có dùng rửa bình sữa cho trẻ sơ sinh không? Có, công thức không hương liệu tổng hợp và không chất tạo màu.',
};

const NAV_SECTIONS = [
  { id: 'tokens', label: '0. Design Tokens' },
  { id: 'group-layout', label: '1. Layout & Nav (#1–#5)' },
  { id: 'group-controls', label: '2. Buttons & Controls (#6–#9)' },
  { id: 'group-cards', label: '3. Cards & Modules (#10–#16)' },
  { id: 'group-widgets', label: '4. Overlays & Widgets (#17–#23)' },
];

function ShowcaseBlock({
  number,
  name,
  specRef,
  children,
}: {
  number: string;
  name: string;
  specRef: string;
  children: React.ReactNode;
}) {
  return (
    <section className="min-w-0 [overflow-wrap:anywhere] rounded-2xl border border-[var(--color-border-subtle)] bg-white p-4 shadow-xs sm:p-7">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-md bg-[var(--color-brand-green)] px-2 text-xs font-extrabold text-white">
            #{number}
          </span>
          <h3 className="text-lg font-extrabold text-[var(--color-brand-brown)]">
            {name}
          </h3>
        </div>
        <span className="font-mono text-xs text-[var(--color-text-secondary)]">
          {specRef}
        </span>
      </div>
      {children}
    </section>
  );
}

export function BlueprintShowcase({ adminLabel }: BlueprintShowcaseProps) {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [navActiveKey, setNavActiveKey] = useState('products');
  const [subNavKey, setSubNavKey] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [checkboxGreen, setCheckboxGreen] = useState(true);
  const [checkboxBrown, setCheckboxBrown] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [qtyYellow, setQtyYellow] = useState(2);
  const [qtyOutline, setQtyOutline] = useState(1);
  const [selectedVolume, setSelectedVolume] = useState('500ml');
  const [selectedScent, setSelectedScent] = useState('Tinh dầu cam');
  const [cartChecked, setCartChecked] = useState(true);
  const [cartQty, setCartQty] = useState(2);
  const [selectedFunctions, setSelectedFunctions] = useState<string[]>([
    'FNC-01',
    'FNC-03',
  ]);
  const [selectedPrices, setSelectedPrices] = useState<string[]>(['PRC-01']);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [pdpTab, setPdpTab] = useState('info');
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [activeToc, setActiveToc] = useState('eco-enzyme-la-gi');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2200);
  };

  const toggleItem = (
    list: string[],
    setter: (next: string[]) => void,
    code: string,
  ) => {
    setter(
      list.includes(code) ? list.filter((x) => x !== code) : [...list, code],
    );
  };

  const copyHex = async (hex: string, token: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedToken(token);
      window.setTimeout(() => setCopiedToken(null), 1500);
    } catch {
      notify(`Mã màu: ${hex}`);
    }
  };

  return (
    <div className="fuwa-scope min-h-dvh bg-[var(--color-bg-page)]">
      {/* Top Dev Banner */}
      <div className="sticky top-0 z-40 border-b border-[var(--color-border-subtle)] bg-[#1f2e1a] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded bg-[var(--color-brand-yellow)] px-2.5 py-0.5 text-xs font-extrabold text-[var(--color-brand-brown)] uppercase">
              DEV BLUEPRINT · HIDDEN ROUTE
            </span>
            <h1 className="text-sm font-bold sm:text-base">
              FUWA3E Common Components Catalog (23 Components)
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-white/85">
            <span>
              Admin: <strong className="text-white">{adminLabel}</strong>
            </span>
            <span className="rounded bg-white/10 px-2 py-0.5 font-mono">
              @taxonomy/ui
            </span>
          </div>
        </div>

        {/* Quick Section Nav */}
        <div className="border-t border-white/10 bg-[#273921]">
          <div className="mx-auto flex max-w-[1440px] items-center gap-2 overflow-x-auto px-4 py-2 sm:px-8">
            {NAV_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold text-white/90 transition hover:bg-white/15 hover:text-white"
              >
                {sec.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Live interaction feedback toast */}
      {toast && (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 max-w-[calc(100vw-2rem)] [overflow-wrap:anywhere] rounded-[var(--radius-md)] bg-[var(--color-brand-green)] px-4 py-2.5 text-sm font-semibold text-white shadow-lg"
        >
          {toast}
        </div>
      )}

      <main className="mx-auto max-w-[1440px] space-y-14 px-4 py-10 sm:px-8">
        {/* 0. DESIGN TOKENS */}
        <section id="tokens" className="scroll-mt-28 space-y-6">
          <SectionHeading
            variant="accent-bar"
            title="0. Design Tokens (docs/design.md §2)"
            subtitle="Hệ thống màu sắc, typography, border radius và shadow đã chuẩn hóa từ 3 Pages Figma."
          />

          {/* Colors */}
          <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
            <h3 className="mb-4 text-base font-bold text-[var(--color-brand-brown)]">
              Color Tokens (bấm để copy mã hex)
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {COLOR_SWATCHES.map((swatch) => (
                <button
                  key={swatch.token}
                  type="button"
                  onClick={() => copyHex(swatch.hex, swatch.token)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] text-left transition hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <span
                    className="h-14 w-full border-b border-black/5"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="space-y-0.5 p-2.5">
                    <span className="block text-xs font-bold text-[var(--color-text-strong)]">
                      {swatch.label}
                    </span>
                    <span className="block font-mono text-[11px] text-[var(--color-text-secondary)]">
                      {copiedToken === swatch.token ? 'Đã copy!' : swatch.hex}
                    </span>
                    <span className="block truncate font-mono text-[10px] text-[var(--color-text-muted)]">
                      {swatch.token}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Radii & Shadows */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
              <h3 className="mb-4 text-base font-bold text-[var(--color-brand-brown)]">
                Border Radius Scale (6 bậc chuẩn)
              </h3>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                {[
                  { token: '--radius-xs', val: '4px' },
                  { token: '--radius-sm', val: '10px' },
                  { token: '--radius-md', val: '12px' },
                  { token: '--radius-lg', val: '20px' },
                  { token: '--radius-xl', val: '32px' },
                  { token: '--radius-pill', val: '9999px' },
                ].map((r) => (
                  <div
                    key={r.token}
                    className="flex flex-col items-center gap-2 text-center"
                  >
                    <div
                      className="h-14 w-14 border-2 border-[var(--color-brand-green)] bg-[var(--color-brand-green-tint)]"
                      style={{ borderRadius: `var(${r.token})` }}
                    />
                    <span className="font-mono text-[11px] font-bold text-[var(--color-text-strong)]">
                      {r.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
              <h3 className="mb-4 text-base font-bold text-[var(--color-brand-brown)]">
                Elevation / Shadows
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: 'nav', token: '--shadow-nav' },
                  { label: 'card', token: '--shadow-card' },
                  { label: 'popover', token: '--shadow-popover' },
                  { label: 'sticky-bottom', token: '--shadow-sticky-bottom' },
                ].map((s) => (
                  <div
                    key={s.token}
                    className="flex h-16 items-center justify-center rounded-[var(--radius-sm)] bg-white px-2 text-center font-mono text-xs font-semibold text-[var(--color-brand-brown)]"
                    style={{ boxShadow: `var(${s.token})` }}
                  >
                    {s.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 1. LAYOUT & NAVIGATION (#1-#5) */}
        <section id="group-layout" className="scroll-mt-28 space-y-6">
          <SectionHeading
            variant="accent-bar"
            title="1. Layout & Navigation Components (#1–#5)"
            subtitle="Thanh thông báo, Navbar sticky + Mega-menu, SubNavBar (4 tone), SiteFooter, Breadcrumb & Pagination."
          />

          <ShowcaseBlock
            number="1"
            name="AnnouncementBar"
            specRef="docs/design.md §3.1 #1"
          >
            <div className="overflow-hidden rounded-[var(--radius-sm)]">
              <AnnouncementBar
                messages={[
                  'Miễn phí vận chuyển với đơn hàng từ 1.500.000đ',
                  'Combo Eco-Enzyme tiết kiệm đến 39% — Quà tặng đi kèm',
                  'Hơn 200 trạm Refill FUWA3E trên toàn quốc',
                ]}
              />
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="2"
            name="SiteNavbar (Sticky + Mega-Menu 3 cột Figma 300:439 + Mobile Drawer)"
            specRef="docs/design.md §3.1 #2"
          >
            <div className="overflow-visible rounded-[var(--radius-md)] border border-[var(--color-border-subtle)]">
              <SiteNavbar
                sticky={false}
                activeKey={navActiveKey}
                cartCount={3}
                userLabel="Minh Anh"
                onNavigate={(href, key) => {
                  setNavActiveKey(key);
                  notify(`Chuyển điều hướng: ${href}`);
                }}
                onAccountClick={() => notify('Mở trang Tài khoản')}
                onLogoutClick={() => notify('Đăng xuất tài khoản')}
                onCartClick={() => notify('Mở Giỏ hàng (3 sản phẩm)')}
              />
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="3"
            name="SubNavBar (4 Tone Biến Thể)"
            specRef="docs/design.md §3.1 #3"
          >
            <div className="space-y-4">
              <SubNavBar
                tone="transparent"
                activeKey={subNavKey}
                onSelect={setSubNavKey}
                items={[
                  { key: 'all', label: 'Tất cả sản phẩm' },
                  { key: 'home', label: 'Vệ sinh nhà cửa' },
                  { key: 'kitchen', label: 'Vệ sinh nhà bếp' },
                  { key: 'daily', label: 'Vệ sinh hàng ngày' },
                ]}
              />
              <SubNavBar
                tone="subtle"
                activeKey="story"
                onSelect={(k) => notify(`SubNav Về FUWA3E: ${k}`)}
                items={[
                  { key: 'story', label: 'Câu chuyện thương hiệu' },
                  {
                    key: 'mission',
                    label: 'Tầm nhìn - Sứ mệnh - Giá trị cốt lõi',
                  },
                  { key: 'history', label: 'Lịch sử phát triển' },
                ]}
              />
              <SubNavBar
                tone="yellow-soft"
                activeKey="vegan"
                onSelect={(k) => notify(`SubNav Chứng nhận: ${k}`)}
                items={[
                  { key: 'hvnclc', label: 'Hàng Việt Nam CLC' },
                  { key: 'vegan', label: 'The Vegan Society' },
                  { key: 'ocop', label: 'OCOP' },
                  { key: 'haccp', label: 'HACCP Codex 2020' },
                  { key: 'iso', label: 'ISO 9001:2015' },
                ]}
              />
              <SubNavBar
                tone="muted"
                activeKey="contact"
                onSelect={(k) => notify(`SubNav Hỗ trợ: ${k}`)}
                items={[
                  { key: 'faq', label: 'Hỏi đáp' },
                  { key: 'guide', label: 'Hướng dẫn mua hàng' },
                  { key: 'policy', label: 'Chính sách mua hàng' },
                  { key: 'contact', label: 'Liên hệ với chúng tôi' },
                ]}
              />
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="4"
            name="SiteFooter (Chuẩn hóa 1 component duy nhất)"
            specRef="docs/design.md §3.1 #4"
          >
            <div className="overflow-hidden rounded-[var(--radius-lg)]">
              <SiteFooter />
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="5"
            name="Breadcrumb & Pagination"
            specRef="docs/design.md §3.1 #5"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <Breadcrumb
                items={[
                  { label: 'Bài viết', href: '#bai-viet' },
                  { label: 'Cẩm nang sản phẩm tẩy rửa', href: '#cam-nang' },
                  { label: 'Đánh giá an toàn' },
                ]}
              />
              <Pagination
                currentPage={currentPage}
                totalPages={4}
                onPageChange={setCurrentPage}
              />
            </div>
          </ShowcaseBlock>
        </section>

        {/* 2. BUTTONS & CONTROLS (#6-#9) */}
        <section id="group-controls" className="scroll-mt-28 space-y-6">
          <SectionHeading
            variant="accent-bar"
            title="2. Buttons, Headings, Forms & E-commerce Controls (#6–#9)"
            subtitle="Đầy đủ 7 biến thể CTA, 2 kiểu SectionHeading, Pill Form controls và cụm điều khiển giỏ/biến thể/giá."
          />

          <ShowcaseBlock
            number="6"
            name="FuwaButton (7 Biến Thể & 4 Kích Thước)"
            specRef="docs/design.md §3.2 #6"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <FuwaButton
                  variant="primary"
                  onClick={() => notify('CTA Primary clicked')}
                >
                  MUA NGAY
                </FuwaButton>
                <FuwaButton
                  variant="outline-green"
                  onClick={() => notify('CTA Outline Green clicked')}
                >
                  Tìm hiểu thêm
                </FuwaButton>
                <FuwaButton
                  variant="solid-green"
                  onClick={() => notify('CTA Solid Green clicked')}
                >
                  ĐĂNG KÝ
                </FuwaButton>
                <FuwaButton
                  variant="soft-yellow"
                  onClick={() => notify('Thêm vào giỏ hàng')}
                >
                  Thêm vào giỏ hàng
                </FuwaButton>
                <FuwaButton
                  variant="subtle-dark"
                  onClick={() => notify('Xem thông tin')}
                >
                  Xem thông tin
                </FuwaButton>
                <FuwaButton
                  variant="gradient-lg"
                  onClick={() => notify('CTA Gradient Banner clicked')}
                >
                  ĐẶT HÀNG
                </FuwaButton>
                <FuwaButton variant="primary" disabled>
                  Disabled
                </FuwaButton>
              </div>

              <div className="flex flex-wrap items-center gap-4 rounded-[var(--radius-md)] bg-[var(--color-brand-brown)] p-5">
                <span className="text-xs font-semibold text-white/80">
                  Trên nền tối (Hero):
                </span>
                <FuwaButton variant="primary">MUA NGAY</FuwaButton>
                <FuwaButton variant="outline-light">
                  Tìm hiểu eco-enzyme
                </FuwaButton>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <FuwaButton variant="solid-green" size="sm">
                  Size sm (36px)
                </FuwaButton>
                <FuwaButton variant="solid-green" size="md">
                  Size md (48px)
                </FuwaButton>
                <FuwaButton variant="solid-green" size="lg">
                  Size lg (56px)
                </FuwaButton>
                <FuwaButton variant="solid-green" size="xl">
                  Size xl (64px)
                </FuwaButton>
              </div>
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="7"
            name="SectionHeading (Centered & Accent-Bar)"
            specRef="docs/design.md §3.2 #7"
          >
            <div className="space-y-8">
              <SectionHeading
                variant="centered"
                title="Sản phẩm bán chạy"
                subtitle="Giải pháp làm sạch sinh học từ vỏ dứa lên men tự nhiên, an toàn cho cả gia đình."
              />
              <hr className="border-[var(--color-border-subtle)]" />
              <SectionHeading
                variant="accent-bar"
                title="THÔNG TIN ĐẶT HÀNG"
                subtitle="Biến thể thanh dọc nâu đất dùng cho Liên hệ, Tài khoản, Giỏ hàng và Đặt hàng."
              />
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="8"
            name="Form Controls (PillInput, PillTextarea, FuwaCheckbox, SearchInput)"
            specRef="docs/design.md §3.2 #8"
          >
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                <PillInput
                  id="bp-name"
                  label="Họ và tên"
                  placeholder="Nguyễn Văn A"
                />
                <PillInput
                  id="bp-phone"
                  label="Số điện thoại (trạng thái lỗi)"
                  placeholder="0912345678"
                  error="Nhập số điện thoại gồm 10 chữ số."
                />
                <SearchInput
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onSearch={(val) =>
                    notify(`Tìm kiếm: "${val || 'tất cả bài viết'}"`)
                  }
                />
                <div className="flex flex-wrap gap-6 pt-2">
                  <FuwaCheckbox
                    checked={checkboxGreen}
                    onChange={setCheckboxGreen}
                    tone="green"
                    label="Checkbox Cart / Filter (Xanh)"
                  />
                  <FuwaCheckbox
                    checked={checkboxBrown}
                    onChange={setCheckboxBrown}
                    tone="brown"
                    label="Ghi nhớ đăng nhập (Nâu)"
                  />
                </div>
              </div>

              <PillTextarea
                id="bp-note"
                label="Ghi chú cho shop / shipper"
                placeholder="Giao giờ hành chính, gọi trước khi đến..."
              />
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="9"
            name="E-commerce Controls (QuantityStepper, VariantChip, PriceDisplay, RatingStars)"
            specRef="docs/design.md §3.2 #9"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <p className="mb-2 text-xs font-bold text-[var(--color-text-secondary)] uppercase">
                    QuantityStepper (PDP Yellow &amp; Cart Outline)
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <QuantityStepper
                      value={qtyYellow}
                      tone="yellow"
                      onChange={setQtyYellow}
                    />
                    <QuantityStepper
                      value={qtyOutline}
                      tone="outline"
                      onChange={setQtyOutline}
                    />
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold text-[var(--color-text-secondary)] uppercase">
                    VariantChip — Dung tích ({selectedVolume})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['100ml', '500ml', '2L', '3,5L', '2KG'].map((vol) => (
                      <VariantChip
                        key={vol}
                        label={vol}
                        selected={selectedVolume === vol}
                        onClick={() => setSelectedVolume(vol)}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold text-[var(--color-text-secondary)] uppercase">
                    VariantChip — Mùi hương ({selectedScent})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Tinh dầu cam', 'Bạc hà', 'Không mùi'].map((scent) => (
                      <VariantChip
                        key={scent}
                        label={scent}
                        selected={selectedScent === scent}
                        onClick={() => setSelectedScent(scent)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="mb-2 text-xs font-bold text-[var(--color-text-secondary)] uppercase">
                    PriceDisplay (Sale Mode &amp; PDP Range Mode)
                  </p>
                  <div className="space-y-2.5">
                    <PriceDisplay
                      price={19000}
                      originalPrice={23800}
                      accent="sale"
                      size="md"
                    />
                    <PriceDisplay
                      price={19000}
                      maxPrice={440000}
                      accent="yellow"
                      size="lg"
                    />
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold text-[var(--color-text-secondary)] uppercase">
                    RatingStars
                  </p>
                  <div className="space-y-2">
                    <RatingStars
                      rating={5}
                      reviewCount={362}
                      soldText="Đã bán 15k+"
                    />
                    <RatingStars rating={4} reviewCount={126} />
                  </div>
                </div>
              </div>
            </div>
          </ShowcaseBlock>
        </section>

        {/* 3. CARDS & DOMAIN MODULES (#10-#16) */}
        <section id="group-cards" className="scroll-mt-28 space-y-6">
          <SectionHeading
            variant="accent-bar"
            title="3. Cards & Domain Modules (#10–#16)"
            subtitle="ProductCard (dọc & ngang), ComboDealCard, ReviewCarousel, ArticleCard, Category/Poster cards, USP/Coupon và CartItemRow."
          />

          <ShowcaseBlock
            number="10"
            name="ProductCard (Vertical & Horizontal)"
            specRef="docs/design.md §3.3 #10"
          >
            <div className="space-y-8">
              <div>
                <p className="mb-3 text-xs font-bold text-[var(--color-text-secondary)] uppercase">
                  Variant: vertical (Home Best-seller / PDP Gợi ý — 3 cột)
                </p>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <ProductCard
                    variant="vertical"
                    name="NƯỚC RỬA CHÉN HỮU CƠ"
                    price={19000}
                    originalPrice={23800}
                    reviewCount={250}
                    soldText="Đã bán 15k+"
                    onViewDetails={() => notify('Xem SP: Nước rửa chén')}
                  />
                  <ProductCard
                    variant="vertical"
                    name="GEL RỬA CHÉN CHO MÁY"
                    price={175000}
                    originalPrice={180000}
                    reviewCount={362}
                    soldText="Đã bán 12k+"
                    onViewDetails={() => notify('Xem SP: Gel rửa chén')}
                  />
                  <ProductCard
                    variant="vertical"
                    name="NƯỚC LAU SÀN ECO-ENZYME"
                    price={19000}
                    originalPrice={23800}
                    reviewCount={243}
                    soldText="Đã bán 20k+"
                    onViewDetails={() => notify('Xem SP: Nước lau sàn')}
                  />
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs font-bold text-[var(--color-text-secondary)] uppercase">
                  Variant: horizontal (Trang Tất cả sản phẩm / Kết quả lọc — 2
                  cột)
                </p>
                <div className="grid gap-6 xl:grid-cols-2">
                  <ProductCard
                    variant="horizontal"
                    name="NƯỚC LAU SÀN"
                    price={19000}
                    originalPrice={23800}
                    categoryLabel="Vệ sinh nhà cửa"
                    isBestSeller
                    reviewCount={243}
                    onViewDetails={() => notify('Xem thông tin: Nước lau sàn')}
                    onQuickAdd={() =>
                      notify('Đã thêm Nước lau sàn vào giỏ hàng')
                    }
                  />
                  <ProductCard
                    variant="horizontal"
                    name="MUỐI RỬA CHÉN CHO MÁY"
                    price={165000}
                    originalPrice={186000}
                    categoryLabel="Vệ sinh nhà bếp"
                    reviewCount={293}
                    onViewDetails={() =>
                      notify('Xem thông tin: Muối rửa chén cho máy')
                    }
                    onQuickAdd={() =>
                      notify('Đã thêm Muối rửa chén vào giỏ hàng')
                    }
                  />
                </div>
              </div>
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="11"
            name="ComboDealCard (Deal HOT)"
            specRef="docs/design.md §3.3 #11"
          >
            <div className="grid gap-6 lg:grid-cols-2">
              <ComboDealCard
                title="COMBO 1"
                priceRangeText="295.000đ"
                description="Bộ làm sạch nhà bếp toàn diện từ Eco-Enzyme vỏ dứa."
                savingsAmount={105000}
                optionA="Nước rửa chén 3,5L + Ngâm rửa thực phẩm 500ml"
                optionB="Gel rửa chén cho máy 2L + Muối rửa chén 2KG"
                giftText="Chai xịt lau bếp đa năng 100ml trị giá 45.000đ"
                onBuyClick={() => notify('Đã chọn COMBO 1')}
              />
              <ComboDealCard
                title="COMBO 2"
                priceRangeText="389.000đ"
                description="Bộ chăm sóc nhà cửa & giặt giũ an toàn cho gia đình có trẻ nhỏ."
                savingsAmount={140000}
                optionA="Nước giặt hương cam 3,5L + Lau sàn 2L"
                optionB="Nước giặt bạc hà 3,5L + Vệ sinh nhà tắm 500ml"
                giftText="Nước rửa tay dạng bọt 300ml trị giá 98.000đ"
                onBuyClick={() => notify('Đã chọn COMBO 2')}
              />
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="12"
            name="CustomerReviewCard & ReviewCarousel"
            specRef="docs/design.md §3.3 #12"
          >
            <div className="space-y-6">
              <ReviewCarousel
                reviews={DEMO_REVIEWS}
                onViewProduct={(rev) =>
                  notify(`Xem sản phẩm từ review: ${rev.productName}`)
                }
              />
              <div className="rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)] p-4">
                <p className="mb-3 text-xs font-bold text-[var(--color-text-secondary)] uppercase">
                  Standalone CustomerReviewCard (Đã sửa lỗi đảo giá gốc/giá sale
                  từ Audit #3)
                </p>
                <CustomerReviewCard
                  review={DEMO_REVIEWS[0]}
                  onViewProduct={(rev) => notify(`Xem SP: ${rev.productName}`)}
                />
              </div>
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="13"
            name="ArticleCard (3 cột Tin tức / Bài viết)"
            specRef="docs/design.md §3.3 #13"
          >
            <div className="grid gap-6 md:grid-cols-3">
              <ArticleCard
                category="Cẩm nang sản phẩm tẩy rửa"
                date="15/09/2026"
                title="Cách đọc nhãn thành phần sản phẩm FUWA3E chuẩn xác"
                excerpt="Hiểu rõ vai trò của dịch chiết Eco-Enzyme vỏ dứa và chất hoạt động bề mặt nguồn gốc thực vật trên nhãn sản phẩm."
              />
              <ArticleCard
                category="Tin tức & Sự kiện"
                date="08/12/2026"
                title="Refill FUWA3E: Hành trình sống xanh với hơn 200 trạm đong đầy"
                excerpt="Khám phá mạng lưới trạm đong đầy giảm thiểu hàng trăm nghìn vỏ chai nhựa dùng một lần trên toàn quốc."
              />
              <ArticleCard
                category="Mẹo vặt vệ sinh"
                date="02/12/2026"
                title="Nước rửa chén cho trẻ sơ sinh: 5 tiêu chí lựa chọn an toàn"
                excerpt="Tổng hợp các tiêu chí kiểm định độ pH, hương liệu và khả năng phân hủy sinh học cho gia đình có em bé."
              />
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="14"
            name="BlogCategoryCard & NeedPosterCard"
            specRef="docs/design.md §3.3 #14"
          >
            <div className="space-y-8">
              <div className="grid gap-5 md:grid-cols-2">
                <BlogCategoryCard
                  title="Cẩm nang sản phẩm tẩy rửa"
                  description="Kiến thức khoa học về Eco-Enzyme, cách đọc bảng thành phần và đánh giá độ an toàn."
                />
                <BlogCategoryCard
                  title="Mẹo vặt vệ sinh nhà cửa"
                  description="Gợi ý dọn dẹp nhà bếp, phòng tắm và giặt giũ nhẹ nhàng, tiết kiệm thời gian."
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-3">
                <NeedPosterCard
                  title="Vệ sinh nhà cửa"
                  subtitle="Lau sàn, đa năng, nhà tắm & bàn thờ"
                  accent="green"
                />
                <NeedPosterCard
                  title="Vệ sinh nhà bếp"
                  subtitle="Rửa chén thủ công, máy rửa chén & thực phẩm"
                  accent="yellow"
                />
                <NeedPosterCard
                  title="Vệ sinh hàng ngày"
                  subtitle="Giặt giũ & rửa tay sinh học dịu nhẹ"
                  accent="brown"
                />
              </div>
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="15"
            name="UspBadgeCard & PromoCouponBanner"
            specRef="docs/design.md §3.3 #15"
          >
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <UspBadgeCard label="Thành phần tự nhiên" />
                <UspBadgeCard label="An toàn & lành tính" />
                <UspBadgeCard label="Thân thiện với môi trường" />
                <UspBadgeCard label="Giao hàng toàn quốc" />
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <PromoCouponBanner
                  eyebrow="Tiết kiệm đến"
                  highlight="39%"
                  caption="Cho combo ưu đãi Eco-Enzyme"
                  tone="green"
                />
                <PromoCouponBanner
                  eyebrow="Mua 3 sản phẩm"
                  highlight="GIẢM THÊM 15%"
                  caption="Áp dụng toàn bộ danh mục vệ sinh hàng ngày"
                  tone="yellow"
                />
              </div>
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="16"
            name="CartItemRow (Cart Mode & Checkout Compact Mode)"
            specRef="docs/design.md §3.3 #16"
          >
            <div className="space-y-4">
              <CartItemRow
                mode="cart"
                name="MUỐI RỬA CHÉN CHO MÁY"
                variantLabel="2KG"
                unitPrice={165000}
                originalUnitPrice={186000}
                quantity={cartQty}
                checked={cartChecked}
                onCheckChange={setCartChecked}
                onQuantityChange={setCartQty}
                onRemove={() => notify('Đã xóa Muối rửa chén khỏi giỏ demo')}
              />
              <CartItemRow
                mode="checkout"
                name="NƯỚC NGÂM RỬA THỰC PHẨM"
                variantLabel="500ml · Tinh dầu cam"
                unitPrice={18000}
                originalUnitPrice={24000}
                quantity={1}
              />
            </div>
          </ShowcaseBlock>
        </section>

        {/* 4. OVERLAYS, TABS & WIDGETS (#17-#23) */}
        <section id="group-widgets" className="scroll-mt-28 space-y-6">
          <SectionHeading
            variant="accent-bar"
            title="4. Overlays, Tabs & Interactive Widgets (#17–#23)"
            subtitle="Bộ lọc FNC/PRC, thanh tab chi tiết SP, đồng hồ đếm ngược, timeline lên men 90 ngày, slider báo chí, modal thành công và mục lục bài viết."
          />

          <ShowcaseBlock
            number="17"
            name="ProductFilterOverlay (Inline & Modal)"
            specRef="docs/design.md §3.4 #17"
          >
            <div className="flex flex-col items-start gap-6 lg:flex-row">
              <ProductFilterOverlay
                presentation="inline"
                selectedFunctions={selectedFunctions}
                selectedPrices={selectedPrices}
                onToggleFunction={(code) =>
                  toggleItem(selectedFunctions, setSelectedFunctions, code)
                }
                onTogglePrice={(code) =>
                  toggleItem(selectedPrices, setSelectedPrices, code)
                }
                onClearAll={() => {
                  setSelectedFunctions([]);
                  setSelectedPrices([]);
                }}
                onApply={() =>
                  notify(
                    `Áp dụng: ${selectedFunctions.join(', ') || 'Không'} | ${selectedPrices.join(', ') || 'Mọi giá'}`,
                  )
                }
                onClose={() => notify('Đóng bộ lọc (chế độ inline)')}
              />

              <div className="space-y-3 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-brand-green-tint)] p-5">
                <p className="text-sm font-bold text-[var(--color-brand-brown)]">
                  Kiểm thử dạng Overlay Popup thực tế:
                </p>
                <p className="text-xs text-[var(--color-text-body)]">
                  Đang chọn: <strong>{selectedFunctions.length}</strong> công
                  dụng · <strong>{selectedPrices.length}</strong> khoảng giá.
                </p>
                <FuwaButton
                  variant="solid-green"
                  size="sm"
                  onClick={() => setFilterModalOpen(true)}
                >
                  Mở Bộ lọc dạng Modal
                </FuwaButton>
              </div>
            </div>

            <ProductFilterOverlay
              open={filterModalOpen}
              presentation="modal"
              selectedFunctions={selectedFunctions}
              selectedPrices={selectedPrices}
              onToggleFunction={(code) =>
                toggleItem(selectedFunctions, setSelectedFunctions, code)
              }
              onTogglePrice={(code) =>
                toggleItem(selectedPrices, setSelectedPrices, code)
              }
              onClearAll={() => {
                setSelectedFunctions([]);
                setSelectedPrices([]);
              }}
              onApply={() => {
                setFilterModalOpen(false);
                notify('Đã áp dụng bộ lọc từ Modal');
              }}
              onClose={() => setFilterModalOpen(false)}
            />
          </ShowcaseBlock>

          <ShowcaseBlock
            number="18"
            name="ProductInfoTabBar (5 Tab PDP)"
            specRef="docs/design.md §3.4 #18"
          >
            <div className="space-y-4">
              <ProductInfoTabBar activeKey={pdpTab} onChange={setPdpTab} />
              <div className="rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-page)] p-5 text-sm leading-relaxed text-[var(--color-text-body)]">
                {PDP_TAB_CONTENT[pdpTab]}
              </div>
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="19"
            name="CountdownTimer"
            specRef="docs/design.md §3.4 #19"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <CountdownTimer />
              <span className="text-xs text-[var(--color-text-secondary)]">
                Live countdown mỗi giây (4 ô xanh `#4E7A33`)
              </span>
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock
            number="20"
            name="FermentationTimeline (01 / 30 / 60 / 90 Ngày)"
            specRef="docs/design.md §3.4 #20"
          >
            <FermentationTimeline />
          </ShowcaseBlock>

          <ShowcaseBlock
            number="21"
            name="PressQuoteSlider (7 Đầu Báo)"
            specRef="docs/design.md §3.4 #21"
          >
            <PressQuoteSlider />
          </ShowcaseBlock>

          <ShowcaseBlock
            number="22"
            name="OrderSuccessModal (Inline Preview & Live Popup)"
            specRef="docs/design.md §3.4 #22"
          >
            <div className="space-y-5">
              <div className="flex justify-start">
                <FuwaButton
                  variant="solid-green"
                  size="sm"
                  onClick={() => setSuccessModalOpen(true)}
                >
                  Mở OrderSuccessModal dạng Popup
                </FuwaButton>
              </div>
              <div className="flex justify-center rounded-[var(--radius-lg)] bg-[var(--color-overlay)] p-6">
                <OrderSuccessModal
                  open
                  presentation="inline"
                  orderCode="FW-20261215-0042"
                  onAction={() => notify('Click Quay về trang chủ')}
                />
              </div>
            </div>

            <OrderSuccessModal
              open={successModalOpen}
              presentation="modal"
              orderCode="FW-20261215-0042"
              onAction={() => {
                setSuccessModalOpen(false);
                notify('Đã điều hướng về trang chủ');
              }}
              onClose={() => setSuccessModalOpen(false)}
            />
          </ShowcaseBlock>

          <ShowcaseBlock
            number="23"
            name="ArticleTableOfContents (Mục Lục Bài Viết)"
            specRef="docs/design.md §3.4 #23"
          >
            <ArticleTableOfContents
              headings={DEMO_TOC}
              activeId={activeToc}
              onSelect={(id) => {
                setActiveToc(id);
                notify(`Nhảy tới mục: #${id}`);
              }}
            />
          </ShowcaseBlock>
        </section>
      </main>
    </div>
  );
}
