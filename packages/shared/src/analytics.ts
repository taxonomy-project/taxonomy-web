import { z } from 'zod';

export const reportingTimeZone = 'Asia/Ho_Chi_Minh';
export const trafficSource = z.enum([
  'direct',
  'social',
  'survey',
  'referral',
  'other',
]);
export type TrafficSource = z.infer<typeof trafficSource>;
export const analyticsIdentity = z.strictObject({
  visitorId: z.uuid(),
  sessionId: z.uuid(),
  source: trafficSource,
});

const common = analyticsIdentity.extend({ eventId: z.uuid() });
const product = common.extend({ productId: z.uuid() });
const attempt = product.extend({ attemptId: z.uuid() });
export const analyticsEvent = z
  .discriminatedUnion('name', [
    common.extend({
      name: z.literal('page_viewed'),
      page: z.enum(['home', 'products', 'product']),
    }),
    product.extend({ name: z.literal('product_viewed') }),
    common.extend({
      name: z.literal('cta_clicked'),
      ctaId: z.literal('home-products'),
    }),
    attempt.extend({
      name: z.literal('order_form_opened'),
      checkoutProducts: z.array(z.uuid()).min(1).max(100).optional(),
    }),
    attempt.extend({ name: z.literal('order_form_started') }),
  ])
  .refine((event) => {
    if (event.name !== 'order_form_opened' || !event.checkoutProducts)
      return true;
    const ids = event.checkoutProducts;
    return ids[0] === event.productId && new Set(ids).size === ids.length;
  });
export const orderAnalytics = analyticsIdentity.extend({ attemptId: z.uuid() });
export type AnalyticsEvent = z.infer<typeof analyticsEvent>;
export type AnalyticsIdentity = z.infer<typeof analyticsIdentity>;
export type EventName = AnalyticsEvent['name'] | 'order_form_submitted';

export const metricNames = [
  'totalUsers',
  'productPageViews',
  'ctaClicks',
  'formStarts',
  'formSubmissions',
  'conversionRate',
  'formCompletionRate',
  'trafficSources',
] as const;

export type SurveyMetrics = {
  totalUsers: number;
  productPageViews: number;
  ctaClicks: number;
  formStarts: number;
  formSubmissions: number;
  conversionRate: number | null;
  formCompletionRate: number | null;
  trafficSources: Record<TrafficSource, number>;
};

export function conversionRate(submissions: number, productViews: number) {
  return productViews > 0 ? (submissions / productViews) * 100 : null;
}

export function formCompletionRate(submissions: number, formStarts: number) {
  return formStarts > 0 ? (submissions / formStarts) * 100 : null;
}

export function elapsedSeconds(from: string | null, to: string | null) {
  if (!from || !to) return null;
  const elapsed = (Date.parse(to) - Date.parse(from)) / 1000;
  return Number.isFinite(elapsed) && elapsed >= 0 ? elapsed : null;
}

const socialDomains = [
  'facebook.com',
  'fb.com',
  'instagram.com',
  'tiktok.com',
  'zalo.me',
  'youtube.com',
];

export function classifyTraffic(
  campaign: string | null,
  referrer: string,
  origin: string,
): TrafficSource {
  if (campaign?.toLowerCase() === 'survey') return 'survey';
  if (!referrer) return campaign ? 'other' : 'direct';
  try {
    const url = new URL(referrer);
    if (!['https:', 'http:'].includes(url.protocol)) return 'other';
    if (url.origin === origin) return campaign ? 'other' : 'direct';
    if (
      socialDomains.some(
        (domain) =>
          url.hostname === domain || url.hostname.endsWith('.' + domain),
      )
    )
      return 'social';
    return 'referral';
  } catch {
    return 'other';
  }
}
