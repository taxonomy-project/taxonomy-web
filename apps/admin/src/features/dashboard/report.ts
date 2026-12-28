import { z } from 'zod';
import {
  conversionRate,
  ctaLabels,
  ctaReportGroup,
  formCompletionRate,
  reportingTimeZone,
  trafficSource,
  type CtaReportGroup,
  type SurveyMetrics,
} from '@taxonomy/shared';

const count = z.int().nonnegative();
export const reportSchema = z.object({
  totalUsers: count,
  converted: count,
  completed: count,
  started: count.optional(),
  avgFillSeconds: z.int().nonnegative().nullable().optional(),
  trafficSources: z.record(trafficSource, count),
  ctas: z
    .array(
      z.object({
        id: ctaReportGroup,
        clicks: count,
        impressions: count,
      }),
    )
    .optional(),
  products: z.array(
    z.object({
      id: z.uuid(),
      name: z
        .string()
        .nullable()
        .transform((name) => name ?? 'Sản phẩm đã xóa'),
      views: count,
      opens: count,
      viewers: count,
      buyers: count,
      completed: count,
      orders: count,
    }),
  ),
  sources: z.array(
    z.object({
      source: trafficSource,
      users: count,
      converted: count,
      views: count,
      orders: count,
    }),
  ),
  daily: z
    .array(
      z.object({
        day: z.iso.date(),
        users: count,
        views: count,
        clicks: count,
        home: count,
        opens: count,
        orders: count,
      }),
    )
    .min(1)
    .max(366),
});
export type Report = z.infer<typeof reportSchema>;

export type CtaRow = {
  id: CtaReportGroup;
  label: string;
  impressions: number;
  clicks: number;
  ctr: number | null;
  share: number | null;
};

export function ctaBreakdown(report: Report): CtaRow[] {
  const byId = new Map(report.ctas?.map((row) => [row.id, row]));
  const homeViews = report.daily.reduce((sum, day) => sum + day.home, 0);
  const legacyClicks = report.daily.reduce((sum, day) => sum + day.clicks, 0);
  const raw = ctaReportGroup.options.map((id) => {
    const entry = byId.get(id);
    if (entry) {
      return {
        id,
        label: ctaLabels[id],
        impressions: entry.impressions,
        clicks: entry.clicks,
      };
    }
    return {
      id,
      label: ctaLabels[id],
      impressions: id === 'buy-now' ? homeViews : 0,
      clicks: id === 'buy-now' && !report.ctas ? legacyClicks : 0,
    };
  });
  const totalClicks = raw.reduce((sum, item) => sum + item.clicks, 0);
  return raw.map((item) => ({
    ...item,
    ctr: item.impressions > 0 ? (item.clicks / item.impressions) * 100 : null,
    share: totalClicks > 0 ? (item.clicks / totalClicks) * 100 : null,
  }));
}

export function formatDuration(seconds: number | null | undefined) {
  if (seconds === null || seconds === undefined || !Number.isFinite(seconds))
    return null;
  const rounded = Math.max(0, Math.round(seconds));
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  if (mins === 0) return `${secs} giây`;
  if (secs === 0) return `${mins} phút`;
  return `${mins} phút ${secs} giây`;
}

export function summarize(report: Report): SurveyMetrics {
  const { totalUsers, trafficSources, daily } = report;
  const sum = (key: 'views' | 'clicks' | 'orders' | 'opens') =>
    daily.reduce((total, day) => total + day[key], 0);
  const formSubmissions = sum('orders');
  const productPageViews = sum('views');
  const formStarts = sum('opens');
  return {
    totalUsers,
    trafficSources,
    productPageViews,
    ctaClicks: sum('clicks'),
    formSubmissions,
    formStarts,
    conversionRate: conversionRate(
      report.converted,
      Object.values(trafficSources).reduce((a, b) => a + b, 0),
    ),
    formCompletionRate: formCompletionRate(report.completed, formStarts),
  };
}

export type ReportParams = Record<string, string | string[] | undefined>;

export function reportingPeriod(params: ReportParams, now = new Date()) {
  const today = new Intl.DateTimeFormat('sv-SE', {
    timeZone: reportingTimeZone,
  }).format(now);
  const weekStart = new Date(Date.parse(today) - 6 * 86400000)
    .toISOString()
    .slice(0, 10);
  const defaults = { from: weekStart, to: today };
  if (params.from === undefined && params.to === undefined) return defaults;
  const { from, to } = params;
  if (
    typeof from !== 'string' ||
    typeof to !== 'string' ||
    !z.iso.date().safeParse(from).success ||
    !z.iso.date().safeParse(to).success ||
    from < '0001-01-01' ||
    to < from ||
    Date.parse(to) - Date.parse(from) > 365 * 86400000
  )
    return null;
  return { from, to };
}
