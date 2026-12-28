import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ImageIcon } from 'lucide-react';
import { conversionRate, trafficSource } from '@taxonomy/shared';
import { AdminTable } from '@/components/ui/admin-table';
import { Button } from '@/components/ui/button';
import { ctaBreakdown, formatDuration, summarize, type Report } from './report';

const labels = {
  social: 'Mạng xã hội',
  direct: 'Trực tiếp',
  survey: 'Khảo sát',
  referral: 'Giới thiệu',
  other: 'Khác',
};
function fmt(n: number) {
  return n.toLocaleString('vi-VN', { maximumFractionDigits: 2 });
}
function percent(n: number | null) {
  return n === null ? '—' : fmt(n) + '%';
}

function Bars({
  title,
  rows,
  detail,
}: {
  title: string;
  rows: [string, number][];
  detail?: { href: string; label: string };
}) {
  const max = Math.max(1, ...rows.map(([, value]) => value));
  return (
    <section
      className={
        detail ? 'admin-card flex flex-col gap-5 p-6' : 'admin-panel space-y-5'
      }
    >
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="space-y-4">
        {rows.map(([label, value], i) => (
          <div
            key={label}
            className="grid grid-cols-[minmax(7rem,32%)_1fr_auto] items-center gap-4 text-sm"
          >
            <span className="text-[var(--color-text-body)]">{label}</span>
            <div
              aria-hidden
              className={
                detail
                  ? 'h-3.5 overflow-hidden bg-accent'
                  : 'h-3.5 overflow-hidden bg-white'
              }
            >
              <div
                className={
                  i === 0
                    ? 'h-full bg-primary'
                    : 'h-full bg-[var(--color-brand-yellow)]'
                }
                style={{ width: (value / max) * 100 + '%' }}
              />
            </div>
            <strong className="font-bold tabular-nums text-foreground">
              {fmt(value)}
            </strong>
          </div>
        ))}
      </div>
      {detail && (
        <Link
          className="mt-auto inline-flex h-11 items-center gap-2 self-center rounded-full bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-primary/90"
          href={detail.href}
        >
          <ArrowRight size={16} aria-hidden />
          {detail.label}
        </Link>
      )}
    </section>
  );
}
function Breakdown({
  title,
  headers,
  rows,
  compact = false,
}: {
  title: string;
  headers: string[];
  rows: { key: string; cells: string[] }[];
  compact?: boolean;
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold">{title}</h2>
      {rows.length ? (
        <AdminTable
          label={title}
          headers={headers}
          tableClassName={compact ? 'admin-table--compact' : undefined}
        >
          {rows.map((row) => (
            <tr key={row.key}>
              {row.cells.map((cell, i) => (
                <td key={headers[i]}>{cell}</td>
              ))}
            </tr>
          ))}
        </AdminTable>
      ) : (
        <p className="admin-panel text-sm">
          Chưa có dữ liệu trong khoảng thời gian này.
        </p>
      )}
    </section>
  );
}

