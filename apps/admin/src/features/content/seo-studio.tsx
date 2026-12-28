'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { Check, ExternalLink, ImageIcon } from 'lucide-react';
import { AdminSelect } from '@/components/ui/admin-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { saveContent } from './actions';
import { Gallery } from './gallery';
import type { Asset, Entry } from './model';

interface StorefrontRoute {
  path: string;
  label: string;
  defaultTitle: string;
  defaultDescription: string;
}

const STOREFRONT_ROUTES: StorefrontRoute[] = [
  {
    path: '/',
    label: 'Trang chủ (/)',
    defaultTitle: 'FUWA3E — Chế phẩm tẩy rửa sinh học Eco-Enzyme',
    defaultDescription:
      'Chế phẩm tẩy rửa sinh học Eco-Enzyme lên men 90 ngày từ vỏ dứa. Sạch sâu, an toàn cho da tay và thân thiện với hệ sinh thái.',
  },
  {
    path: '/san-pham',
    label: 'Sản phẩm (/san-pham)',
    defaultTitle: 'Sản phẩm tẩy rửa sinh học Eco-Enzyme FUWA3E',
    defaultDescription:
      'Trọn bộ nước rửa chén, nước giặt, nước lau sàn, nước rửa tay sinh học từ vỏ dứa FUWA3E.',
  },
  {
    path: '/san-pham/tat-ca',
    label: 'Tất cả sản phẩm (/san-pham/tat-ca)',
    defaultTitle: 'Tất cả sản phẩm FUWA3E',
    defaultDescription:
      'Danh mục đầy đủ các sản phẩm tẩy rửa sinh học Eco-Enzyme từ vỏ dứa FUWA3E.',
  },
  {
    path: '/special-offers',
    label: 'Special Offers (/special-offers)',
    defaultTitle: 'Special Offers — Ưu đãi FUWA3E',
    defaultDescription:
      'Nhập mã FUWA10 giảm 10% và tự động giảm 15% khi mua từ 3 sản phẩm Vệ sinh hàng ngày.',
  },
  {
    path: '/ve-fuwa3e/cau-chuyen',
    label: 'Về FUWA3E — Câu chuyện (/ve-fuwa3e/cau-chuyen)',
    defaultTitle: 'Về FUWA3E — Câu chuyện thương hiệu',
    defaultDescription:
      'Khởi nguồn từ đồi dứa xứ Thanh, FUWA3E tiên phong công nghệ Eco-Enzyme xanh tại Việt Nam.',
  },
  {
    path: '/ve-fuwa3e/tam-nhin',
    label: 'Tầm nhìn & Sứ mệnh (/ve-fuwa3e/tam-nhin)',
    defaultTitle: 'Tầm nhìn, Sứ mệnh & Giá trị cốt lõi FUWA3E',
    defaultDescription:
      'Tầm nhìn phát triển bền vững và giá trị cốt lõi xanh của FUWA3E.',
  },
  {
    path: '/ve-fuwa3e/lich-su',
    label: 'Lịch sử hình thành (/ve-fuwa3e/lich-su)',
    defaultTitle: 'Lịch sử hình thành & phát triển FUWA3E',
    defaultDescription:
      'Các cột mốc phát triển của FUWA3E từ 2019 đến nay cùng hơn 200 trạm Refill xanh.',
  },
  {
    path: '/ve-fuwa3e/chung-nhan',
    label: 'Chứng nhận (/ve-fuwa3e/chung-nhan)',
    defaultTitle: 'Chứng nhận chất lượng FUWA3E',
    defaultDescription:
      'Các chứng nhận kiểm định an toàn sinh học và chất lượng của sản phẩm FUWA3E.',
  },
  {
    path: '/ve-fuwa3e/giai-thuong',
    label: 'Giải thưởng (/ve-fuwa3e/giai-thuong)',
    defaultTitle: 'Giải thưởng & Vinh danh FUWA3E',
    defaultDescription:
      '9 giải thưởng tiêu biểu về khởi nghiệp xanh và kinh tế tuần hoàn của FUWA3E.',
  },
  {
    path: '/ve-fuwa3e/trach-nhiem',
    label: 'Trách nhiệm cộng đồng (/ve-fuwa3e/trach-nhiem)',
    defaultTitle: 'Trách nhiệm cộng đồng & Phát triển bền vững FUWA3E',
    defaultDescription:
      'Cam kết giảm nhựa dùng một lần và đồng hành cùng cộng đồng sống xanh của FUWA3E.',
  },
  {
    path: '/eco-enzyme/khoi-nguon',
    label: 'Eco-Enzyme — Khởi nguồn (/eco-enzyme/khoi-nguon)',
    defaultTitle: 'Sức mạnh của Eco-Enzyme từ vỏ dứa',
    defaultDescription:
      'Tìm hiểu cách thức hoạt động, quy trình lên men 90 ngày và khả năng phân hủy sinh học của Eco-Enzyme.',
  },
  {
    path: '/eco-enzyme/quy-trinh',
    label: 'Eco-Enzyme — Quy trình lên men (/eco-enzyme/quy-trinh)',
    defaultTitle: 'Quy trình lên men Eco-Enzyme 90 ngày FUWA3E',
    defaultDescription:
      'Quy trình ủ lên men tự nhiên từ vỏ dứa tạo ra enzyme làm sạch an toàn.',
  },
  {
    path: '/eco-enzyme/phan-huy',
    label: 'Eco-Enzyme — Phân hủy sinh học (/eco-enzyme/phan-huy)',
    defaultTitle: 'Phân hủy sinh học — Eco-Enzyme FUWA3E',
    defaultDescription:
      'Cơ chế phân hủy sinh học thân thiện nguồn nước và hệ sinh thái của FUWA3E.',
  },
  {
    path: '/bai-viet',
    label: 'Bài viết (/bai-viet)',
    defaultTitle: 'Bài viết & Cẩm nang sống xanh FUWA3E',
    defaultDescription:
      '32+ bài viết chuyên sâu về thành phần tẩy rửa sinh học, mẹo vệ sinh nhà bếp và giặt giũ an toàn.',
  },
  {
    path: '/lien-he',
    label: 'Liên hệ (/lien-he)',
    defaultTitle: 'Liên hệ FUWA3E',
    defaultDescription:
      'Thông tin nhà máy Thanh Hóa, văn phòng TP.HCM, Hà Nội, Đà Nẵng và hotline tư vấn 0326.891.257.',
  },
  {
    path: '/chinh-sach/hoi-dap',
    label: 'Hỏi đáp (/chinh-sach/hoi-dap)',
    defaultTitle: 'Câu hỏi thường gặp — FUWA3E',
    defaultDescription:
      'Giải đáp thắc mắc về sản phẩm Eco-Enzyme, ưu đãi và đặt hàng tại FUWA3E.',
  },
  {
    path: '/chinh-sach/huong-dan-mua-hang',
    label: 'Hướng dẫn mua hàng (/chinh-sach/huong-dan-mua-hang)',
    defaultTitle: 'Hướng dẫn mua hàng — FUWA3E',
    defaultDescription:
      'Hướng dẫn đặt hàng COD và áp dụng mã ưu đãi FUWA10 tại FUWA3E.',
  },
  {
    path: '/chinh-sach/chinh-sach-ban-hang',
    label: 'Chính sách mua hàng (/chinh-sach/chinh-sach-ban-hang)',
    defaultTitle: 'Chính sách mua hàng — FUWA3E',
    defaultDescription:
      'Chính sách giá bán, vận chuyển và đổi trả sản phẩm FUWA3E.',
  },
  {
    path: '/chinh-sach/giai-quyet-khieu-nai',
    label: 'Giải quyết khiếu nại (/chinh-sach/giai-quyet-khieu-nai)',
    defaultTitle: 'Chính sách giải quyết khiếu nại — FUWA3E',
    defaultDescription:
      'Quy trình tiếp nhận và xử lý phản hồi, khiếu nại khách hàng của FUWA3E.',
  },
];

