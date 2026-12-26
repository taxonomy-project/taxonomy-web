'use client';
import Link from 'next/link';
import { useEffect, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { getCategories, getProduct } from './catalog';
import { saveProduct } from './actions';
import { RemoveButton } from './categories';
import { ProductImage, ProductPreview } from './preview';
import type { ProductInput } from './schema';

type Props = {
  categories: Awaited<ReturnType<typeof getCategories>>;
  entry?: Awaited<ReturnType<typeof getProduct>>;
};

export function ProductEditor({ categories, entry }: Props) {
  const [product, setProduct] = useState<ProductInput>(() =>
    entry
      ? { ...entry.product, variants: entry.variants, removed: [] }
      : {
          name: '',
          slug: '',
          category_id: null,
          description: '',
          ingredients: '',
          instructions: '',
          image_path: null,
          published: false,
          is_sample: false,
          variants: [],
          removed: [],
        },
  );
  const [preview, setPreview] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [image, setImage] = useState<string | null>(null);
  useEffect(
    () => () => {
      if (image) URL.revokeObjectURL(image);
    },
    [image],
  );
  const [message, setMessage] = useState('');
  const [pending, start] = useTransition();
  const src = image ?? entry?.image ?? null;
  function edit(fields: Partial<ProductInput>) {
    setMessage('');
    setProduct({ ...product, ...fields });
  }
  function option(
    index: number,
    fields: Partial<ProductInput['variants'][number]>,
  ) {
    edit({
      variants: product.variants.map((v, i) =>
        index === i ? { ...v, ...fields } : v,
      ),
    });
  }
  if (preview)
    return (
      <section className="space-y-5">
        <Button onClick={() => setPreview(false)}>← Tiếp tục chỉnh sửa</Button>
        <ProductPreview product={product} image={src} />
      </section>
    );
  return (
    <section className="space-y-5">
      <Link href="/products">← Sản phẩm</Link>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="admin-title">
          {entry ? 'Thông tin sản phẩm' : 'Thêm sản phẩm'}
        </h1>
        <Button asChild variant="outline">
          <Link href="/seo">Cài đặt SEO</Link>
        </Button>
      </div>
      <p className="text-sm text-[var(--color-text-body)]">
        {entry && (
          <strong>
            {entry.product.published ? 'Đã xuất bản. ' : 'Bản nháp. '}
          </strong>
        )}
        Danh mục sản phẩm dùng chung cho cả dữ liệu thử nghiệm và chính thức.
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const published =
            (event.nativeEvent as SubmitEvent).submitter?.getAttribute(
              'value',
            ) === 'publish';
          if (
            !published &&
            entry?.product.published &&
            !window.confirm('Chuyển sản phẩm đang xuất bản về bản nháp?')
          )
            return;
          start(async () => {
            const result = await saveProduct({ ...product, published }, file);
            setMessage(result);
          });
        }}
      >
        <fieldset disabled={pending} className="min-w-0 space-y-5">
          <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <div className="admin-panel space-y-4 text-sm">
              <label className="block font-medium">
                Tên sản phẩm
                <Input
                  required
                  maxLength={180}
                  value={product.name}
                  onChange={(e) => edit({ name: e.target.value })}
                />
              </label>
              <label className="block font-medium">
                Đường dẫn
                <Input
                  value={product.slug}
                  required
                  maxLength={180}
                  placeholder="nuoc-rua-chen"
                  pattern="[a-z0-9]+(-[a-z0-9]+)*"
                  onChange={(e) => edit({ slug: e.target.value })}
                />
              </label>
              <label className="block font-medium">
                Danh mục
                <select
                  className="block h-9 w-full rounded-md border bg-background px-3"
                  value={product.category_id ?? ''}
                  onChange={(e) =>
                    edit({ category_id: e.target.value || null })
                  }
                >
                  <option value="">Chưa phân loại</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              {(
                [
                  ['description', 'Công dụng'],
                  ['ingredients', 'Thành phần'],
                  ['instructions', 'Hướng dẫn sử dụng'],
                ] as const
              ).map(([key, title]) => (
                <label key={key} className="block font-medium">
                  {title}
                  <textarea
                    className="block min-h-20 w-full rounded-md border border-input bg-background p-3 font-normal"
                    maxLength={10000}
                    value={product[key]}
                    onChange={(e) => edit({ [key]: e.target.value })}
                  />
                </label>
              ))}
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={product.is_sample}
                  onChange={(e) => edit({ is_sample: e.target.checked })}
                />
                Sản phẩm mẫu
              </label>
            </div>
            <div className="space-y-4 rounded-xl border bg-background p-5">
              <h2 className="font-semibold">Ảnh sản phẩm</h2>
              <ProductImage name={product.name} src={src} />
              <label className="block text-sm font-medium">
                Thay ảnh
                <Input
                  className="mt-2 cursor-pointer py-2"
                  type="file"
                  accept="image/png,image/webp,image/jpeg"
                  onChange={(e) => {
                    const next = e.target.files?.[0];
                    if (!next) return;
                    if (next.size > 800 * 1024) {
                      setMessage('Chọn ảnh tối đa 800 KB.');
                      e.target.value = '';
                      return;
                    }
                    setMessage('');
                    setFile(next);
                    setImage(URL.createObjectURL(next));
                  }}
                />
              </label>
              <p className="text-xs">PNG, WebP hoặc JPEG, tối đa 800 KB.</p>
            </div>
          </div>
          <div className="admin-panel space-y-4">
            <h2 className="text-lg font-semibold">Tùy chọn bán hàng</h2>
            {product.variants.map((v, i) => (
              <div
                key={v.id ?? i}
                className="grid items-end gap-3 text-sm sm:grid-cols-[1fr_1fr_auto_auto]"
              >
                <label>
                  Dung tích
                  <Input
                    required
                    maxLength={180}
                    value={v.name}
                    onChange={(e) => option(i, { name: e.target.value })}
                  />
                </label>
                <label>
                  Giá (₫)
                  <Input
                    type="number"
                    min={0}
                    max={2147483647}
                    value={v.price ?? ''}
                    onChange={(e) =>
                      option(i, {
                        price:
                          e.target.value === '' ? null : e.target.valueAsNumber,
                      })
                    }
                  />
                </label>
                <label className="flex h-9 items-center gap-2">
                  <input
                    type="checkbox"
                    checked={v.available}
                    onChange={(e) => option(i, { available: e.target.checked })}
                  />
                  Đang bán
                </label>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    edit({
                      variants: product.variants.filter(
                        (_, index) => index !== i,
                      ),
                      removed: v.id
                        ? [...product.removed, v.id]
                        : product.removed,
                    })
                  }
                >
                  Bỏ
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                edit({
                  variants: [
                    ...product.variants,
                    { name: '', price: null, available: true },
                  ],
                })
              }
            >
              + Thêm tùy chọn
            </Button>
          </div>
          <div className="flex flex-wrap items-start gap-3">
            <Button type="submit" value="draft" variant="outline">
              Lưu nháp
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setPreview(true)}
            >
              Xem trước
            </Button>
            <Button type="submit" value="publish">
              {entry?.product.published ? 'Cập nhật' : 'Xuất bản'}
            </Button>
            {product.id && <RemoveButton entity="product" id={product.id} />}
          </div>
          {message && <p role="status">{message}</p>}
        </fieldset>
      </form>
    </section>
  );
}
