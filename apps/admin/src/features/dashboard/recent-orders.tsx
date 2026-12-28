import Link from 'next/link';
import { ClipboardList } from 'lucide-react';
import { orderStatus, permissions } from '@taxonomy/shared';
import { AdminTable } from '@/components/ui/admin-table';
import { Button } from '@/components/ui/button';
import { requirePermission } from '@/features/auth/authorization';
import { cmsAccess } from '@/features/content/repository';
import { adminScope } from '@/lib/environment';

function countText(value: number | null) {
  return value === null ? '—' : value.toLocaleString('vi-VN');
}

export async function RecentOrders() {
  const { client } = await requirePermission(permissions.readOrders);
  const scope = adminScope();
  const [totals, productCounts, cmsCounts] = await Promise.all([
    Promise.all(
      orderStatus.options.map(async (status) => {
        const { count, error } = await client
          .from('orders')
          .select('id', { count: 'exact', head: true })
          .eq('data_scope', scope)
          .eq('status', status);
        if (error || count === null)
          throw new Error('Không thể tải số lượng đăng ký.');
        return { status, count };
      }),
    ),
    Promise.all([
      client
        .from('products')
        .select('id', { count: 'exact', head: true })
        .eq('published', true),
      client
        .from('products')
        .select('id', { count: 'exact', head: true })
        .eq('published', false),
    ]).catch(() => [
      { count: null, error: true },
      { count: null, error: true },
    ]),
    cmsAccess()
      .then(async (cms) => {
        if (!cms) return null;
        const [pub, draft] = await Promise.all([
          cms
            .entries()
            .select('id', { count: 'exact', head: true })
            .eq('data_scope', scope)
            .eq('kind', 'article')
            .eq('published', true),
          cms
            .entries()
            .select('id', { count: 'exact', head: true })
            .eq('data_scope', scope)
            .eq('kind', 'article')
            .eq('published', false),
        ]);
        if (pub.error || draft.error) return null;
        return {
          published: pub.count ?? 0,
          draft: draft.count ?? 0,
        };
      })
      .catch(() => null),
  ]);
  const totalOrders = totals.reduce((sum, item) => sum + item.count, 0);
  const publishedProducts =
    !productCounts[0].error && productCounts[0].count !== null
      ? productCounts[0].count
      : null;
  const draftProducts =
    !productCounts[1].error && productCounts[1].count !== null
      ? productCounts[1].count
      : null;
  const totalProducts =
    publishedProducts !== null && draftProducts !== null
      ? publishedProducts + draftProducts
      : null;
  const summaryRows = [
    {
      label: 'Sản phẩm',
      href: '/products',
      total: totalProducts,
      published: publishedProducts,
      draft: draftProducts,
    },
    {
      label: 'Bài viết',
      href: '/articles',
      total: cmsCounts ? cmsCounts.published + cmsCounts.draft : null,
      published: cmsCounts?.published ?? null,
      draft: cmsCounts?.draft ?? null,
    },
    {
      label: 'Lượt liên hệ qua form',
      href: '/orders',
      total: totalOrders,
      published: null,
      draft: null,
    },
  ];

  return (
    <section className="space-y-8">
      <div className="space-y-5">
        <h2 className="text-xl font-bold">Nội dung và liên hệ</h2>
        <AdminTable
          label="Nội dung và liên hệ"
          headers={['Hạng mục', 'Tổng số', 'Đã xuất bản', 'Bản nháp']}
        >
          {summaryRows.map((row) => (
            <tr key={row.label}>
              <td>
                <Link href={row.href}>{row.label}</Link>
              </td>
              <td className="tabular-nums">{countText(row.total)}</td>
              <td className="tabular-nums">{countText(row.published)}</td>
              <td className="tabular-nums">{countText(row.draft)}</td>
            </tr>
          ))}
        </AdminTable>
        <div className="flex justify-center">
          <Button asChild>
            <Link href="/orders">
              <ClipboardList size={17} aria-hidden />
              Quản lý đơn
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
