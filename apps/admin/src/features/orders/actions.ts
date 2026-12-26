'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { filters, workbook, type Filters } from './list';
import { loadOrders } from './load';
import { orderStatus, permissions } from '@taxonomy/shared';
import { getAuthorizedSession } from '@/features/auth/authorization';
import { adminScope } from '@/lib/environment';

const statusUpdate = z.object({ id: z.uuid(), status: orderStatus });

export async function updateStatus(
  _state: string,
  form: FormData,
): Promise<string> {
  const parsed = statusUpdate.safeParse({
    id: form.get('id'),
    status: form.get('status'),
  });
  if (!parsed.success) return 'Trạng thái không hợp lệ.';
  try {
    const access = await getAuthorizedSession(permissions.updateOrders);
    if (!access.session)
      return 'Phiên đăng nhập đã hết hạn hoặc thiếu quyền cập nhật.';
    const { data, error } = await access.session.client.rpc(
      'update_order_status',
      {
        requested_id: parsed.data.id,
        requested_status: parsed.data.status,
        requested_scope: adminScope(),
      },
    );
    if (error || !data) return 'Chưa cập nhật được trạng thái.';
    revalidatePath('/orders');
    revalidatePath(`/orders/${parsed.data.id}`);
    revalidatePath('/');
    return 'Đã lưu.';
  } catch {
    return 'Chưa cập nhật được trạng thái.';
  }
}

export async function searchOrders(input: Filters) {
  const parsed = filters.safeParse(input);
  if (!parsed.success) return null;
  return loadOrders(parsed.data);
}

export async function exportOrders(input: Filters) {
  const parsed = filters.safeParse(input);
  if (!parsed.success) return null;
  const { rows } = await loadOrders(parsed.data, true);
  return workbook(rows);
}
