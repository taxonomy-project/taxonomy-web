'use client';
import Link from 'next/link';
import { useState, useTransition } from 'react';
import { ArrowDown, ArrowUp, BarChart3, Eye, Pencil, Plus } from 'lucide-react';
import { AdminSelect, AdminTable } from '@/components/ui/admin-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Asset, Entry, Kind } from './model';
import { Editor, Preview } from './editor';
import { Gallery } from './gallery';
import { moveEntry } from './actions';

type Editing = { kind: Kind; entry?: Entry; preview?: boolean };
const titles = {
  article: 'Bài viết',
  page: 'Trang và menu',
  menu: 'Menu',
  seo: 'Tối ưu SEO',
  banner: 'Thư viện ảnh và banner',
};
const addLabels = {
  article: 'Viết bài mới',
  page: 'Thêm trang',
  menu: 'Thêm mục',
  banner: 'Thêm banner',
  seo: 'Thêm cấu hình SEO',
};

export function Workspace({
  kind,
  entries,
  assets,
}: {
  kind: Kind;
  entries: Entry[];
  assets: Asset[];
}) {
  const [editing, setEditing] = useState<Editing | null>(null);
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [location, setLocation] = useState('Điều hướng');
  const [image, setImage] = useState('');
  const [pending, start] = useTransition();
  const pages = kind === 'page',
    banner = kind === 'banner';
  const items = entries.filter(
    (entry) =>
      (!pages || (entry.category || 'Điều hướng') === location) &&
      (!filter || filter === (entry.published ? 'published' : 'draft')) &&
      (entry.title + ' ' + entry.path + ' ' + entry.category)
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  function edit(entry: Entry, preview = false) {
    setEditing({ kind: entry.kind, entry, preview });
  }
  function move(id: string, step: number) {
    start(async () => {
      try {
        setMessage(await moveEntry(id, step));
      } catch {
        setMessage('Không thể cập nhật thứ tự.');
      }
    });
  }
  if (editing)
    return (
      <Editor
        {...editing}
        location={location}
        image={image}
        assets={assets}
        onExit={(msg) => {
          setMessage(msg);
          setEditing(null);
        }}
      />
    );
  const headers = [
    ...(pages ? ['Thứ tự'] : []),
    pages ? 'Trang' : 'Tiêu đề',
    kind === 'article' ? 'Chuyên mục' : 'Liên kết',
    'Trạng thái',
    'Thao tác',
  ];
  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="admin-title">{titles[kind]}</h1>
          <p className="text-sm text-[var(--color-text-body)]">
            {items.length.toLocaleString('vi-VN')} mục
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {pages && (
            <Button variant="soft" onClick={() => setEditing({ kind: 'menu' })}>
              Thêm mục menu
            </Button>
          )}
          <Button onClick={() => setEditing({ kind })}>
            <Plus size={16} />
            {addLabels[kind]}
          </Button>
        </div>
      </header>
      {message && <p role="status">{message}</p>}
      {pages ? (
        <nav aria-label="Vị trí menu" className="flex gap-2.5">
          {['Điều hướng', 'Footer'].map((tab) => (
            <Button
              key={tab}
              aria-pressed={location === tab}
              variant={location === tab ? 'default' : 'soft'}
              onClick={() => setLocation(tab)}
            >
              {tab}
            </Button>
          ))}
        </nav>
      ) : (
        <div className="flex flex-wrap gap-3">
          <Input
            aria-label="Tìm kiếm"
            className="max-w-xs"
            placeholder="Tìm kiếm…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <AdminSelect
            aria-label="Trạng thái"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">Tất cả trạng thái</option>
            <option value="published">Đã xuất bản</option>
            <option value="draft">Bản nháp</option>
          </AdminSelect>
        </div>
      )}
      {banner && items[0] && (
        <div className="admin-panel grid gap-5 md:grid-cols-2">
          <Preview entry={items[0]} assets={assets} />
          <div className="space-y-3">
            <h2 className="text-lg font-bold">Banner trang chủ</h2>
            <p className="break-all text-sm">Liên kết CTA · {items[0].path}</p>
            <Button onClick={() => edit(items[0]!)}>Thay banner</Button>
          </div>
        </div>
      )}
      {items.length ? (
        <AdminTable label={titles[kind]} headers={headers}>
          {items.map((entry, index) => (
            <tr key={entry.id}>
              {pages && <td className="tabular-nums">{index + 1}</td>}
              <td className="max-w-sm break-words">{entry.title}</td>
              <td className="max-w-xs break-all">
                {kind === 'article' ? entry.category || '—' : entry.path}
              </td>
              <td className="whitespace-nowrap">
                {entry.published ? 'Đã xuất bản' : 'Bản nháp'}
              </td>
              <td>
                <div className="flex flex-wrap gap-2">
                  {pages ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        aria-label="Lên"
                        onClick={() => move(entry.id, -1)}
                        disabled={pending || index === 0}
                      >
                        <ArrowUp size={15} />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        aria-label="Xuống"
                        disabled={pending || index === items.length - 1}
                        onClick={() => move(entry.id, 1)}
                      >
                        <ArrowDown size={15} />
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => edit(entry, true)}
                    >
                      <Eye size={14} />
                      Xem trước
                    </Button>
                  )}
                  <Button size="sm" onClick={() => edit(entry)}>
                    <Pencil size={14} />
                    Sửa
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </AdminTable>
      ) : (
        <p className="admin-panel text-sm">Chưa có nội dung phù hợp.</p>
      )}
      {banner && (
        <>
          <h2 className="text-xl font-bold">Kho ảnh</h2>
          <Gallery assets={assets} selected={image} select={setImage} />
          <div className="flex justify-center pt-2">
            <Button asChild>
              <Link href="/analytics?tab=cta">
                <BarChart3 size={16} aria-hidden />
                Hiệu quả CTA
              </Link>
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
