'use client';
import { useActionState, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Check,
  Lock,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { AdminSelect, AdminTable } from '@/components/ui/admin-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { permissions } from '@taxonomy/shared';
import type { Database } from '@taxonomy/shared/database';
import {
  deleteRole,
  saveAccount,
  saveRole,
  type RoleActionResult,
} from './actions';

type Entry =
  Database['public']['Functions']['admin_directory']['Returns'][number];
type RoleEntry =
  Database['public']['Functions']['admin_roles_list']['Returns'][number];

const FALLBACK_LABELS: Record<string, string> = {
  admin: 'Quản trị viên',
  editor: 'Biên tập viên',
  support: 'Chăm sóc khách hàng',
  analyst: 'Phân tích',
};

type ViewState =
  | { mode: 'list' }
  | { mode: 'account'; id: string }
  | { mode: 'roles'; editingRole?: string; returnToAccount?: string };

function buildRoleMatrix(perms: string[]) {
  const has = (p: string) => perms.includes(p);
  const products = has(permissions.manageProducts);
  const content = has(permissions.manageContent);
  const accounts = has(permissions.manageAccounts);
  const readOrders =
    has(permissions.readOrders) || has(permissions.updateOrders);
  const updateOrders = has(permissions.updateOrders);
  const analytics = has(permissions.readAnalytics);
  return [
    ['Phân tích & Tổng quan', analytics, false, false, false],
    ['Đơn đăng ký', readOrders, updateOrders, false, false],
    ['Sản phẩm & Danh mục', products, products, products, products],
    ['Bài viết, Trang & menu', content, content, content, content],
    ['Ảnh, banner & SEO', content, content, content, content],
    ['Tài khoản & Phân quyền', accounts, accounts, false, false],
  ] as [string, boolean, boolean, boolean, boolean][];
}

export function Directory({
  entries,
  rolesList,
  current,
}: {
  entries: Entry[];
  rolesList: RoleEntry[];
  current: string;
}) {
  const [q, search] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [view, setView] = useState<ViewState>({ mode: 'list' });

  const roleMap = new Map(rolesList.map((r) => [r.name, r]));
  const roleLabel = (name: string) =>
    roleMap.get(name)?.label || FALLBACK_LABELS[name] || name;

  const rows = entries.filter(
    (e) =>
      (!roleFilter || e.roles.includes(roleFilter)) &&
      (e.email + ' ' + e.full_name)
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );

  if (view.mode === 'account') {
    return (
      <AccountEditor
        entry={entries.find((e) => e.id === view.id)}
        rolesList={rolesList}
        back={() => setView({ mode: 'list' })}
        openNewRole={() =>
          setView({
            mode: 'roles',
            editingRole: '__new__',
            returnToAccount: view.id,
          })
        }
      />
    );
  }

  if (view.mode === 'roles') {
    return (
      <RoleManager
        rolesList={rolesList}
        initialEdit={view.editingRole}
        back={() =>
          setView(
            view.returnToAccount
              ? { mode: 'account', id: view.returnToAccount }
              : { mode: 'list' },
          )
        }
      />
    );
  }

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="admin-title">Tài khoản và phân quyền</h1>
          <p className="text-sm text-[var(--color-text-body)]">
            {rows.length.toLocaleString('vi-VN')} tài khoản quản trị ·{' '}
            {rolesList.length.toLocaleString('vi-VN')} vai trò
          </p>
        </div>
        <Button onClick={() => setView({ mode: 'account', id: 'new' })}>
          <Plus size={16} aria-hidden />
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
        <AdminSelect
          aria-label="Vai trò"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="">Tất cả vai trò</option>
          {rolesList.map((r) => (
            <option key={r.name} value={r.name}>
              {r.label}
            </option>
          ))}
        </AdminSelect>
      </div>

      <AdminTable
        label="Tài khoản và phân quyền"
        headers={['Tài khoản', 'Vai trò', 'Trạng thái', 'Thao tác']}
      >
        {rows.map((e) => (
          <tr key={e.id}>
            <td>
              <span className="block font-bold">{e.email}</span>
              {e.full_name && (
                <span className="block text-xs font-normal text-[var(--color-text-body)]">
                  {e.full_name}
                </span>
              )}
            </td>
            <td>{e.roles.map(roleLabel).join(', ')}</td>
            <td>{e.locked ? 'Đã khóa' : 'Hoạt động'}</td>
            <td>
              {e.id === current ? (
                'Bạn'
              ) : e.roles.length === 1 && roleMap.has(e.roles[0] ?? '') ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setView({ mode: 'account', id: e.id })}
                >
                  Chỉnh sửa
                </Button>
              ) : (
                'Vai trò tùy chỉnh'
              )}
            </td>
          </tr>
        ))}
      </AdminTable>

      {!rows.length && (
        <p className="admin-panel text-sm">Không tìm thấy tài khoản.</p>
      )}

      <div className="flex justify-center pt-2">
        <Button type="button" onClick={() => setView({ mode: 'roles' })}>
          <ShieldCheck size={16} aria-hidden />
          Quản lý vai trò
        </Button>
      </div>
    </section>
  );
}

