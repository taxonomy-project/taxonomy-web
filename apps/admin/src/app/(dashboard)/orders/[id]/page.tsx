import { notFound } from 'next/navigation';
import Link from 'next/link';
import { z } from 'zod';
import { permissions, orderStatusLabels } from '@taxonomy/shared';
import {
  getAuthorizedSession,
  requirePermission,
} from '@/features/auth/authorization';
import { StatusForm } from '@/features/orders/status-form';
import {
  orderTime,
  orderCode,
  readCheckout,
  checkoutFields,
  currency,
} from '@/features/orders/list';
import { ProductImage } from '@/features/products/preview';
import { adminScope } from '@/lib/environment';

export const metadata = { title: 'Chi tiết đơn hàng' };

export default async function OrderDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { client } = await requirePermission(permissions.readOrders);
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const fields =
    'id,customer_name,phone,email,address,note,created_at,product_id,product_name,variant_name,quantity,status';
  const load = (legacy = false) =>
    (legacy
      ? client.from('orders').select(fields)
      : client.from('orders').select(`${fields},${checkoutFields}`)
    )
      .eq('data_scope', adminScope())
      .eq('id', id)
      .maybeSingle();
  const result = await load();
  const { data: order, error } =
    result.error?.code === '42703' ? await load(true) : result;
  if (error) throw new Error('Không thể tải đơn hàng.');
  if (!order) notFound();
  const checkout = readCheckout(order);
  const lines = checkout?.checkout_items ?? [
    {
      product_id: order.product_id,
      product_name: order.product_name,
      variant_name: order.variant_name,
      quantity: order.quantity,
      unit_price: null,
    },
  ];
  const [access, products] = await Promise.all([
    getAuthorizedSession(permissions.updateOrders),
    client
      .from('products')
      .select('id,image_path')
      .in('id', [...new Set(lines.map((line) => line.product_id))]),
  ]);
  const images = new Map(
    products.data?.map((product) => [
      product.id,
      product.image_path
        ? client.storage.from('product-images').getPublicUrl(product.image_path)
            .data.publicUrl
        : null,
    ]),
  );
  return (
    <section className="space-y-6 wrap-anywhere">
      <Link href="/orders" className="text-sm font-semibold text-primary">
        ← Đơn hàng và đăng ký
      </Link>
      <div>
        <h1 className="admin-title">
          {checkout ? 'Chi tiết đơn hàng' : 'Chi tiết đơn đăng ký'} ·{' '}
          {orderCode(order.id, checkout)}
        </h1>
        <p className="mt-2 text-sm">
          Thời gian gửi ·{' '}
          <time dateTime={order.created_at}>
            {orderTime.format(new Date(order.created_at))}
          </time>
        </p>
        <p className="mt-1 text-xs text-[var(--color-text-body)]">
          ID · {order.id}
        </p>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <section className="admin-panel space-y-4">
          <h2 className="text-xl font-semibold">Thông tin liên hệ</h2>
          <dl className="space-y-3">
            {[
              ['Họ tên', order.customer_name],
              ['Số điện thoại', order.phone],
              ['Email', order.email],
              ['Địa chỉ', order.address],
              ['Ghi chú', order.note],
            ].map(([label, value]) => (
              <div key={label} className="grid gap-1 sm:grid-cols-[8rem_1fr]">
                <dt className="font-semibold">{label}</dt>
                <dd className="whitespace-pre-wrap">{value || '—'}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="admin-panel space-y-4">
          <h2 className="text-xl font-semibold">
            {checkout ? 'Sản phẩm đặt mua' : 'Sản phẩm đăng ký'}
          </h2>
          <ul className="divide-y divide-border">
            {lines.map((line, index) => (
              <li
                key={index}
                className="flex flex-wrap items-center gap-3 py-4"
              >
                <div className="w-20">
                  <ProductImage
                    src={images.get(line.product_id) ?? null}
                    name={line.product_name}
                  />
                </div>
                <div className="min-w-0 flex-1 basis-36">
                  <h3 className="font-semibold">{line.product_name}</h3>
                  <p className="mt-1 text-sm">{line.variant_name}</p>
                  <p className="mt-1 text-sm">
                    {line.unit_price === null
                      ? 'Số lượng · '
                      : currency(line.unit_price) + ' × '}
                    {line.quantity}
                  </p>
                </div>
                {line.unit_price !== null && (
                  <strong className="tabular-nums">
                    {currency(line.quantity * line.unit_price)}
                  </strong>
                )}
              </li>
            ))}
          </ul>
          {checkout && (
            <dl className="space-y-2 border-t border-border pt-4 tabular-nums">
              <div className="flex justify-between gap-3">
                <dt>Tạm tính</dt>
                <dd>{currency(checkout.subtotal)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>
                  Giảm giá
                  {checkout.voucher_code && ' · ' + checkout.voucher_code}
                </dt>
                <dd>
                  {checkout.discount_amount > 0 ? '−' : ''}
                  {currency(checkout.discount_amount)}
                </dd>
              </div>
              <div className="flex justify-between gap-3 font-bold text-primary">
                <dt>Thu khi giao hàng (COD)</dt>
                <dd>{currency(checkout.total)}</dd>
              </div>
            </dl>
          )}
        </section>
      </div>
      {access.session ? (
        <StatusForm id={order.id} status={order.status} />
      ) : (
        <p>Trạng thái · {orderStatusLabels[order.status]}</p>
      )}
    </section>
  );
}
