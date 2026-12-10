import {
  conversionRate,
  formCompletionRate,
  type SurveyMetrics,
} from './analytics';
import type { Database } from './database';
import type { DataScope } from './environment';

type Tables = Database['public']['Tables'];
type Event = Pick<
  Tables['analytics_events']['Row'],
  'name' | 'visitor_id' | 'session_id' | 'source' | 'data_scope' | 'occurred_at'
>;

export function calculateSurveyMetrics(
  rows: {
    events: readonly Event[];
    attempts: readonly Pick<
      Tables['form_attempts']['Row'],
      'data_scope' | 'opened_at'
    >[];
    orders: readonly Pick<
      Tables['orders']['Row'],
      'data_scope' | 'created_at'
    >[];
  },
  interval: { scope: DataScope; start: string; end: string },
): SurveyMetrics {
  const start = Date.parse(interval.start);
  const end = Date.parse(interval.end);
  if (!(start < end))
    throw new RangeError('Khoảng thời gian báo cáo không hợp lệ.');

  function inPeriod(scope: DataScope, timestamp: string) {
    const time = Date.parse(timestamp);
    return scope === interval.scope && time >= start && time < end;
  }

  const visitors = new Set<string>();
  const sessions = new Map<string, Event['source']>();
  let productPageViews = 0;
  let ctaClicks = 0;
  for (const event of rows.events) {
    if (!inPeriod(event.data_scope, event.occurred_at)) continue;
    visitors.add(event.visitor_id);
    sessions.set(event.session_id, event.source);
    if (event.name === 'product_viewed') productPageViews++;
    if (event.name === 'cta_clicked') ctaClicks++;
  }
  const trafficSources = {
    direct: 0,
    social: 0,
    survey: 0,
    referral: 0,
    other: 0,
  };
  for (const source of sessions.values()) trafficSources[source]++;
  const formStarts = rows.attempts.filter((attempt) =>
    inPeriod(attempt.data_scope, attempt.opened_at),
  ).length;
  const formSubmissions = rows.orders.filter((order) =>
    inPeriod(order.data_scope, order.created_at),
  ).length;

  return {
    totalUsers: visitors.size,
    productPageViews,
    ctaClicks,
    formStarts,
    formSubmissions,
    conversionRate: conversionRate(formSubmissions, productPageViews),
    formCompletionRate: formCompletionRate(formSubmissions, formStarts),
    trafficSources,
  };
}
