'use client';
import Image from 'next/image';
import { useRef, useState, useTransition } from 'react';
import {
  ArrowLeft,
  Eye,
  Heading2,
  ImageIcon,
  Link2,
  Save,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  labels,
  slug,
  type Entry,
  type Content,
  type Asset,
  type Kind,
} from './model';
import { saveContent, removeContent } from './actions';
import { Gallery } from './gallery';

export function Preview({
  entry,
  assets,
}: {
  entry: Content;
  assets: Asset[];
}) {
  const cover = assets.find((asset) => asset.name === entry.image);
  return (
    <article className="space-y-4 break-words">
      <h2 className="text-2xl font-bold text-primary">
        {entry.title || 'Chưa có tiêu đề'}
      </h2>
      <p className="text-sm">{entry.category}</p>
      {cover && (
        <Image
          unoptimized
          width={1080}
          height={480}
          src={cover.url}
          alt={entry.alt}
          className="max-h-96 w-full rounded-md object-cover"
        />
      )}
      <p className="font-medium">{entry.description}</p>
      {entry.body.split('\n').map((line, i) =>
        line.startsWith('## ') ? (
          <h3 key={i} className="text-lg font-semibold">
            {line.slice(3)}
          </h3>
        ) : (
          <p key={i} className="whitespace-pre-wrap">
            {line.split(/(\[[^\]]+\]\(\/[a-z0-9_\/-]*\))/).map((chunk, j) => {
              const link = /^\[([^\]]+)\]\((\/(?!\/)[a-z0-9_\/-]*)\)$/.exec(
                chunk,
              );
              return link ? (
                <span
                  key={j}
                  className="text-primary underline"
                  title={link[2]}
                >
                  {link[1]}
                </span>
              ) : (
                chunk
              );
            })}
          </p>
        ),
      )}
    </article>
  );
}

