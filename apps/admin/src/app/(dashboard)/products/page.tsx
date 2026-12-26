import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { catalogSession } from '@/features/products/catalog';
import { ProductImage } from '@/features/products/preview';
import { money } from '@/features/products/schema';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { client } = await catalogSession();
  const params = await searchParams;
  const q = typeof params.q === 'string' ? params.q.trim().slice(0, 180) : '';
  const status =
    params.status === 'draft' || params.status === 'published'
      ? params.status
      : '';
  const page =
    typeof params.page === 'string' && /^[1-9]\d{0,5}$/.test(params.page)
      ? Number(params.page)
      : 1;
  const size = 20;
  const request = client
    .from('products')
    .select('id,name,image_path,published', { count: 'exact' });
  if (q) request.ilike('name', '%' + q.replace(/[\\_%]/g, '\\$&') + '%');
  if (status) request.eq('published', status === 'published');
  const {
    data: items,
    count,
    error,
    status: response,
  } = await request
    .order('name')
    .order('id')
    .range((page - 1) * size, page * size - 1);
  if (error && response !== 416) throw new Error('Không thể tải sản phẩm.');
  const products = items ?? [];
  const { data: variants, error: optionError } = products.length
    ? await client
        .from('product_variants')
        .select('*')
        .in(
          'product_id',
          products.map((p) => p.id),
        )
        .order('name')
    : { data: [], error: null };
  if (optionError) throw new Error('Không thể tải tùy chọn bán hàng.');
  const url = (p: number) =>
    '/products?' + new URLSearchParams({ q, status, page: String(p) });
  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-center gap-3">
        <h1 className="admin-title mr-auto">Quản lý sản phẩm</h1>
        <Button variant="outline" asChild>
          <Link href="/products/categories">Danh mục</Link>
        </Button>
        <Button asChild>
          <Link href="/products/new">+ Thêm sản phẩm</Link>
        </Button>
      </header>
      {variants.some((v) => !('price' in v)) && (
        <p role="status" className="admin-panel">
          Cơ sở dữ liệu chưa hỗ trợ quản lý giá và chỉnh sửa sản phẩm. Cần cập
          nhật cấu trúc trước khi lưu.
        </p>
      )}
      <form className="flex flex-wrap gap-3">
        <Input
          className="min-w-44 flex-1"
          type="search"
          name="q"
          aria-label="Tên sản phẩm"
          placeholder="Tìm kiếm sản phẩm"
          maxLength={180}
          defaultValue={q}
        />
        <select
          aria-label="Trạng thái"
          name="status"
          defaultValue={status}
          className="rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">Tất cả trạng thái</option>
          <option value="published">Đã xuất bản</option>
          <option value="draft">Bản nháp</option>
        </select>
        <Button>Tìm kiếm</Button>
      </form>
      {products.length ? (
        <div className="overflow-x-auto rounded-xl border">
          <table className="admin-table w-full text-left text-sm">
            <thead>
              <tr>
                {[
                  'Ảnh',
                  'Tên sản phẩm',
                  'Dung tích',
                  'Giá',
                  'Trạng thái',
                  'Thao tác',
                ].map((label) => (
                  <th key={label}>{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const options = variants.filter((v) => v.product_id === p.id);
                const route = '/products/' + p.id;
                return (
                  <tr key={p.id}>
                    <td>
                      <div className="w-16">
                        <ProductImage
                          src={
                            p.image_path
                              ? client.storage
                                  .from('product-images')
                                  .getPublicUrl(p.image_path).data.publicUrl
                              : null
                          }
                          name={p.name}
                        />
                      </div>
                    </td>
                    <td className="min-w-32 font-semibold wrap-anywhere">
                      <Link href={route}>{p.name}</Link>
                    </td>
                    <td>
                      {options.length
                        ? options.map((o) => (
                            <p key={o.name} className="whitespace-nowrap">
                              {o.name}
                              {!o.available && ' (Ẩn)'}
                            </p>
                          ))
                        : '—'}
                    </td>
                    <td>
                      {options.length
                        ? options.map((o) => (
                            <p key={o.name} className="whitespace-nowrap">
                              {money(o.price ?? null)}
                            </p>
                          ))
                        : '—'}
                    </td>
                    <td>{p.published ? 'Đã xuất bản' : 'Bản nháp'}</td>
                    <td>
                      <div className="flex flex-wrap gap-2">
                        <Button size="sm" variant="outline" asChild>
                          <Link href={route + '/preview'}>Xem trước</Link>
                        </Button>
                        <Button size="sm" asChild>
                          <Link href={route}>Sửa</Link>
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="admin-panel">
          Không có sản phẩm.{' '}
          <Link className="underline" href="/products">
            Xem tất cả
          </Link>
        </p>
      )}
      <nav
        aria-label="Trang sản phẩm"
        className="flex items-center gap-3 text-sm"
      >
        {page > 1 && <Link href={url(page - 1)}>← Trang trước</Link>}
        <span>
          {count ?? 0} sản phẩm · Trang {page}
        </span>
        {page * size < (count ?? 0) && (
          <Link href={url(page + 1)}>Trang sau →</Link>
        )}
      </nav>
    </section>
  );
}
