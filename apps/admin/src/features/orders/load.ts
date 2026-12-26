import 'server-only';
import { orderStatus, permissions } from '@taxonomy/shared';
import { requirePermission } from '@/features/auth/authorization';
import { adminScope } from '@/lib/environment';
import {
  checkoutFields,
  readCheckout,
  matches,
  normalize,
  type Filters,
  type Order,
} from './list';
import { pageSize } from './query';

export type OrderList = {
  rows: Order[];
  count: number;
  totals: Record<Order['status'], number>;
  page: number;
};
export async function loadOrders(f: Filters, all = false): Promise<OrderList> {
  const { client } = await requirePermission(permissions.readOrders);
  const scope = adminScope();
  const fields =
    'id,created_at,customer_name,phone,email,product_name,variant_name,quantity,status';
  function query(head = false, legacy = false) {
    const options = { count: 'exact' as const, head };
    const q = (
      head || legacy
        ? client.from('orders').select(fields, options)
        : client.from('orders').select(`${fields},${checkoutFields}`, options)
    ).eq('data_scope', scope);
    if (f.from) q.gte('created_at', f.from + 'T00:00:00+07:00');
    if (f.to)
      q.lt(
        'created_at',
        new Date(Date.parse(f.to + 'T00:00:00+07:00') + 86400000).toISOString(),
      );
    return q;
  }
  let legacy = false;
  async function fetchPage(
    offset: number,
    size: number,
    byStatus: boolean,
  ): Promise<{ rows: Order[]; count: number }> {
    const q = query(false, legacy);
    if (byStatus && f.status) q.eq('status', f.status);
    const { data, error, count, status } = await q
      .order('created_at', { ascending: false })
      .order('id')
      .range(offset, offset + size - 1);
    if (error?.code === '42703' && !legacy) {
      legacy = true;
      return fetchPage(offset, size, byStatus);
    }
    if (status === 416) return { rows: [], count: 0 };
    if (error || count === null) throw new Error('Không thể đọc đơn đăng ký.');
    return {
      rows: data.map((row) => ({
        id: row.id,
        created_at: row.created_at,
        customer_name: row.customer_name,
        phone: row.phone,
        email: row.email,
        product_name: row.product_name,
        variant_name: row.variant_name,
        quantity: row.quantity,
        status: row.status,
        checkout: readCheckout(row),
      })),
      count,
    };
  }
  const totals = { pending: 0, contacted: 0, completed: 0 };
  const offset = (f.page - 1) * pageSize;
  if (!f.search && !all) {
    const [page] = await Promise.all([
      fetchPage(offset, pageSize, true),
      Promise.all(
        orderStatus.options.map(async (status) => {
          const { count, error } = await query(true).eq('status', status);
          if (error || count === null) throw new Error('Không thể đọc số đơn.');
          totals[status] = count;
        }),
      ),
    ]);
    if (offset > 0 && !page.rows.length) return loadOrders({ ...f, page: 1 });
    return { ...page, totals, page: f.page };
  }
  // Keep customer input out of PostgREST URLs and never send non-matching rows to the browser.
  const needle = normalize(f.search);
  const rows: Order[] = [];
  let cursor = 0,
    count = 0;
  do {
    const batch = await fetchPage(cursor, 500, all);
    for (const order of batch.rows) {
      if (needle && !matches(order, needle)) continue;
      totals[order.status]++;
      if (f.status && order.status !== f.status) continue;
      if (all || (count >= offset && count < offset + pageSize))
        rows.push(order);
      count++;
    }
    cursor += batch.rows.length;
    if (!batch.rows.length || cursor >= batch.count) break;
  } while (true);
  if (!all && offset > 0 && !rows.length) return loadOrders({ ...f, page: 1 });
  return { rows, count, totals, page: f.page };
}
