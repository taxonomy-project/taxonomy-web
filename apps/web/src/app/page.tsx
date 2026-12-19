import Link from 'next/link';
import { connection } from 'next/server';
import {
  ArticleCard,
  FuwaButton,
  PressQuoteSlider,
  SectionHeading,
} from '@taxonomy/ui';
import { getArticles, getHomeContent } from '@/data/repositories/content';
import { PageTracking } from '@/features/analytics/tracking';
import {
  HomeBestSellersGrid,
  HomeCategoryShowcase,
  HomeDealHotSection,
  HomeReviewSection,
} from '@/features/home/home-interactive';
import { ROUTES } from '@/lib/routes';
import { analyticsEnabled } from '@/lib/supabase';

export default async function HomePage() {
  await connection();
  const trackingEnabled = analyticsEnabled();
  const [home, latestArticlesPage] = await Promise.all([
    getHomeContent(),
    getArticles({ category: 'tat-ca', page: 1, pageSize: 3 }),
  ]);

  return (
    <div className="w-full overflow-x-clip">
      {trackingEnabled && <PageTracking page="home" />}

      {/* Section 02: Hero */}
      <section className="relative bg-gradient-to-br from-[var(--color-brand-green)] via-[#3f6a29] to-[var(--color-brand-brown)] text-white">
        <div className="mx-auto grid max-w-[var(--container-max)] items-center gap-10 px-4 py-14 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
          <div className="space-y-6">
            <p className="inline-flex items-center rounded-full bg-white/15 px-4 py-1.5 text-xs font-extrabold tracking-widest text-[var(--color-brand-yellow)] uppercase backdrop-blur-xs">
              {home.hero.eyebrow}
            </p>
            <h1 className="text-[clamp(48px,7.2vw,112px)] leading-[1.05] font-extrabold tracking-tight text-[var(--color-brand-yellow)]">
              {home.hero.brandMark}
            </h1>
            <p className="text-[clamp(24px,3vw,44px)] leading-tight font-bold text-white">
              {home.hero.slogan}
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {home.hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href={home.hero.primaryCta.href}>
                <FuwaButton variant="primary" size="lg">
                  {home.hero.primaryCta.label}
                </FuwaButton>
              </Link>
              <Link href={home.hero.secondaryCta.href}>
                <FuwaButton variant="outline-light" size="lg">
                  {home.hero.secondaryCta.label}
                </FuwaButton>
              </Link>
            </div>

            <dl className="grid gap-4 pt-6 sm:grid-cols-3">
              {home.hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[var(--radius-md)] border border-white/15 bg-white/10 p-4 backdrop-blur-xs"
                >
                  <dt className="text-2xl font-extrabold text-[var(--color-brand-yellow)] sm:text-3xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-white/85 sm:text-sm">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[var(--radius-xl)] border-4 border-white/20 bg-white/10 p-3 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={home.hero.heroImageUrl}
                alt="Bộ sản phẩm chế phẩm tẩy rửa sinh học Eco-Enzyme FUWA3E"
                className="aspect-[5/4] w-full rounded-[var(--radius-lg)] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Danh mục sản phẩm (3 hàng interactive) */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title="Danh mục sản phẩm"
          subtitle="14 giải pháp làm sạch sinh học từ Eco-Enzyme vỏ dứa đáp ứng trọn vẹn 3 nhu cầu thiết yếu trong mọi gia đình."
          className="mb-10 sm:mb-12"
        />
        <HomeCategoryShowcase categories={home.categories} />
      </section>

      {/* Section 04: Cam kết FUWA3E */}
      <section className="bg-[var(--color-brand-yellow-soft)] py-16 lg:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-8">
          <SectionHeading
            title="Cam kết từ FUWA3E"
            subtitle="4 chuẩn mực xuyên suốt từ nông trại vỏ dứa Thanh Hóa đến từng giọt sản phẩm trên tay gia đình bạn."
            className="mb-10 sm:mb-12"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {home.commitments.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-xs transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-brand-green-tint)] text-base font-extrabold text-[var(--color-brand-green)]">
                  {item.number}
                </span>
                <h3 className="text-lg font-bold text-[var(--color-brand-brown)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05: Sản phẩm bán chạy */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title="Sản phẩm bán chạy"
          subtitle="Bộ 3 sản phẩm được hàng trăm nghìn gia đình Việt tin chọn để bắt đầu hành trình tẩy rửa sinh học."
          className="mb-10 sm:mb-12"
        />
        <HomeBestSellersGrid products={home.bestSellers} />
        <div className="mt-10 flex justify-center">
          <Link href={ROUTES.PRODUCTS_ALL}>
            <FuwaButton variant="outline-green" size="md">
              XEM TẤT CẢ 14 SẢN PHẨM
            </FuwaButton>
          </Link>
        </div>
      </section>

      {/* Section 06: Sức mạnh của Eco-Enzymes */}
      <section className="bg-[var(--color-brand-yellow-soft)] py-16 lg:py-20">
        <div className="mx-auto grid max-w-[var(--container-max)] items-center gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-[var(--radius-xl)] bg-white p-3 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={home.ecoEnzyme.imageUrl}
              alt="Cơ chế làm sạch của Eco-Enzyme FUWA3E"
              className="aspect-[4/3] w-full rounded-[var(--radius-lg)] object-cover"
            />
          </div>

          <div className="space-y-5">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
              {home.ecoEnzyme.badge}
            </p>
            <h2 className="text-2xl leading-tight font-bold text-[var(--color-brand-brown)] sm:text-4xl">
              {home.ecoEnzyme.title}
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-text-body)]">
              {home.ecoEnzyme.description}
            </p>
            <ul className="space-y-2.5 text-sm font-medium text-[var(--color-text-strong)] sm:text-base">
              {home.ecoEnzyme.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-xs font-bold text-white"
                  >
                    ✓
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href={home.ecoEnzyme.ctaHref}>
                <FuwaButton variant="solid-green" size="md">
                  {home.ecoEnzyme.ctaLabel}
                </FuwaButton>
              </Link>
              <Link href={ROUTES.ECO_ENZYME_PROCESS}>
                <FuwaButton variant="outline-green" size="md">
                  QUY TRÌNH LÊN MEN 90 NGÀY
                </FuwaButton>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 07: Chứng nhận kiểm định */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title="Chứng nhận chất lượng & an toàn"
          subtitle="Được kiểm chứng độc lập bởi các tổ chức uy tín trong nước và quốc tế."
          className="mb-10 sm:mb-12"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {home.certifications.map((cert) => (
            <Link
              key={cert.id}
              href={cert.href}
              className="group flex flex-col items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 text-center transition hover:-translate-y-1 hover:border-[var(--color-brand-green)] hover:shadow-md"
            >
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-brand-yellow-soft)] text-sm font-extrabold text-[var(--color-brand-green)] ring-2 ring-[var(--color-brand-green-light)] transition group-hover:bg-[var(--color-brand-green)] group-hover:text-white">
                {cert.shortName}
              </span>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[var(--color-brand-brown)] sm:text-base">
                  {cert.fullName}
                </h3>
                <p className="text-xs font-medium text-[var(--color-text-secondary)]">
                  {cert.year}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link href={ROUTES.ABOUT_CERTIFICATIONS}>
            <FuwaButton variant="outline-green" size="sm">
              XEM CHI TIẾT CHỨNG NHẬN &amp; GIẢI THƯỞNG
            </FuwaButton>
          </Link>
        </div>
      </section>

      {/* Section 08: Phản hồi khách hàng (ReviewCarousel + Audit Fix §6.3) */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-6 sm:px-8">
        <HomeReviewSection reviews={home.reviews} />
      </section>

      {/* Section 09: Deal HOT!!! */}
      <section
        id="deal-hot"
        className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-8 lg:py-20"
      >
        <HomeDealHotSection
          title={home.dealHot.title}
          subtitle={home.dealHot.subtitle}
          countdownSeconds={home.dealHot.countdownSeconds}
          combos={home.dealHot.combos}
        />
      </section>

      {/* Section 10: Hành trình tái sinh */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-8 sm:px-8">
        <div className="grid items-center gap-8 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-brand-yellow-soft)] p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
          <div className="space-y-5">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
              {home.rebirthStory.eyebrow}
            </p>
            <h2 className="text-2xl leading-tight font-bold text-[var(--color-brand-brown)] sm:text-4xl">
              {home.rebirthStory.title}
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-text-body)]">
              {home.rebirthStory.description}
            </p>
            <dl className="grid gap-3 pt-1 sm:grid-cols-3">
              {home.rebirthStory.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[var(--radius-md)] bg-white/90 p-3.5"
                >
                  <dt className="text-xl font-extrabold text-[var(--color-brand-green)]">
                    {item.value}
                  </dt>
                  <dd className="mt-0.5 text-xs font-medium text-[var(--color-text-body)]">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="pt-2">
              <Link href={home.rebirthStory.ctaHref}>
                <FuwaButton variant="solid-green" size="md">
                  {home.rebirthStory.ctaLabel}
                </FuwaButton>
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[var(--radius-lg)] bg-white p-2.5 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={home.rebirthStory.imageUrl}
              alt="Hành trình tái sinh vỏ dứa FUWA3E"
              className="aspect-[3/2] w-full rounded-[var(--radius-md)] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section 11: Tin tức & Cẩm nang */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title="Tin tức & Cẩm nang sống xanh"
          subtitle="Kiến thức đọc nhãn thành phần, mẹo vệ sinh nhà cửa an toàn và câu chuyện hành trình tái sinh vỏ dứa."
          className="mb-10 sm:mb-12"
        />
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
          <Link href={ROUTES.BLOG}>
            <FuwaButton variant="outline-green" size="md">
              XEM TẤT CẢ 32 BÀI VIẾT
            </FuwaButton>
          </Link>
        </div>
      </section>

      {/* Section 12: Báo chí nói về FUWA3E */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 pb-16 sm:px-8 lg:pb-20">
        <PressQuoteSlider quotes={home.pressQuotes} />
      </section>
    </div>
  );
}
