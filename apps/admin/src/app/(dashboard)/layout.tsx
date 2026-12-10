import Link from 'next/link';
import { ClipboardList, LayoutDashboard } from 'lucide-react';
import { permissions } from '@taxonomy/shared';
import { Button } from '@/components/ui/button';
import { requirePermission } from '@/features/auth/authorization';
import { signOut } from '@/features/auth/actions';
import { adminScope } from '@/lib/environment';

export const dynamic = 'force-dynamic';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = await requirePermission(permissions.readOrders);
  const scope = adminScope();
  return (
    <div className="min-h-dvh bg-zinc-50 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)]">
      <aside className="border-b border-border bg-white p-5 lg:border-r lg:border-b-0">
        <Link href="/" className="text-lg font-semibold">
          Quản trị Taxonomy
        </Link>
        <nav
          aria-label="Quản trị"
          className="mt-4 flex flex-wrap gap-3 text-sm lg:flex-col"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded p-2 hover:bg-accent"
          >
            <LayoutDashboard aria-hidden size={16} /> Tổng quan
          </Link>
          <Link
            href="/orders"
            className="inline-flex items-center gap-2 rounded p-2 hover:bg-accent"
          >
            <ClipboardList aria-hidden size={16} /> Đăng ký
          </Link>
        </nav>
      </aside>
      <div className="min-w-0">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-white px-5 py-4 sm:px-8">
          <p className="text-sm font-medium">
            {scope === 'test' ? 'Dữ liệu thử nghiệm' : 'Dữ liệu chính thức'}
          </p>
          <div className="flex min-w-0 flex-wrap items-center gap-3 text-sm">
            <span className="break-all">{user.email ?? user.id}</span>
            <form action={signOut}>
              <Button variant="outline" size="sm" type="submit">
                Đăng xuất
              </Button>
            </form>
          </div>
        </header>
        <main className="p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
