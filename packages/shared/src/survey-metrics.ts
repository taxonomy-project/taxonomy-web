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
  | 'name'
  | 'visitor_id'
  | 'session_id'
  | 'source'
  | 'data_scope'
  | 'occurred_at'
  | 'form_attempt_id'
>;

export function calculateSurveyMetrics(
  rows: {
    events: readonly Event[];
    attempts: readonly Pick<
      Tables['form_attempts']['Row'],
      'id' | 'data_scope' | 'opened_at'
    >[];
    orders: readonly Pick<
      Tables['orders']['Row'],
      'form_attempt_id' | 'data_scope' | 'created_at'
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
  const sessions = new Map<string, Event>();
  let productPageViews = 0;
  let ctaClicks = 0;
  for (const event of rows.events) {
    if (!inPeriod(event.data_scope, event.occurred_at)) continue;
    visitors.add(event.visitor_id);
    const first = sessions.get(event.session_id);
    if (!first || Date.parse(event.occurred_at) < Date.parse(first.occurred_at))
      sessions.set(event.session_id, event);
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
  for (const { source } of sessions.values()) trafficSources[source]++;
  const opened = rows.attempts.filter((attempt) =>
    inPeriod(attempt.data_scope, attempt.opened_at),
  );
  const formStarts = opened.length;
  const purchases = rows.orders.filter((order) =>
    inPeriod(order.data_scope, order.created_at),
  );
  const formSubmissions = purchases.length;
  const ids = new Set(purchases.map((o) => o.form_attempt_id));
  const linked = rows.events.filter(
    (e) =>
      inPeriod(e.data_scope, e.occurred_at) &&
      e.name === 'order_form_submitted' &&
      e.form_attempt_id &&
      ids.has(e.form_attempt_id),
  );
  const converted = new Set(linked.map((e) => e.session_id));
  const completed = new Set(linked.map((e) => e.form_attempt_id));
  return {
    totalUsers: visitors.size,
    productPageViews,
    ctaClicks,
    formStarts,
    formSubmissions,
    conversionRate: conversionRate(converted.size, sessions.size),
    formCompletionRate: formCompletionRate(
      opened.filter((a) => completed.has(a.id)).length,
      formStarts,
    ),
    trafficSources,
  };
}