export function ReportContent({
  report,
  tab,
  query,
  bannerUrl,
}: {
  report: Report;
  tab: 'overview' | 'cta' | 'conversion' | 'sources';
  query: string;
  bannerUrl?: string | null;
}) {
  const m = summarize(report);
  const ctas = ctaBreakdown(report);
  const totalCtaClicks = ctas.reduce((sum, item) => sum + item.clicks, 0);
  const avgFill = formatDuration(report.avgFillSeconds);
  const sessions = Object.values(m.trafficSources).reduce((a, b) => a + b, 0);
  const uniqueViews = report.products.reduce((n, p) => n + p.viewers, 0);
  const unfinishedOpens = Math.max(0, m.formStarts - report.completed);
  const startedOpens = report.started ?? null;
  const unstartedOpens =
    startedOpens !== null ? Math.max(0, m.formStarts - startedOpens) : null;
  const startedNotCompleted =
    startedOpens !== null ? Math.max(0, startedOpens - report.completed) : null;
  const sources = trafficSource.options.map((source) => ({
    source,
    stats: report.sources.find((row) => row.source === source),
  }));
  const traffic = (
    <Bars
      title="Người dùng theo nguồn"
      detail={
        tab === 'overview'
          ? { href: '/analytics?tab=sources&' + query, label: 'Chi tiết nguồn' }
          : undefined
      }
      rows={sources.map(({ source, stats }) => [
        labels[source],
        stats?.users ?? 0,
      ])}
    />
  );
  const journey = (
    <Bars
      title={
        tab === 'overview' ? 'Hành trình đặt hàng' : 'Từ truy cập đến đặt hàng'
      }
      detail={
        tab === 'overview'
          ? {
              href: '/analytics?tab=conversion&' + query,
              label: 'Xem chuyển đổi',
            }
          : undefined
      }
      rows={
        tab === 'overview'
          ? [
              ['Xem sản phẩm', m.productPageViews],
              ['Mở biểu mẫu', m.formStarts],
              ['Gửi thành công', m.formSubmissions],
            ]
          : [
              ['Xem sản phẩm', m.productPageViews],
              ['Mở form', m.formStarts],
              ...(startedOpens !== null
                ? ([['Bắt đầu điền', startedOpens]] as [string, number][])
                : []),
              ['Gửi thành công', m.formSubmissions],
            ]
      }
    />
  );
  if (tab === 'sources')
    return (
      <>
        {traffic}
        <Breakdown
          compact
          title="Chi tiết nguồn truy cập"
          headers={[
            'Nguồn',
            'Phương tiện',
            'Phiên',
            'Người dùng',
            'Xem SP',
            'Đơn',
            'Phiên mua',
            'Chuyển đổi',
          ]}
          rows={sources.map(({ source, stats }) => ({
            key: source,
            cells: [
              labels[source],
              '—',
              fmt(m.trafficSources[source]),
              fmt(stats?.users ?? 0),
              fmt(stats?.views ?? 0),
              fmt(stats?.orders ?? 0),
              fmt(stats?.converted ?? 0),
              percent(
                conversionRate(stats?.converted ?? 0, m.trafficSources[source]),
              ),
            ],
          }))}
        />
        <p className="text-sm">
          Chuyển đổi là tỷ lệ phiên có đơn trong tổng số phiên của từng nguồn.
          Nhiều đơn trong cùng phiên chỉ tăng số đơn.
        </p>
      </>
    );
  if (tab === 'cta') {
    const maxCta = Math.max(1, ...ctas.map((item) => item.clicks));
    return (
      <>
        <div className="grid items-stretch gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="overflow-hidden rounded-lg border border-border bg-white">
            <Image
              unoptimized={Boolean(bannerUrl)}
              priority
              className="h-full w-full object-cover"
              src={bannerUrl || '/banner.png'}
              width={1920}
              height={1080}
              alt="Banner trang chủ"
            />
          </div>
          <div className="admin-panel flex flex-col justify-center gap-4">
            <h2 className="text-xl font-bold text-foreground">
              {fmt(totalCtaClicks)} lượt nhấp
            </h2>
            <div className="space-y-3">
              {ctas.map((item, i) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[minmax(12.5rem,48%)_1fr_auto] items-center gap-3 text-sm"
                >
                  <span className="text-[var(--color-text-body)]">
                    {item.label}
                  </span>
                  <div
                    aria-hidden
                    className="h-3 overflow-hidden rounded-xs bg-white"
                  >
                    <div
                      className={
                        i === 0
                          ? 'h-full bg-primary'
                          : 'h-full bg-[var(--color-brand-yellow)]'
                      }
                      style={{ width: (item.clicks / maxCta) * 100 + '%' }}
                    />
                  </div>
                  <strong className="font-bold tabular-nums text-foreground">
                    {fmt(item.clicks)}
                  </strong>
                </div>
              ))}
            </div>
            <p className="text-sm text-[var(--color-text-body)]">
              Đối chiếu tên ô CTA và mã banner với bản trang chủ được duyệt.
            </p>
          </div>
        </div>
        <Breakdown
          title="Hiệu quả CTA"
          headers={[
            'Ô CTA',
            'Lượt hiển thị',
            'Lượt nhấp',
            'CTR',
            'Tỉ trọng nhấp',
          ]}
          rows={ctas.map((item) => ({
            key: item.id,
            cells: [
              item.label,
              fmt(item.impressions),
              fmt(item.clicks),
              percent(item.ctr),
              percent(item.share),
            ],
          }))}
        />
        <p className="text-sm text-[var(--color-text-body)]">
          CTR = lượt nhấp vào ô CTA / lượt hiển thị của chính ô đó. Tỉ trọng
          nhấp tính trên tổng lượt nhấp các nút CTA.
        </p>
        <div className="flex justify-center">
          <Button asChild>
            <Link href="/media">
              <ImageIcon size={16} aria-hidden />
              Quản lý banner
            </Link>
          </Button>
        </div>
      </>
    );
  }
  const overviewCards: [string, string, string, string][] = [
    ['Total Users', fmt(m.totalUsers), 'Người dùng duy nhất', 'sources'],
    [
      'Product Page Views',
      fmt(m.productPageViews),
      'Lượt xem chi tiết sản phẩm',
      'conversion',
    ],
    ['CTA Clicks', fmt(m.ctaClicks), 'Tổng lượt nhấp các nút CTA', 'cta'],
    [
      'Traffic Sources',
      fmt(Object.values(m.trafficSources).filter((count) => count > 0).length),
      'Nguồn truy cập có phát sinh',
      'sources',
    ],
    ['Form Starts', fmt(m.formStarts), 'Lượt mở form đặt hàng', 'conversion'],
    [
      'Form Submissions',
      fmt(m.formSubmissions),
      'Đơn đã lưu thành công',
      'conversion',
    ],
    [
      'Conversion Rate',
      percent(m.conversionRate),
      `${fmt(report.converted)} phiên có đơn / ${fmt(sessions)} phiên`,
      'conversion',
    ],
    [
      'Form Completion Rate',
      percent(m.formCompletionRate),
      `${fmt(report.completed)} lượt hoàn tất / ${fmt(m.formStarts)} lượt mở`,
      'conversion',
    ],
  ];
  const conversionCards: [string, string, string, string][] = [
    ...overviewCards.slice(4),
    ['Phiên', fmt(sessions), 'Tổng phiên trong kỳ', 'sources'],
    [
      'Phiên có đơn',
      fmt(report.converted),
      'Phiên phát sinh đơn hàng',
      'sources',
    ],
    [
      'Lượt xem SP duy nhất',
      fmt(uniqueViews),
      'Mỗi sản phẩm tối đa 1 lần / phiên',
      'conversion',
    ],
    [
      'Checkout hoàn tất',
      fmt(report.completed),
      'Đơn liên kết trong kỳ',
      'conversion',
    ],
  ];
  const activeCards = tab === 'overview' ? overviewCards : conversionCards;
  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {activeCards.map(([label, value, caption, target]) => (
          <Link
            href={`/analytics?tab=${target}&${query}`}
            key={label}
            className="admin-card flex flex-col justify-between gap-2.5 p-5 transition-colors hover:bg-accent/50"
          >
            <span className="text-sm font-bold text-foreground">{label}</span>
            <strong className="text-3xl font-bold tabular-nums text-primary lg:text-4xl">
              {value}
            </strong>
            <span className="text-xs text-[var(--color-text-body)] lg:text-sm">
              {caption}
            </span>
          </Link>
        ))}
      </div>
      {tab === 'overview' ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {journey}
          {traffic}
        </div>
      ) : (
        <>
          <div className="space-y-2">
            {journey}
            {avgFill && (
              <p className="px-1 text-sm text-[var(--color-text-body)]">
                Thời gian điền trung bình của {fmt(report.completed)} đơn liên
                kết là <strong>{avgFill}</strong>.
              </p>
            )}
          </div>
          <Breakdown
            compact
            title="Chuyển đổi theo sản phẩm"
            headers={[
              'Sản phẩm',
              'Lượt xem',
              'Phiên xem',
              'Phiên xem có mua',
              'Mở biểu mẫu',
              'Đã gửi',
              'Chuyển đổi',
              'Hoàn thành',
            ]}
            rows={report.products.map((p) => ({
              key: p.id,
              cells: [
                p.name,
                fmt(p.views),
                fmt(p.viewers),
                fmt(p.buyers),
                fmt(p.opens),
                fmt(p.orders),
                percent(conversionRate(p.buyers, p.viewers)),
                percent(conversionRate(p.completed, p.opens)),
              ],
            }))}
          />
          <section className="admin-card space-y-2 p-6 text-sm">
            <h3 className="text-lg font-bold text-foreground">
              {fmt(unfinishedOpens)} lượt mở chưa gửi thành công
            </h3>
            {unstartedOpens !== null && startedNotCompleted !== null && (
              <p className="text-[var(--color-text-body)]">
                {fmt(unstartedOpens)} lượt mở chưa bắt đầu nhập thông tin.{' '}
                {fmt(startedNotCompleted)} lượt đã nhập nhưng chưa lưu đơn thành
                công. Mỗi lượt mở chỉ ghi nhận một lần gửi thành công.
              </p>
            )}
            <p className="text-[var(--color-text-body)]">
              Mỗi sản phẩm tính một lượt xem duy nhất trong mỗi phiên, kể cả khi
              mở nhiều tab. Chuyển đổi sản phẩm là tỷ lệ phiên xem có mua sản
              phẩm đó. Hoàn thành là tỷ lệ checkout mở trong kỳ có đơn liên kết
              trong kỳ. Đơn thiếu liên kết vẫn nằm trong tổng đơn.
            </p>
          </section>
        </>
      )}
    </>
  );
}
