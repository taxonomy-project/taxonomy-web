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
        ['Người dùng', m.totalUsers],
        ['Xem sản phẩm', m.productPageViews],
        ['Mở biểu mẫu', m.formStarts],
        ['Gửi đăng ký', m.formSubmissions],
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
            'Đã gửi',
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
              percent(conversionRate(stats?.orders ?? 0, stats?.views ?? 0)),
            ],
          }))}
        />
        <p className="text-sm">
          Chưa thu thập phương tiện truy cập. Chỉ tính đăng ký có thể đối chiếu
          với nguồn trong kỳ.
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
    ['Đăng ký đã gửi', fmt(m.formSubmissions), 'conversion'],
    ['Tỷ lệ chuyển đổi', percent(m.conversionRate), 'conversion'],
    ['Tỷ lệ hoàn thành', percent(m.formCompletionRate), 'conversion'],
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
                fmt(p.opens),
                fmt(p.orders),
                percent(conversionRate(p.orders, p.views)),
                percent(conversionRate(p.orders, p.opens)),
              ],
            }))}
          />
          <p className="text-sm">
            Mỗi sản phẩm được tính một lần trong mỗi đơn, kể cả khi có nhiều
            biến thể. Một đơn chứa nhiều sản phẩm vẫn chỉ tính một lần trong
            tổng số đơn. Tỷ lệ chuyển đổi tính trên lượt xem sản phẩm. Tỷ lệ
            hoàn thành tính trên lượt mở biểu mẫu. Hai tỷ lệ có thể vượt 100%
            khi lượt xem và lượt gửi khác kỳ.
          </p>
        </>
      )}
    </>
  );
}
