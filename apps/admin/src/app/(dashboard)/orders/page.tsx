import type { Metadata } from 'next';
import {
  orderStatusLabels,
  permissions,
  reportingTimeZone,
} from '@taxonomy/shared';
import {
  getAuthorizedSession,
  requirePermission,
} from '@/features/auth/authorization';
import { StatusForm } from '@/features/orders/status-form';
import { adminScope } from '@/lib/environment';

export const metadata: Metadata = { title: 'Đăng ký' };
const orderLimit = 50;
const displayTime = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: reportingTimeZone,
});

export default async function OrdersPage() {
  const { client } = await requirePermission(permissions.readOrders);
  const scope = adminScope();
  const [{ data: orders, error }, updateAccess] = await Promise.all([
    client
      .from('orders')
      .select(
        'id, created_at, customer_name, phone, email, address, product_name, variant_name, quantity, status, data_scope',
      )
      .eq('data_scope', scope)
      .order('created_at', { ascending: false })
      .order('id')
      .limit(orderLimit),
    getAuthorizedSession(permissions.updateOrders),
  ]);
  if (error) throw new Error('Không thể tải đơn đăng ký.');

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">
        Đăng ký sản phẩm
      </h1>
      {!orders.length ? (
        <p>Chưa có đăng ký trong phạm vi này.</p>
      ) : (
        <div
          className="overflow-x-auto rounded-xl border border-border bg-white"
          tabIndex={0}
          role="region"
          aria-label="Bảng đăng ký"
        >
          <table className="w-full border-collapse text-left text-sm">
            <caption className="px-4 py-3 text-left text-zinc-700">
              Tối đa {orderLimit} đăng ký gần nhất
            </caption>
            <thead className="bg-zinc-100">
              <tr>
                {[
                  'Mã và thời gian',
                  'Khách hàng',
                  'Sản phẩm',
                  'Dữ liệu',
                  'Trạng thái',
                ].map((label) => (
                  <th key={label} scope="col" className="px-4 py-3 font-medium">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t border-border align-top">
                  <th
                    scope="row"
                    className="min-w-40 px-4 py-3 text-xs font-normal"
                  >
                    <div className="max-w-44 break-all font-mono">
                      {order.id}
                    </div>
                    <time dateTime={order.created_at}>
                      {displayTime.format(new Date(order.created_at))}
                    </time>
                  </th>
                  <td className="min-w-44 px-4 py-3">
                    <p className="font-medium">{order.customer_name}</p>
                    <p>{order.phone}</p>
                    {order.email && <p className="break-all">{order.email}</p>}
                    <p>{order.address}</p>
                  </td>
                  <td className="min-w-36 px-4 py-3">
                    {order.product_name}
                    <br />
                    {order.variant_name} · {order.quantity}
                  </td>
                  <td className="min-w-26 px-4 py-3">
                    {order.data_scope === 'test' ? 'Thử nghiệm' : 'Chính thức'}
                  </td>
                  <td className="px-4 py-3">
                    {updateAccess.session ? (
                      <StatusForm id={order.id} status={order.status} />
                    ) : (
                      orderStatusLabels[order.status]
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
