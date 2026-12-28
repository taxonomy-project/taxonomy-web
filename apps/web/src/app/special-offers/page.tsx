import Link from 'next/link';
import {
  Breadcrumb,
  CountdownTimer,
  fuwaButtonClasses,
  SectionHeading,
} from '@taxonomy/ui';
import { PageTracking, TrackedLink } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';
import { cmsMetadata } from '@/lib/cms';
import { availableOffers, dailyCategory, purchasable } from '@/data/promotions';
import { getCatalog } from '@/data/repositories/commerce';
import { ProductGrid } from '@/features/catalog/product-grid';
import { OfferBanners } from './offers';
import { ROUTES } from '@/lib/routes';

export function generateMetadata() {
  return cmsMetadata('/special-offers', { title: 'Special Offers — Ưu đãi' });
}

const SPECIAL_COMBOS = [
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

export default async function OffersRoute() {
  const { products } = await getCatalog();
  const offers = availableOffers(products);
  const eligible = products.filter(purchasable);
  const daily = eligible.filter(
    (product) => product.category === dailyCategory,
  );
  const idBySlug = new Map(products.map((p) => [p.slug, p.id]));

  const trackingOn = analyticsEnabled();

  return (
    <div className="w-full bg-[var(--color-bg-surface)]">
      {trackingOn && <PageTracking page="content" />}
      {/* 1. Dark-Green Special Offers Hero matching special-offers.webp */}
      <section className="relative overflow-hidden bg-[var(--color-brand-green)] text-white">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)] pt-4">
          <Breadcrumb
            tone="light"
            items={[
              { label: 'Trang chủ', href: ROUTES.HOME },
              { label: 'Special Offers' },
            ]}
          />
        </div>
        <div className="mx-auto grid max-w-[var(--container-max)] items-center gap-8 px-[var(--container-pad)] py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-14">
          <div className="space-y-4">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-yellow)] uppercase">
              ƯU ĐÃI ĐẶC BIỆT
            </p>
            <h1 className="text-5xl leading-none font-black tracking-tight text-white sm:text-6xl">
              FUWA3E
            </h1>
            <p className="text-2xl leading-snug font-extrabold text-[var(--color-brand-yellow)] sm:text-3xl">
              Sạch tự nhiên
              <br />
              Tiết kiệm cho cả nhà
            </p>
            <p className="max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
              Mua combo vệ sinh hằng ngày, nhận thêm quà tặng thiết thực cho
              ngôi nhà của bạn!
            </p>
            <div className="flex items-baseline gap-3">
              <span className="text-base text-white/70 line-through">
                355.000đ
              </span>
              <span className="text-3xl font-black text-[var(--color-sale)] sm:text-4xl">
                195.000đ
              </span>
            </div>
            <div className="pt-2">
              <TrackedLink
                ctaId="buy-now"
                trackingEnabled={trackingOn}
                href="#deal-hot"
                className={fuwaButtonClasses({
                  variant: 'primary',
                  size: 'md',
                })}
              >
                MUA NGAY
              </TrackedLink>
            </div>
          </div>

          <div className="overflow-hidden rounded-[var(--radius-xl)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/home/special-banner-1.webp"
              alt="Ưu đãi đặc biệt FUWA3E"
              className="mx-auto max-h-[380px] w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* 2. Deal HOT!!! + Countdown + 2 Combo Cards */}
      <section
        id="deal-hot"
        className="scroll-mt-24 bg-[var(--color-bg-subtle)] py-14 lg:py-18"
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
            {SPECIAL_COMBOS.map((combo) => {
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

      {/* 3. Three Alternating 50/50 Promo Showcase Blocks matching special-offers.webp */}
      <section className="w-full">
        {/* Block A: Text Left | Photo Right */}
        <div className="grid md:grid-cols-2">
          <div className="flex flex-col items-center justify-center gap-4 bg-[var(--color-bg-subtle)] px-8 py-14 text-center">
            <h2 className="max-w-sm text-2xl font-extrabold text-[var(--color-brand-green)] sm:text-3xl">
              Khám phá khuyến mãi mỗi ngày của chúng mình
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Giới hạn số lượng và thời gian. Ưu đãi toàn quốc!
            </p>
            <Link
              href="#voucher-offers"
              className="mt-2 inline-flex min-h-10 items-center justify-center rounded-full border border-[var(--color-brand-brown)] px-6 text-xs font-bold text-[var(--color-brand-brown)] transition hover:bg-[var(--color-brand-brown)] hover:text-white"
            >
              Xem khuyến mãi hôm nay
            </Link>
          </div>
          <div className="min-h-[300px] overflow-hidden bg-[var(--color-brand-green-tint)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/home/voucher-1.webp"
              alt="Khuyến mãi mỗi ngày FUWA3E"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Block B: Photo Left | Text Right */}
        <div className="grid md:grid-cols-2">
          <div className="min-h-[300px] overflow-hidden bg-[var(--color-brand-yellow-soft)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/home/voucher-2.webp"
              alt="Tiết kiệm lên đến 39% khi chọn dung tích lớn"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col items-center justify-center gap-4 bg-[var(--color-bg-subtle)] px-8 py-14 text-center">
            <h2 className="max-w-sm text-2xl font-extrabold text-[var(--color-brand-green)] sm:text-3xl">
              Tiết kiệm lên đến 39%
            </h2>
            <p className="max-w-xs text-sm text-[var(--color-text-secondary)]">
              Chọn dung tích lớn, tiết kiệm hơn cho nhu cầu chăm sóc nhà cửa mỗi
              ngày.
            </p>
            <Link
              href={ROUTES.PRODUCTS_ALL}
              className="mt-2 inline-flex min-h-10 items-center justify-center rounded-full border border-[var(--color-brand-brown)] px-6 text-xs font-bold text-[var(--color-brand-brown)] transition hover:bg-[var(--color-brand-brown)] hover:text-white"
            >
              Xem tất cả sản phẩm
            </Link>
          </div>
        </div>

        {/* Block C: Text Left | Photo Right */}
        <div className="grid md:grid-cols-2">
          <div className="flex flex-col items-center justify-center gap-4 bg-[var(--color-bg-subtle)] px-8 py-14 text-center">
            <h2 className="max-w-sm text-2xl font-extrabold text-[var(--color-brand-green)] sm:text-3xl">
              Mua 3, giảm thêm 15%
            </h2>
            <p className="max-w-xs text-sm text-[var(--color-text-secondary)]">
              Chọn 3 sản phẩm thuộc chương trình để nhận thêm 15% ưu đãi khi mua
              sắm.
            </p>
            <TrackedLink
              ctaId="buy-now"
              trackingEnabled={trackingOn}
              href={ROUTES.PRODUCT_CATEGORY('ve-sinh-hang-ngay')}
              className="mt-2 inline-flex min-h-10 items-center justify-center rounded-full border border-[var(--color-brand-brown)] px-6 text-xs font-bold text-[var(--color-brand-brown)] transition hover:bg-[var(--color-brand-brown)] hover:text-white"
            >
              Mua ngay
            </TrackedLink>
          </div>
          <div className="min-h-[300px] overflow-hidden bg-[var(--color-brand-green-tint)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/home/voucher-3.webp"
              alt="Mua 3 giảm thêm 15% sản phẩm vệ sinh hàng ngày"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4. Interactive Vouchers + Eligible Daily Products */}
      {offers.length > 0 && (
        <section
          id="voucher-offers"
          className="mx-auto max-w-[var(--container-max)] scroll-mt-24 space-y-12 px-[var(--container-pad)] py-14 lg:py-18"
        >
          <OfferBanners offers={offers} />
          <div className="space-y-8">
            <SectionHeading
              title={
                daily.length
                  ? 'Sản phẩm Vệ sinh hàng ngày — Mua 3 giảm 15%'
                  : 'Sản phẩm áp dụng mã FUWA10'
              }
              subtitle={
                daily.length
                  ? 'Chọn từ 3 sản phẩm trong nhóm này để được tự động giảm 15% khi đặt hàng.'
                  : 'Nhập mã FUWA10 khi đặt hàng để được giảm 10%.'
              }
            />
            <ProductGrid products={daily.length ? daily : eligible} />
          </div>
        </section>
      )}

      {/* 5. Newsletter Registration Strip matching special-offers.webp bottom */}
      <section className="bg-[var(--color-brand-yellow-soft)]/70 py-14">
        <div className="mx-auto grid max-w-[var(--container-max)] items-center gap-10 px-[var(--container-pad)] lg:grid-cols-2">
          <div className="overflow-hidden rounded-[var(--radius-xl)] bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about/story-journey-3.webp"
              alt="Đăng ký nhận ưu đãi 15% từ FUWA3E"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-brown)] uppercase">
              CHÀO MỪNG ĐẾN VỚI FUWA3E
            </p>
            <h2 className="text-3xl leading-tight font-extrabold text-[var(--color-brand-yellow)] sm:text-4xl">
              Đăng ký tài khoản để đặt hàng &amp; nhập mã FUWA10 giảm 10%
            </h2>
            <p className="text-sm text-[var(--color-text-body)]">
              Nhập mã FUWA10 giảm ngay 10% khi đặt hàng và tự động giảm thêm 15%
              khi mua từ 3 sản phẩm Vệ sinh hàng ngày.
            </p>
            <div className="space-y-3 pt-2">
              <Link
                href={ROUTES.ACCOUNT}
                className={fuwaButtonClasses({
                  variant: 'primary',
                  size: 'md',
                })}
              >
                ĐĂNG KÝ NGAY
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
