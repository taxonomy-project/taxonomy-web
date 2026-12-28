import Link from 'next/link';
import {
  CountdownTimer,
  fuwaButtonClasses,
  NeedPosterCard,
  SectionHeading,
} from '@taxonomy/ui';
import { PageTracking, TrackedLink } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';
import { cmsMetadata } from '@/lib/cms';
import { getCatalog } from '@/data/repositories/commerce';
import { ProductGrid } from '@/features/catalog/product-grid';
import {
  categoryFallbackImage,
  pickFeaturedProducts,
} from '@/features/catalog/featured';
import { ROUTES } from '@/lib/routes';

export function generateMetadata() {
  return cmsMetadata('/san-pham', { title: 'Sản phẩm' });
}

const HUB_COMBOS = [
  {
    id: 'combo-1',
    badge: 'COMBO 1',
    originalPrice: '355.000đ',
    price: '195.000đ',
    savingsText: '105.000Đ',
    description:
      'Giữ đôi tay sạch khuẩn, dịu nhẹ cả ngày. Mua 1 sản phẩm rửa tay 2L bất kì, nhận thêm 1 món quà thiết thực cho cả nhà.',
    image: '/images/home/deal-combo-1.webp',
    optionA: 'Nước rửa tay 2L',
    optionB: 'Nước rửa tay dạng bọt 2L',
    gift: 'Lau đa năng 500ml',
    targetSlug: 'nuoc-rua-tay',
  },
  {
    id: 'combo-2',
    badge: 'COMBO 2',
    originalPrice: '',
    price: '415.000đ-430.000đ',
    savingsText: '78.000Đ',
    description:
      'Giặt sạch, thơm dịu, êm với da cả nhà. Mua 1 sản phẩm giặt 3.5L bất kì, nhận thêm 1 món quà thiết thực cho căn bếp của bạn.',
    image: '/images/home/deal-combo-2.webp',
    optionA: 'Nước giặt hương Cam 3.5L',
    optionB: 'Nước giặt Bạc hà 3.5L',
    gift: 'Nước rửa chén 500ml',
    targetSlug: 'nuoc-giat-huong-cam',
  },
];

const NEED_CARDS_FALLBACK = [
  {
    key: 've-sinh-nha-cua',
    label: 'Vệ sinh nhà cửa',
    subtitle: 'Giải pháp làm sạch dịu nhẹ cho nhà cửa',
    href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-cua'),
    imageUrl: '/images/products/nuoc-lau-san.webp',
  },
  {
    key: 've-sinh-nha-bep',
    label: 'Vệ sinh nhà bếp',
    subtitle: 'Giải pháp làm sạch an toàn cho căn bếp',
    href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-bep'),
    imageUrl: '/images/products/nuoc-rua-chen.webp',
  },
  {
    key: 've-sinh-hang-ngay',
    label: 'Vệ sinh hàng ngày',
    subtitle: 'Giải pháp chăm sóc dịu nhẹ cho cơ thể',
    href: ROUTES.PRODUCT_CATEGORY('ve-sinh-hang-ngay'),
    imageUrl: '/images/products/nuoc-giat-cam.webp',
  },
];

