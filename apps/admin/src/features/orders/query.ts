import { orderStatus, type OrderStatus } from '@taxonomy/shared';

export const pageSize = 20;
type SearchParams = Record<string, string | string[] | undefined>;

export function parseOrderQuery(params: SearchParams) {
  const status = orderStatus.safeParse(params.status).data;
  const page =
    typeof params.page === 'string' && /^[1-9]\d*$/.test(params.page)
      ? Number(params.page)
      : 1;
  return { status, page: Number.isSafeInteger(page * pageSize) ? page : 1 };
}

export function ordersUrl(status?: OrderStatus, page = 1) {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  if (page > 1) params.set('page', String(page));
  return params.size ? '/orders?' + params.toString() : '/orders';
}
