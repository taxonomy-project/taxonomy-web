import { redirect } from 'next/navigation';
import { requirePortal } from '@/features/auth/authorization';
import type { Metadata } from 'next';
import { AnalyticsReport } from '@/features/dashboard/analytics-report';
import { RecentOrders } from '@/features/dashboard/recent-orders';
import type { ReportParams } from '@/features/dashboard/report';

export const metadata: Metadata = { title: 'Tổng quan website' };

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<ReportParams>;
}) {
  const { paths } = await requirePortal();
  if (!paths.includes('/')) redirect(paths[0]);
  return (
    <div className="space-y-8">
      {paths.includes('/analytics') ? (
        <AnalyticsReport params={await searchParams} overview />
      ) : (
        <h1 className="admin-title">Tổng quan website</h1>
      )}
      {paths.includes('/orders') && <RecentOrders />}
    </div>
  );
}
