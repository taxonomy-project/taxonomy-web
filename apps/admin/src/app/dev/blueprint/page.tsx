import type { Metadata } from 'next';
import { permissions } from '@taxonomy/shared';
import { requirePermission } from '@/features/auth/authorization';
import { BlueprintShowcase } from '@/features/blueprint/blueprint-showcase';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'FUWA3E UI Blueprint (Dev Only)',
  robots: { index: false, follow: false },
};

export default async function DevBlueprintPage() {
  // TODO: Gỡ nhánh dev này sau khi review xong để bắt buộc đăng nhập Admin cả ở local.
  let adminLabel = 'Dev Preview (đang tạm tắt quyền Admin)';
  if (process.env.NODE_ENV !== 'development') {
    const { user } = await requirePermission(permissions.readOrders);
    adminLabel = user.email ?? user.id;
  }

  return <BlueprintShowcase adminLabel={adminLabel} />;
}
