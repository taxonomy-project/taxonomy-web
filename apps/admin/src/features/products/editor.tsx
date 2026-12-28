'use client';
import Link from 'next/link';
import { useEffect, useState, useTransition } from 'react';
import { ArrowRight, Check, Eye, FileText } from 'lucide-react';
import { AdminSelect } from '@/components/ui/admin-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { getCategories, getProduct } from './catalog';
import { saveProduct } from './actions';
import { RemoveButton } from './categories';
import { ProductImage, ProductPreview } from './preview';
import { FUNCTION_OPTIONS, type ProductInput } from './schema';

type Props = {
  categories: Awaited<ReturnType<typeof getCategories>>;
  entry?: Awaited<ReturnType<typeof getProduct>>;
};

export function ProductEditor({ categories, entry }: Props) {
  const [product, setProduct] = useState<ProductInput>(() =>
    entry
      ? {
          ...entry.product,
          gallery_paths: entry.product.gallery_paths ?? [],
          function_codes: entry.product.function_codes ?? [],
          sold_label: entry.product.sold_label ?? '',
          highlights: entry.product.highlights ?? [],
          is_best_seller: Boolean(entry.product.is_best_seller),
          faqs: entry.product.faqs ?? [],
          variants: entry.variants,
          removed: [],
        }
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
          gallery_paths: [],
          function_codes: [],
          sold_label: '',
          highlights: [],
          is_best_seller: false,
          faqs: [],
          variants: [],
          removed: [],
        },
  );
  const [highlightsText, setHighlightsText] = useState(() =>
    (entry?.product.highlights ?? []).join('\n'),
  );
  const [galleryText, setGalleryText] = useState(() =>
    (entry?.product.gallery_paths ?? []).join('\n'),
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
  function submitSave(published: boolean) {
    if (
      !published &&
      entry?.product.published &&
      !window.confirm('Chuyển sản phẩm đang xuất bản về bản nháp?')
    )
      return;
    const cleaned: ProductInput = {
      ...product,
      published,
      highlights: highlightsText
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean),
      gallery_paths: galleryText
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean),
      faqs: (product.faqs ?? []).filter(
        (faq) => faq.question.trim() && faq.answer.trim(),
      ),
    };
    start(async () => {
      const result = await saveProduct(cleaned, file);
      setMessage(result);
    });
  }
  if (preview)
    return (
      <section className="space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="admin-title">Xem trước sản phẩm</h1>
            <p className="text-sm text-[var(--color-text-body)]">
              Bản xem thử ·{' '}
              {entry?.product.published ? 'Đã xuất bản' : 'Chưa xuất bản'}
            </p>
          </div>
          <Button onClick={() => setPreview(false)}>
            <FileText size={16} aria-hidden />
            Chỉnh sửa
          </Button>
        </header>
        <ProductPreview product={product} image={src} />
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            type="button"
            disabled={pending}
            onClick={() => submitSave(false)}
          >
            <Check size={16} aria-hidden />
            Lưu nháp
          </Button>
          <Button type="button" variant="soft" disabled>
            <Eye size={16} aria-hidden />
            Xem trước
          </Button>
          <Button
            type="button"
            disabled={pending}
            onClick={() => submitSave(true)}
          >
            <ArrowRight size={16} aria-hidden />
            {entry?.product.published ? 'Cập nhật' : 'Xuất bản'}
          </Button>
          {product.id && <RemoveButton entity="product" id={product.id} />}
        </div>
        {message && <p role="status">{message}</p>}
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
          submitSave(published);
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
                <AdminSelect
                  className="block w-full"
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
                </AdminSelect>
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
              <div className="flex flex-wrap gap-6 pt-1">
                <label className="flex items-center gap-2 font-medium">
                  <input
                    type="checkbox"
                    checked={Boolean(product.is_best_seller)}
                    onChange={(e) => edit({ is_best_seller: e.target.checked })}
                  />
                  Sản phẩm bán chạy
                </label>
                <label className="flex items-center gap-2 font-medium">
                  <input
                    type="checkbox"
                    checked={product.is_sample}
                    onChange={(e) => edit({ is_sample: e.target.checked })}
                  />
                  Sản phẩm mẫu
                </label>
              </div>
              <label className="block font-medium">
                Nhãn đã bán
                <Input
                  maxLength={120}
                  placeholder="Đã bán 10k+"
                  value={product.sold_label ?? ''}
                  onChange={(e) => edit({ sold_label: e.target.value })}
                />
              </label>
              <fieldset className="space-y-2">
                <legend className="font-medium">
                  Nhóm công dụng (bộ lọc FE)
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {FUNCTION_OPTIONS.map(({ code, label }) => {
                    const checked = (product.function_codes ?? []).includes(
                      code,
                    );
                    return (
                      <label key={code} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            const current = product.function_codes ?? [];
                            edit({
                              function_codes: e.target.checked
                                ? [...current, code]
                                : current.filter((c) => c !== code),
                            });
                          }}
                        />
                        <span>{label}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <label className="block font-medium">
                Điểm nổi bật (mỗi dòng 1 ý)
                <textarea
                  className="block min-h-20 w-full rounded-md border border-input bg-background p-3 font-normal"
                  placeholder="Lành tính dịu nhẹ cho da tay&#10;An toàn cho trẻ nhỏ và mẹ bầu"
                  value={highlightsText}
                  onChange={(e) => {
                    setHighlightsText(e.target.value);
                    edit({
                      highlights: e.target.value
                        .split(/\r?\n/)
                        .map((line) => line.trim())
                        .filter(Boolean),
                    });
                  }}
                />
              </label>
              <label className="block font-medium">
                Ảnh phụ / Gallery (mỗi dòng 1 đường dẫn)
                <textarea
                  className="block min-h-20 w-full rounded-md border border-input bg-background p-3 font-normal"
                  placeholder="/images/products/nuoc-rua-chen-2.webp"
                  value={galleryText}
                  onChange={(e) => {
                    setGalleryText(e.target.value);
                    edit({
                      gallery_paths: e.target.value
                        .split(/\r?\n/)
                        .map((line) => line.trim())
                        .filter(Boolean),
                    });
                  }}
                />
              </label>
            </div>
            <div className="space-y-4 rounded-xl border bg-background p-5">
              <h2 className="font-semibold">Ảnh sản phẩm</h2>
              <ProductImage name={product.name} src={src} />
              <label className="block text-sm font-medium">
                Thay ảnh
                <Input
                  className="mt-2 h-auto cursor-pointer py-2 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-primary file:px-4 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-primary/90"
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
                className="grid items-end gap-3 rounded-lg border border-border/60 bg-background/60 p-3 text-sm sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_0.9fr_0.9fr_auto_auto]"
              >
                <label>
                  Tên tùy chọn
                  <Input
                    required
                    maxLength={180}
                    placeholder="500ml - Hương cam"
                    value={v.name}
                    onChange={(e) => option(i, { name: e.target.value })}
                  />
                </label>
                <label>
                  Giá bán (₫)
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
                <label>
                  Giá gốc (₫)
                  <Input
                    type="number"
                    min={0}
                    max={2147483647}
                    placeholder="Gạch ngang"
                    value={v.original_price ?? ''}
                    onChange={(e) =>
                      option(i, {
                        original_price:
                          e.target.value === '' ? null : e.target.valueAsNumber,
                      })
                    }
                  />
                </label>
                <label>
                  Dung tích
                  <Input
                    maxLength={80}
                    placeholder="500ml"
                    value={v.volume ?? ''}
                    onChange={(e) => option(i, { volume: e.target.value })}
                  />
                </label>
                <label>
                  Mùi hương
                  <Input
                    maxLength={80}
                    placeholder="Hương cam"
                    value={v.scent ?? ''}
                    onChange={(e) => option(i, { scent: e.target.value })}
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
                    {
                      name: '',
                      price: null,
                      original_price: null,
                      volume: '',
                      scent: '',
                      available: true,
                    },
                  ],
                })
              }
            >
              + Thêm tùy chọn
            </Button>
          </div>
          <div className="admin-panel space-y-4">
            <h2 className="text-lg font-semibold">Câu hỏi thường gặp (FAQ)</h2>
            {(product.faqs ?? []).map((faq, idx) => (
              <div
                key={idx}
                className="grid gap-3 rounded-lg border border-border/60 bg-background/60 p-3 text-sm"
              >
                <label className="block font-medium">
                  Câu hỏi {idx + 1}
                  <Input
                    maxLength={400}
                    value={faq.question}
                    onChange={(e) =>
                      edit({
                        faqs: (product.faqs ?? []).map((item, i) =>
                          i === idx
                            ? { ...item, question: e.target.value }
                            : item,
                        ),
                      })
                    }
                  />
                </label>
                <label className="block font-medium">
                  Trả lời
                  <textarea
                    className="block min-h-16 w-full rounded-md border border-input bg-background p-2.5 font-normal"
                    maxLength={2000}
                    value={faq.answer}
                    onChange={(e) =>
                      edit({
                        faqs: (product.faqs ?? []).map((item, i) =>
                          i === idx
                            ? { ...item, answer: e.target.value }
                            : item,
                        ),
                      })
                    }
                  />
                </label>
                <div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      edit({
                        faqs: (product.faqs ?? []).filter((_, i) => i !== idx),
                      })
                    }
                  >
                    Xóa câu hỏi
                  </Button>
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                edit({
                  faqs: [...(product.faqs ?? []), { question: '', answer: '' }],
                })
              }
            >
              + Thêm câu hỏi FAQ
            </Button>
          </div>
          <div className="flex flex-wrap items-start gap-3">
            <Button type="submit" value="draft">
              <Check size={16} aria-hidden />
              Lưu nháp
            </Button>
            <Button
              type="button"
              variant="soft"
              onClick={() => setPreview(true)}
            >
              <Eye size={16} aria-hidden />
              Xem trước
            </Button>
            <Button type="submit" value="publish">
              <ArrowRight size={16} aria-hidden />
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
