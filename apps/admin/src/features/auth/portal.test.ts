import { describe, expect, it } from 'vitest';
import { permissions } from '@taxonomy/shared';
import { portalPaths } from './portal';

describe('admin navigation', () => {
  it('denies entry without a visible section', () => {
    expect(portalPaths([])).toEqual([]);
    expect(portalPaths([permissions.updateOrders])).toEqual([]);
  });
  it('isolates editorial and aggregate analytics users from orders', () => {
    expect(
      portalPaths([permissions.manageProducts, permissions.manageContent]),
    ).toEqual(['/products', '/articles', '/media', '/pages', '/seo']);
    expect(portalPaths([permissions.readAnalytics])).toEqual([
      '/',
      '/analytics',
    ]);
  });
  it('allows the support team to see orders only', () => {
    expect(
      portalPaths([permissions.readOrders, permissions.updateOrders]),
    ).toEqual(['/', '/orders']);
  });
});
