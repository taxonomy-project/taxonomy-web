import Link from 'next/link';
import { connection } from 'next/server';
import {
  ArticleCard,
  CountdownTimer,
  fuwaButtonClasses,
  PressQuoteSlider,
  SectionHeading,
} from '@taxonomy/ui';
import { cmsMetadata, publishedEntries } from '@/lib/cms';
import { HOME_CATEGORY_ROWS } from '@/data/home';
import { getArticles } from '@/data/repositories/blog';
import { getHomeContent } from '@/data/repositories/content';
import {
  HomeBannerLink,
  PageTracking,
  TrackedLink,
} from '@/features/analytics/tracking';
import {
  HomeCategoryShowcase,
  HomeReviewSlider,
} from '@/features/home/home-interactive';
import { ProductGrid } from '@/features/catalog/product-grid';
import { pickFeaturedProducts } from '@/features/catalog/featured';
import { getCatalog } from '@/data/repositories/commerce';
import { availableOffers } from '@/data/promotions';
import { OfferBanners } from './special-offers/offers';
import { ROUTES } from '@/lib/routes';
import { analyticsEnabled } from '@/lib/supabase';

export function generateMetadata() {
  return cmsMetadata('/', {});
}

export default async function HomePage() {
  await connection();
  const trackingEnabled = analyticsEnabled();
  const [home, latestArticlesPage, banners, catalog] = await Promise.all([
    getHomeContent(),
    getArticles({ category: 'tat-ca', page: 1, pageSize: 3 }),
    publishedEntries('banner'),
    getCatalog(),
  ]);

  const { products } = catalog;
  const productIdsBySlug = Object.fromEntries(
    products.map((product) => [product.slug, product.id]),
  );
  const featuredProducts = pickFeaturedProducts(products, 3);
  const offers = availableOffers(products);
  const banner = banners.find((item) => item.image);
  const heroImageSrc = banner?.image || home.hero.heroImageUrl;
  const heroImageAlt =
    banner?.alt ||
    banner?.title ||
    'Bộ sản phẩm chế phẩm tẩy rửa sinh học Eco-Enzyme FUWA3E';
  const heroPrimaryHref = banner?.path || home.hero.primaryCta.href;
  const sloganLines = home.hero.slogan.split('\n');
  const rebirthLines = home.rebirthStory.title.split('\n');

  return (
    <div className="w-full overflow-x-clip">
      {trackingEnabled && <PageTracking page="home" />}

      {/* Section 01: Hero Banner (Full-bleed dark green + overlaid left typography) */}
      <section
        aria-label="Banner trang chủ"
        className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-[var(--color-brand-green)] text-white lg:min-h-[680px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroImageSrc}
          alt={heroImageAlt}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[var(--color-brand-green)]/72 lg:bg-transparent lg:bg-gradient-to-r lg:from-[var(--color-brand-green)]/45 lg:via-[var(--color-brand-green)]/15 lg:to-transparent"
        />
        <div className="mx-auto w-full max-w-[var(--container-max)] px-4 py-14 sm:px-8 lg:py-20">
          <div className="max-w-xl space-y-4">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-yellow)] uppercase sm:text-sm">
              {home.hero.eyebrow}
            </p>
            <h1 className="text-[clamp(52px,6.5vw,92px)] leading-none font-extrabold tracking-tight text-white">
              {home.hero.brandMark}
            </h1>
            <p className="text-[clamp(24px,3vw,42px)] leading-tight font-extrabold text-[var(--color-brand-yellow)]">
              {sloganLines.map((line, i) => (
                <span key={line} className="block">
                  {line}
                  {i < sloganLines.length - 1 ? null : ''}
                </span>
              ))}
            </p>
            <p className="max-w-lg pt-1 text-sm leading-relaxed text-white/90 sm:text-base">
              {home.hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <HomeBannerLink
                href={heroPrimaryHref}
                ctaId="buy-now"
                trackingEnabled={trackingEnabled}
                className="inline-flex h-12 items-center rounded-full bg-[var(--color-brand-yellow)] px-8 text-sm font-extrabold tracking-wide text-[var(--color-brand-brown)] uppercase transition hover:bg-[var(--color-brand-yellow-hover)] sm:h-13 sm:text-base"
              >
                {home.hero.primaryCta.label}
              </HomeBannerLink>
              <TrackedLink
                ctaId="learn-more"
                trackingEnabled={trackingEnabled}
                href={home.hero.secondaryCta.href}
                className="inline-flex h-12 items-center rounded-full border-2 border-[var(--color-brand-yellow)] px-7 text-sm font-bold tracking-wide text-white uppercase transition hover:bg-white/15 sm:h-13 sm:text-base"
              >
                {home.hero.secondaryCta.label}
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Khám phá danh mục sản phẩm (3 horizontal bottle rows) */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title="Khám phá danh mục sản phẩm"
          subtitle="Khám phá tất cả các giải pháp làm sạch từ FUWA3E dành cho tổ ấm của bạn."
          className="mb-8 sm:mb-10"
        />
        <HomeCategoryShowcase
          categories={HOME_CATEGORY_ROWS}
          productIdsBySlug={productIdsBySlug}
        />
      </section>

      {/* Section 03: Cam kết của FUWA3E (4 clean icon columns on yellow-soft) */}
      <section className="bg-[var(--color-brand-yellow-soft)] py-16 lg:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-8">
          <SectionHeading
            title="Cam kết của FUWA3E"
            className="mb-12 sm:mb-14"
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {home.commitments.map((item) => (
              <article
                key={item.id}
                className="flex flex-col items-center gap-3 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.iconUrl}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <h3 className="max-w-[14rem] text-lg leading-snug font-extrabold text-[var(--color-brand-green)]">
                  {item.title}
                </h3>
                <p className="max-w-[16rem] text-sm leading-relaxed text-[var(--color-text-body)]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 04: Sản phẩm bán chạy */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title="Sản phẩm bán chạy"
          subtitle="Những giải pháp làm sạch hiệu quả vượt trội, đáng tin cậy để giữ cho ngôi nhà luôn sạch thơm qua từng ngày."
          className="mb-10 sm:mb-12"
        />
        {featuredProducts.length ? (
          <ProductGrid products={featuredProducts} />
        ) : (
          <p role="status" className="text-center">
            {catalog.unavailable
              ? 'Chưa tải được sản phẩm. Vui lòng thử lại sau.'
              : 'Hiện chưa có sản phẩm.'}
          </p>
        )}
        <div className="mt-10 flex justify-center">
          <Link
            href={ROUTES.PRODUCTS_ALL}
            className={fuwaButtonClasses({ variant: 'primary', size: 'md' })}
          >
            TẤT CẢ SẢN PHẨM
          </Link>
        </div>
      </section>

      {/* Section 05: Sức mạnh của Eco-Enzymes (Full-bleed 50/50 split on yellow-soft) */}
      <section className="bg-[var(--color-brand-yellow-soft)]">
        <div className="grid items-stretch lg:grid-cols-2">
          <div className="min-h-[300px] overflow-hidden lg:min-h-[460px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={home.ecoEnzyme.imageUrl}
              alt="Cơ chế làm sạch của Eco-Enzyme FUWA3E"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex items-center px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
            <div className="max-w-xl space-y-5">
              <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-brown)] uppercase sm:text-sm">
                {home.ecoEnzyme.badge}
              </p>
              <h2 className="text-2xl leading-tight font-extrabold text-[var(--color-brand-brown)] sm:text-4xl">
                {home.ecoEnzyme.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                {home.ecoEnzyme.description}
              </p>
              <div className="pt-2">
                <TrackedLink
                  ctaId="explore"
                  trackingEnabled={trackingEnabled}
                  href={home.ecoEnzyme.ctaHref}
                  className={fuwaButtonClasses({
                    variant: 'outline-green',
                    size: 'md',
                  })}
                >
                  {home.ecoEnzyme.ctaLabel}
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 06: Chứng nhận và Giải thưởng (5 direct logos on white) */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title="Chứng nhận và Giải thưởng"
          className="mb-10 sm:mb-12"
        />
        <div className="grid grid-cols-2 items-start gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {home.certifications.map((cert) => (
            <Link
              key={cert.id}
              href={cert.href}
              className="group flex flex-col items-center gap-3 text-center transition hover:-translate-y-1"
            >
              <div className="flex h-24 w-full items-center justify-center sm:h-28">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.imageUrl}
                  alt={cert.fullName}
                  className="max-h-full w-auto object-contain"
                />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-xs leading-snug font-extrabold tracking-wide text-[var(--color-brand-brown)] uppercase sm:text-sm">
                  {cert.fullName}
                </h3>
                {cert.year && (
                  <p className="text-xs font-semibold text-[var(--color-text-body)]">
                    {cert.year}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href={ROUTES.ABOUT_CERTIFICATIONS}
            className="inline-block text-xs font-extrabold tracking-wider text-[var(--color-brand-brown)] uppercase underline underline-offset-4 transition hover:text-[var(--color-brand-green)] sm:text-sm"
          >
            XEM THÊM CHỨNG NHẬN VÀ GIẢI THƯỞNG CỦA CHÚNG TÔI ›
          </Link>
        </div>
      </section>

      {/* Section 07: Phản hồi từ khách hàng (Solid brand yellow slider) */}
      <HomeReviewSlider productIdsBySlug={productIdsBySlug} />

      {/* Section 08: Deal HOT!!! (Header + green CountdownTimer + 2 Figma Combo Cards) */}
      <section
        id="deal-hot"
        className="mx-auto max-w-[var(--container-max)] space-y-8 px-4 py-16 sm:px-8 lg:py-20"
      >
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-[var(--color-brand-brown)] sm:text-4xl">
              Deal HOT!!!
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
              Mua 1 sản phẩm tặng ngay món quà thiết thực cho ngôi nhà của bạn.
              Ưu đãi chỉ áp dụng trong thời gian có hạn!
            </p>
          </div>
          <CountdownTimer />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {[
            {
              id: 'combo-1',
              name: 'COMBO 1',
              originalPrice: '355.000đ',
              price: '195.000đ',
              saveText: 'TIẾT KIỆM\n105.000đ',
              description:
                'Giữ đôi tay sạch khuẩn, dịu nhẹ cả ngày. Mua 1 sản phẩm rửa tay 2L bất kì, nhận thêm 1 món quà thiết thực cho cả nhà.',
              imageUrl: '/images/home/deal-combo-1.webp',
              optionA: 'Nước rửa tay 2L',
              optionB: 'Nước rửa tay dạng bọt 2L',
              gift: 'Lau đa năng 500ml',
              targetSlug: 'nuoc-rua-tay-dang-bot',
            },
            {
              id: 'combo-2',
              name: 'COMBO 2',
              originalPrice: '',
              price: '415.000đ-430.000đ',
              saveText: 'TIẾT KIỆM\n78.000đ',
              description:
                'Giặt sạch, thơm lâu, dịu với da cả nhà. Mua 1 sản phẩm giặt 3,5L bất kì, nhận thêm 1 món quà thiết thực cho căn bếp của bạn.',
              imageUrl: '/images/home/deal-combo-2.webp',
              optionA: 'Nước giặt hương Cam 3,5L',
              optionB: 'Nước giặt Bạc hà 3,5L',
              gift: 'Nước rửa chén 500ml',
              targetSlug: 'nuoc-giat-huong-cam',
            },
          ].map((combo) => {
            const href = productIdsBySlug[combo.targetSlug]
              ? ROUTES.PRODUCT_DETAIL(productIdsBySlug[combo.targetSlug])
              : ROUTES.SPECIAL_OFFERS;
            return (
              <article
                key={combo.id}
                className="flex flex-col justify-between gap-5 rounded-[var(--radius-xl)] bg-[var(--color-brand-yellow-soft)] p-6 shadow-xs sm:p-8"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-[var(--color-brand-brown)] uppercase sm:text-2xl">
                      {combo.name}
                    </h3>
                    <p className="flex items-baseline gap-2 text-lg font-extrabold tabular-nums sm:text-xl">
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
                </div>

                <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={combo.imageUrl}
                    alt={combo.name}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <span className="absolute top-3 right-3 inline-flex flex-col items-center justify-center rounded-full bg-[var(--color-brand-yellow)] px-3.5 py-2 text-center text-[11px] leading-tight font-extrabold whitespace-pre-line text-white shadow-sm">
                    {combo.saveText}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center text-xs font-semibold text-[var(--color-brand-brown)]">
                    <span className="rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-white px-2.5 py-2">
                      {combo.optionA}
                    </span>
                    <span className="font-bold text-[var(--color-text-body)]">
                      hoặc
                    </span>
                    <span className="rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-white px-2.5 py-2">
                      {combo.optionB}
                    </span>
                  </div>

                  <div className="flex items-center overflow-hidden rounded-full bg-[var(--color-brand-green)] p-1 text-xs font-bold">
                    <span className="rounded-full bg-white px-4 py-1 text-[var(--color-brand-green)] uppercase">
                      TẶNG
                    </span>
                    <span className="flex-1 text-center text-white">
                      {combo.gift}
                    </span>
                  </div>

                  <div className="pt-1 text-center">
                    <TrackedLink
                      ctaId="buy-now"
                      trackingEnabled={trackingEnabled}
                      href={href}
                      className={fuwaButtonClasses({
                        variant: 'primary',
                        size: 'md',
                        className: 'w-full min-w-[200px] sm:w-auto',
                      })}
                    >
                      MUA NGAY
                    </TrackedLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {offers.length > 0 && <OfferBanners offers={offers} />}
      </section>

      {/* Section 09: Hành trình tái sinh từ vỏ dứa (Full-bleed photo + right-side cream card) */}
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden lg:min-h-[600px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={home.rebirthStory.imageUrl}
          alt="Hành trình tái sinh vỏ dứa FUWA3E"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="mx-auto w-full max-w-[var(--container-max)] px-4 py-12 sm:px-8 lg:py-16">
          <div className="ml-auto max-w-xl space-y-4 rounded-[var(--radius-xl)] bg-[var(--color-brand-yellow-soft)]/95 p-7 shadow-lg backdrop-blur-xs sm:p-10">
            <p className="text-xs font-extrabold tracking-wider text-[var(--color-brand-brown)] uppercase sm:text-sm">
              {home.rebirthStory.eyebrow}
            </p>
            <h2 className="text-3xl leading-tight font-extrabold text-[var(--color-brand-green)] sm:text-4xl">
              {rebirthLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
              {home.rebirthStory.description}
            </p>
            <div className="pt-2">
              <TrackedLink
                ctaId="learn-more"
                trackingEnabled={trackingEnabled}
                href={home.rebirthStory.ctaHref}
                className={fuwaButtonClasses({
                  variant: 'outline-green',
                  size: 'md',
                })}
              >
                {home.rebirthStory.ctaLabel}
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Bài viết mới nhất */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading title="Bài viết mới nhất" className="mb-10 sm:mb-12" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestArticlesPage.items.map((article) => (
            <ArticleCard
              key={article.id}
              title={article.title}
              category={article.subcategoryLabel}
              date={article.publishedAt}
              excerpt={article.excerpt}
              imageUrl={article.imageUrl}
              href={ROUTES.BLOG_DETAIL(article.slug)}
            />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            href={ROUTES.BLOG}
            className={fuwaButtonClasses({
              variant: 'outline-green',
              size: 'md',
            })}
          >
            TẤT CẢ BÀI VIẾT
          </Link>
        </div>
      </section>

      {/* Section 11: Báo chí nói về FUWA3E (Full-bleed yellow-soft) */}
      <PressQuoteSlider
        quotes={home.pressQuotes}
        className="rounded-none py-14 lg:py-16"
      />
    </div>
  );
}
