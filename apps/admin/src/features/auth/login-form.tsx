'use client';

import { useActionState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { signIn } from './actions';

export function LoginForm({ configured }: { configured: boolean }) {
  const [error, action, pending] = useActionState(signIn, '');
  return (
    <form action={action} className="space-y-5">
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-bold text-foreground"
        >
          Email
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          placeholder="Email được cấp"
          className="h-12 rounded-sm border-[var(--surface-border)] bg-white"
          autoComplete="username"
        />
      </div>
      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-bold text-foreground"
        >
          Mật khẩu
        </label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          maxLength={256}
          placeholder="Nhập mật khẩu"
          className="h-12 rounded-sm border-[var(--surface-border)] bg-white"
          autoComplete="current-password"
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-[var(--color-error)]">
          {error}
        </p>
      )}
      <Button
        className="h-12 w-full justify-start px-6 text-base"
        type="submit"
        disabled={pending || !configured}
      >
        <ArrowRight size={18} aria-hidden />
        {pending ? 'Đang đăng nhập…' : 'Đăng nhập'}
      </Button>
    </form>
  );
}
