import { describe, expect, it } from 'vitest';
import { ordersUrl, parseOrderQuery } from './query';

describe('admin order filters', () => {
  it('keeps the selected status when paging', () => {
    expect(parseOrderQuery({ status: 'contacted', page: '2' })).toEqual({
      status: 'contacted',
      page: 2,
    });
    expect(ordersUrl('pending', 3)).toBe('/orders?status=pending&page=3');
    expect(ordersUrl('completed')).toBe('/orders?status=completed');
    expect(ordersUrl(undefined, 2)).toBe('/orders?page=2');
    expect(ordersUrl()).toBe('/orders');
  });
  it('rejects invalid or repeated parameters and unsafe offsets', () => {
    for (const page of [
      '-2',
      '2.5',
      '0',
      '2e3',
      '9999999999999999',
      ['2', '3'],
    ]) {
      expect(parseOrderQuery({ page, status: 'deleted' })).toEqual({
        status: undefined,
        page: 1,
      });
    }
    expect(
      parseOrderQuery({ status: ['completed', 'pending'] }).status,
    ).toBeUndefined();
  });
});
