import type { Metadata } from 'next';
import Image from 'next/image';
import { connection } from 'next/server';
import { Button } from '@/components/ui/button';
import { signOut } from '@/features/auth/actions';
import { LoginForm } from '@/features/auth/login-form';
import { supabaseSettings } from '@/lib/environment';

export const metadata: Metadata = { title: 'Đăng nhập quản trị' };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  await connection();
  const { reason } = await searchParams;
  const configured = Boolean(supabaseSettings());
  return (
    <main className="portal grid min-h-dvh place-items-center bg-accent p-5 md:p-[6vw]">
      <div className="grid w-full max-w-[1480px] items-center gap-8 md:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div className="relative hidden h-[72vh] min-h-96 md:block">
          <Image
            src="/farm.png"
            alt="Cánh đồng nguyên liệu FUWA3E"
            fill
            sizes="52vw"
            className="object-cover"
            priority
          />
        </div>
        <section className="mx-auto w-full max-w-lg space-y-6">
          <Image
            className="mx-auto mix-blend-multiply"
            src="/logo.png"
            width={184}
            height={55}
            alt="FUWA3E"
            priority
          />
          <h1 className="admin-title">Đăng nhập quản trị</h1>
          {!configured && (
            <p role="status">
              Cổng quản trị đang chờ cấu hình kết nối Supabase.
            </p>
          )}
          {reason === 'permission' && (
            <p role="alert">Tài khoản chưa có quyền quản trị.</p>
          )}
          <LoginForm configured={configured} />
          {reason === 'permission' && configured && (
            <form action={signOut}>
              <Button variant="outline">Đăng xuất</Button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
