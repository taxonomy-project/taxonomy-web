import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import type { Permission } from '@taxonomy/shared';
import { adminClient } from '@/lib/supabase';

export const getVerifiedAdminSession = cache(async () => {
  const client = await adminClient();
  if (!client) return null;
  const { data, error } = await client.auth.getUser();
  return !error && data.user ? { client, user: data.user } : null;
});

export const getAuthorizedSession = cache(async (permission: Permission) => {
  const session = await getVerifiedAdminSession();
  if (!session) return { reason: 'login' as const };
  const { data, error } = await session.client.rpc('has_permission', {
    requested_permission: permission,
  });
  if (error) return { reason: 'service' as const };
  if (!data) return { reason: 'permission' as const };
  return { session };
});

export async function requirePermission(permission: Permission) {
  const access = await getAuthorizedSession(permission);
  if (access.session) return access.session;
  if (access.reason === 'service')
    throw new Error('Không thể kiểm tra quyền quản trị.');
  redirect(
    access.reason === 'permission' ? '/login?reason=permission' : '/login',
  );
}
