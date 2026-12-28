import Link from 'next/link';
import {
  BarChart3,
  Calendar,
  MousePointerClick,
  UserRound,
} from 'lucide-react';
import { permissions } from '@taxonomy/shared';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getAuthorizedSession } from '@/features/auth/authorization';
import { cmsAccess } from '@/features/content/repository';
import { adminScope } from '@/lib/environment';
import { reportingPeriod, reportSchema, type ReportParams } from './report';
import { ReportContent } from './report-content';

const tabs = [
  { key: 'cta', label: 'CTA trên banner', Icon: MousePointerClick },
  { key: 'conversion', label: 'Chuyển đổi', Icon: BarChart3 },
  { key: 'sources', label: 'Nguồn truy cập', Icon: UserRound },
] as const;

async function loadPublishedBannerUrl(): Promise<string | null> {
  try {
    const cms = await cmsAccess();
    if (!cms) return null;
    const { data, error } = await cms
      .entries()
      .select('image')
      .eq('data_scope', cms.scope)
      .eq('kind', 'banner')
      .eq('published', true)
      .neq('image', '')
      .order('position')
      .order('updated_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error || !data?.image) return null;
    const { data: signed } = await cms.bucket.createSignedUrl(
      `${cms.scope}/${data.image}`,
      3600,
    );
    return signed?.signedUrl ?? null;
  } catch {
    return null;
  }
}

function formatRange(from: string, to: string) {
  const [fy, fm, fd] = from.split('-');
  const [ty, tm, td] = to.split('-');
  if (!fd || !td) return `${from} - ${to}`;
  if (fy === ty && fm === tm) return `${fd} - ${td}/${tm}/${ty}`;
  if (fy === ty) return `${fd}/${fm} - ${td}/${tm}/${ty}`;
  return `${fd}/${fm}/${fy} - ${td}/${tm}/${ty}`;
}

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
  const [result, bannerUrl] = await Promise.all([
    period
      ? loadReport(period)
      : Promise.resolve({
          message: 'Chọn khoảng thời gian hợp lệ, tối đa 366 ngày.',
        }),
    !overview && tab === 'cta'
      ? loadPublishedBannerUrl()
      : Promise.resolve(null),
  ]);
  const query = period ? new URLSearchParams(period).toString() : '';
  const scopeLabel =
    adminScope() === 'test' ? 'Dữ liệu thử nghiệm' : 'Dữ liệu chính thức';
  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="admin-title">
            {overview
              ? 'Tổng quan website'
              : {
                  cta: 'Hiệu quả CTA trang chủ',
                  conversion: 'Chuyển đổi và biểu mẫu',
                  sources: 'Nguồn và phương tiện truy cập',
                }[tab]}
          </h1>
          <p className="text-sm text-[var(--color-text-body)]">
            {scopeLabel}
            {period ? ` · ${formatRange(period.from, period.to)}` : ''}
          </p>
        </div>
        <details className="relative">
          <summary className="inline-flex h-11 cursor-pointer list-none items-center gap-2.5 rounded-full bg-accent px-5 text-sm font-bold text-foreground transition-colors hover:bg-accent/80">
            <Calendar size={17} aria-hidden />
            {period
              ? formatRange(period.from, period.to)
              : 'Chọn khoảng thời gian'}
          </summary>
          <form className="admin-card absolute right-0 z-20 mt-2 grid w-72 gap-3 p-4 text-sm shadow-lg">
            {!overview && <input type="hidden" name="tab" value={tab} />}
            <label className="grid gap-1 font-semibold text-foreground">
              Từ ngày
              <Input
                type="date"
                name="from"
                required
                defaultValue={period?.from}
              />
            </label>
            <label className="grid gap-1 font-semibold text-foreground">
              Đến ngày
              <Input type="date" name="to" required defaultValue={period?.to} />
            </label>
            <Button type="submit" size="sm" className="w-full">
              Áp dụng
            </Button>
          </form>
        </details>
      </header>
      {!overview && (
        <nav aria-label="Báo cáo" className="flex flex-wrap gap-2">
          {tabs.map(({ key, label, Icon }) => (
            <Button
              asChild
              key={key}
              variant={tab === key ? 'default' : 'soft'}
            >
              <Link
                aria-current={tab === key ? 'page' : undefined}
                href={`/analytics?tab=${key}&${query}`}
              >
                <Icon size={16} aria-hidden />
                {label}
              </Link>
            </Button>
          ))}
        </nav>
      )}
      {'report' in result && result.report ? (
        <ReportContent
          report={result.report}
          tab={overview ? 'overview' : tab}
          query={query}
          bannerUrl={bannerUrl}
        />
      ) : (
        <p className="admin-panel text-sm" role="status">
          {'message' in result ? result.message : 'Không thể tải báo cáo.'}
        </p>
      )}
    </section>
  );
}
