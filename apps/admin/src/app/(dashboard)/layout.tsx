import Link from 'next/link';
import Image from 'next/image';
import { LogOut, CircleUserRound } from 'lucide-react';
import { AdminNavigation, MobileMenu } from './admin-navigation';
import { requirePortal } from '@/features/auth/authorization';
import { signOut } from '@/features/auth/actions';
import { adminScope } from '@/lib/environment';
export const dynamic = 'force-dynamic';
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, paths } = await requirePortal();
  const menu = (
    <div className="flex-1 bg-primary py-2 text-white md:rounded-tr-[2rem] md:py-6">
      <AdminNavigation paths={paths} />
      <form action={signOut}>
        <button className="flex w-full cursor-pointer items-center gap-3 px-3 py-3 text-sm font-semibold hover:bg-white/10 lg:mt-3 lg:px-6 lg:text-base">
          <LogOut size={20} />
          Đăng xuất
        </button>
      </form>
    </div>
  );
  return (
    <div className="portal mx-auto min-h-dvh max-w-[1920px] md:grid md:grid-cols-[clamp(12rem,21vw,20rem)_minmax(0,1fr)]">
      <aside className="relative flex items-center justify-between border-b border-border px-4 md:flex-col md:items-stretch md:border-none md:px-0">
        <Link
          href="/"
          className="flex h-16 items-center justify-center md:h-20 lg:h-24"
        >
          <Image
            src="/logo.png"
            width={178}
            className="w-32 md:w-40 lg:w-44"
            height={53}
            alt="FUWA3E"
            priority
          />
        </Link>
        <div className="hidden flex-1 md:flex">{menu}</div>
        <MobileMenu>{menu}</MobileMenu>{' '}
      </aside>
      <div className="min-w-0 px-4 pb-12 lg:px-7 xl:px-12">
        <header className="flex flex-wrap items-center justify-between gap-4 py-5 sm:flex-nowrap md:min-h-20 lg:min-h-24">
          <AdminNavigation paths={paths} search />
          <div className="flex min-w-0 items-center gap-3 sm:min-w-44">
            <CircleUserRound className="shrink-0" size={36} />
            <div className="min-w-0">
              <p title={user.email} className="truncate text-sm font-semibold">
                {user.email ?? user.id}
              </p>
              <p className="text-xs text-[var(--color-text-body)]">
                {adminScope() === 'test'
                  ? 'Dữ liệu thử nghiệm'
                  : 'Dữ liệu chính thức'}
              </p>
            </div>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
