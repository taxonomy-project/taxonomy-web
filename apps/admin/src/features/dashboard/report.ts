import { z } from 'zod';
import {
  conversionRate,
  formCompletionRate,
  reportingTimeZone,
  trafficSource,
  type SurveyMetrics,
} from '@taxonomy/shared';

const count = z.int().nonnegative();
export const reportSchema = z.object({
  totalUsers: count,
  converted: count,
  completed: count,
  trafficSources: z.record(trafficSource, count),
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
