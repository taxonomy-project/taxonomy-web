'use client';

import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { FuwaButton, PillInput, SectionHeading } from '@taxonomy/ui';
import { useAuth } from '@/features/auth/auth-context';
import { loginInputSchema, registerInputSchema } from '@/features/auth/schemas';
import { ROUTES } from '@/lib/routes';
import { RegistrationStatus } from './registration-status';
import { shoppingReturn, withReturn, successPath } from './navigation';

export function AccountPage() {
  const { user, login, register, logout, isPending } = useAuth();
  const params = useSearchParams();
  const redirect = shoppingReturn(params.get('redirect'));
  const [waiting, setWaiting] = useState('');
  const confirmation = params.get('confirmation');
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');
  const [notice, setNotice] = useState(
    confirmation === 'browser'
      ? 'Bạn đã mở liên kết ở trình duyệt khác. Hãy đăng nhập ở trình duyệt đã đăng ký để tiếp tục với giỏ hàng cũ.'
      : confirmation === 'retry'
        ? 'Không thể kết nối để xác nhận. Hãy mở lại liên kết trong email.'
        : confirmation
          ? 'Liên kết không hợp lệ hoặc đã hết hạn. Nếu đã xác nhận email, hãy đăng nhập để tiếp tục.'
          : '',
  );

  const [pending, setPending] = useState<
    'login' | 'register' | 'logout' | null
  >(null);
  const busy = pending !== null || isPending;

  async function authenticate(
    action: NonNullable<typeof pending>,
    run: typeof logout,
    email?: string,
  ) {
    if (busy) return;
    setPending(action);
    const showError =
      action === 'login'
        ? setLoginError
        : action === 'register'
          ? setRegisterError
          : setNotice;
    try {
      const result = await run();
      if (!result.ok) {
        showError(
          result.error ?? 'Không thể thực hiện yêu cầu. Vui lòng thử lại.',
        );
      } else if (action === 'logout') {
        window.location.replace(ROUTES.HOME);
      } else if (result.user) {
        window.location.replace(
          action === 'register' ? withReturn(successPath, redirect) : redirect,
        );
      } else if (result.requiresEmailConfirmation && email) {
        setWaiting(email);
      } else {
        setNotice(
          result.message ?? 'Vui lòng xác nhận email trước khi đăng nhập.',
        );
      }
    } catch {
      showError('Không thể kết nối. Vui lòng thử lại.');
    } finally {
      setPending(null);
    }
  }

  async function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError('');
    setNotice('');
    const form = new FormData(event.currentTarget);
    const input = {
      email: String(form.get('email') ?? ''),
      password: String(form.get('password') ?? ''),
    };
    const parsed = loginInputSchema.safeParse(input);
    if (!parsed.success)
      return setLoginError(
        parsed.error.issues[0]?.message ?? 'Thông tin chưa hợp lệ.',
      );
    await authenticate('login', () => login(parsed.data));
  }

  async function submitRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRegisterError('');
    setNotice('');
    const form = new FormData(event.currentTarget);
    const input = {
      fullName: String(form.get('fullName') ?? ''),
      phone: String(form.get('phone') ?? ''),
      email: String(form.get('registerEmail') ?? ''),
      password: String(form.get('registerPassword') ?? ''),
    };
    const parsed = registerInputSchema.safeParse(input);
    if (!parsed.success)
      return setRegisterError(
        parsed.error.issues[0]?.message ?? 'Thông tin chưa hợp lệ.',
      );
    await authenticate(
      'register',
      () => register(parsed.data, redirect),
      parsed.data.email,
    );
  }

  if (waiting)
    return (
      <RegistrationStatus
        target={redirect}
        email={waiting}
        onBack={() => setWaiting('')}
      />
    );
  if (user) {
    const name = user.fullName || user.email.split('@')[0];
    const initials = name
      .trim()
      .split(/\s+/)
      .slice(-2)
      .map((part) => part.charAt(0))
      .join('')
      .toLocaleUpperCase('vi');
    return (
      <section className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 lg:py-20">
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 sm:p-10">
          <header className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="grid size-16 shrink-0 place-items-center rounded-full bg-[var(--color-brand-green-tint)] text-xl font-bold text-[var(--color-brand-green)]"
            >
              {initials}
            </span>
            <div className="min-w-0">
              <h1 className="text-sm font-medium text-[var(--color-text-secondary)]">
                Thông tin tài khoản
              </h1>
              <p className="mt-1 text-2xl font-bold break-words text-[var(--color-brand-brown)]">
                {name}
              </p>
            </div>
          </header>
          <dl className="my-7 divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
            {[
              ['Họ và tên', user.fullName],
              ['Email', user.email],
              ['Số điện thoại', user.phone],
            ].map(([label, value]) => (
              <div
                key={label}
                className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4"
              >
                <dt className="text-sm text-[var(--color-text-secondary)]">
                  {label}
                </dt>
                <dd className="font-medium break-all">
                  {value || 'Chưa cập nhật'}
                </dd>
              </div>
            ))}
          </dl>
          <FuwaButton
            disabled={busy}
            variant="outline-green"
            onClick={() => authenticate('logout', logout)}
          >
            {pending === 'logout' ? 'Đang đăng xuất…' : 'Đăng xuất'}
          </FuwaButton>
          {notice && !confirmation && (
            <p role="alert" className="mt-4 text-sm">
              {notice}
            </p>
          )}
        </div>
      </section>
    );
  }
  return (
    <section className="mx-auto w-full max-w-[var(--container-max)] px-4 py-12 sm:px-6 lg:py-20">
      <SectionHeading
        title="TÀI KHOẢN"
        subtitle="Đăng nhập hoặc đăng ký để tiếp tục mua sắm"
      />
      {notice && (
        <p
          role="status"
          className="mx-auto mt-6 max-w-3xl rounded-xl bg-[var(--color-brand-green-tint)] p-4 text-sm text-[var(--color-brand-green)]"
        >
          {notice}
        </p>
      )}
      <div className="mx-auto mt-8 grid max-w-5xl gap-8 md:grid-cols-2">
        <form
          onSubmit={submitLogin}
          className="space-y-5 rounded-[var(--radius-lg)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8"
          noValidate
        >
          <SectionHeading title="ĐĂNG NHẬP" variant="accent-bar" />
          <PillInput
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            label="Email"
            placeholder="Nhập email"
            required
          />
          <PillInput
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            label="Mật khẩu"
            placeholder="Nhập mật khẩu"
            required
          />
          {loginError && (
            <p role="alert" className="text-sm text-[var(--color-sale)]">
              {loginError}
            </p>
          )}
          <FuwaButton
            type="submit"
            disabled={busy}
            variant="solid-green"
            className="w-full"
          >
            {pending === 'login' ? 'Đang đăng nhập…' : 'ĐĂNG NHẬP'}
          </FuwaButton>
        </form>
        <form
          onSubmit={submitRegister}
          className="space-y-5 rounded-[var(--radius-lg)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8"
          noValidate
        >
          <SectionHeading title="ĐĂNG KÝ" variant="accent-bar" />
          <PillInput
            id="register-name"
            name="fullName"
            autoComplete="name"
            label="Họ và tên"
            placeholder="Nhập họ tên"
            required
          />
          <PillInput
            id="register-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            label="Số điện thoại"
            placeholder="Nhập số điện thoại"
            required
          />
          <PillInput
            id="register-email"
            name="registerEmail"
            type="email"
            autoComplete="email"
            label="Email"
            placeholder="Nhập email"
            required
          />
          <PillInput
            id="register-password"
            name="registerPassword"
            type="password"
            autoComplete="new-password"
            label="Mật khẩu"
            placeholder="Tối thiểu 6 ký tự"
            required
          />
          {registerError && (
            <p role="alert" className="text-sm text-[var(--color-sale)]">
              {registerError}
            </p>
          )}
          <FuwaButton
            type="submit"
            disabled={busy}
            variant="solid-green"
            className="w-full"
          >
            {pending === 'register' ? 'Đang đăng ký…' : 'ĐĂNG KÝ'}
          </FuwaButton>
        </form>
      </div>
    </section>
  );
}
