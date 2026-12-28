import type { Metadata } from 'next';
import { permissions } from '@taxonomy/shared';
import { requirePermission } from '@/features/auth/authorization';
import { Directory } from './directory';

export const metadata: Metadata = { title: 'Tài khoản quản trị' };

export default async function Accounts() {
  const { client, user } = await requirePermission(permissions.manageAccounts);
  const [directoryRes, rolesRes] = await Promise.all([
    client.rpc('admin_directory'),
    client.rpc('admin_roles_list'),
  ]);
  if (directoryRes.error || rolesRes.error) {
    throw new Error('Không thể tải danh sách tài khoản và vai trò quản trị.');
  }
  return (
    <Directory
      entries={directoryRes.data}
      rolesList={rolesRes.data}
      current={user.id}
    />
  );
}
