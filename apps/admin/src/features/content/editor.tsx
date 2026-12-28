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
import { AdminSelect } from '@/components/ui/admin-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  ARTICLE_CATEGORIES,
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
  const storefrontOrigin = (
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ).replace(/\/$/, '');
  const resolveImage = (src: string) => {
    const match =
      /^\/cms-image\/[a-z]+\/([a-f0-9-]{36}\.(?:jpg|png|webp))$/.exec(src);
    if (match) {
      return assets.find((a) => a.name === match[1])?.url ?? src;
    }
    if (src.startsWith('/images/')) {
      return storefrontOrigin + src;
    }
    return src;
  };
  return (
    <article className="space-y-4 break-words">
      <h2 className="text-2xl font-bold text-primary">
        {entry.title || 'Chưa có tiêu đề'}
      </h2>
      {entry.kind === 'article' && (
        <p className="text-sm text-[var(--color-text-body)]">
          {[
            entry.category,
            entry.author && `Tác giả: ${entry.author}`,
            entry.published_label,
            entry.read_time_minutes && `${entry.read_time_minutes} phút đọc`,
          ]
            .filter(Boolean)
            .join(' · ')}
        </p>
      )}
      {cover && (
        <Image
          unoptimized
          priority={entry.kind === 'banner'}
          width={1080}
          height={480}
          src={cover.url}
          alt={entry.alt}
          className="max-h-96 w-full rounded-md object-cover"
        />
      )}
      {entry.description && <p className="font-medium">{entry.description}</p>}
      {entry.body.split(/\r?\n/).map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith('## ')) {
          return (
            <h3 key={i} className="pt-2 text-xl font-bold text-foreground">
              {trimmed.slice(3)}
            </h3>
          );
        }
        if (trimmed.startsWith('### ')) {
          return (
            <h4 key={i} className="pt-1 text-lg font-semibold text-foreground">
              {trimmed.slice(4)}
            </h4>
          );
        }
        const img = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(trimmed);
        if (img) {
          return (
            <figure key={i} className="space-y-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolveImage(img[2])}
                alt={img[1] || entry.title}
                className="max-h-96 w-full rounded-md object-cover"
              />
              {img[1] && (
                <figcaption className="text-center text-xs text-[var(--color-text-body)]">
                  {img[1]}
                </figcaption>
              )}
            </figure>
          );
        }
        if (/^[-*•]\s+/.test(trimmed)) {
          return (
            <p key={i} className="pl-4">
              • {trimmed.replace(/^[-*•]\s+/, '')}
            </p>
          );
        }
        return (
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
        );
      })}
      {entry.tags && entry.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-foreground"
            >
              #{tag}
            </span>
          ))}
        </div>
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
      ...(kind === 'article'
        ? {
            category: ARTICLE_CATEGORIES[0],
            tags: [],
            read_time_minutes: 5,
            author: 'FUWA3E',
            published_label: '',
          }
        : {}),
    },
  );
  const [tagsText, setTagsText] = useState(() =>
    (entry?.tags ?? []).join(', '),
  );
  const [view, setView] = useState(preview);
  const [showImages, setShowImages] = useState(kind === 'banner');
  const [showInlineImages, setShowInlineImages] = useState(false);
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
            {article && (
              <>
                <label className="grid gap-1.5 text-sm font-medium">
                  Chuyên mục
                  <AdminSelect
                    className="w-full"
                    value={draft.category}
                    onChange={(e) => update({ category: e.target.value })}
                  >
                    <option value="">Chọn chuyên mục…</option>
                    {ARTICLE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                    {draft.category &&
                      !(ARTICLE_CATEGORIES as readonly string[]).includes(
                        draft.category,
                      ) && (
                        <option value={draft.category}>{draft.category}</option>
                      )}
                  </AdminSelect>
                </label>
                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="grid gap-1.5 text-sm font-medium">
                    Tác giả
                    <Input
                      maxLength={120}
                      placeholder="FUWA3E"
                      value={draft.author ?? ''}
                      onChange={(e) => update({ author: e.target.value })}
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium">
                    Thời gian đọc (phút)
                    <Input
                      type="number"
                      min={1}
                      max={120}
                      value={draft.read_time_minutes ?? 5}
                      onChange={(e) =>
                        update({
                          read_time_minutes: e.target.value
                            ? Number(e.target.value)
                            : undefined,
                        })
                      }
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium">
                    Ngày hiển thị
                    <Input
                      maxLength={80}
                      placeholder="28/12/2026"
                      value={draft.published_label ?? ''}
                      onChange={(e) =>
                        update({ published_label: e.target.value })
                      }
                    />
                  </label>
                </div>
                <label className="grid gap-1.5 text-sm font-medium">
                  Từ khóa / Tags (phân cách bằng dấu phẩy)
                  <Input
                    maxLength={400}
                    placeholder="Eco-Enzyme, Sống xanh, FUWA3E"
                    value={tagsText}
                    onChange={(e) => {
                      setTagsText(e.target.value);
                      update({
                        tags: e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
                      });
                    }}
                  />
                </label>
              </>
            )}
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
                  <Button
                    variant="soft"
                    onClick={() => setShowInlineImages(!showInlineImages)}
                  >
                    <ImageIcon size={16} />
                    Chèn ảnh vào bài
                  </Button>
                  <Button onClick={() => setShowImages(!showImages)}>
                    <ImageIcon size={16} />
                    Ảnh bìa
                  </Button>
                  <Button onClick={() => insert('[Liên kết](/san-pham)')}>
                    <Link2 size={16} />
                    Liên kết
                  </Button>
                </div>
                {showInlineImages && (
                  <div className="space-y-2 rounded-md border border-border bg-background p-3">
                    <p className="text-xs font-medium text-[var(--color-text-body)]">
                      Chọn ảnh từ thư viện để chèn vào vị trí con trỏ trong nội
                      dung:
                    </p>
                    <Gallery
                      assets={assets}
                      selected=""
                      select={(name) => {
                        if (!name) return;
                        insert(
                          `\n![Minh họa bài viết](/cms-image/${kind}/${name})\n`,
                        );
                        setShowInlineImages(false);
                      }}
                    />
                  </div>
                )}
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
        <Button disabled={pending} onClick={() => save(false)}>
          <Save size={16} />
          Lưu nháp
        </Button>
        {!view && (
          <Button
            disabled={pending}
            variant="soft"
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
