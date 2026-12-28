import { describe, expect, it } from 'vitest';
import {
  analyticsEvent,
  calculateSurveyMetrics,
  classifyTraffic,
  conversionRate,
  elapsedSeconds,
  formCompletionRate,
  orderInput,
  orderStatus,
  parseSupabaseSettings,
  resolveScope,
} from './index';

const id = '6ae9caab-a83a-4d39-94be-ae31c377592a';
const order = {
  productId: id,
  variantId: id,
  idempotencyKey: id,
  name: 'Nguyễn Văn A',
  phone: '0901234567',
  email: '',
  address: 'Địa chỉ mẫu',
  note: '',
  quantity: 1,
};

describe('order input', () => {
  it.each([1, 99])('accepts quantity %s', (quantity) => {
    expect(orderInput.safeParse({ ...order, quantity }).success).toBe(true);
  });
  it.each([0, 100, 1.5, '2'])('rejects quantity %s', (quantity) => {
    expect(orderInput.safeParse({ ...order, quantity }).success).toBe(false);
  });
  it.each([
    { name: '' },
    { address: undefined },
    { phone: '9012' },
    { email: 'invalid' },
  ])('rejects invalid fields %j', (patch) => {
    expect(orderInput.safeParse({ ...order, ...patch }).success).toBe(false);
  });
  it('accepts supported statuses', () => {
    expect(orderStatus.safeParse('contacted').success).toBe(true);
    expect(orderStatus.safeParse('shipped').success).toBe(false);
  });
});