type SeoDraft = {
  title: string;
  description: string;
  alt: string;
  og_title: string;
  og_description: string;
  image: string;
};

function buildDraft(route: StorefrontRoute, existing?: Entry): SeoDraft {
  return {
    title: existing?.title ?? route.defaultTitle,
    description: existing?.description ?? route.defaultDescription,
    alt: existing?.alt ?? route.defaultTitle,
    og_title: existing?.og_title || existing?.title || route.defaultTitle,
    og_description:
      existing?.og_description ||
      existing?.description ||
      route.defaultDescription,
    image: existing?.image ?? '',
  };
}

export function SeoStudio({
  entries,
  assets,
}: {
  entries: Entry[];
  assets: Asset[];
}) {
  const router = useRouter();
  const [selectedPath, setSelectedPath] = useState<string>(
    STOREFRONT_ROUTES[0].path,
  );
  const selectedRoute =
    STOREFRONT_ROUTES.find((r) => r.path === selectedPath) ??
    STOREFRONT_ROUTES[0];
  const existingEntry = entries.find((e) => e.path === selectedRoute.path);

  const [draft, setDraft] = useState<SeoDraft>(() =>
    buildDraft(selectedRoute, existingEntry),
  );
  const [showGallery, setShowGallery] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [pending, start] = useTransition();

  const storefrontOrigin = (
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ).replace(/\/$/, '');
  const canonicalUrl =
    selectedRoute.path === '/'
      ? storefrontOrigin + '/'
      : storefrontOrigin + selectedRoute.path;

  const selectedAsset = assets.find((a) => a.name === draft.image);
  const previewSrc = selectedAsset?.url ?? '/banner.png';

  function handleSelectRoute(nextPath: string) {
    setSelectedPath(nextPath);
    const nextRoute =
      STOREFRONT_ROUTES.find((r) => r.path === nextPath) ??
      STOREFRONT_ROUTES[0];
    const nextExisting = entries.find((e) => e.path === nextRoute.path);
    setDraft(buildDraft(nextRoute, nextExisting));
    setStatus('');
    setError('');
  }

  function update(patch: Partial<SeoDraft>) {
    setDraft((prev) => ({ ...prev, ...patch }));
  }

  function handleSave() {
    setStatus('');
    setError('');
    const target = existingEntry
      ? {
          id: existingEntry.id,
          updated_at: existingEntry.updated_at,
          kind: 'seo' as const,
        }
      : undefined;
    const position =
      existingEntry?.position ??
      STOREFRONT_ROUTES.findIndex((r) => r.path === selectedRoute.path) + 1;

    start(async () => {
      try {
        const result = await saveContent(
          {
            kind: 'seo',
            title: draft.title.trim(),
            path: selectedRoute.path,
            category: '',
            parent: '',
            description: draft.description.trim(),
            og_title: draft.og_title.trim(),
            og_description: draft.og_description.trim(),
            body: '',
            image: draft.image,
            alt: draft.alt.trim(),
            position,
            published: true,
          },
          target,
        );
        if (result.error) {
          setError(result.error);
          return;
        }
        setStatus(`Đã lưu cấu hình SEO cho trang ${selectedRoute.path}.`);
        router.refresh();
      } catch {
        setError('Không thể lưu cấu hình SEO.');
      }
    });
  }

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="admin-title">Tối ưu SEO</h1>
          <p className="text-sm text-[var(--color-text-body)]">
            Chọn trang thực tế trên website để chỉnh sửa thẻ tìm kiếm và Open
            Graph.
          </p>
        </div>
        <Button type="button" onClick={handleSave} disabled={pending}>
          <Check size={16} aria-hidden />
          {pending ? 'Đang lưu…' : 'Lưu SEO'}
        </Button>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <label
          htmlFor="seo-route-select"
          className="text-sm font-bold text-foreground"
        >
          Trang áp dụng:
        </label>
        <AdminSelect
          id="seo-route-select"
          aria-label="Chọn trang áp dụng SEO"
          value={selectedRoute.path}
          onChange={(e) => handleSelectRoute(e.target.value)}
          className="min-w-[20rem] flex-1 sm:flex-none"
        >
          {STOREFRONT_ROUTES.map((route) => {
            const configured = entries.some((e) => e.path === route.path);
            return (
              <option key={route.path} value={route.path}>
                {route.label}
                {configured ? ' ✓' : ''}
              </option>
            );
          })}
        </AdminSelect>
        <a
          href={canonicalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-white px-4 text-sm font-bold text-foreground transition-colors hover:bg-accent"
        >
          Mở trang
          <ExternalLink size={14} aria-hidden />
        </a>
      </div>

      {status && (
        <p
          role="status"
          className="rounded-xl border border-primary/30 bg-white px-4 py-3 text-sm font-semibold text-primary"
        >
          {status}
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/40 bg-white px-4 py-3 text-sm font-semibold text-destructive"
        >
          {error}
        </p>
      )}

      {/* Card 1: Thông tin tìm kiếm (matches 08 - SEO.png) */}
      <div className="admin-panel space-y-4">
        <h2 className="text-xl font-extrabold text-foreground">
          Thông tin tìm kiếm
        </h2>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-sm font-bold text-foreground">
            <span>Meta title</span>
            <span className="text-xs font-normal text-[var(--color-text-body)] tabular-nums">
              {draft.title.length}/180 ký tự
            </span>
          </span>
          <Input
            className="bg-white"
            value={draft.title}
            maxLength={180}
            placeholder="Nhập tiêu đề hiển thị trên Google…"
            onChange={(e) => update({ title: e.target.value })}
          />
        </label>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-sm font-bold text-foreground">
            <span>Meta description</span>
            <span className="text-xs font-normal text-[var(--color-text-body)] tabular-nums">
              {draft.description.length}/500 ký tự
            </span>
          </span>
          <Input
            className="bg-white"
            value={draft.description}
            maxLength={500}
            placeholder="Nhập mô tả tóm tắt nội dung trang…"
            onChange={(e) => update({ description: e.target.value })}
          />
        </label>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-sm font-bold text-foreground">
            <span>URL thân thiện</span>
            <span className="text-xs font-normal text-[var(--color-text-body)]">
              Cố định theo route của trang để không gây lỗi 404
            </span>
          </span>
          <Input
            readOnly
            aria-readonly="true"
            className="bg-white text-[var(--color-text-body)]"
            value={selectedRoute.path}
          />
        </label>

        <label className="block space-y-1.5">
          <span className="block text-sm font-bold text-foreground">
            Alt text
          </span>
          <Input
            className="bg-white"
            value={draft.alt}
            maxLength={200}
            placeholder="Mô tả ảnh chia sẻ (Open Graph)…"
            onChange={(e) => update({ alt: e.target.value })}
          />
        </label>
      </div>

      {/* Row 2: Left OG Image Preview + Right Open Graph Card (matches 08 - SEO.png) */}
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div className="space-y-2.5">
          <div className="overflow-hidden rounded-xl border border-border bg-white shadow-xs">
            <Image
              unoptimized
              priority
              width={960}
              height={600}
              src={previewSrc}
              alt={draft.alt || draft.og_title || selectedRoute.label}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <p className="text-xs text-[var(--color-text-body)]">
            {selectedAsset
              ? `Ảnh Open Graph đã chọn (${selectedAsset.name}).`
              : 'Đang hiển thị ảnh minh họa mặc định — bấm "Chọn ảnh" để gắn ảnh chia sẻ riêng cho trang này.'}
          </p>
        </div>

        <div className="admin-panel space-y-4">
          <h2 className="text-xl font-extrabold text-foreground">Open Graph</h2>

          <label className="block space-y-1.5">
            <span className="block text-sm font-bold text-foreground">
              og:title
            </span>
            <Input
              className="bg-white"
              value={draft.og_title}
              maxLength={180}
              placeholder="Tiêu đề khi chia sẻ lên mạng xã hội…"
              onChange={(e) => update({ og_title: e.target.value })}
            />
          </label>

          <label className="block space-y-1.5">
            <span className="block text-sm font-bold text-foreground">
              og:description
            </span>
            <Input
              className="bg-white"
              value={draft.og_description}
              maxLength={500}
              placeholder="Mô tả ngắn khi chia sẻ lên Facebook / Zalo…"
              onChange={(e) => update({ og_description: e.target.value })}
            />
          </label>

          <label className="block space-y-1.5">
            <span className="block text-sm font-bold text-foreground">
              og:url
            </span>
            <Input
              readOnly
              aria-readonly="true"
              className="bg-white text-[var(--color-text-body)]"
              value={canonicalUrl}
            />
          </label>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <Button
              type="button"
              onClick={() => setShowGallery((current) => !current)}
            >
              <ImageIcon size={16} aria-hidden />
              {showGallery ? 'Đóng kho ảnh' : 'Chọn ảnh'}
            </Button>
            {draft.image && (
              <Button
                type="button"
                variant="outline"
                onClick={() => update({ image: '' })}
              >
                Gỡ ảnh
              </Button>
            )}
          </div>
        </div>
      </div>

      {showGallery && (
        <div className="admin-card space-y-3 p-5">
          <h3 className="text-base font-bold text-foreground">
            Chọn ảnh Open Graph từ kho ảnh
          </h3>
          <Gallery
            assets={assets}
            selected={draft.image}
            select={(name) => {
              update({ image: name });
              setShowGallery(false);
            }}
          />
        </div>
      )}
    </section>
  );
}
