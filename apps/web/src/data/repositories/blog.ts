import { cache } from 'react';
import { publishedEntries, type PublishedEntry } from '../../lib/cms';
import {
  isBlogCategorySlug,
  type BlogCategoryRouteSlug,
} from '../../lib/routes';
import { createPlaceholderImage } from '../../lib/placeholder-image';
import {
  ARTICLES,
  BLOG_CATEGORY_CARDS,
  BLOG_CATEGORY_LABELS,
  BLOG_SUBCATEGORIES,
} from '../articles';
import type { Article, ArticleSubcategorySlug } from '../types';

type BlogArticle = Article & {
  openGraph?: { title: string; description: string };
  coverAlt?: string;
};
function cmsArticle(entry: PublishedEntry): BlogArticle {
  const categoryKey = normalizeSearchText(entry.category).replace(
    /[\s-]+/g,
    '-',
  );
  const sub =
    BLOG_SUBCATEGORIES.find(
      ({ slug, label }) =>
        slug === categoryKey ||
        normalizeSearchText(label) === normalizeSearchText(entry.category),
    ) ??
    BLOG_SUBCATEGORIES.find(
      ({ parent }) =>
        categoryKey === parent ||
        normalizeSearchText(BLOG_CATEGORY_LABELS[parent]) ===
          normalizeSearchText(entry.category),
    ) ??
    BLOG_SUBCATEGORIES.find(({ parent }) => parent === 'tin-tuc')!;
  const headings: Article['headings'] = [];
  const blocks: Article['blocks'] = [];
  if (entry.image)
    blocks.push({
      type: 'image',
      src: entry.image,
      alt: entry.alt || entry.title,
    });
  const lines = entry.body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  for (const line of lines) {
    if (line.startsWith('## ')) {
      const id = 'muc-' + (headings.length + 1);
      const text = line.slice(3).trim();
      headings.push({ id, label: text, level: 1 });
      blocks.push({ type: 'heading', text, id, level: 2 });
    } else blocks.push({ type: 'paragraph', text: line });
  }
  if (!lines.length && entry.description)
    blocks.push({ type: 'paragraph', text: entry.description });
  return {
    id: entry.id,
    openGraph: {
      title: entry.og_title || entry.title,
      description: entry.og_description || entry.description,
    },
    coverAlt: entry.alt || entry.title,
    slug: entry.path.slice('/bai-viet/'.length),
    title: entry.title,
    excerpt:
      entry.description ||
      lines.find((line) => !line.startsWith('## '))?.slice(0, 180) ||
      '',
    category: sub.parent,
    categoryLabel: BLOG_CATEGORY_LABELS[sub.parent],
    subcategory: sub.slug,
    subcategoryLabel: entry.category || sub.label,
    author: 'FUWA3E',
    publishedAt: new Intl.DateTimeFormat('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
    }).format(new Date(entry.updated_at)),
    readTimeMinutes: Math.max(
      1,
      Math.ceil(entry.body.split(/\s+/).length / 210),
    ),
    imageUrl: entry.image || createPlaceholderImage({ label: entry.title }),
    headings,
    blocks,
  };
}

// Merge by path, preserving the local catalogue until every article has a CMS version.
const articleLibrary = cache(async (): Promise<BlogArticle[]> => {
  const entries = await publishedEntries('article');
  const articles = entries
    .filter(
      (entry) =>
        /^\/bai-viet\/[a-z0-9-]+$/.test(entry.path) &&
        !isBlogCategorySlug(entry.path.slice('/bai-viet/'.length)),
    )
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
    .map(cmsArticle);
  if (!articles.length) return ARTICLES;
  const overrides = new Set(articles.map((article) => article.slug));
  articles[0].isFeatured = true;
  return [
    ...articles,
    ...ARTICLES.filter((article) => !overrides.has(article.slug)),
  ];
});
export interface ArticleQueryParams {
  category?: BlogCategoryRouteSlug;
  subcategory?: ArticleSubcategorySlug | string;
  query?: string;
  page?: number;
  pageSize?: number;
}

export interface PaginatedArticlesResult {
  items: Article[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

function normalizeSearchText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export async function getBlogHubData() {
  const articles = await articleLibrary();
  const featured = articles.find((item) => item.isFeatured) ?? articles[0];
  const latest = articles.filter((item) => item.id !== featured.id).slice(0, 3);
  return {
    featured,
    latest,
    categories: BLOG_CATEGORY_CARDS.map((card) => {
      const count =
        card.slug === 'tat-ca'
          ? articles.length
          : articles.filter((a) => a.category === card.slug).length;
      return {
        ...card,
        description:
          card.slug === 'tat-ca'
            ? 'Cẩm nang, mẹo vệ sinh xanh và tin tức từ cộng đồng FUWA3E.'
            : card.slug === 'meo-vat'
              ? 'Bí quyết giữ gian bếp sạch mùi, sàn nhà sáng bóng và quần áo bền đẹp.'
              : card.description,
        imageUrl: createPlaceholderImage({
          label: card.title,
          subtitle: count + ' bài viết',
          width: 720,
          height: 360,
          tone:
            card.slug === 'cam-nang'
              ? 'green'
              : card.slug === 'meo-vat'
                ? 'cream'
                : 'yellow',
        }),
      };
    }),
    totalArticles: articles.length,
  };
}

export async function getArticles(
  params: ArticleQueryParams = {},
): Promise<PaginatedArticlesResult> {
  const {
    category = 'tat-ca',
    subcategory,
    query,
    page = 1,
    pageSize = 9,
  } = params;

  let filtered = await articleLibrary();

  if (category && category !== 'tat-ca') {
    filtered = filtered.filter((article) => article.category === category);
  }

  if (subcategory && subcategory.trim()) {
    filtered = filtered.filter(
      (article) => article.subcategory === subcategory.trim(),
    );
  }

  if (query && query.trim()) {
    const normalizedQuery = normalizeSearchText(query);
    filtered = filtered.filter((article) => {
      const haystack = normalizeSearchText(
        `${article.title} ${article.excerpt} ${article.categoryLabel} ${article.subcategoryLabel}`,
      );
      return haystack.includes(normalizedQuery);
    });
  }

  const safePageSize = Math.max(1, pageSize);
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * safePageSize;

  return {
    items: filtered.slice(start, start + safePageSize),
    total,
    page: safePage,
    pageSize: safePageSize,
    totalPages,
  };
}

export async function getArticleBySlug(
  slug: string,
): Promise<BlogArticle | null> {
  return (await articleLibrary()).find((item) => item.slug === slug) ?? null;
}

export async function getRelatedArticles(
  article: Article,
  limit = 3,
): Promise<Article[]> {
  const articles = await articleLibrary();
  const sameSubcategory = articles.filter(
    (item) =>
      item.slug !== article.slug && item.subcategory === article.subcategory,
  );
  const sameCategory = articles.filter(
    (item) =>
      item.slug !== article.slug &&
      item.category === article.category &&
      item.subcategory !== article.subcategory,
  );
  const fallback = articles.filter(
    (item) => item.slug !== article.slug && item.category !== article.category,
  );

  return [...sameSubcategory, ...sameCategory, ...fallback].slice(0, limit);
}

export function getBlogTaxonomy() {
  return {
    categoryLabels: BLOG_CATEGORY_LABELS,
    subcategories: BLOG_SUBCATEGORIES,
  };
}
