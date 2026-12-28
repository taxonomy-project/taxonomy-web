import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumb, fuwaButtonClasses } from '@taxonomy/ui';
import { cmsMetadata } from '@/lib/cms';
import { analyticsEnabled } from '@/lib/supabase';
import { InlineText } from '@/features/blog/inline-text';
import {
  getArticleBySlug,
  getArticles,
  getBlogTaxonomy,
  getRelatedArticles,
} from '@/data/repositories/blog';
import { BlogDetailTocClient } from '@/features/blog/blog-detail-toc-client';
import { BlogListingClient } from '@/features/blog/blog-listing-client';
import { PageTracking, TrackedLink } from '@/features/analytics/tracking';
import { isBlogCategorySlug, ROUTES } from '@/lib/routes';

interface BlogSlugPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sub?: string; q?: string; page?: string }>;
}

export async function generateMetadata({
  params,
}: BlogSlugPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (isBlogCategorySlug(slug)) {
    const { categoryLabels } = getBlogTaxonomy();
    const label = categoryLabels[slug];
    return cmsMetadata(ROUTES.BLOG_CATEGORY(slug), {
      title: label,
      description: `Danh sách bài viết chuyên mục ${label} tại FUWA3E — kiến thức tẩy rửa sinh học và lối sống xanh.`,
    });
  }

  const article = await getArticleBySlug(slug);
  if (!article) {
    return { title: 'Không tìm thấy bài viết' };
  }

  return cmsMetadata(ROUTES.BLOG_DETAIL(slug), {
    title: article.title,
    description: article.excerpt,
    openGraph: article.openGraph,
  });
}

