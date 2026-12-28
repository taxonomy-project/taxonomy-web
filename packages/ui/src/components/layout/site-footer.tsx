'use client';

import type { MouseEvent } from 'react';
import type { NavItem } from './site-navbar';
import { cn } from '../../utils';

export interface SiteFooterProps {
  groups?: NavItem[];
  shopLinks?: { label: string; href: string }[];
  onNavigate?: (href: string) => void;
  className?: string;
}

const OFFICES = [
  {
    label: 'Nhà máy:',
    address: 'TĐS 1618, Cụm CN Đông Tiến, P. Đông Sơn, T. Thanh Hóa',
  },
  {
    label: 'TP.HCM:',
    address: '112 Lê Đình Thám, Phường Tân Sơn Nhì, TP. Hồ Chí Minh',
  },
  {
    label: 'Hà Nội:',
    address: 'Số 2 Ngách 23 Ngõ 62 Nguyễn Chí Thanh, Đống Đa, TP. Hà Nội',
  },
  {
    label: 'Đà Nẵng:',
    address: '190 Lê Đình Lý, Hải Châu, TP. Đà Nẵng',
  },
  {
    label: 'VP Đức:',
    address:
      'Ziehltenbühndweg 22a, 77704 Oberkirch, Baden-Württemberg Deutschland',
  },
];

const SHOP_LINKS = [
  { label: 'Tất cả sản phẩm', href: '/san-pham/tat-ca' },
  { label: 'Vệ sinh nhà cửa', href: '/san-pham/ve-sinh-nha-cua' },
  { label: 'Vệ sinh nhà bếp', href: '/san-pham/ve-sinh-nha-bep' },
  { label: 'Vệ sinh hàng ngày', href: '/san-pham/ve-sinh-hang-ngay' },
  { label: 'Special Offers', href: '/special-offers' },
];

const ABOUT_LINKS = [
  { label: 'Câu chuyện thương hiệu', href: '/ve-fuwa3e/cau-chuyen' },
  {
    label: 'Tầm nhìn - Sứ mệnh - Giá trị cốt lõi',
    href: '/ve-fuwa3e/tam-nhin',
  },
  { label: 'Lịch sử phát triển', href: '/ve-fuwa3e/lich-su' },
  {
    label: 'Cách thức hoạt động của enzymes',
    href: '/eco-enzyme/khoi-nguon',
  },
  { label: 'Quy trình lên men', href: '/eco-enzyme/quy-trinh' },
  { label: 'Phân hủy sinh học', href: '/eco-enzyme/phan-huy' },
  { label: 'Chứng nhận - Giải thưởng', href: '/ve-fuwa3e/chung-nhan' },
  { label: 'Trách nhiệm cộng đồng', href: '/ve-fuwa3e/trach-nhiem' },
  { label: 'Bài viết', href: '/bai-viet' },
];

const SUPPORT_LINKS = [
  { label: 'Hỏi đáp', href: '/chinh-sach/hoi-dap' },
  { label: 'Hướng dẫn mua hàng', href: '/chinh-sach/huong-dan-mua-hang' },
  { label: 'Chính sách mua hàng', href: '/chinh-sach/chinh-sach-ban-hang' },
  {
    label: 'Chính sách giải quyết khiếu nại',
    href: '/chinh-sach/giai-quyet-khieu-nai',
  },
  { label: 'Liên hệ chúng tôi', href: '/lien-he' },
  { label: 'Tin tức - Sự kiện', href: '/bai-viet/tin-tuc' },
];

const SOCIAL_ICONS = [
  { label: 'Facebook', src: '/images/footer/facebook.webp', href: '#facebook' },
  {
    label: 'Instagram',
    src: '/images/footer/instagram.webp',
    href: '#instagram',
  },
  { label: 'TikTok', src: '/images/footer/tiktok.webp', href: '#tiktok' },
  { label: 'Zalo', src: '/images/footer/zalo.webp', href: '#zalo' },
  { label: 'YouTube', src: '/images/footer/youtube.webp', href: '#youtube' },
  { label: 'LinkedIn', src: '/images/footer/linkedin.webp', href: '#linkedin' },
  { label: 'Twitter', src: '/images/footer/twitter.webp', href: '#twitter' },
];

const PARTNER_LOGOS = [
  { label: 'EcoEnzyme', src: '/images/footer/partner-eco.webp' },
  { label: 'Refill3E', src: '/images/footer/partner-refill.webp' },
  { label: 'PineBoo', src: '/images/footer/partner-pineboo.webp' },
  { label: 'FuseLab', src: '/images/footer/partner-fuselab.webp' },
  { label: 'SweetieBoss', src: '/images/footer/partner-sweetie.webp' },
];

