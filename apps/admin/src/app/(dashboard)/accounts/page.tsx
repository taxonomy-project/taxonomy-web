import { permissions } from '@taxonomy/shared';
import { requirePermission } from '@/features/auth/authorization';
import { Directory } from './directory';

export default async function Accounts() {
  const { client, user } = await requirePermission(permissions.manageAccounts);
  const { data, error } = await client.rpc('admin_directory');
  if (error) throw new Error('Không thể tải danh sách quản trị viên.');
  return <Directory entries={data} current={user.id} />;
}
