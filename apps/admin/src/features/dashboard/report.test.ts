import { describe, expect, it } from 'vitest';
import {
  ctaBreakdown,
  formatDuration,
  reportingPeriod,
  reportSchema,
  summarize,
} from './report';

describe('Báo cáo quản trị', () => {
  it('lấy 7 ngày gồm hôm nay theo giờ Việt Nam', () => {
    expect(reportingPeriod({}, new Date('2026-12-31T17:00:00Z'))).toEqual({
      from: '2026-12-26',
      to: '2027-01-01',
    });
  });
  it('giới hạn 366 ngày và từ chối ngày sai', () => {
    expect(
      reportingPeriod({ from: '2024-01-01', to: '2024-12-31' }),
    ).toBeTruthy();
    expect(
      reportingPeriod({ from: '2024-01-01', to: '2025-01-01' }),
    ).toBeNull();
    expect(
      reportingPeriod({ from: '2026-02-29', to: '2026-03-01' }),
    ).toBeNull();
    expect(
      reportingPeriod({ from: '2026-05-03', to: '2026-05-02' }),
    ).toBeNull();
  });
  it('đếm người dùng duy nhất trong kỳ và chỉ tính phiên mua một lần', () => {
    const day = { users: 1, views: 0, clicks: 1, home: 1, opens: 0, orders: 1 };
    const report = reportSchema.parse({
      products: [],
      sources: [],
      totalUsers: 1,
      converted: 1,
      completed: 1,
      trafficSources: {
        social: 0,
        survey: 0,
        referral: 0,
        direct: 1,
        other: 0,
      },
      daily: [
        { ...day, day: '2026-01-01' },
        { ...day, opens: 1, day: '2026-01-02' },
      ],
    });
    expect(summarize(report)).toMatchObject({
      totalUsers: 1,
      ctaClicks: 2,
      formStarts: 1,
      formSubmissions: 2,
      conversionRate: 100,
      formCompletionRate: 100,
    });
  });
});

it('giữ số liệu khi sản phẩm phụ trong lượt mở đã bị xóa và không có đơn trong kỳ', () => {
  const id = crypto.randomUUID();
  const report = reportSchema.parse({
    totalUsers: 1,
    converted: 0,
    completed: 0,
    trafficSources: { direct: 1, social: 0, referral: 0, survey: 0, other: 0 },
    sources: [],
    products: [
      {
        id,
        name: null,
        buyers: 0,
        viewers: 0,
        completed: 0,
        views: 0,
        opens: 1,
        orders: 0,
      },
    ],
    daily: [
      {
        day: '2026-01-01',
        users: 1,
        views: 0,
        clicks: 0,
        home: 0,
        opens: 1,
        orders: 0,
      },
    ],
  });
  expect(report.products[0]).toEqual({
    id,
    name: 'Sản phẩm đã xóa',
    buyers: 0,
    viewers: 0,
    completed: 0,
    views: 0,
    opens: 1,
    orders: 0,
  });
});

it('tính bảng CTA đầy đủ 6 ô và định dạng thời gian điền', () => {
  const report = reportSchema.parse({
    totalUsers: 50,
    converted: 5,
    completed: 5,
    started: 12,
    avgFillSeconds: 84,
    trafficSources: { direct: 50, social: 0, referral: 0, survey: 0, other: 0 },
    ctas: [
      { id: 'buy-now', clicks: 30, impressions: 100 },
      { id: 'learn-more', clicks: 20, impressions: 100 },
      { id: 'add-to-cart', clicks: 25, impressions: 50 },
      { id: 'quantity-change', clicks: 15, impressions: 50 },
      { id: 'explore', clicks: 5, impressions: 100 },
      { id: 'place-order', clicks: 5, impressions: 20 },
    ],
    sources: [],
    products: [],
    daily: [
      {
        day: '2026-12-28',
        users: 50,
        views: 50,
        clicks: 100,
        home: 100,
        opens: 20,
        orders: 5,
      },
    ],
  });
  const rows = ctaBreakdown(report);
  expect(rows).toHaveLength(6);
  expect(rows[0]).toMatchObject({
    id: 'buy-now',
    label: 'Mua ngay',
    clicks: 30,
    impressions: 100,
    ctr: 30,
    share: 30,
  });
  expect(rows[3]).toMatchObject({
    id: 'quantity-change',
    clicks: 15,
    ctr: 30,
    share: 15,
  });
  expect(formatDuration(report.avgFillSeconds)).toBe('1 phút 24 giây');
  expect(formatDuration(45)).toBe('45 giây');
  expect(formatDuration(null)).toBeNull();
});
