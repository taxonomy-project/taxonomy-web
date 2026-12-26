'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { portalPermissions, portalPaths } from './portal';
import { adminClient } from '@/lib/supabase';

const credentials = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(256),
});

export async function signIn(_state: string, form: FormData): Promise<string> {
  const parsed = credentials.safeParse({
    email: form.get('email'),
    password: form.get('password'),
  });
  if (!parsed.success) return 'Kiểm tra email và mật khẩu.';
  const client = await adminClient();
  if (!client) return 'Cần cấu hình kết nối Supabase cho cổng quản trị.';
  const { error } = await client.auth.signInWithPassword(parsed.data);
  if (error) return 'Không thể đăng nhập bằng thông tin đã nhập.';
  const checks = await Promise.all(
    portalPermissions.map((requested_permission) =>
      client.rpc('has_permission', { requested_permission }),
    ),
  );
  const [landing] = portalPaths(
    portalPermissions.filter(
      (_, i) => checks[i].data === true && !checks[i].error,
    ),
  );
  if (!landing) {
    await client.auth.signOut({ scope: 'local' });
    return checks.some((check) => check.error)
      ? 'Chưa thể kiểm tra quyền quản trị.'
      : 'Tài khoản chưa có quyền quản trị.';
  }
  redirect(landing);
}
export async function signOut() {
  const client = await adminClient();
  if (client) {
    const { error } = await client.auth.signOut({ scope: 'local' });
    if (error) throw new Error('Chưa thể đăng xuất. Hãy thử lại.');
  }
  redirect('/login');
}
