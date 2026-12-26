import Link from 'next/link';
import { permissions } from '@taxonomy/shared';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getAuthorizedSession } from '@/features/auth/authorization';
import { adminScope } from '@/lib/environment';
import { reportingPeriod, reportSchema, type ReportParams } from './report';
import { ReportContent } from './report-content';

const tabs = {
  cta: 'CTA trên banner',
  conversion: 'Chuyển đổi và biểu mẫu',
  sources: 'Nguồn truy cập',
};

async function loadReport(range: { from: string; to: string }) {
  const access = await getAuthorizedSession(permissions.readAnalytics);
  if (!access.session)
    return {
      message:
        access.reason === 'service'
          ? 'Không thể kiểm tra quyền phân tích.'
          : 'Chưa có quyền xem báo cáo hoặc hệ thống chưa bật tính năng phân tích.',
    };
  const { data, error } = await access.session.client.rpc('admin_analytics', {
    requested_scope: adminScope(),
    first_day: range.from,
    last_day: range.to,
  });
  if (error)
    return {
      message:
        error.code === 'PGRST202'
          ? 'Cơ sở dữ liệu chưa cài đặt báo cáo phân tích.'
          : 'Không thể tải báo cáo. Vui lòng thử lại.',
    };
  const parsed = reportSchema.safeParse(data);
  return parsed.success
    ? { report: parsed.data }
    : { message: 'Dữ liệu báo cáo không hợp lệ.' };
}

export async function AnalyticsReport({
  params,
  overview = false,
}: {
  params: ReportParams;
  overview?: boolean;
}) {
  const tab =
    params.tab === 'conversion' || params.tab === 'sources'
      ? params.tab
      : 'cta';
  const period = reportingPeriod(params);
  const result = period
    ? await loadReport(period)
    : { message: 'Chọn khoảng thời gian hợp lệ, tối đa 366 ngày.' };
  const query = period ? new URLSearchParams(period).toString() : '';
  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="admin-title">
          {overview
            ? 'Tổng quan website'
            : {
                cta: 'Hiệu quả CTA trang chủ',
                conversion: 'Chuyển đổi và biểu mẫu',
                sources: 'Nguồn và phương tiện truy cập',
              }[tab]}
        </h1>
        <form className="flex flex-wrap items-end gap-2 text-sm">
          {!overview && <input type="hidden" name="tab" value={tab} />}
          <label className="grid min-w-0 gap-1">
            Từ ngày
            <Input
              type="date"
              name="from"
              required
              defaultValue={period?.from}
            />
          </label>
          <label className="grid min-w-0 gap-1">
            Đến ngày
            <Input type="date" name="to" required defaultValue={period?.to} />
          </label>
          <Button type="submit">Áp dụng</Button>
        </form>
      </header>
      {!overview && (
        <nav aria-label="Báo cáo" className="flex flex-wrap gap-2">
          {Object.entries(tabs).map(([key, label]) => (
            <Button
              asChild
              key={key}
              variant={tab === key ? 'default' : 'outline'}
            >
              <Link
                aria-current={tab === key ? 'page' : undefined}
                href={`/analytics?tab=${key}&${query}`}
              >
                {label}
              </Link>
            </Button>
          ))}
        </nav>
      )}
      {result.report ? (
        <ReportContent
          report={result.report}
          tab={overview ? 'overview' : tab}
          query={query}
        />
      ) : (
        <p className="admin-panel text-sm" role="status">
          {result.message}
        </p>
      )}
    </section>
  );
}
