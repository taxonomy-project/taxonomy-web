import { normalizeSearchText } from '../../lib/normalize-search-text';
import { cache } from 'react';
import { publishedEntries, type PublishedEntry } from '../../lib/cms';
import {
  isBlogCategorySlug,
  type BlogCategoryRouteSlug,
} from '../../lib/routes';
import {
  ARTICLES,
  BLOG_CATEGORY_CARDS,
  BLOG_CATEGORY_LABELS,
  BLOG_SUBCATEGORIES,
} from '../articles';
import type {
  Article,
  ArticleContentBlock,
  ArticleHeading,
  ArticleSubcategorySlug,
} from '../types';

type BlogArticle = Article & {
  openGraph?: { title: string; description: string };
  coverAlt?: string;
};

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  return /^\|?[\s:-]+(?:\|[\s:-]+)+\|?$/.test(trimmed);
}

export function parseArticleMarkdown(
  body: string,
  fallbackDescription = '',
): { headings: ArticleHeading[]; blocks: ArticleContentBlock[] } {
  const headings: ArticleHeading[] = [];
  const blocks: ArticleContentBlock[] = [];
  const rawLines = body.split(/\r?\n/);

  let h2Count = 0;
  let h3Count = 0;
  let i = 0;

  while (i < rawLines.length) {
    const line = rawLines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    // H2 heading (Level 1 in TOC)
    if (line.startsWith('## ')) {
      h2Count++;
      h3Count = 0;
      const text = line.slice(3).trim();
      const id = `muc-${h2Count}`;
      headings.push({
        id,
        label: text,
        level: 1,
      });
      blocks.push({ type: 'heading', text, id, level: 2 });
      i++;
      continue;
    }

    // H3 subheading (Level 2 in TOC)
    if (line.startsWith('### ')) {
      h3Count++;
      const text = line.slice(4).trim();
      const id = `muc-${Math.max(1, h2Count)}-${h3Count}`;
      headings.push({
        id,
        label: text,
        level: 2,
      });
      blocks.push({ type: 'heading', text, id, level: 3 });
      i++;
      continue;
    }

    // Inline Markdown image: ![caption](src)
    const imgMatch = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(line);
    if (imgMatch) {
      const caption = imgMatch[1].trim();
      const src = imgMatch[2].trim();
      blocks.push({
        type: 'image',
        src,
        alt: caption || 'Minh họa bài viết FUWA3E',
        caption: caption || undefined,
      });
      i++;
      continue;
    }

    // Markdown table: | h1 | h2 | \n | --- | --- | \n | r1 | r2 |
    if (
      line.includes('|') &&
      i + 1 < rawLines.length &&
      isTableSeparator(rawLines[i + 1])
    ) {
      const headers = splitTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < rawLines.length) {
        const rowLine = rawLines[i].trim();
        if (!rowLine || !rowLine.includes('|')) break;
        rows.push(splitTableRow(rowLine));
        i++;
      }
      if (headers.length > 0) {
        blocks.push({ type: 'table', headers, rows });
      }
      continue;
    }

    // Unordered list (- or *)
    if (/^[-*•]\s+/.test(line)) {
      const items: string[] = [];
      while (i < rawLines.length) {
        const cur = rawLines[i].trim();
        if (!/^[-*•]\s+/.test(cur)) break;
        items.push(cur.replace(/^[-*•]\s+/, '').trim());
        i++;
      }
      blocks.push({ type: 'list', items, ordered: false });
      continue;
    }

    // Ordered list (1. 2. 3.)
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < rawLines.length) {
        const cur = rawLines[i].trim();
        if (!/^\d+\.\s+/.test(cur)) break;
        items.push(cur.replace(/^\d+\.\s+/, '').trim());
        i++;
      }
      blocks.push({ type: 'list', items, ordered: true });
      continue;
    }

    // Blockquote -> callout
    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < rawLines.length && rawLines[i].trim().startsWith('> ')) {
        quoteLines.push(rawLines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push({ type: 'callout', text: quoteLines.join(' ') });
      continue;
    }

    // Standard paragraph
    blocks.push({ type: 'paragraph', text: line });
    i++;
  }

  if (!blocks.length && fallbackDescription) {
    blocks.push({ type: 'paragraph', text: fallbackDescription });
  }

  return { headings, blocks };
}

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

  const { headings, blocks } = parseArticleMarkdown(
    entry.body,
    entry.description,
  );
  const hasInlineImage = blocks.some((b) => b.type === 'image');
  if (entry.image && !hasInlineImage) {
    blocks.unshift({
      type: 'image',
      src: entry.image,
      alt: entry.alt || entry.title,
    });
  }

  const publishedAt =
    entry.published_label?.trim() ||
    new Intl.DateTimeFormat('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
    }).format(new Date(entry.updated_at));

  const tags =
    Array.isArray(entry.tags) && entry.tags.length > 0
      ? entry.tags
      : [sub.label, 'Eco-enzyme', 'FUWA3E'];

  const firstParagraph = blocks.find((b) => b.type === 'paragraph');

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
      (firstParagraph?.type === 'paragraph'
        ? firstParagraph.text.slice(0, 220)
        : ''),
    category: sub.parent,
    categoryLabel: BLOG_CATEGORY_LABELS[sub.parent],
    subcategory: sub.slug,
    subcategoryLabel: entry.category || sub.label,
    author: entry.author?.trim() || 'FUWA3E',
    publishedAt,
    readTimeMinutes:
      entry.read_time_minutes ??
      Math.max(1, Math.ceil(entry.body.split(/\s+/).length / 210)),
    imageUrl: entry.image || '/images/home/blog-illustration-1.webp',
    tags,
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
    .sort(
      (a, b) =>
        a.position - b.position || b.updated_at.localeCompare(a.updated_at),
    )
    .map(cmsArticle);
  if (!articles.length) return ARTICLES;
  const overrides = new Set(articles.map((article) => article.slug));
  const featured =
    articles.find((a) => a.category === 'tin-tuc') ?? articles[0];
  featured.isFeatured = true;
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

export async function getBlogHubData() {
  const articles = await articleLibrary();
  const featured = articles.find((item) => item.isFeatured) ?? articles[0];
  const latest = articles.filter((item) => item.id !== featured.id).slice(0, 3);
  return {
    featured,
    latest,
    categories: BLOG_CATEGORY_CARDS.map((card) => ({
      ...card,
      description:
        card.slug === 'tat-ca'
          ? 'Cẩm nang, mẹo vệ sinh xanh và tin tức từ cộng đồng FUWA3E.'
          : card.slug === 'meo-vat'
            ? 'Bí quyết giữ gian bếp sạch mùi, sàn nhà sáng bóng và quần áo bền đẹp.'
            : card.description,
    })),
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
        `${article.title} ${article.excerpt} ${article.categoryLabel} ${article.subcategoryLabel} ${(article.tags ?? []).join(' ')}`,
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