function AccountEditor({
  entry,
  rolesList,
  back,
  openNewRole,
}: {
  entry?: Entry;
  rolesList: RoleEntry[];
  back: () => void;
  openNewRole: () => void;
}) {
  const defaultRole =
    entry?.roles[0] ??
    rolesList.find((r) => r.name === 'support')?.name ??
    rolesList[0]?.name ??
    'support';
  const [role, change] = useState(defaultRole);
  const [locked, setLocked] = useState(Boolean(entry?.locked));
  const [message, action, pending] = useActionState(saveAccount, '');

  const activeRole = rolesList.find((r) => r.name === role);
  const matrix = buildRoleMatrix(activeRole?.permissions ?? []);

  return (
    <form action={action} className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="admin-title">Thiết lập tài khoản</h1>
          <p className="text-sm text-[var(--color-text-body)]">
            Đối chiếu quyền của từng vai trò
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button type="button" variant="outline" onClick={back}>
            <ArrowLeft size={15} aria-hidden />
            Danh sách
          </Button>
          <Button disabled={pending}>
            <Check size={16} aria-hidden />
            {pending ? 'Đang lưu…' : 'Lưu quyền'}
          </Button>
        </div>
      </header>

      {message && (
        <p
          role="status"
          className="rounded-xl border border-primary/30 bg-white px-4 py-3 text-sm font-semibold text-primary"
        >
          {message}
        </p>
      )}

      <section className="admin-panel space-y-4 text-sm">
        <h2 className="text-lg font-extrabold text-foreground">
          Thông tin tài khoản
        </h2>
        {entry ? (
          <input type="hidden" name="id" value={entry.id} />
        ) : (
          <p className="text-[var(--color-text-body)]">
            Cấp quyền quản trị cho email đã xác nhận trên Supabase. Chỉ các vai
            trò có quyền Đơn đăng ký mới xem được thông tin liên hệ khách hàng.
          </p>
        )}
        <label className="block space-y-2 font-bold text-foreground">
          Họ tên
          <Input
            required
            name="name"
            maxLength={120}
            defaultValue={entry?.full_name}
            placeholder="Nhập họ tên nhân sự…"
          />
        </label>
        <label className="block space-y-2 font-bold text-foreground">
          Email
          <Input
            required
            type="email"
            name="email"
            readOnly={!!entry}
            defaultValue={entry?.email}
            placeholder="editor@example.org"
          />
        </label>
        <label className="block space-y-2 font-bold text-foreground">
          Vai trò
          <AdminSelect
            className="block w-full bg-white"
            name="role"
            value={role}
            onChange={(e) => change(e.target.value)}
          >
            {rolesList.map((r) => (
              <option key={r.name} value={r.name}>
                {r.label}
              </option>
            ))}
          </AdminSelect>
        </label>
        <div className="flex justify-center pt-1">
          <Button type="button" onClick={openNewRole}>
            <Plus size={16} aria-hidden />
            Thêm vai trò
          </Button>
        </div>
      </section>

      <AdminTable
        label="Ma trận phân quyền"
        headers={['Phạm vi', 'Xem', 'Chỉnh sửa', 'Xuất bản', 'Xóa']}
      >
        {matrix.map(([title, ...flags]) => (
          <tr key={title}>
            <td className="font-bold text-primary">{title}</td>
            {flags.map((flag, index) => (
              <td key={index}>{flag ? '✓' : '—'}</td>
            ))}
          </tr>
        ))}
      </AdminTable>

      {entry && (
        <div className="flex justify-center">
          <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-foreground transition-colors hover:bg-accent/80">
            <input
              type="checkbox"
              name="locked"
              checked={locked}
              onChange={(e) => setLocked(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-brand-green)]"
            />
            <Lock size={15} aria-hidden />
            {locked ? 'Đang khóa truy cập quản trị' : 'Khóa tài khoản'}
          </label>
        </div>
      )}
    </form>
  );
}

