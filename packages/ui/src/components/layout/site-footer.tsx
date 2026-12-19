'use client';

import type { MouseEvent } from 'react';
import { cn } from '../../utils';

export interface SiteFooterProps {
  onNavigate?: (href: string) => void;
  className?: string;
}

const OFFICES = [
  'Nhà máy: KCN Lễ Môn, TP. Thanh Hóa',
  'VP Thanh Hóa: 01-03 Lê Lợi, TP. Thanh Hóa',
  'VP Hà Nội: Cầu Giấy, Hà Nội',
  'VP Đà Nẵng: Hải Châu, Đà Nẵng',
  'VP TP.HCM: Bình Thạnh, TP. Hồ Chí Minh',
  'VP Đức: Berlin, Germany',
];

const SHOP_LINKS = [
  { label: 'Tất cả sản phẩm', href: '/san-pham/tat-ca' },
  { label: 'Vệ sinh nhà cửa', href: '/san-pham/ve-sinh-nha-cua' },
  { label: 'Vệ sinh nhà bếp', href: '/san-pham/ve-sinh-nha-bep' },
  { label: 'Vệ sinh hàng ngày', href: '/san-pham/ve-sinh-hang-ngay' },
  { label: 'Combo ưu đãi', href: '/special-offers' },
];

const ABOUT_LINKS = [
  { label: 'Câu chuyện thương hiệu', href: '/ve-fuwa3e/cau-chuyen' },
  { label: 'Tầm nhìn & Sứ mệnh', href: '/ve-fuwa3e/tam-nhin' },
  { label: 'Chứng nhận & Giải thưởng', href: '/ve-fuwa3e/chung-nhan' },
  { label: 'Quy trình Eco-Enzyme', href: '/eco-enzyme/quy-trinh' },
  { label: 'Bài viết & Cẩm nang', href: '/bai-viet' },
];

const SUPPORT_LINKS = [
  { label: 'Hỏi đáp (FAQ)', href: '/chinh-sach/hoi-dap' },
  { label: 'Hướng dẫn mua hàng', href: '/chinh-sach/huong-dan-mua-hang' },
  { label: 'Chính sách bán hàng', href: '/chinh-sach/chinh-sach-ban-hang' },
  {
    label: 'Chính sách giải quyết khiếu nại',
    href: '/chinh-sach/giai-quyet-khieu-nai',
  },
  { label: 'Liên hệ chúng tôi', href: '/lien-he' },
];

export function SiteFooter({ onNavigate, className }: SiteFooterProps) {
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer
      className={cn(
        'w-full bg-[var(--color-brand-yellow)] text-white',
        className,
      )}
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 py-12 sm:px-8 lg:py-16">
        {/* Row 1: 4 columns */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-extrabold tracking-wide text-[var(--color-brand-brown)] uppercase">
              Văn phòng Fuwa BIOTECH
            </h3>
            <ul className="mt-4 space-y-2 text-sm font-medium text-[var(--color-brand-brown)]/90">
              {OFFICES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-extrabold tracking-wide text-[var(--color-brand-brown)] uppercase">
              SHOP
            </h3>
            <ul className="mt-4 space-y-2 text-sm font-semibold text-[var(--color-brand-brown)]/90">
              {SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="transition hover:text-[var(--color-brand-green)] hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-extrabold tracking-wide text-[var(--color-brand-brown)] uppercase">
              VỀ FUWA3E
            </h3>
            <ul className="mt-4 space-y-2 text-sm font-semibold text-[var(--color-brand-brown)]/90">
              {ABOUT_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="transition hover:text-[var(--color-brand-green)] hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-extrabold tracking-wide text-[var(--color-brand-brown)] uppercase">
              ĐẶT HÀNG &amp; HỖ TRỢ
            </h3>
            <ul className="mt-4 space-y-2 text-sm font-semibold text-[var(--color-brand-brown)]/90">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="transition hover:text-[var(--color-brand-green)] hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Row 2: Hotline, Social, Partner Links */}
        <div className="mt-10 grid gap-6 border-t border-[var(--color-brand-brown)]/20 pt-8 md:grid-cols-3">
          <div>
            <p className="text-xs font-extrabold tracking-wider text-[var(--color-brand-brown)] uppercase">
              HOTLINE HỖ TRỢ
            </p>
            <a
              href="tel:0326891257"
              className="mt-1.5 inline-block text-2xl font-extrabold text-[var(--color-brand-brown)] hover:text-[var(--color-brand-green)]"
            >
              0326.891.257
            </a>
          </div>

          <div>
            <p className="text-xs font-extrabold tracking-wider text-[var(--color-brand-brown)] uppercase">
              KẾT NỐI VỚI FUWA
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {['Facebook', 'YouTube', 'TikTok', 'Zalo'].map((channel) => (
                <span
                  key={channel}
                  className="inline-flex items-center rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-[var(--color-brand-brown)]"
                >
                  {channel}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-extrabold tracking-wider text-[var(--color-brand-brown)] uppercase">
              WEBSITE LIÊN KẾT
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {['Shopee Mall', 'Lazada', 'Tiki', 'Refill Station'].map(
                (partner) => (
                  <span
                    key={partner}
                    className="inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--color-brand-brown)]/30 bg-[var(--color-brand-yellow-soft)]/70 px-3 py-1 text-xs font-bold text-[var(--color-brand-brown)]"
                  >
                    {partner}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Row 3: Legal */}
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[var(--color-brand-brown)]/20 pt-6 text-xs font-semibold text-[var(--color-brand-brown)] sm:flex-row sm:items-center">
          <p>
            2019 - 2026 © CÔNG TY TNHH FUWA BIOTECH. GPĐKKD: 2802609826 do Phòng
            ĐKKD Sở KH&amp;ĐT Thanh Hóa cấp.
          </p>
          <a
            href="/chinh-sach/thong-bao-phap-ly"
            onClick={(e) => handleLinkClick(e, '/chinh-sach/thong-bao-phap-ly')}
            className="shrink-0 font-extrabold underline underline-offset-2 hover:text-[var(--color-brand-green)]"
          >
            THÔNG BÁO PHÁP LÝ
          </a>
        </div>
      </div>
    </footer>
  );
}
