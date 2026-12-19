import { z } from 'zod';
import {
  AWARDS_PAGE_DATA,
  CERTIFICATIONS_PAGE_DATA,
  ECO_ENZYME_ORIGIN_DATA,
  ECO_ENZYME_PROCESS_DATA,
  HISTORY_PAGE_DATA,
  MISSION_PAGE_DATA,
  STORY_PAGE_DATA,
} from '../about';
import {
  ARTICLES,
  BLOG_CATEGORY_CARDS,
  BLOG_CATEGORY_LABELS,
  BLOG_SUBCATEGORIES,
} from '../articles';
import { HOME_CONTENT, type HomeContentData } from '../home';
import { CONTACT_INFO, POLICY_PAGES } from '../support';
import type {
  Article,
  ArticleSubcategorySlug,
  ContactFormPayload,
  ContactSubmitResult,
  PolicyPage,
} from '../types';
import {
  POLICY_SLUGS,
  type BlogCategoryRouteSlug,
  type PolicyRouteSlug,
} from '../../lib/routes';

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

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Vui lòng nhập họ tên (tối thiểu 2 ký tự).')
    .max(100, 'Họ tên tối đa 100 ký tự.'),
  phone: z
    .string()
    .trim()
    .regex(/^(0|\+84)[0-9]{8,10}$/, 'Số điện thoại Việt Nam chưa hợp lệ.'),
  email: z.string().trim().email('Địa chỉ email chưa hợp lệ.'),
  subject: z.string().trim().max(160, 'Tiêu đề tối đa 160 ký tự.').optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Vui lòng nhập nội dung liên hệ (tối thiểu 10 ký tự).')
    .max(2000, 'Nội dung liên hệ tối đa 2000 ký tự.'),
});

function normalizeSearchText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export async function getHomeContent(): Promise<HomeContentData> {
  return HOME_CONTENT;
}

export async function getAboutContent() {
  return {
    story: STORY_PAGE_DATA,
    mission: MISSION_PAGE_DATA,
    history: HISTORY_PAGE_DATA,
    certifications: CERTIFICATIONS_PAGE_DATA,
    awards: AWARDS_PAGE_DATA,
    ecoOrigin: ECO_ENZYME_ORIGIN_DATA,
    ecoProcess: ECO_ENZYME_PROCESS_DATA,
    bestSellers: HOME_CONTENT.bestSellers,
    certBadges: HOME_CONTENT.certifications,
  };
}

export async function getBlogHubData() {
  const featured = ARTICLES.find((item) => item.isFeatured) ?? ARTICLES[0];
  const latest = ARTICLES.filter((item) => item.id !== featured.id).slice(0, 3);
  return {
    featured,
    latest,
    categories: BLOG_CATEGORY_CARDS,
    totalArticles: ARTICLES.length,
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

  let filtered = ARTICLES;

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

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  return ARTICLES.find((item) => item.slug === slug) ?? null;
}

export async function getRelatedArticles(
  article: Article,
  limit = 3,
): Promise<Article[]> {
  const sameSubcategory = ARTICLES.filter(
    (item) =>
      item.slug !== article.slug && item.subcategory === article.subcategory,
  );
  const sameCategory = ARTICLES.filter(
    (item) =>
      item.slug !== article.slug &&
      item.category === article.category &&
      item.subcategory !== article.subcategory,
  );
  const fallback = ARTICLES.filter(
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

export async function getPolicyBySlug(
  slug: string,
): Promise<PolicyPage | null> {
  if (!(POLICY_SLUGS as readonly string[]).includes(slug)) {
    return null;
  }
  return POLICY_PAGES[slug as PolicyRouteSlug] ?? null;
}

export function getContactInfo() {
  return CONTACT_INFO;
}

/**
 * Phase 1: Validates with Zod and returns a structured acknowledgement.
 * Track 3 swaps the inner implementation to Supabase RPC `submit_contact_message`
 * without changing any UI component code.
 */
export async function submitContact(
  payload: ContactFormPayload,
): Promise<ContactSubmitResult> {
  const parsed = contactFormSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ??
        'Thông tin liên hệ chưa hợp lệ. Vui lòng kiểm tra lại.',
    };
  }

  const suffix = String(Date.now()).slice(-6);
  return {
    ok: true,
    referenceId: `FW-${suffix}`,
    message:
      'Cảm ơn bạn đã gửi liên hệ tới FUWA3E! Đội ngũ CSKH sẽ phản hồi trong vòng 4 giờ làm việc.',
  };
}
