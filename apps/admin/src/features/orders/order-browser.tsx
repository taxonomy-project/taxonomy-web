'use client';
import { useState, useTransition } from 'react';
import Link from 'next/link';
import { Download, Search } from 'lucide-react';
import { orderStatus, orderStatusLabels } from '@taxonomy/shared';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { exportOrders, searchOrders } from './actions';
import { orderCode, cells, columns, type Filters } from './list';
import type { OrderList } from './load';
import { pageSize } from './query';

export function OrderBrowser({
  initial,
  filters,
}: {
  initial: OrderList;
  filters: Filters;
}) {
  const [result, setResult] = useState(initial);
  const [active, setActive] = useState(filters);
  const [pending, start] = useTransition();
  const [message, setMessage] = useState('');
  const pages = Math.ceil(result.count / pageSize);
  const total = Object.values(result.totals).reduce((a, b) => a + b, 0);

  function run(input: Filters, download = false) {
    setMessage('');
    start(async () => {
      try {
        if (download) {
          const xml = await exportOrders(input);
          if (xml === null)
            return setMessage('Kiểm tra lại bộ lọc và khoảng ngày.');
          const url = URL.createObjectURL(
            new Blob([xml], { type: 'application/xml;charset=utf-8' }),
          );
          const link = document.createElement('a');
          link.href = url;
          link.download = 'don-hang.xml';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 10000);
          return;
        }
        const response = await searchOrders(input);
        if (!response) return setMessage('Kiểm tra lại bộ lọc và khoảng ngày.');
        setResult(response);
        setActive({ ...input, page: response.page });
      } catch {
        setMessage('Không thể tải đơn. Hãy thử lại.');
      }
    });
  }
  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="admin-title">Đơn hàng và đăng ký</h1>
        <Button
          disabled={pending || !result.count}
          onClick={() => run(active, true)}
        >
          <Download size={16} aria-hidden />
          Xuất Excel
        </Button>
      </header>
      <form
        method="post"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          run({
            search: String(data.get('search') ?? ''),
            status: orderStatus.safeParse(data.get('status')).data,
            from: String(data.get('from') ?? ''),
            to: String(data.get('to') ?? ''),
            page: 1,
          });
        }}
        className="flex flex-wrap items-end gap-3 text-sm"
      >
        <label className="grid min-w-0 flex-1 basis-60 gap-1">
          Tìm đơn hàng
          <Input
            type="search"
            name="search"
            autoComplete="off"
            maxLength={254}
            placeholder="Mã đơn, sản phẩm, tên, SĐT, email"
          />
        </label>
        <label className="grid gap-1">
          Trạng thái
          <select
            name="status"
            defaultValue={filters.status ?? ''}
            className="h-9 rounded-md border border-input px-3"
          >
            <option value="">Tất cả</option>
            {orderStatus.options.map((s) => (
              <option key={s} value={s}>
                {orderStatusLabels[s]}
              </option>
            ))}
          </select>
        </label>
        <label className="grid min-w-0 gap-1">
          Từ ngày
          <Input type="date" name="from" />
        </label>
        <label className="grid min-w-0 gap-1">
          Đến ngày
          <Input type="date" name="to" />
        </label>
        <Button disabled={pending} type="submit">
          <Search size={16} aria-hidden />
          Lọc
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={pending}
          onClick={(e) => {
            const form = e.currentTarget.form;
            form?.reset();
            if (form)
              (form.elements.namedItem('status') as HTMLSelectElement).value =
                '';
            run({ search: '', from: '', to: '', page: 1 });
          }}
        >
          Xóa lọc
        </Button>
      </form>
      {message && <p role="alert">{message}</p>}
      <div className="space-y-3" aria-busy={pending}>
        <p role="status" className="text-sm">
          {pending
            ? 'Đang xử lý…'
            : result.count
              ? result.count.toLocaleString('vi-VN') + ' đơn'
              : 'Không tìm thấy đơn.'}
        </p>
        {result.rows.length > 0 && (
          <div
            className="overflow-auto"
            role="region"
            aria-label="Đơn hàng và đăng ký"
            tabIndex={0}
          >
            <table className="admin-table">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th key={col} scope="col">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.rows.map((o) => (
                  <tr key={o.id}>
                    <th scope="row">
                      <Link
                        prefetch={false}
                        href={'/orders/' + o.id}
                        title={o.id}
                        className="font-semibold whitespace-nowrap text-primary underline underline-offset-4"
                      >
                        {orderCode(o.id, o.checkout)}
                      </Link>
                    </th>
                    {cells(o)
                      .slice(1)
                      .map((c, i) => (
                        <td
                          key={columns[i + 1]}
                          className="min-w-24 max-w-52 wrap-break-word whitespace-pre-line"
                        >
                          {c || '—'}
                        </td>
                      ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {pages > 1 && (
          <div className="flex items-center justify-end gap-3 text-sm">
            <Button
              size="sm"
              variant="outline"
              disabled={pending || result.page <= 1}
              onClick={() => run({ ...active, page: result.page - 1 })}
            >
              Trước
            </Button>
            Trang {result.page}/{pages}
            <Button
              size="sm"
              variant="outline"
              disabled={pending || result.page >= pages}
              onClick={() => run({ ...active, page: result.page + 1 })}
            >
              Sau
            </Button>
          </div>
        )}
      </div>
      <section className="admin-panel space-y-4">
        <h2 className="text-lg font-semibold">Tiến độ xử lý</h2>
        <p className="text-sm">
          Tất cả trạng thái theo từ khóa và thời gian đã lọc
        </p>
        {orderStatus.options.map((s) => (
          <div
            className="grid grid-cols-[7rem_1fr_auto] items-center gap-3 text-sm"
            key={s}
          >
            <span>{orderStatusLabels[s]}</span>
            <div className="h-3 overflow-hidden rounded-full bg-[var(--color-brand-brown)]/5">
              <div
                className={
                  s === 'contacted'
                    ? 'h-full rounded-full bg-[var(--color-brand-yellow)]'
                    : 'h-full rounded-full bg-primary'
                }
                style={{
                  width: (100 * result.totals[s]) / Math.max(total, 1) + '%',
                }}
              />
            </div>
            <strong>{result.totals[s]}</strong>
          </div>
        ))}
      </section>
    </section>
  );
}