describe('analytics', () => {
  const view = {
    eventId: id,
    visitorId: id,
    sessionId: id,
    source: 'direct',
    name: 'product_viewed',
    productId: id,
  };
  it('accepts one checkout open per unique product list without contact details', () => {
    const productId = crypto.randomUUID();
    const opened = {
      eventId: crypto.randomUUID(),
      visitorId: crypto.randomUUID(),
      sessionId: crypto.randomUUID(),
      source: 'direct',
      name: 'order_form_opened',
      attemptId: crypto.randomUUID(),
      productId,
      checkoutProducts: [productId, crypto.randomUUID()],
    };
    expect(analyticsEvent.safeParse(opened).success).toBe(true);
    for (const checkoutProducts of [
      [],
      [productId, productId],
      [crypto.randomUUID()],
      Array.from({ length: 101 }, () => crypto.randomUUID()),
    ]) {
      expect(
        analyticsEvent.safeParse({ ...opened, checkoutProducts }).success,
      ).toBe(false);
    }
    expect(
      analyticsEvent.safeParse({ ...opened, address: 'private' }).success,
    ).toBe(false);
  });
  it('validates events and rejects personal fields and forged success', () => {
    expect(analyticsEvent.safeParse(view).success).toBe(true);
    for (const ctaId of [
      'home-products',
      'buy-now',
      'learn-more',
      'add-to-cart',
      'quantity-change',
      'explore',
      'place-order',
    ]) {
      expect(
        analyticsEvent.safeParse({
          eventId: id,
          visitorId: id,
          sessionId: id,
          source: 'direct',
          name: 'cta_clicked',
          ctaId,
        }).success,
      ).toBe(true);
    }
    expect(
      analyticsEvent.safeParse({
        eventId: id,
        visitorId: id,
        sessionId: id,
        source: 'direct',
        name: 'cta_clicked',
        ctaId: 'unknown-cta',
      }).success,
    ).toBe(false);
    expect(
      analyticsEvent.safeParse({ ...view, email: 'x@example.com' }).success,
    ).toBe(false);
    expect(
      analyticsEvent.safeParse({ ...view, name: 'order_form_submitted' })
        .success,
    ).toBe(false);
  });
  it('calculates exact ratios, including ratios above 100', () => {
    expect(conversionRate(3, 12)).toBe(25);
    expect(formCompletionRate(3, 2)).toBe(150);
    expect(conversionRate(0, 0)).toBeNull();
    expect(formCompletionRate(1, 0)).toBeNull();
  });
  it('excludes missing and inconsistent timestamps', () => {
    expect(elapsedSeconds(null, '2026-12-10T00:01:00Z')).toBeNull();
    expect(elapsedSeconds('invalid', '2026-12-10T00:01:00Z')).toBeNull();
    expect(
      elapsedSeconds('2026-12-10T00:02:00Z', '2026-12-10T00:01:00Z'),
    ).toBeNull();
    expect(elapsedSeconds('2026-12-10T00:00:00Z', '2026-12-10T00:01:00Z')).toBe(
      60,
    );
  });
  it('prioritizes explicit survey attribution', () => {
    expect(
      classifyTraffic(
        'survey',
        'https://facebook.com/path',
        'https://example.com',
      ),
    ).toBe('survey');
    expect(
      classifyTraffic(
        null,
        'https://m.facebook.com/path',
        'https://example.com',
      ),
    ).toBe('social');
    expect(
      classifyTraffic(null, 'https://example.com/path', 'https://example.com'),
    ).toBe('direct');
    expect(
      classifyTraffic(
        null,
        'https://unrelated.example/',
        'https://example.com',
      ),
    ).toBe('referral');
    expect(classifyTraffic(null, 'malformed', 'https://example.com')).toBe(
      'other',
    );
  });
  it('scopes all eight metrics to the half-open report interval', () => {
    const occurred_at = '2026-12-10T02:00:00Z';
    const data_scope = 'live';
    const event = {
      data_scope,
      occurred_at,
      visitor_id: id,
      session_id: id,
      form_attempt_id: null,
      source: 'survey',
    } as const;
    const report = calculateSurveyMetrics(
      {
        events: [
          { ...event, name: 'order_form_submitted', form_attempt_id: id },
          { ...event, name: 'product_viewed' },
          { ...event, name: 'cta_clicked' },
          { ...event, name: 'product_viewed', data_scope: 'test' },
          {
            ...event,
            name: 'cta_clicked',
            occurred_at: '2026-12-10T03:00:00Z',
          },
        ],
        attempts: [{ id, data_scope, opened_at: occurred_at }],
        orders: [
          { form_attempt_id: id, data_scope, created_at: occurred_at },
          {
            form_attempt_id: null,
            data_scope: 'test',
            created_at: occurred_at,
          },
        ],
      },
      { scope: data_scope, start: occurred_at, end: '2026-12-10T03:00:00Z' },
    );
    expect(report).toEqual({
      totalUsers: 1,
      productPageViews: 1,
      ctaClicks: 1,
      formStarts: 1,
      formSubmissions: 1,
      conversionRate: 100,
      formCompletionRate: 100,
      trafficSources: {
        direct: 0,
        social: 0,
        survey: 1,
        referral: 0,
        other: 0,
      },
    });
  });
});

it('accepts HTTPS and rejects secret keys in public settings', () => {
  const url = 'https://example.supabase.co';
  const key = 'sb_publishable_placeholder';
  expect(parseSupabaseSettings(url, key)).toEqual({ url, key });
  expect(parseSupabaseSettings('http://example.supabase.co', key)).toBeNull();
  expect(parseSupabaseSettings(url, 'sb_secret_placeholder')).toBeNull();
});

describe('scope', () => {
  it('requires explicit production enablement', () => {
    expect(resolveScope(undefined, undefined)).toBe('test');
    expect(resolveScope('preview', 'test')).toBe('test');
    expect(resolveScope('production', 'live')).toBe('live');
    expect(() => resolveScope('preview', 'live')).toThrow();
    expect(() => resolveScope(undefined, 'live')).toThrow();
    expect(() => resolveScope('production', undefined)).toThrow();
    expect(() => resolveScope('unknown', 'test')).toThrow();
  });
});
