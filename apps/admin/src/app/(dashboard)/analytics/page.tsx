import type { Metadata } from 'next';
import { AnalyticsReport } from '@/features/dashboard/analytics-report';
import type { ReportParams } from '@/features/dashboard/report';

export const metadata: Metadata = { title: 'Phân tích website' };

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<ReportParams>;
}) {
  return <AnalyticsReport params={await searchParams} />;
}
