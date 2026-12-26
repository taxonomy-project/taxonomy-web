import Link from 'next/link';
import {
  orderCode,
  checkoutFields,
  readCheckout,
  currency,
  orderQuantity,
} from '@/features/orders/list';
import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Clock,
  Inbox,
  PhoneCall,
} from 'lucide-react';
import {
  orderStatus,
  orderStatusLabels,
  permissions,
  reportingTimeZone,
} from '@taxonomy/shared';
import { Button } from '@/components/ui/button';
import { requirePermission } from '@/features/auth/authorization';
import { adminScope } from '@/lib/environment';

const icons = { pending: Clock, contacted: PhoneCall, completed: CircleCheck };
const displayTime = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: reportingTimeZone,
});

export async function RecentOrders() {
  const { client } = await requirePermission(permissions.readOrders);
  const scope = adminScope();
  const fields =
    'id, created_at, customer_name, product_name, variant_name, quantity, status';
  const latest = (legacy = false) =>
    (legacy
      ? client.from('orders').select(fields)
      : client.from('orders').select(`${fields},${checkoutFields}`)
    )
      .eq('data_scope', scope)
      .order('created_at', { ascending: false })
      .order('id')
      .limit(5);
  const [totals, result] = await Promise.all([
    Promise.all(
      orderStatus.options.map(async (status) => {
        const { count, error } = await client
          .from('orders')
          .select('id', { count: 'exact', head: true })
          .eq('data_scope', scope)
          .eq('status', status);
        if (error || count === null)
          throw new Error('Không thể tải số lượng đăng ký.');
        return { status, count };
      }),
    ),
    latest(),
  ]);
  const recent = result.error?.code === '42703' ? await latest(true) : result;
  if (recent.error) throw new Error('Không thể tải đăng ký gần đây.');

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Đơn hàng và đăng ký</h2>
          <p className="mt-1 text-sm text-[var(--color-text-body)]">
            Tất cả thời gian
          </p>
        </div>
        <Button asChild>
          <Link href="/orders">
            Xem tất cả <ArrowRight aria-hidden size={16} />
          </Link>
        </Button>
      </header>
      <ul className="grid gap-3 sm:grid-cols-3">
        {totals.map(({ status, count }) => {
          const Icon = icons[status];
          return (
            <li key={status}>
              <Link
                href={`/orders?status=${status}`}
                className="group flex h-full items-center justify-between gap-3 admin-panel p-4 transition hover:border-input hover:shadow-sm sm:flex-col sm:items-start lg:p-5"
              >
                <span className="flex w-full items-center gap-2 text-sm font-medium text-[var(--color-text-body)]">
                  <Icon aria-hidden size={17} className="shrink-0" />
                  {orderStatusLabels[status]}
                  <ArrowUpRight
                    aria-hidden
                    size={16}
                    className="ml-auto hidden text-[var(--color-text-body)] group-hover:text-foreground sm:block"
                  />
                </span>
                <span className="text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
                  {count.toLocaleString('vi-VN')}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <section className="admin-panel">
        <h2 className="border-b border-border px-5 py-4 text-lg font-semibold tracking-tight">
          Đơn gần đây
        </h2>
        {recent.data.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-4 py-12 text-center text-sm text-[var(--color-text-body)]">
            <Inbox aria-hidden size={28} strokeWidth={1.5} />
            Chưa có đơn trong phạm vi này.
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {recent.data.map((order) => {
              const Icon = icons[order.status];
              const checkout = readCheckout(order);
              return (
                <li
                  key={order.id}
                  className="grid gap-2 px-5 py-4 text-sm sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_auto] sm:items-center sm:gap-5"
                >
                  <div className="wrap-anywhere">
                    <Link
                      href={'/orders/' + order.id}
                      prefetch={false}
                      className="font-semibold text-primary underline underline-offset-4"
                    >
                      {orderCode(order.id, checkout)}
                    </Link>
                    <p className="font-medium">{order.customer_name}</p>
                    <time
                      className="text-xs text-[var(--color-text-body)]"
                      dateTime={order.created_at}
                    >
                      {displayTime.format(new Date(order.created_at))}
                    </time>
                  </div>
                  <div className="wrap-anywhere">
                    <p>
                      {order.product_name}
                      {checkout &&
                        checkout.checkout_items.length > 1 &&
                        ' + ' +
                          (checkout.checkout_items.length - 1) +
                          ' mục khác'}
                    </p>
                    <p className="text-xs text-[var(--color-text-body)]">
                      {checkout
                        ? orderQuantity(order.quantity, checkout) +
                          ' sản phẩm · COD ' +
                          currency(checkout.total)
                        : order.variant_name + ' × ' + order.quantity}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 justify-self-start rounded-full bg-accent px-2.5 py-1 text-xs font-medium sm:justify-self-end">
                    <Icon aria-hidden size={14} />
                    {orderStatusLabels[order.status]}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </section>
  );
}
