import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BlogCategoryCard,
  fuwaButtonClasses,
  SectionHeading,
} from '@taxonomy/ui';
import { PageTracking, TrackedLink } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';
import { getBlogHubData } from '@/data/repositories/blog';
import { ROUTES } from '@/lib/routes';

import { cmsMetadata } from '@/lib/cms';
export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(ROUTES.BLOG, {
    title: 'Bài viết & Cẩm nang sống xanh',
    description:
      'Kho kiến thức về cẩm nang sản phẩm tẩy rửa sinh học, mẹo vệ sinh nhà cửa an toàn và tin tức cộng đồng FUWA3E.',
  });
}

export default async function BlogHubPage() {
  const { featured, latest, categories, totalArticles } =
    await getBlogHubData();

  const trackingOn = analyticsEnabled();

  return (
    <div className="w-full">
      {trackingOn && <PageTracking page="content" />}
      {/* 02_Bài viết nổi bật & Bài viết mới nhất */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Featured Article (Left) */}
          <article className="group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] transition hover:shadow-md">
            <Link
              href={ROUTES.BLOG_DETAIL(featured.slug)}
              className="flex h-full flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--color-brand-yellow-soft)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.imageUrl}
                  alt={featured.coverAlt || featured.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:p-8">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold sm:text-sm">
                    <span className="rounded-full bg-[var(--color-brand-yellow)] px-3 py-1 text-[var(--color-brand-brown)] uppercase">
                      Bài viết nổi bật
                    </span>
                    <span className="text-[var(--color-brand-green)]">
                      {featured.subcategoryLabel}
                    </span>
                    <span className="text-[var(--color-text-muted)]">•</span>
                    <span className="text-[var(--color-text-secondary)]">
                      {featured.publishedAt}
                    </span>
                  </div>
                  <h1 className="text-2xl leading-snug font-extrabold text-[var(--color-brand-brown)] transition group-hover:text-[var(--color-brand-green)] sm:text-3xl">
                    {featured.title}
                  </h1>
                  <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                    {featured.excerpt}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[var(--color-brand-green)]">
                  Đọc bài viết →
                </span>
              </div>
            </Link>
          </article>

          {/* Latest 3 Articles (Right) */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--color-brand-brown)]/30 pb-3">
                <h2 className="text-2xl font-extrabold text-[var(--color-brand-brown)] sm:text-3xl">
                  Bài viết mới nhất
                </h2>
                <Link
                  href={ROUTES.BLOG_ALL}
                  className="text-sm font-bold text-[var(--color-brand-green)] hover:underline"
                >
                  Xem tất cả ({totalArticles}) →
                </Link>
              </div>

              <div className="mt-5 divide-y divide-[var(--color-border-subtle)]">
                {latest.map((article) => (
                  <article key={article.id} className="py-4 first:pt-0">
                    <Link
                      href={ROUTES.BLOG_DETAIL(article.slug)}
                      className="group grid items-center gap-4 sm:grid-cols-[140px_1fr]"
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-bg-subtle)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={article.imageUrl}
                          alt={article.coverAlt || article.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-xs font-bold text-[var(--color-brand-green)]">
                          {article.subcategoryLabel} • {article.publishedAt}
                        </p>
                        <h3 className="line-clamp-2 text-base leading-snug font-bold text-[var(--color-brand-brown)] transition group-hover:text-[var(--color-brand-green)] sm:text-lg">
                          {article.title}
                        </h3>
                        <p className="line-clamp-2 text-xs leading-relaxed text-[var(--color-text-body)] sm:text-sm">
                          {article.excerpt}
                        </p>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>

            <div className="flex justify-start">
              <TrackedLink
                ctaId="explore"
                trackingEnabled={trackingOn}
                href={ROUTES.BLOG_ALL}
                className={fuwaButtonClasses({
                  variant: 'solid-green',
                  size: 'md',
                })}
              >
                KHÁM PHÁ TOÀN BỘ {totalArticles} BÀI VIẾT
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      {/* 03_Danh mục bài viết (4 BlogCategoryCard) */}
      <section className="bg-[var(--color-brand-yellow-soft)]/50 py-14 lg:py-20">
        <div className="mx-auto max-w-[var(--container-max)] space-y-10 px-4 sm:px-8">
          <SectionHeading
            title="Khám phá danh mục bài viết"
            subtitle="Chọn chuyên mục phù hợp để đọc nhanh hướng dẫn đọc nhãn thành phần, mẹo vệ sinh xanh và tin tức FUWA3E."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {categories.map((cat) => (
              <BlogCategoryCard
                key={cat.slug}
                title={cat.title}
                description={cat.description}
                href={cat.href}
                imageUrl={cat.imageUrl}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