export default async function ProductHub() {
  const { products, categories, unavailable } = await getCatalog();
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 3);
  const featuredProducts =
    bestSellers.length >= 3 ? bestSellers : pickFeaturedProducts(products, 3);
  const idBySlug = new Map(products.map((p) => [p.slug, p.id]));

  const needCards =
    categories.length >= 3
      ? categories.slice(0, 3).map((cat) => ({
          key: cat.key,
          label: cat.label,
          subtitle: `${cat.count} sản phẩm`,
          href: cat.href,
          imageUrl: cat.imageUrl || categoryFallbackImage(cat.key),
        }))
      : NEED_CARDS_FALLBACK;

  const trackingOn = analyticsEnabled();

  return (
    <div className="w-full">
      {trackingOn && <PageTracking page="products" />}

      {/* 1. Full-bleed Green Hero Banner matching Figma Product Hub */}
      <section className="relative w-full overflow-hidden bg-[var(--color-brand-green)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/products/product-hub-hero.webp"
          alt="Bộ sản phẩm tẩy rửa sinh học Eco-Enzyme FUWA3E từ vỏ dứa"
          fetchPriority="high"
          className="h-[520px] w-full object-cover object-left sm:h-[560px] lg:h-[640px]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--color-brand-green)]/72 lg:bg-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[var(--color-brand-green)]/25"
        />
        <div className="absolute inset-0 mx-auto flex max-w-[var(--container-max)] items-center justify-start px-[var(--container-pad)] lg:justify-end">
          <div className="max-w-lg space-y-4 text-left text-white lg:max-w-[520px]">
            <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--color-brand-yellow)] uppercase sm:text-sm">
              KHỞI NGUỒN TỪ ĐỒI DỨA XỨ THANH
            </p>
            <h1 className="text-5xl leading-none font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              FUWA3E
            </h1>
            <p className="text-2xl leading-snug font-extrabold text-[var(--color-brand-yellow)] sm:text-3xl">
              Sạch sâu từ vỏ dứa
              <br />
              An toàn cho cả nhà
            </p>
            <p className="text-sm leading-relaxed text-white/95 sm:text-base">
              Làm sạch hiệu quả, dịu nhẹ với da tay, an toàn cho sức khỏe và hệ
              sinh thái thông qua công nghệ eco-enzyme lên men từ vỏ dứa. FUWA3E
              là thương hiệu làm sạch từ vỏ dứa đầu tiên của Việt Nam, được tin
              dùng tại Mỹ và nhiều quốc gia.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#deal-hot"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--color-brand-yellow)] px-7 text-sm font-extrabold text-[var(--color-brand-brown)] uppercase transition hover:bg-[var(--color-brand-yellow-hover)]"
              >
                DEAL HOT
              </a>
              <Link
                href={ROUTES.PRODUCTS_ALL}
                className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[var(--color-brand-yellow)] px-7 text-sm font-extrabold text-white uppercase transition hover:bg-white/15"
              >
                TẤT CẢ SẢN PHẨM
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Deal HOT!!! section */}
      <section
        id="deal-hot"
        className="bg-[var(--color-bg-subtle)] py-14 lg:py-18"
      >
        <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h2 className="text-3xl font-extrabold text-[var(--color-brand-brown)] sm:text-4xl">
                Deal HOT!!!
              </h2>
              <p className="text-sm text-[var(--color-text-secondary)] sm:text-base">
                Mua 1 sản phẩm tặng ngay món quà thiết thực cho ngôi nhà của
                bạn. Ưu đãi chỉ áp dụng trong thời gian có hạn!
              </p>
            </div>
            <CountdownTimer />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {HUB_COMBOS.map((combo) => {
              const targetId = idBySlug.get(combo.targetSlug);
              const targetHref = targetId
                ? ROUTES.PRODUCT_DETAIL(targetId)
                : ROUTES.PRODUCTS_ALL;
              return (
                <div
                  key={combo.id}
                  className="relative flex flex-col justify-between gap-4 rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-brand-yellow-soft)]/70 p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-lg font-black text-[var(--color-brand-brown)] uppercase">
                      {combo.badge}
                    </span>
                    <p className="flex items-baseline gap-2 text-lg font-extrabold tabular-nums">
                      {combo.originalPrice && (
                        <span className="text-sm font-semibold text-[var(--color-text-body)] line-through">
                          {combo.originalPrice}
                        </span>
                      )}
                      <span className="text-[var(--color-sale)]">
                        {combo.price}
                      </span>
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--color-text-body)] sm:text-sm">
                    {combo.description}
                  </p>
                  <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-white p-4">
                    <span className="absolute top-3 right-3 z-10 inline-flex h-16 w-16 flex-col items-center justify-center rounded-full bg-[var(--color-brand-yellow)] text-center text-[10px] leading-tight font-black text-white shadow-sm">
                      <span>TIẾT KIỆM</span>
                      <span className="text-xs">{combo.savingsText}</span>
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={combo.image}
                      alt={combo.badge}
                      className="mx-auto h-52 w-full object-contain"
                    />
                  </div>
                  <div className="space-y-2.5 text-center text-xs font-semibold text-[var(--color-brand-brown)]">
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <span className="rounded-[var(--radius-sm)] bg-white px-3 py-1.5 ring-1 ring-[var(--color-border-subtle)]">
                        {combo.optionA}
                      </span>
                      <span className="text-[var(--color-text-secondary)]">
                        hoặc
                      </span>
                      <span className="rounded-[var(--radius-sm)] bg-white px-3 py-1.5 ring-1 ring-[var(--color-border-subtle)]">
                        {combo.optionB}
                      </span>
                    </div>
                    <div className="flex items-center justify-center overflow-hidden rounded-full border border-[var(--color-brand-green)] bg-white">
                      <span className="bg-[var(--color-brand-green)] px-4 py-1.5 text-xs font-extrabold text-white uppercase">
                        TẶNG
                      </span>
                      <span className="flex-1 px-4 py-1.5 text-xs font-bold text-[var(--color-brand-brown)]">
                        {combo.gift}
                      </span>
                    </div>
                  </div>
                  <div className="pt-1 text-center">
                    <TrackedLink
                      ctaId="buy-now"
                      trackingEnabled={trackingOn}
                      href={targetHref}
                      className={fuwaButtonClasses({
                        variant: 'primary',
                        size: 'md',
                      })}
                    >
                      MUA NGAY
                    </TrackedLink>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Nhu cầu của bạn (3 tall portrait NeedPosterCard) */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)] py-14 lg:py-20">
        <SectionHeading
          title="Nhu cầu của bạn"
          subtitle="Tìm giải pháp nhanh chóng cho nhu cầu của bạn"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {needCards.map((card, i) => (
            <NeedPosterCard
              key={card.key}
              title={card.label}
              subtitle={card.subtitle}
              href={card.href}
              imageUrl={card.imageUrl}
              accent={(['green', 'yellow', 'brown'] as const)[i % 3]}
              className="aspect-[3/4]! wrap-anywhere"
            />
          ))}
        </div>
      </section>

      {/* 4. Sản phẩm bán chạy */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)] pb-16 lg:pb-20">
        <SectionHeading
          title="Sản phẩm bán chạy"
          subtitle="Những giải pháp làm sạch hiệu quả vượt trội, đáng tin cậy để giữ cho ngôi nhà luôn sạch thơm qua từng ngày."
        />
        {featuredProducts.length > 0 ? (
          <>
            <ProductGrid products={featuredProducts} />
            <div className="pt-2 text-center">
              <Link
                href={ROUTES.PRODUCTS_ALL}
                className={fuwaButtonClasses({
                  variant: 'primary',
                  size: 'md',
                })}
              >
                TẤT CẢ SẢN PHẨM
              </Link>
            </div>
          </>
        ) : (
          <p role="status" className="text-center text-sm">
            {unavailable
              ? 'Chưa thể tải danh mục. Vui lòng thử lại sau.'
              : 'Chưa có sản phẩm được đăng bán.'}
          </p>
        )}
      </section>

      {/* 5. Full-bleed 50/50 Sức mạnh của Enzymes */}
      <section className="grid w-full md:grid-cols-2">
        <div className="min-h-[320px] w-full overflow-hidden bg-[var(--color-brand-green-tint)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/home/eco-enzyme.webp"
            alt="Thùng lên men vỏ dứa sinh học Eco-Enzyme tại nhà máy FUWA3E"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex items-center bg-[var(--color-brand-yellow-soft)] px-8 py-14 sm:px-14 lg:px-20">
          <div className="max-w-lg space-y-4">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
              SỨC MẠNH CỦA ENZYMES
            </p>
            <h2 className="text-2xl leading-tight font-extrabold text-[var(--color-brand-brown)] sm:text-4xl">
              Điều gì làm nên sự khác biệt của eco-enzymes?
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
              Quá trình lên men vỏ dứa tạo ra phức hợp làm sạch có nguồn gốc
              sinh học, chứa enzyme và các axit hữu cơ. Các thành phần này phân
              giải chất bẩn hữu cơ, loại bỏ mùi khó chịu và làm sạch nhẹ nhàng.
              Kết hợp cùng chất hoạt động bề mặt có nguồn gốc thực vật, sản phẩm
              giúp cuốn trôi các vết bẩn cứng đầu, mang lại hiệu quả làm sạch
              toàn diện.
            </p>
            <div className="pt-2">
              <TrackedLink
                ctaId="explore"
                trackingEnabled={trackingOn}
                href={ROUTES.ECO_ENZYME_PROCESS}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--color-brand-brown)] px-6 text-sm font-bold text-[var(--color-brand-brown)] transition hover:bg-[var(--color-brand-brown)] hover:text-white"
              >
                Khám phá quy trình lên men
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
