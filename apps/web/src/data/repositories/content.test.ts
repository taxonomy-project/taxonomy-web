import { describe, expect, it } from 'vitest';
import {
  getAboutContent,
  getArticleBySlug,
  getArticles,
  getBlogHubData,
  getHomeContent,
  getPolicyBySlug,
  getRelatedArticles,
  submitContact,
} from './content';
import { POLICY_SLUGS } from '../../lib/routes';

describe('content repository — Home & About', () => {
  it('enforces Home Audit Fix §6.3 (Review #1 price 98.000đ / 118.000đ) and naming', async () => {
    const home = await getHomeContent();

    expect(home.categories).toHaveLength(3);
    expect(home.categories.map((c) => c.title)).toContain('Vệ sinh hàng ngày');
    expect(home.bestSellers).toHaveLength(3);
    expect(home.dealHot.combos).toHaveLength(2);
    expect(home.certifications).toHaveLength(5);

    const firstReview = home.reviews[0];
    expect(firstReview?.price).toBe(98000);
    expect(firstReview?.originalPrice).toBe(118000);
  });

  it('provides complete data for all 7 About & Eco-Enzyme pages', async () => {
    const about = await getAboutContent();

    expect(about.story.journeyStages).toHaveLength(3);
    expect(about.mission.pillars).toHaveLength(3);
    expect(about.history.milestones.length).toBeGreaterThanOrEqual(8);
    expect(about.certifications.items).toHaveLength(5);
    expect(about.awards.items).toHaveLength(9);
    expect(about.ecoOrigin.enzymeTypes).toHaveLength(4);
    expect(about.ecoProcess.stages.map((s) => s.day)).toEqual([
      '01',
      '30',
      '60',
      '90',
    ]);
  });
});

describe('content repository — Blog (32 articles)', () => {
  it('contains exactly 32 unique articles split across 4 paginated pages', async () => {
    const hub = await getBlogHubData();
    expect(hub.totalArticles).toBe(32);
    expect(hub.latest).toHaveLength(3);
    expect(hub.categories).toHaveLength(4);

    const all = await getArticles({
      category: 'tat-ca',
      page: 1,
      pageSize: 50,
    });
    expect(all.total).toBe(32);
    const uniqueSlugs = new Set(all.items.map((a) => a.slug));
    expect(uniqueSlugs.size).toBe(32);

    const page1 = await getArticles({
      category: 'tat-ca',
      page: 1,
      pageSize: 9,
    });
    const page4 = await getArticles({
      category: 'tat-ca',
      page: 4,
      pageSize: 9,
    });
    expect(page1.totalPages).toBe(4);
    expect(page1.items).toHaveLength(9);
    expect(page4.items).toHaveLength(5);
  });

  it('filters accurately by category, subcategory, and Vietnamese diacritic-insensitive query', async () => {
    const camNang = await getArticles({ category: 'cam-nang', pageSize: 50 });
    const meoVat = await getArticles({ category: 'meo-vat', pageSize: 50 });
    const tinTuc = await getArticles({ category: 'tin-tuc', pageSize: 50 });

    expect(camNang.total).toBe(12);
    expect(meoVat.total).toBe(18);
    expect(tinTuc.total).toBe(2);

    const subGiatGiu = await getArticles({
      category: 'meo-vat',
      subcategory: 'meo-giat-giu',
      pageSize: 20,
    });
    expect(subGiatGiu.total).toBe(6);

    const searchRes = await getArticles({ query: 'rua chen', pageSize: 20 });
    expect(searchRes.total).toBeGreaterThanOrEqual(2);
  });

  it('resolves article details with TOC headings and related articles', async () => {
    const article = await getArticleBySlug(
      'eco-enzyme-vo-dua-fuwa3e-hanh-trinh-tai-sinh-phu-pham-ben-vung',
    );
    expect(article).not.toBeNull();
    expect(article?.headings.length).toBeGreaterThanOrEqual(4);

    if (article) {
      const related = await getRelatedArticles(article, 3);
      expect(related).toHaveLength(3);
      expect(related.every((r) => r.slug !== article.slug)).toBe(true);
    }

    const missing = await getArticleBySlug('khong-ton-tai');
    expect(missing).toBeNull();
  });
});

describe('content repository — Policies & Contact', () => {
  it('supports all 5 canonical policy slugs including thong-bao-phap-ly', async () => {
    for (const slug of POLICY_SLUGS) {
      const page = await getPolicyBySlug(slug);
      expect(page).not.toBeNull();
      expect(page?.sections.length).toBeGreaterThanOrEqual(1);
    }

    const faqPage = await getPolicyBySlug('hoi-dap');
    expect(faqPage?.faqs?.length).toBeGreaterThanOrEqual(5);

    const unknown = await getPolicyBySlug('chinh-sach-la');
    expect(unknown).toBeNull();
  });

  it('validates contact form submissions via Zod', async () => {
    const invalid = await submitContact({
      fullName: 'A',
      phone: '123',
      email: 'invalid-email',
      message: 'ngan',
    });
    expect(invalid.ok).toBe(false);

    const valid = await submitContact({
      fullName: 'Nguyễn Minh Anh',
      phone: '0912345678',
      email: 'minhanh@example.com',
      subject: 'Hỏi điểm Refill',
      message: 'Xin hướng dẫn điểm Refill FUWA3E gần quận Bình Thạnh ạ.',
    });
    expect(valid.ok).toBe(true);
    expect(valid.referenceId).toMatch(/^FW-\d{6}$/);
  });
});