export default async function BlogSlugDispatcherPage({
  params,
  searchParams,
}: BlogSlugPageProps) {
  const { slug } = await params;

  // 1) Category listing mode: /bai-viet/{tat-ca,cam-nang,meo-vat,tin-tuc}
  if (isBlogCategorySlug(slug)) {
    const query = await searchParams;
    const { categoryLabels, subcategories } = getBlogTaxonomy();
    const allInCategory = await getArticles({
      category: slug,
      page: 1,
      pageSize: Number.MAX_SAFE_INTEGER,
    });
    const parsedPage = Number.parseInt(query.page ?? '1', 10);

    return (
      <BlogListingClient
        category={slug}
        categoryTitle={categoryLabels[slug]}
        articles={allInCategory.items.map(
          ({
            id,
            slug,
            title,
            subcategory,
            categoryLabel,
            subcategoryLabel,
            publishedAt,
            excerpt,
            imageUrl,
          }) => ({
            id,
            slug,
            title,
            subcategory,
            categoryLabel,
            subcategoryLabel,
            publishedAt,
            excerpt,
            imageUrl,
          }),
        )}
        subcategories={subcategories}
        initialSubcategory={query.sub ?? ''}
        initialQuery={query.q ?? ''}
        initialPage={
          Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1
        }
        pageSize={9}
      />
    );
  }

  // 2) Article detail mode: /bai-viet/[article-slug] — Exact 3-column Figma layout
  const article = await getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const related = await getRelatedArticles(article, 3);
  const tags =
    article.tags && article.tags.length > 0
      ? article.tags
      : ['Eco-enzyme', 'FUWA3E', article.subcategoryLabel];

  return (
    <div className="w-full bg-[var(--color-bg-surface)] py-8 lg:py-12">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-8">
        {/* Top Centered Pill Breadcrumb */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] px-5 py-2">
            <Breadcrumb
              items={[
                { label: 'Trang chủ', href: ROUTES.HOME },
                { label: 'Bài viết', href: ROUTES.BLOG },
                {
                  label: article.categoryLabel,
                  href: ROUTES.BLOG_CATEGORY(article.category),
                },
                { label: article.subcategoryLabel },
              ]}
            />
          </div>
        </div>

        {/* 3-Column Figma Article Grid: Left TOC | Center Story | Right Related & Tags */}
        <div className="grid items-start gap-8 lg:grid-cols-[240px_minmax(0,1fr)_250px] xl:grid-cols-[260px_minmax(0,1fr)_270px] xl:gap-10">
          {/* Left Column: Sticky Soft-Yellow TOC */}
          <div className="hidden lg:block">
            <BlogDetailTocClient
              headings={article.headings}
              variant="desktop"
            />
          </div>

          {/* Center Column: Full Article Story */}
          <article className="min-w-0 space-y-5">
            <header className="space-y-3 border-b border-[var(--color-border-subtle)] pb-5">
              <h1 className="text-2xl leading-tight font-extrabold text-[var(--color-brand-brown)] uppercase sm:text-3xl">
                {article.title}
              </h1>
              <p className="text-xs font-medium text-[var(--color-text-secondary)]">
                {article.author} | {article.publishedAt}
              </p>
              {article.excerpt && (
                <p className="pt-1 text-sm leading-relaxed font-bold text-[var(--color-text-strong)] italic sm:text-base">
                  {article.excerpt}
                </p>
              )}
            </header>

            {/* Mobile Collapsible TOC */}
            {article.headings.length > 0 && (
              <BlogDetailTocClient
                headings={article.headings}
                variant="mobile"
              />
            )}

            {/* Content Blocks */}
            <div className="space-y-4">
              {article.blocks.map((block, index) => {
                if (block.type === 'heading') {
                  if (block.level === 2) {
                    return (
                      <h2
                        key={`${block.id}-${index}`}
                        id={block.id}
                        className="scroll-mt-28 pt-5 text-lg leading-snug font-extrabold text-[var(--color-brand-brown)] sm:text-xl"
                      >
                        {block.text}
                      </h2>
                    );
                  }
                  return (
                    <h3
                      key={`${block.id}-${index}`}
                      id={block.id}
                      className="scroll-mt-28 pt-2 text-base leading-snug font-bold text-[var(--color-brand-brown)] sm:text-lg"
                    >
                      {block.text}
                    </h3>
                  );
                }

                if (block.type === 'paragraph') {
                  return (
                    <p
                      key={index}
                      className="text-sm leading-relaxed text-[var(--color-text-strong)] sm:text-[15px]"
                    >
                      <InlineText text={block.text} />
                    </p>
                  );
                }

                if (block.type === 'list') {
                  if (block.ordered) {
                    return (
                      <ol
                        key={index}
                        className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text-strong)] sm:text-[15px]"
                      >
                        {block.items.map((item, idx) => (
                          <li key={idx}>
                            <InlineText text={item} />
                          </li>
                        ))}
                      </ol>
                    );
                  }
                  return (
                    <ul
                      key={index}
                      className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text-strong)] sm:text-[15px]"
                    >
                      {block.items.map((item, idx) => (
                        <li key={idx}>
                          <InlineText text={item} />
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === 'table') {
                  return (
                    <div
                      key={index}
                      className="my-5 overflow-x-auto rounded-[var(--radius-md)] border border-[var(--color-border-subtle)]"
                    >
                      <table className="w-full border-collapse text-left text-xs sm:text-sm">
                        <thead className="bg-[var(--color-brand-green-tint)] text-[var(--color-brand-brown)]">
                          <tr>
                            {block.headers.map((header, hIdx) => (
                              <th
                                key={hIdx}
                                className="border-b border-[var(--color-border-subtle)] px-3.5 py-2.5 font-bold"
                              >
                                <InlineText text={header} />
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--color-border-subtle)] bg-white">
                          {block.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className="px-3.5 py-2.5 align-top leading-relaxed text-[var(--color-text-strong)]"
                                >
                                  <InlineText text={cell} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }

                if (block.type === 'image') {
                  return (
                    <figure key={index} className="my-5 space-y-2">
                      <div className="overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-bg-subtle)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={block.src}
                          alt={block.alt}
                          className="max-h-[460px] w-full object-contain"
                        />
                      </div>
                      {block.caption && (
                        <figcaption className="px-2 text-center text-xs text-[var(--color-text-secondary)] italic">
                          {block.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                }

                return (
                  <aside
                    key={index}
                    className="rounded-[var(--radius-md)] border-l-4 border-[var(--color-brand-green)] bg-[var(--color-brand-green-tint)] p-4 sm:p-5"
                  >
                    {block.title && (
                      <p className="text-xs font-extrabold tracking-wide text-[var(--color-brand-green)] uppercase">
                        {block.title}
                      </p>
                    )}
                    <p className="mt-1 text-sm leading-relaxed font-medium text-[var(--color-text-strong)]">
                      <InlineText text={block.text} />
                    </p>
                  </aside>
                );
              })}
            </div>

            {/* Bottom Back / Explore CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border-subtle)] pt-6">
              {analyticsEnabled() && <PageTracking page="content" />}
              <Link
                href={ROUTES.BLOG_CATEGORY(article.category)}
                className={fuwaButtonClasses({
                  variant: 'outline-green',
                  size: 'sm',
                })}
              >
                ← QUAY LẠI {article.categoryLabel.toUpperCase()}
              </Link>
              <TrackedLink
                ctaId="explore"
                href={ROUTES.PRODUCTS}
                className={fuwaButtonClasses({
                  variant: 'primary',
                  size: 'sm',
                })}
              >
                KHÁM PHÁ SẢN PHẨM FUWA3E
              </TrackedLink>
            </div>
          </article>

          {/* Right Column: Sticky Related Articles + Keyword Tags */}
          <aside className="space-y-6 lg:sticky lg:top-24">
            {related.length > 0 && (
              <div className="space-y-4">
                <h2 className="border-b-2 border-[var(--color-brand-green)] pb-2 text-sm font-extrabold text-[var(--color-brand-brown)]">
                  Bài viết liên quan
                </h2>
                <div className="space-y-3.5">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      href={ROUTES.BLOG_DETAIL(item.slug)}
                      className="group grid grid-cols-[76px_1fr] items-start gap-3"
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-bg-subtle)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <p className="text-[11px] font-medium text-[var(--color-text-secondary)]">
                          {item.subcategoryLabel} · {item.publishedAt}
                        </p>
                        <h3 className="line-clamp-3 text-xs leading-snug font-bold text-[var(--color-brand-brown)] transition group-hover:text-[var(--color-brand-green)]">
                          {item.title}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3">
              <h2 className="border-b-2 border-[var(--color-brand-green)] pb-2 text-sm font-extrabold text-[var(--color-brand-brown)]">
                Từ khoá
              </h2>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`${ROUTES.BLOG_ALL}?q=${encodeURIComponent(tag)}`}
                    className="rounded-[var(--radius-sm)] bg-[var(--color-brand-green-tint)] px-3 py-1.5 text-xs font-semibold text-[var(--color-brand-green)] transition hover:bg-[var(--color-brand-green)] hover:text-white"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
