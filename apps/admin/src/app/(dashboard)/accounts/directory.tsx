'use client';
import { useState, useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, ArrowLeft } from 'lucide-react';
import type { Database } from '@taxonomy/shared/database';
import { saveAccount } from './actions';

type Entry =
  Database['public']['Functions']['admin_directory']['Returns'][number];
const roles = {
  admin: 'Quản trị viên',
  editor: 'Biên tập viên',
  support: 'Chăm sóc khách hàng',
  analyst: 'Phân tích',
};
function label(role: string) {
  return Object.hasOwn(roles, role) ? roles[role as keyof typeof roles] : role;
}
export function Directory({
  entries,
  current,
}: {
  entries: Entry[];
  current: string;
}) {
  const [q, search] = useState('');
  const [role, filter] = useState('');
  const [editing, edit] = useState<string>();
  const rows = entries.filter(
    (e) =>
      (!role || e.roles.includes(role)) &&
      (e.email + ' ' + e.full_name)
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  if (editing)
    return (
      <Editor
        entry={entries.find((e) => e.id === editing)}
        back={() => edit(undefined)}
      />
    );
  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1>Tài khoản và phân quyền</h1>
        <Button onClick={() => edit('new')}>
          <Plus size={16} />
          Tạo tài khoản
        </Button>
      </header>
      <div className="flex flex-wrap gap-3">
        <Input
          className="max-w-sm"
          type="search"
          aria-label="Tìm tài khoản"
          placeholder="Tìm tài khoản"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Vai trò"
          className="rounded-full border border-border px-4 py-2 text-sm"
          value={role}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">Tất cả vai trò</option>
          {Object.entries(roles).map(([key, value]) => (
            <option key={key} value={key}>
              {value}
            </option>
          ))}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              {['Tài khoản', 'Vai trò', 'Trạng thái', 'Thao tác'].map((v) => (
                <th key={v}>{v}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((e) => (
              <tr key={e.id}>
                <td>
                  <strong>{e.email}</strong>
                  <br />
                  {e.full_name}
                </td>
                <td>{e.roles.map(label).join(', ')}</td>
                <td>{e.locked ? 'Đã khóa' : 'Hoạt động'}</td>
                <td>
                  {e.id === current ? (
                    'Bạn'
                  ) : e.roles.length === 1 &&
                    Object.hasOwn(roles, e.roles[0] ?? '') ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => edit(e.id)}
                    >
                      Chỉnh sửa
                    </Button>
                  ) : (
                    'Vai trò tùy chỉnh'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && <p>Không tìm thấy tài khoản.</p>}
    </section>
  );
}
function Editor({ entry, back }: { entry?: Entry; back: () => void }) {
  const [role, change] = useState(entry?.roles[0] ?? 'support');
  const [message, action, pending] = useActionState(saveAccount, '');
  const admin = role === 'admin',
    editor = admin || role === 'editor';
  const matrix: [string, boolean, boolean, boolean, boolean][] = [
    [
      'Đơn đăng ký',
      admin || role === 'support',
      admin || role === 'support',
      false,
      false,
    ],
    ['Phân tích', admin || role === 'analyst', false, false, false],
    ...['Sản phẩm', 'Bài viết và trang', 'Ảnh và banner', 'SEO'].map(
      (title): [string, boolean, boolean, boolean, boolean] => [
        title,
        editor,
        editor,
        editor,
        editor,
      ],
    ),
    ['Tài khoản', admin, admin, false, false],
  ];
  return (
    <form action={action} className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1>Thiết lập tài khoản</h1>
        <Button type="button" variant="outline" onClick={back}>
          <ArrowLeft size={15} />
          Danh sách
        </Button>
      </header>
      <section className="admin-panel space-y-4 text-sm">
        <h2 className="text-lg font-bold">Thông tin tài khoản</h2>
        {entry ? (
          <input type="hidden" name="id" value={entry.id} />
        ) : (
          <p>
            Cấp quyền quản trị cho email đã xác nhận trên Supabase. Chỉ quản trị
            viên và chăm sóc khách hàng được xem thông tin liên hệ trong đơn
            đăng ký.
          </p>
        )}
        <label className="block space-y-2">
          Họ tên
          <Input
            required
            name="name"
            maxLength={120}
            defaultValue={entry?.full_name}
          />
        </label>
        <label className="block space-y-2">
          Email
          <Input
            required
            type="email"
            name="email"
            readOnly={!!entry}
            defaultValue={entry?.email}
          />
        </label>
        <label className="block">
          Vai trò
          <select
            className="mt-2 block w-full rounded-md border border-border p-2"
            name="role"
            value={role}
            onChange={(e) => change(e.target.value)}
          >
            {Object.entries(roles).map(([key, value]) => (
              <option key={key} value={key}>
                {value}
              </option>
            ))}
          </select>
        </label>
        {entry && (
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="locked"
              defaultChecked={entry.locked}
            />
            Khóa truy cập quản trị
          </label>
        )}
      </section>
      <div className="overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              {['Phạm vi', 'Xem', 'Chỉnh sửa', 'Xuất bản', 'Xóa'].map((v) => (
                <th key={v}>{v}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map(([title, ...flags]) => (
              <tr key={title}>
                <td>{title}</td>
                {flags.map((flag, index) => (
                  <td key={index}>{flag ? 'Có' : '—'}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Button disabled={pending}>{pending ? 'Đang lưu…' : 'Lưu quyền'}</Button>
      <p role="status">{message}</p>
    </form>
  );
}
