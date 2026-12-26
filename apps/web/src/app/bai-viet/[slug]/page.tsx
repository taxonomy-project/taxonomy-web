import { cmsMetadata } from '@/lib/cms';
import { InlineText } from '@/features/blog/inline-text';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArticleCard,
  Breadcrumb,
  FuwaButton,
  SectionHeading,
} from '@taxonomy/ui';
import {
  getArticleBySlug,
  getArticles,
  getBlogTaxonomy,
  getRelatedArticles,
} from '@/data/repositories/blog';
import { BlogDetailTocClient } from '@/features/blog/blog-detail-toc-client';
import { BlogListingClient } from '@/features/blog/blog-listing-client';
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

  // 2) Article detail mode: /bai-viet/[article-slug]
  const article = await getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const related = await getRelatedArticles(article, 3);

  return (
    <div className="w-full">
      {/* Top Breadcrumb + Article Header */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-brand-yellow-soft)]/55 py-10 lg:py-14">
        <div className="mx-auto max-w-[var(--container-max)] space-y-5 px-4 sm:px-8">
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

          <h1 className="max-w-4xl text-[clamp(26px,3.2vw,42px)] leading-tight font-extrabold text-[var(--color-brand-brown)]">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-[var(--color-text-secondary)]">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[var(--color-brand-green)] ring-1 ring-[var(--color-border-subtle)]">
              {article.subcategoryLabel}
            </span>
            <span>Tác giả: {article.author}</span>
            <span aria-hidden="true">•</span>
            <span>Ngày đăng: {article.publishedAt}</span>
            <span aria-hidden="true">•</span>
            <span>Thời gian đọc: {article.readTimeMinutes} phút</span>
          </div>
        </div>
      </section>

      {/* 2-column Body + Sticky TOC */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-12 sm:px-8 lg:py-16">
        <div
          className={
            article.headings.length
              ? 'grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12'
              : 'mx-auto max-w-4xl'
          }
        >
          <article className="space-y-6">
            {/* Mobile Collapsible TOC */}
            {article.headings.length > 0 && (
              <BlogDetailTocClient
                headings={article.headings}
                variant="mobile"
              />
            )}

            {/* Content Blocks */}
            {article.blocks.map((block, index) => {
              if (block.type === 'heading') {
                if (block.level === 2) {
                  return (
                    <h2
                      key={`${block.id}-${index}`}
                      id={block.id}
                      className="scroll-mt-28 pt-4 text-2xl leading-snug font-extrabold text-[var(--color-brand-brown)] sm:text-3xl"
                    >
                      {block.text}
                    </h2>
                  );
                }
                return (
                  <h3
                    key={`${block.id}-${index}`}
                    id={block.id}
                    className="scroll-mt-28 pt-2 text-xl leading-snug font-bold text-[var(--color-brand-green)] sm:text-2xl"
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.type === 'paragraph') {
                return (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-[var(--color-text-strong)] sm:text-lg"
                  >
                    <InlineText text={block.text} />
                  </p>
                );
              }

              if (block.type === 'list') {
                return (
                  <ul
                    key={index}
                    className="space-y-2.5 rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)] p-5 text-base leading-relaxed text-[var(--color-text-strong)] sm:p-6"
                  >
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-xs font-bold text-white"
                        >
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }

              if (block.type === 'image') {
                return (
                  <figure
                    key={index}
                    className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-3"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={block.src}
                      alt={block.alt}
                      className="aspect-[16/9] w-full rounded-[var(--radius-lg)] object-cover"
                    />
                    {block.caption && (
                      <figcaption className="px-2 pt-3 pb-1 text-center text-sm text-[var(--color-text-secondary)] italic">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              return (
                <aside
                  key={index}
                  className="rounded-[var(--radius-lg)] border-l-4 border-[var(--color-brand-green)] bg-[var(--color-brand-green-tint)] p-5 sm:p-6"
                >
                  {block.title && (
                    <p className="text-sm font-extrabold tracking-wide text-[var(--color-brand-green)] uppercase">
                      {block.title}
                    </p>
                  )}
                  <p className="mt-1.5 text-base leading-relaxed font-medium text-[var(--color-text-strong)]">
                    {block.text}
                  </p>
                </aside>
              );
            })}

            {/* Bottom Back/Shop CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border-subtle)] pt-8">
              <Link href={ROUTES.BLOG_CATEGORY(article.category)}>
                <FuwaButton variant="outline-green" size="sm">
                  ← QUAY LẠI {article.categoryLabel.toUpperCase()}
                </FuwaButton>
              </Link>
              <Link href={ROUTES.PRODUCTS}>
                <FuwaButton variant="primary" size="sm">
                  KHÁM PHÁ SẢN PHẨM FUWA3E
                </FuwaButton>
              </Link>
            </div>
          </article>

          {/* Desktop Sticky TOC */}
          {article.headings.length > 0 && (
            <BlogDetailTocClient
              headings={article.headings}
              variant="desktop"
            />
          )}
        </div>
      </section>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="bg-[var(--color-bg-subtle)] py-14 lg:py-18">
          <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-4 sm:px-8">
            <SectionHeading
              title="Bài viết liên quan"
              subtitle="Tiếp tục khám phá thêm những chủ đề hữu ích cùng FUWA3E."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard
                  key={item.id}
                  title={item.title}
                  category={item.subcategoryLabel}
                  date={item.publishedAt}
                  excerpt={item.excerpt}
                  imageUrl={item.imageUrl}
                  href={ROUTES.BLOG_DETAIL(item.slug)}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
