'use server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { permissions } from '@taxonomy/shared';
import { requirePermission } from '@/features/auth/authorization';

export async function saveAccount(_previous: string, form: FormData) {
  const { client } = await requirePermission(permissions.manageAccounts);
  const parsed = z
    .object({
      email: z.email().max(254),
      name: z.string().trim().min(1).max(120),
      role: z.enum(['admin', 'editor', 'analyst', 'support']),
      id: z.uuid().optional(),
    })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return 'Kiểm tra lại thông tin tài khoản.';
  const { email, name, role, id } = parsed.data;
  const { data, error } = await client.rpc('set_admin_access', {
    target_email: email,
    display_name: name,
    new_role: role,
    disabled: form.has('locked'),
    expected_id: id,
  });
  if (error || !data)
    return 'Không thể cấp quyền. Kiểm tra email đã xác nhận, tài khoản hiện có và vai trò.';
  revalidatePath('/accounts');
  return 'Đã lưu quyền quản trị.';
}