export function Editor({
  kind,
  entry,
  assets,
  preview = false,
  onExit,
  location,
  image,
}: {
  kind: Kind;
  location: string;
  image: string;
  entry?: Entry;
  assets: Asset[];
  preview?: boolean;
  onExit: (message: string) => void;
}) {
  const [draft, setDraft] = useState<Content>(
    entry ?? {
      kind,
      title: '',
      path: '',
      description: '',
      category: kind === 'page' || kind === 'menu' ? location : '',
      parent: '',
      og_title: '',
      og_description: '',
      body: '',
      position: 0,
      image: kind === 'banner' ? image : '',
      alt: '',
      published: false,
    },
  );
  const [view, setView] = useState(preview);
  const [showImages, setShowImages] = useState(kind === 'banner');
  const [error, setError] = useState('');
  const [pending, start] = useTransition();
  const body = useRef<HTMLTextAreaElement>(null);
  const article = kind === 'article',
    text = article || kind === 'page';
  const autoPath = article ? '/bai-viet/' + slug(draft.title) : '';
  function update(patch: Partial<Content>) {
    setDraft((current) => ({ ...current, ...patch }));
  }
  function insert(value: string) {
    const field = body.current;
    if (!field) return;
    field.setRangeText(value, field.selectionStart, field.selectionEnd, 'end');
    update({ body: field.value });
    field.focus();
  }
  function save(published: boolean, remove = false) {
    if (
      remove &&
      !window.confirm(
        'Xóa “' + entry?.title + '”? Thao tác này không thể hoàn tác.',
      )
    )
      return;
    const target = entry && {
      id: entry.id,
      updated_at: entry.updated_at,
      kind,
    };
    setError('');
    start(async () => {
      try {
        const result = remove
          ? await removeContent(target)
          : await saveContent(
              { ...draft, path: draft.path || autoPath, published },
              target,
            );
        if (result.error) setError(result.error);
        else
          onExit(
            remove
              ? 'Đã xóa.'
              : published
                ? 'Đã lưu trong CMS.'
                : 'Đã lưu bản nháp.',
          );
      } catch {
        setError('Không thể kết nối. Vui lòng thử lại.');
      }
    });
  }
  const input = (
    key:
      | 'title'
      | 'category'
      | 'path'
      | 'description'
      | 'alt'
      | 'parent'
      | 'og_title'
      | 'og_description',
    label: string,
    max: number,
    placeholder = '',
  ) => (
    <label className="grid gap-1.5 text-sm font-medium">
      {label}
      <Input
        value={draft[key]}
        maxLength={max}
        placeholder={placeholder}
        onChange={(e) => update({ [key]: e.target.value })}
      />
    </label>
  );
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="outline"
          disabled={pending}
          onClick={() => (view ? setView(false) : onExit(''))}
        >
          <ArrowLeft size={16} />
          {view ? 'Chỉnh sửa' : 'Quay lại'}
        </Button>
        <h1 className="admin-title">
          {view ? 'Xem trước' : article ? 'Soạn bài viết' : labels[kind]}
        </h1>
        {text && (
          <Button
            variant="outline"
            onClick={() => {
              setView(false);
              setTimeout(
                () => document.getElementById('content-meta')?.focus(),
                0,
              );
            }}
          >
            Cài đặt SEO
          </Button>
        )}
      </div>
      {view ? (
        <Preview entry={draft} assets={assets} />
      ) : (
        <fieldset disabled={pending} className="min-w-0 space-y-5">
          <div className="admin-panel grid gap-4">
            {input(
              'title',
              kind === 'menu'
                ? 'Tên hiển thị'
                : kind === 'seo'
                  ? 'Tiêu đề SEO'
                  : 'Tiêu đề',
              180,
            )}
            {article && input('category', 'Chuyên mục', 100)}
            {(kind === 'menu' || kind === 'page') && (
              <>
                {input('parent', 'Trang cha', 180)}
                <label>
                  Vị trí
                  <select
                    value={draft.category}
                    onChange={(e) => update({ category: e.target.value })}
                    className="mx-3 rounded-md border border-input bg-background p-2"
                  >
                    <option>Điều hướng</option>
                    <option>Footer</option>
                  </select>
                </label>
              </>
            )}
            {input(
              'path',
              article
                ? 'Đường dẫn bài viết'
                : kind === 'seo'
                  ? 'URL thân thiện'
                  : kind === 'banner'
                    ? 'Liên kết CTA'
                    : 'Đường dẫn nội bộ',
              200,
              autoPath || '/san-pham',
            )}
            {!article && kind !== 'seo' && (
              <label className="grid gap-1.5 text-sm font-medium">
                Thứ tự
                <Input
                  type="number"
                  min={0}
                  max={9999}
                  value={draft.position}
                  onChange={(e) => update({ position: Number(e.target.value) })}
                />
              </label>
            )}
            {text && (
              <>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => insert('\n## Tiêu đề\n')}>
                    <Heading2 size={16} />
                    Tiêu đề
                  </Button>
                  <Button onClick={() => setShowImages(!showImages)}>
                    <ImageIcon size={16} />
                    Chèn ảnh bìa
                  </Button>
                  <Button onClick={() => insert('[Liên kết](/san-pham)')}>
                    <Link2 size={16} />
                    Liên kết
                  </Button>
                </div>
                <label className="grid gap-2 text-sm font-medium">
                  Nội dung
                  <textarea
                    ref={body}
                    rows={10}
                    value={draft.body}
                    maxLength={50000}
                    onChange={(e) => update({ body: e.target.value })}
                    className="w-full rounded-md border border-input bg-background p-3 font-normal"
                  />
                </label>
              </>
            )}
          </div>
          {kind !== 'menu' && (
            <div className="admin-panel space-y-3">
              <h2 id="content-meta" tabIndex={-1} className="font-semibold">
                {kind === 'banner' ? 'Nội dung banner' : 'Cài đặt SEO'}
              </h2>
              {input(
                'description',
                kind === 'banner' ? 'Mô tả' : 'Mô tả meta',
                500,
              )}
              {kind === 'seo' && (
                <div className="rounded-md bg-background p-4 break-words">
                  <small>{draft.path}</small>
                  <p className="text-xl text-[var(--color-brand-green)]">
                    {draft.title || 'Tiêu đề SEO'}
                  </p>
                  <p className="text-sm">{draft.description}</p>
                </div>
              )}
              {(kind === 'seo' || text) && (
                <div className="grid items-center gap-4 md:grid-cols-2">
                  <div className="min-w-0 overflow-hidden rounded-md border border-border bg-background">
                    {assets
                      .filter((asset) => asset.name === draft.image)
                      .map((asset) => (
                        <Image
                          key={asset.name}
                          width={640}
                          height={320}
                          alt={draft.alt}
                          src={asset.url}
                          unoptimized
                          className="aspect-video w-full object-cover"
                        />
                      ))}
                    <div className="space-y-1 p-4 break-words">
                      <small>{draft.path || autoPath}</small>
                      <p className="font-semibold">
                        {draft.og_title || draft.title || 'Tiêu đề chia sẻ'}
                      </p>
                      <p className="text-sm">
                        {draft.og_description || draft.description}
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-3">
                    <h3 className="font-semibold">Open Graph</h3>
                    {input('og_title', 'og:title', 180, draft.title)}
                    {input(
                      'og_description',
                      'og:description',
                      500,
                      draft.description,
                    )}
                    <p className="break-all text-sm">
                      og:url · {draft.path || autoPath}
                    </p>
                  </div>
                </div>
              )}
              {kind !== 'banner' && (
                <Button
                  variant="outline"
                  onClick={() => setShowImages(!showImages)}
                >
                  {showImages
                    ? 'Thu gọn'
                    : draft.image
                      ? 'Thay ảnh'
                      : 'Chọn ảnh'}
                </Button>
              )}
              {showImages && (
                <Gallery
                  assets={assets}
                  selected={draft.image}
                  select={(image) => update({ image })}
                />
              )}
              {draft.image && input('alt', 'Văn bản thay thế ảnh', 200)}
            </div>
          )}
        </fieldset>
      )}
      {error && (
        <p role="alert" className="text-sm text-[var(--color-error)]">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button
          disabled={pending}
          variant="outline"
          onClick={() => save(false)}
        >
          <Save size={16} />
          Lưu nháp
        </Button>
        {!view && (
          <Button
            disabled={pending}
            variant="outline"
            onClick={() => setView(true)}
          >
            <Eye size={16} />
            Xem trước
          </Button>
        )}
        <Button disabled={pending} onClick={() => save(true)}>
          {pending ? 'Đang lưu…' : article ? 'Xuất bản' : 'Lưu thay đổi'}
        </Button>
        {entry && (
          <Button
            disabled={pending}
            variant="outline"
            className="text-[var(--color-error)]"
            onClick={() => save(false, true)}
          >
            <Trash2 size={16} />
            Xóa
          </Button>
        )}
      </div>
    </section>
  );
}
