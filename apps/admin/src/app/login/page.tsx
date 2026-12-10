import { connection } from 'next/server';
import { Button } from '@/components/ui/button';
import { signOut } from '@/features/auth/actions';
import { LoginForm } from '@/features/auth/login-form';
import { supabaseSettings } from '@/lib/environment';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  await connection();
  const { reason } = await searchParams;
  const configured = Boolean(supabaseSettings());
  return (
    <main className="grid min-h-dvh place-items-center bg-zinc-50 p-5">
      <section className="w-full max-w-sm space-y-5 rounded-xl border border-border bg-white p-7 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">
          Quản trị Taxonomy
        </h1>
        {!configured && (
          <p role="status" className="text-sm">
            Cổng quản trị đang chờ cấu hình kết nối Supabase.
          </p>
        )}
        {reason === 'permission' && (
          <p role="alert" className="text-sm text-red-800">
            Tài khoản chưa có quyền quản trị.
          </p>
        )}
        <LoginForm configured={configured} />
        {reason === 'permission' && configured && (
          <form action={signOut}>
            <Button variant="outline">Đăng xuất</Button>
          </form>
        )}
      </section>
    </main>
  );
}
