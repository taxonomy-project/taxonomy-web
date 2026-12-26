'use client';

import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { signIn } from './actions';

export function LoginForm({ configured }: { configured: boolean }) {
  const [error, action, pending] = useActionState(signIn, '');
  return (
    <form action={action} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          placeholder="Email được cấp"
          className="h-12"
          autoComplete="username"
        />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="password" className="text-sm font-medium">
          Mật khẩu
        </label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          maxLength={256}
          placeholder="Nhập mật khẩu"
          className="h-12"
          autoComplete="current-password"
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-[var(--color-error)]">
          {error}
        </p>
      )}
      <Button
        className="h-12 w-full"
        type="submit"
        disabled={pending || !configured}
      >
        {pending ? 'Đang đăng nhập…' : 'Đăng nhập'}
      </Button>
    </form>
  );
}
