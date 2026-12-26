import type { Metadata } from 'next';
import { parseOrderQuery } from '@/features/orders/query';
import { loadOrders } from '@/features/orders/load';
import { OrderBrowser } from '@/features/orders/order-browser';

export const metadata: Metadata = { title: 'Đơn hàng và đăng ký' };

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { status, page } = parseOrderQuery(await searchParams);
  const filters = { status, page, search: '', from: '', to: '' };
  const initial = await loadOrders(filters);
  return (
    <OrderBrowser
      key={JSON.stringify(filters)}
      initial={initial}
      filters={{ ...filters, page: initial.page }}
    />
  );
}