const PERMISSION_ROWS = [
  {
    scope: 'Phân tích & Tổng quan',
    detail: 'Xem bảng tổng quan, biểu đồ CTA và tỷ lệ chuyển đổi',
    perm: permissions.readAnalytics,
    columns: [true, false, false, false] as const,
  },
  {
    scope: 'Đơn đăng ký (Xem)',
    detail: 'Xem danh sách đơn hàng, chi tiết khách hàng và xuất Excel',
    perm: permissions.readOrders,
    columns: [true, false, false, false] as const,
  },
  {
    scope: 'Đơn đăng ký (Cập nhật trạng thái)',
    detail: 'Chuyển trạng thái Mới tiếp nhận → Đã liên hệ → Hoàn tất',
    perm: permissions.updateOrders,
    columns: [true, true, false, false] as const,
  },
  {
    scope: 'Sản phẩm & Danh mục',
    detail: 'Xem, thêm mới, chỉnh sửa, xuất bản, ẩn/xóa sản phẩm & danh mục',
    perm: permissions.manageProducts,
    columns: [true, true, true, true] as const,
  },
  {
    scope: 'Bài viết, Trang & menu, Ảnh & banner, SEO',
    detail: 'Quản lý toàn bộ nội dung CMS, thư viện ảnh và cấu hình SEO',
    perm: permissions.manageContent,
    columns: [true, true, true, true] as const,
  },
  {
    scope: 'Tài khoản & Phân quyền',
    detail: 'Tạo/khóa tài khoản quản trị, thêm và chỉnh sửa vai trò',
    perm: permissions.manageAccounts,
    columns: [true, true, false, false] as const,
  },
];

function RoleManager({
  rolesList,
  initialEdit,
  back,
}: {
  rolesList: RoleEntry[];
  initialEdit?: string;
  back: () => void;
}) {
  const router = useRouter();
  const [editingKey, setEditingKey] = useState<string | null>(
    initialEdit ?? null,
  );
  const [deleteFeedback, setDeleteFeedback] = useState('');
  const [deleting, startDelete] = useTransition();

  const editingRole =
    editingKey && editingKey !== '__new__'
      ? rolesList.find((r) => r.name === editingKey)
      : undefined;

  function handleDelete(role: RoleEntry) {
    if (
      !window.confirm(
        `Xóa vai trò “${role.label}” (${role.name})? Thao tác này không thể hoàn tác.`,
      )
    ) {
      return;
    }
    setDeleteFeedback('');
    startDelete(async () => {
      const result = await deleteRole(role.name);
      setDeleteFeedback(result.message);
      if (result.ok) router.refresh();
    });
  }

  if (editingKey) {
    return (
      <RoleEditorForm
        key={editingKey}
        role={editingRole}
        isNew={editingKey === '__new__'}
        onCancel={() => setEditingKey(null)}
        onSaved={() => {
          router.refresh();
        }}
      />
    );
  }

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="admin-title">Quản lý vai trò và phân quyền</h1>
          <p className="text-sm text-[var(--color-text-body)]">
            Thêm vai trò mới hoặc bật/tắt quyền truy cập trực tiếp cho từng vai
            trò.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button type="button" variant="outline" onClick={back}>
            <ArrowLeft size={15} aria-hidden />
            Quay lại
          </Button>
          <Button type="button" onClick={() => setEditingKey('__new__')}>
            <Plus size={16} aria-hidden />
            Thêm vai trò
          </Button>
        </div>
      </header>

      {deleteFeedback && (
        <p
          role="status"
          className="rounded-xl border border-primary/30 bg-white px-4 py-3 text-sm font-semibold text-primary"
        >
          {deleteFeedback}
        </p>
      )}

      <AdminTable
        label="Danh sách vai trò quản trị"
        headers={[
          'Vai trò',
          'Mã vai trò',
          'Quyền đang bật',
          'Nhân sự',
          'Thao tác',
        ]}
      >
        {rolesList.map((role) => (
          <tr key={role.name}>
            <td className="font-bold text-primary">{role.label}</td>
            <td className="font-mono text-xs">{role.name}</td>
            <td className="tabular-nums">{role.permissions.length} quyền</td>
            <td className="tabular-nums">{role.member_count} tài khoản</td>
            <td>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setEditingKey(role.name)}
                >
                  <Pencil size={14} aria-hidden />
                  Chỉnh sửa quyền
                </Button>
                {role.name !== 'admin' && role.member_count === 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={deleting}
                    onClick={() => handleDelete(role)}
                  >
                    <Trash2 size={14} aria-hidden />
                    Xóa
                  </Button>
                )}
              </div>
            </td>
          </tr>
        ))}
      </AdminTable>
    </section>
  );
}

const initialRoleState: RoleActionResult = { ok: false, message: '' };