export function SiteFooter({
  groups,
  shopLinks = SHOP_LINKS,
  onNavigate,
  className,
}: SiteFooterProps) {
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
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1.1fr_1fr]">
          <div>
            <h3 className="text-base font-extrabold tracking-wide text-white uppercase">
              Văn Phòng Fuwa BIOTECH
            </h3>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-white/95 sm:text-sm">
              {OFFICES.map((item) => (
                <li key={item.label}>
                  <strong className="font-bold">{item.label}</strong>{' '}
                  {item.address}
                </li>
              ))}
            </ul>
          </div>
          {(groups?.length
            ? groups.map((group) => ({
                key: group.key,
                title: group.label,
                href: group.href,
                items: group.children ?? [],
              }))
            : [
                { key: 'shop', title: 'SHOP', href: '', items: shopLinks },
                {
                  key: 'about',
                  title: 'VỀ FUWA3E',
                  href: '',
                  items: ABOUT_LINKS,
                },
                {
                  key: 'support',
                  title: 'ĐẶT HÀNG & HỖ TRỢ',
                  href: '',
                  items: SUPPORT_LINKS,
                },
              ]
          ).map((group) => (
            <div key={group.key} className="wrap-anywhere">
              <h3 className="text-base font-extrabold tracking-wide text-white uppercase">
                {group.href ? (
                  <a
                    href={group.href}
                    onClick={(e) => handleLinkClick(e, group.href)}
                    className="hover:underline"
                  >
                    {group.title}
                  </a>
                ) : (
                  group.title
                )}
              </h3>
              {group.items.length > 0 && (
                <ul className="mt-4 space-y-2 text-xs font-medium text-white/95 sm:text-sm">
                  {group.items.map((link) => (
                    <li key={link.href + link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className="transition hover:text-[var(--color-brand-brown)] hover:underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Row 2: Hotline, 7 Social Icons, 5 Partner Logos */}
        <div className="mt-10 grid gap-8 border-t border-white/25 pt-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1.1fr_1fr]">
          <div className="hidden lg:block" />
          <div>
            <p className="text-xs font-extrabold tracking-wider text-white uppercase">
              HOTLINE
            </p>
            <a
              href="tel:0326891257"
              className="mt-2 inline-block text-lg font-extrabold text-white hover:text-[var(--color-brand-brown)]"
            >
              0326.891.257
            </a>
          </div>

          <div>
            <p className="text-xs font-extrabold tracking-wider text-white uppercase">
              KẾT NỐI VỚI FUWA
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {SOCIAL_ICONS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full transition hover:scale-110"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={social.src}
                    alt={social.label}
                    className="h-7 w-7 object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-extrabold tracking-wider text-white uppercase">
              WEBSITE LIÊN KẾT
            </p>
            <div className="mt-3 grid max-w-[230px] grid-cols-2 gap-2">
              {PARTNER_LOGOS.map((partner) => (
                <span
                  key={partner.label}
                  className="inline-flex h-9 items-center justify-center overflow-hidden rounded-[var(--radius-xs)] bg-white/95 p-1 shadow-xs"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={partner.src}
                    alt={partner.label}
                    className="max-h-full w-auto object-contain"
                  />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Row 3: Legal */}
        <div className="mt-8 space-y-1.5 border-t border-white/25 pt-6 text-xs leading-relaxed text-white/90">
          <p>
            2019 - 2026 © CÔNG TY TNHH FUWA BIOTECH. GPĐKKD: 2802609826 do Phòng
            Đăng Ký Kinh Doanh Sở Tài Chính Tỉnh Thanh Hóa cấp ngày 03.01.2019
          </p>
          <p>Thiết Kế &amp; Quản Lý Bởi : Fuwa®</p>
          <div className="flex flex-col justify-between gap-2 pt-1 sm:flex-row sm:items-end">
            <div>
              <p className="font-extrabold uppercase">THÔNG BÁO PHÁP LÝ</p>
              <p>
                Fuwa Biotech là công ty vận hành được hiển thị trên website này.
                Các hoạt động quảng cáo và thanh toán quảng cáo được thực hiện
                bởi Công ty Fuwa Ventures. GPĐKKD: 0402291038 – đơn vị liên kết
                trong cùng hệ sinh thái.
              </p>
            </div>
            <a
              href="/chinh-sach/thong-bao-phap-ly"
              onClick={(e) =>
                handleLinkClick(e, '/chinh-sach/thong-bao-phap-ly')
              }
              className="shrink-0 font-extrabold underline underline-offset-2 hover:text-[var(--color-brand-brown)]"
            >
              CHI TIẾT PHÁP LÝ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
