import Image from 'next/image';
import Link from 'next/link';
import { conversionRate, trafficSource } from '@taxonomy/shared';
import { summarize, type Report } from './report';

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
        detail
          ? 'flex flex-col gap-4 rounded-xl border border-border p-5'
          : 'admin-panel space-y-4'
      }
    >
      <h2 className="text-lg font-semibold">{title}</h2>
      {rows.map(([label, value], i) => (
        <div
          key={label}
          className="grid grid-cols-[minmax(6rem,32%)_1fr_auto] items-center gap-3 text-sm"
        >
          <span>{label}</span>
          <div aria-hidden className="h-3">
            <div
              className={
                i === 0
                  ? 'h-full bg-primary'
                  : 'h-full bg-[var(--color-brand-yellow)]'
              }
              style={{ width: (value / max) * 100 + '%' }}
            />
          </div>
          <strong>{fmt(value)}</strong>
        </div>
      ))}
      {detail && (
        <Link
          className="mt-auto self-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary/90"
          href={detail.href}
        >
          {detail.label} →
        </Link>
      )}
    </section>
  );
}
function Breakdown({
  title,
  headers,
  rows,
}: {
  title: string;
  headers: string[];
  rows: { key: string; cells: string[] }[];
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      {rows.length ? (
        <div
          className="overflow-x-auto"
          role="region"
          aria-label={title}
          tabIndex={0}
        >
          <table className="admin-table w-full text-left text-sm">
            <thead>
              <tr>
                {headers.map((label) => (
                  <th key={label} scope="col">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.key}>
                  {row.cells.map((cell, i) => (
                    <td key={headers[i]}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
}: {
  report: Report;
  tab: 'overview' | 'cta' | 'conversion' | 'sources';
  query: string;
}) {
  const m = summarize(report);
  const sessions = Object.values(m.trafficSources).reduce((a, b) => a + b, 0);
  const uniqueViews = report.products.reduce((n, p) => n + p.viewers, 0);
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
      title="Hành trình đặt hàng"
      detail={
        tab === 'overview'
          ? {
              href: '/analytics?tab=conversion&' + query,
              label: 'Xem chuyển đổi',
            }
          : undefined
      }
      rows={[
        ['Phiên', sessions],
        ['Xem sản phẩm', m.productPageViews],
        ['Mở biểu mẫu', m.formStarts],
        ['Đơn đã lưu', m.formSubmissions],
      ]}
    />
  );
  if (tab === 'sources')
    return (
      <>
        {traffic}
        <Breakdown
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
  if (tab === 'cta')
    return (
      <>
        <div className="admin-panel grid items-center gap-5 sm:grid-cols-2">
          <Image
            className="w-full rounded-xl"
            src="/banner.png"
            width={1920}
            height={1080}
            alt="Banner trang chủ"
          />
          <div>
            <h2 className="font-semibold">Nhấp vào nút xem sản phẩm</h2>
            <p className="my-3 text-3xl font-semibold">{fmt(m.ctaClicks)}</p>
            <p className="text-sm">
              {fmt(report.daily.reduce((sum, d) => sum + d.home, 0))} lượt xem
              trang chủ. Chưa đo riêng lượt hiển thị banner nên chưa có CTR.
            </p>
          </div>
        </div>
        <Breakdown
          title="Hiệu quả CTA"
          headers={['Ô CTA', 'Lượt hiển thị', 'Nhấp', 'CTR', 'Tỉ trọng']}
          rows={[
            {
              key: 'home-products',
              cells: [
                'Xem sản phẩm',
                '—',
                fmt(m.ctaClicks),
                '—',
                m.ctaClicks ? '100%' : '—',
              ],
            },
          ]}
        />
        <p className="text-sm">
          Hệ thống hiện chỉ ghi nhận CTA xem sản phẩm trên trang chủ.
        </p>
      </>
    );
  const cards = [
    ['Người dùng', fmt(m.totalUsers), 'sources'],
    ['Lượt xem sản phẩm', fmt(m.productPageViews), 'conversion'],
    ['Lượt nhấp CTA', fmt(m.ctaClicks), 'cta'],
    [
      'Nguồn truy cập',
      fmt(Object.values(m.trafficSources).filter((count) => count > 0).length),
      'sources',
    ],
    ['Lượt mở biểu mẫu', fmt(m.formStarts), 'conversion'],
    ['Đơn đã lưu', fmt(m.formSubmissions), 'conversion'],
    ['Tỷ lệ chuyển đổi', percent(m.conversionRate), 'conversion'],
    ['Tỷ lệ hoàn thành', percent(m.formCompletionRate), 'conversion'],
    ['Phiên', fmt(sessions), 'sources'],
    ['Phiên có đơn', fmt(report.converted), 'sources'],
    ['Lượt xem SP duy nhất', fmt(uniqueViews), 'conversion'],
    ['Checkout hoàn tất', fmt(report.completed), 'conversion'],
  ];
  return (
    <>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {cards
          .slice(tab === 'overview' ? 0 : 4)
          .map(([label, value, target]) => (
            <Link
              href={`/analytics?tab=${target}&${query}`}
              key={label}
              className="flex flex-col justify-between gap-2 rounded-lg border border-border p-4 transition hover:bg-accent"
            >
              <span className="text-sm font-medium">{label}</span>
              <strong className="text-2xl tabular-nums text-primary">
                {value}
              </strong>
            </Link>
          ))}
      </div>
      {tab === 'overview' ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {journey}
          {traffic}
        </div>
      ) : (
        <>
          {journey}
          <Breakdown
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
          <p className="text-sm">
            Mỗi sản phẩm tính một lượt xem duy nhất trong mỗi phiên, kể cả khi
            mở nhiều tab. Chuyển đổi sản phẩm là tỷ lệ phiên xem có mua sản phẩm
            đó. Hoàn thành là tỷ lệ checkout mở trong kỳ có đơn liên kết trong
            kỳ. Đơn thiếu liên kết vẫn nằm trong tổng đơn.
          </p>
        </>
      )}
    </>
  );
}