function RoleEditorForm({
  role,
  isNew,
  onCancel,
  onSaved,
}: {
  role?: RoleEntry;
  isNew: boolean;
  onCancel: () => void;
  onSaved: () => void;
}) {
  const [label, setLabel] = useState(role?.label ?? '');
  const [name, setName] = useState(role?.name ?? '');
  const [selected, setSelected] = useState<string[]>(
    role?.permissions ?? [permissions.readAnalytics],
  );
  const [state, formAction, pending] = useActionState(
    async (prev: RoleActionResult, form: FormData) => {
      const res = await saveRole(prev, form);
      if (res.ok) onSaved();
      return res;
    },
    initialRoleState,
  );

  const isSuperAdmin = role?.name === 'admin';

  function togglePerm(perm: string) {
    if (isSuperAdmin && perm === permissions.manageAccounts) return;
    setSelected((prev) => {
      const has = prev.includes(perm);
      let next = has ? prev.filter((p) => p !== perm) : [...prev, perm];
      // Enabling orders.update automatically enables orders.read
      if (
        !has &&
        perm === permissions.updateOrders &&
        !next.includes(permissions.readOrders)
      ) {
        next = [...next, permissions.readOrders];
      }
      // Disabling orders.read also disables orders.update
      if (has && perm === permissions.readOrders) {
        next = next.filter((p) => p !== permissions.updateOrders);
      }
      return next;
    });
  }

  return (
    <form action={formAction} className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="admin-title">
            {isNew ? 'Thêm vai trò mới' : `Chỉnh sửa quyền — ${role?.label}`}
          </h1>
          <p className="text-sm text-[var(--color-text-body)]">
            Chọn các quyền áp dụng cho vai trò này (hiệu lực ngay với toàn bộ
            tài khoản thuộc vai trò).
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button type="button" variant="outline" onClick={onCancel}>
            <ArrowLeft size={15} aria-hidden />
            Danh sách vai trò
          </Button>
          <Button disabled={pending}>
            <Check size={16} aria-hidden />
            {pending ? 'Đang lưu…' : 'Lưu vai trò'}
          </Button>
        </div>
      </header>

      {state.message && (
        <p
          role={state.ok ? 'status' : 'alert'}
          className={
            state.ok
              ? 'rounded-xl border border-primary/30 bg-white px-4 py-3 text-sm font-semibold text-primary'
              : 'rounded-xl border border-destructive/40 bg-white px-4 py-3 text-sm font-semibold text-destructive'
          }
        >
          {state.message}
        </p>
      )}

      <section className="admin-panel grid gap-4 text-sm sm:grid-cols-2">
        <label className="block space-y-2 font-bold text-foreground">
          Tên vai trò
          <Input
            required
            name="label"
            maxLength={80}
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Ví dụ: Marketing & Nội dung"
          />
        </label>
        <label className="block space-y-2 font-bold text-foreground">
          Mã vai trò {isNew ? '(tự sinh nếu để trống)' : '(cố định)'}
          <Input
            name="name"
            maxLength={40}
            readOnly={!isNew}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="marketing-noi-dung"
          />
        </label>
      </section>

      <AdminTable
        label="Ma trận quyền của vai trò"
        headers={[
          'Phạm vi quyền',
          'Cấp quyền',
          'Xem',
          'Chỉnh sửa',
          'Xuất bản',
          'Xóa',
        ]}
      >
        {PERMISSION_ROWS.map((row) => {
          const checked = selected.includes(row.perm);
          const lockedOn =
            isSuperAdmin && row.perm === permissions.manageAccounts;
          return (
            <tr key={row.perm}>
              <td>
                <span className="block font-bold text-primary">
                  {row.scope}
                </span>
                <span className="block text-xs font-normal text-[var(--color-text-body)]">
                  {row.detail}
                </span>
              </td>
              <td>
                <label className="inline-flex cursor-pointer items-center gap-2 font-semibold">
                  <input
                    type="checkbox"
                    name="permissions"
                    value={row.perm}
                    checked={checked}
                    disabled={lockedOn}
                    onChange={() => togglePerm(row.perm)}
                    className="h-4 w-4 accent-[var(--color-brand-green)]"
                  />
                  {lockedOn && (
                    <input type="hidden" name="permissions" value={row.perm} />
                  )}
                  <span className="text-xs">
                    {lockedOn ? 'Bắt buộc' : checked ? 'Bật' : 'Tắt'}
                  </span>
                </label>
              </td>
              {row.columns.map((supported, idx) => (
                <td key={idx}>{checked && supported ? '✓' : '—'}</td>
              ))}
            </tr>
          );
        })}
      </AdminTable>
    </form>
  );
}
