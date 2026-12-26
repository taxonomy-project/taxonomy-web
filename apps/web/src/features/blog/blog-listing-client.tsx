'use client';

import { useRouter } from 'next/navigation';
import { useMemo, useRef, useState } from 'react';
import {
  ArticleCard,
  FuwaButton,
  Pagination,
  SearchInput,
  SubNavBar,
  type SubNavItem,
} from '@taxonomy/ui';
import type { BlogSubcategoryMeta } from '@/data/articles';
import type { Article } from '@/data/types';
import { ROUTES, type BlogCategoryRouteSlug } from '@/lib/routes';

export interface BlogListingClientProps {
  category: BlogCategoryRouteSlug;
  categoryTitle: string;
  articles: Pick<
    Article,
    | 'id'
    | 'slug'
    | 'title'
    | 'subcategory'
    | 'categoryLabel'
    | 'subcategoryLabel'
    | 'publishedAt'
    | 'excerpt'
    | 'imageUrl'
  >[];
  subcategories: BlogSubcategoryMeta[];
  initialSubcategory?: string;
  initialQuery?: string;
  initialPage?: number;
  pageSize?: number;
}

const BLOG_TABS: SubNavItem[] = [
  { key: 'tat-ca', label: 'Tất cả bài viết', href: ROUTES.BLOG_ALL },
  {
    key: 'cam-nang',
    label: 'Cẩm nang',
    href: ROUTES.BLOG_CATEGORY('cam-nang'),
  },
  {
    key: 'meo-vat',
    label: 'Mẹo vặt',
    href: ROUTES.BLOG_CATEGORY('meo-vat'),
  },
  {
    key: 'tin-tuc',
    label: 'Tin tức & Sự kiện',
    href: ROUTES.BLOG_CATEGORY('tin-tuc'),
  },
];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export function BlogListingClient({
  category,
  categoryTitle,
  articles,
  subcategories,
  initialSubcategory = '',
  initialQuery = '',
  initialPage = 1,
  pageSize = 9,
}: BlogListingClientProps) {
  const router = useRouter();
  const topRef = useRef<HTMLDivElement>(null);

  const [subcategory, setSubcategory] = useState(initialSubcategory);
  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(Math.max(1, initialPage));

  const visibleSubcategories = useMemo(
    () =>
      category === 'tat-ca'
        ? []
        : subcategories.filter((sub) => sub.parent === category),
    [category, subcategories],
  );

  const filtered = useMemo(() => {
    let list = articles;
    if (subcategory) {
      list = list.filter((item) => item.subcategory === subcategory);
    }
    if (query.trim()) {
      const q = normalizeText(query);
      list = list.filter((item) =>
        normalizeText(
          `${item.title} ${item.excerpt} ${item.categoryLabel} ${item.subcategoryLabel}`,
        ).includes(q),
      );
    }
    return list;
  }, [articles, subcategory, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  const syncUrl = (nextSub: string, nextQuery: string, nextPage: number) => {
    const params = new URLSearchParams();
    if (nextSub) params.set('sub', nextSub);
    if (nextQuery.trim()) params.set('q', nextQuery.trim());
    if (nextPage > 1) params.set('page', String(nextPage));
    const qs = params.toString();
    const base = ROUTES.BLOG_CATEGORY(category);
    router.replace(qs ? `${base}?${qs}` : base, { scroll: false });
  };

  const handleCategorySwitch = (nextKey: string) => {
    const target = BLOG_TABS.find((tab) => tab.key === nextKey);
    if (target?.href) {
      router.push(target.href);
    }
  };

  const handleSubcategorySelect = (nextSub: string) => {
    const resolved = nextSub === subcategory ? '' : nextSub;
    setSubcategory(resolved);
    setPage(1);
    syncUrl(resolved, query, 1);
  };

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    setPage(1);
    syncUrl(subcategory, nextQuery, 1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    syncUrl(subcategory, query, nextPage);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetFilters = () => {
    setSubcategory('');
    setQuery('');
    setPage(1);
    syncUrl('', '', 1);
  };

  return (
    <div ref={topRef} className="w-full scroll-mt-24">
      <SubNavBar
        items={BLOG_TABS}
        activeKey={category}
        tone="subtle"
        onSelect={handleCategorySwitch}
      />

      <section className="mx-auto max-w-[var(--container-max)] space-y-8 px-4 py-12 sm:px-8 lg:py-16">
        {/* Heading + Search */}
        <div className="flex flex-col gap-6 border-b border-[var(--color-border-subtle)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase">
              BÀI VIẾT FUWA3E
            </p>
            <h1 className="text-3xl font-extrabold text-[var(--color-brand-brown)] sm:text-4xl">
              {categoryTitle}
            </h1>
            <p className="text-sm text-[var(--color-text-body)] sm:text-base">
              Đang hiển thị{' '}
              <strong className="text-[var(--color-brand-green)]">
                {filtered.length}
              </strong>{' '}
              bài viết
              {totalPages > 1 ? ` • Trang ${safePage}/${totalPages}` : ''}.
            </p>
          </div>

          <SearchInput
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            onSearch={(val) => handleQueryChange(val)}
            placeholder="Tìm bài viết, mẹo vặt, thành phần..."
            aria-label="Tìm kiếm bài viết"
          />
        </div>

        {/* Subcategory filter chips */}
        {visibleSubcategories.length > 1 && (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleSubcategorySelect('')}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                subcategory === ''
                  ? 'bg-[var(--color-brand-green)] text-white shadow-xs'
                  : 'border border-[var(--color-border-subtle)] bg-white text-[var(--color-brand-brown)] hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)]'
              }`}
            >
              Tất cả nhánh ({articles.length})
            </button>
            {visibleSubcategories.map((sub) => {
              const active = subcategory === sub.slug;
              const count = articles.filter(
                (item) => item.subcategory === sub.slug,
              ).length;
              return (
                <button
                  key={sub.slug}
                  type="button"
                  onClick={() => handleSubcategorySelect(sub.slug)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? 'bg-[var(--color-brand-green)] text-white shadow-xs'
                      : 'border border-[var(--color-border-subtle)] bg-white text-[var(--color-brand-brown)] hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)]'
                  }`}
                >
                  {sub.label} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Active filter reset pill */}
        {(query.trim() || subcategory) && (
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {query.trim() && (
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-brand-yellow-soft)] px-3.5 py-1 font-semibold text-[var(--color-brand-brown)]">
                Từ khóa: “{query.trim()}”
                <button
                  type="button"
                  onClick={() => handleQueryChange('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="cursor-pointer font-extrabold text-[var(--color-brand-green)] hover:opacity-75"
                >
                  ×
                </button>
              </span>
            )}
            <button
              type="button"
              onClick={handleResetFilters}
              className="cursor-pointer text-xs font-bold text-[var(--color-brand-green)] underline underline-offset-2"
            >
              Xóa bộ lọc
            </button>
          </div>
        )}

        {/* Grid or Empty State */}
        {paginated.length === 0 ? (
          <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] px-6 py-16 text-center">
            <p className="text-lg font-bold text-[var(--color-brand-brown)]">
              Không tìm thấy bài viết phù hợp
            </p>
            <p className="mt-2 text-sm text-[var(--color-text-body)]">
              Hãy thử từ khóa ngắn hơn (ví dụ: “lau sàn”, “rửa chén”, “refill”)
              hoặc xóa bộ lọc hiện tại.
            </p>
            <div className="mt-6 flex justify-center">
              <FuwaButton
                variant="outline-green"
                size="sm"
                onClick={handleResetFilters}
              >
                XEM TẤT CẢ BÀI VIẾT TRONG MỤC NÀY
              </FuwaButton>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {paginated.map((article) => (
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
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pt-4">
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </section>
    </div>
  );
}
