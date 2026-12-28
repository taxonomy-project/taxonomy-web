'use server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { permissions } from '@taxonomy/shared';
import { requirePermission } from '@/features/auth/authorization';

const roleKeySchema = z
  .string()
  .trim()
  .toLowerCase()
  .regex(
    /^[a-z0-9][a-z0-9_-]{1,39}$/,
    'Mã vai trò dài 2–40 ký tự, chỉ gồm chữ thường không dấu, số, - hoặc _.',
  );

const allPermissions = Object.values(permissions);

function slugifyRole(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}

export async function saveAccount(_previous: string, form: FormData) {
  const { client } = await requirePermission(permissions.manageAccounts);
  const parsed = z
    .object({
      email: z.email().max(254),
      name: z.string().trim().min(1).max(120),
      role: roleKeySchema,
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

export type RoleActionResult = {
  ok: boolean;
  message: string;
  roleName?: string;
};

export async function saveRole(
  _previous: RoleActionResult,
  form: FormData,
): Promise<RoleActionResult> {
  const { client } = await requirePermission(permissions.manageAccounts);
  const label = String(form.get('label') ?? '').trim();
  const rawName = String(form.get('name') ?? '').trim();
  const derivedName = rawName || slugifyRole(label);

  const parsed = z
    .object({
      name: roleKeySchema,
      label: z
        .string()
        .trim()
        .min(1, 'Nhập tên hiển thị cho vai trò.')
        .max(80, 'Tên vai trò tối đa 80 ký tự.'),
    })
    .safeParse({ name: derivedName, label });

  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ?? 'Thông tin vai trò chưa hợp lệ.',
    };
  }

  const granted = Array.from(
    new Set(
      form
        .getAll('permissions')
        .map((value) => String(value))
        .filter((value) =>
          (allPermissions as readonly string[]).includes(value),
        ),
    ),
  );

  const { data, error } = await client.rpc('save_admin_role', {
    target_name: parsed.data.name,
    display_label: parsed.data.label,
    granted_permissions: granted,
  });

  if (error || !data) {
    return {
      ok: false,
      message:
        'Không thể lưu vai trò. Kiểm tra lại mã vai trò và quyền đã chọn.',
    };
  }

  revalidatePath('/accounts');
  return {
    ok: true,
    message: `Đã lưu vai trò “${parsed.data.label}”.`,
    roleName: parsed.data.name,
  };
}

export async function deleteRole(roleName: string): Promise<RoleActionResult> {
  const { client } = await requirePermission(permissions.manageAccounts);
  const parsed = roleKeySchema.safeParse(roleName);
  if (!parsed.success || parsed.data === 'admin') {
    return { ok: false, message: 'Không thể xóa vai trò này.' };
  }
  const { data, error } = await client.rpc('delete_admin_role', {
    target_name: parsed.data,
  });
  if (error || !data) {
    return {
      ok: false,
      message:
        'Không thể xóa vai trò (vai trò đang có tài khoản sử dụng hoặc được bảo vệ).',
    };
  }
  revalidatePath('/accounts');
  return { ok: true, message: `Đã xóa vai trò “${parsed.data}”.` };
}
