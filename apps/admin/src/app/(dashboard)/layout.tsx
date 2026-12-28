import Link from 'next/link';
import Image from 'next/image';
import { UserRound } from 'lucide-react';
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
    <div className="flex-1 bg-primary py-3 text-white md:rounded-tr-[3.5rem] md:pt-10 md:pb-8">
      <AdminNavigation paths={paths} />
      <form action={signOut}>
        <button className="mt-1 flex w-full cursor-pointer items-center py-3.5 pr-4 pl-12 text-left text-base font-bold hover:bg-white/10 lg:mt-2 lg:py-4 lg:pr-6 lg:pl-[4.25rem] lg:text-lg">
          Đăng xuất
        </button>
      </form>
    </div>
  );
  return (
    <div className="portal mx-auto min-h-dvh max-w-[1920px] md:grid md:grid-cols-[clamp(14rem,21vw,25rem)_minmax(0,1fr)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Đến nội dung chính
      </a>
      <aside className="relative flex items-center justify-between border-b border-border px-4 md:flex-col md:items-stretch md:border-none md:px-0">
        <Link
          href="/"
          className="flex h-16 items-center justify-center md:h-24 lg:h-28"
        >
          <Image
            src="/logo.png"
            width={220}
            className="w-32 mix-blend-multiply md:w-44 lg:w-52"
            height={65}
            alt="FUWA3E"
            priority
          />
        </Link>
        <div className="hidden flex-1 md:flex">{menu}</div>
        <MobileMenu>{menu}</MobileMenu>{' '}
      </aside>
      <div className="min-w-0 px-4 pb-16 lg:px-10 xl:px-14">
        <header className="flex flex-wrap items-center justify-between gap-4 py-5 sm:flex-nowrap md:min-h-24 lg:min-h-28">
          <AdminNavigation paths={paths} search />
          <div className="flex min-w-0 items-center gap-3.5 sm:min-w-48">
            <span
              aria-hidden
              className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--color-text-body)]/25 text-foreground"
            >
              <UserRound size={26} strokeWidth={2.2} />
            </span>
            <div className="min-w-0">
              <p
                title={user.email}
                className="truncate text-sm font-bold text-[var(--color-text-body)] lg:text-base"
              >
                {user.email ?? user.id}
              </p>
              <p className="text-xs text-[var(--color-text-body)]/80">
                {adminScope() === 'test'
                  ? 'Dữ liệu thử nghiệm'
                  : 'Dữ liệu chính thức'}
              </p>
            </div>
          </div>
        </header>
        <main id="main">{children}</main>
      </div>
    </div>
  );
}
