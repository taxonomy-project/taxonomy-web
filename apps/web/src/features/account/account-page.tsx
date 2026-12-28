'use client';

import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { FuwaButton, PillInput } from '@taxonomy/ui';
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
    const password = String(form.get('registerPassword') ?? '');
    const confirmPassword = String(form.get('confirmPassword') ?? '');
    if (confirmPassword && password !== confirmPassword) {
      return setRegisterError('Mật khẩu nhập lại chưa khớp.');
    }
    const input = {
      fullName: String(form.get('fullName') ?? ''),
      phone: String(form.get('phone') ?? ''),
      email: String(form.get('registerEmail') ?? ''),
      password,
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
    <section className="mx-auto w-full max-w-[var(--container-max)] px-4 py-12 sm:px-8 lg:py-20">
      {notice && (
        <p
          role="status"
          className="mb-8 rounded-[var(--radius-md)] border border-[var(--color-brand-yellow)] bg-[var(--color-brand-yellow-soft)] px-5 py-4 text-sm font-medium text-[var(--color-brand-brown)]"
        >
          {notice}
        </p>
      )}

      {/* Exact Figma 807:1045 two-column side-by-side layout */}
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left Column: ĐĂNG NHẬP */}
        <div>
          <h1 className="flex items-center gap-3 text-3xl font-extrabold tracking-tight text-[var(--color-brand-brown)] uppercase sm:text-4xl">
            <span
              aria-hidden="true"
              className="inline-block h-9 w-1.5 rounded-full bg-[var(--color-brand-brown)]"
            />
            ĐĂNG NHẬP
          </h1>

          <form
            onSubmit={submitLogin}
            noValidate
            className="mt-8 space-y-5 [&_input]:h-14 [&_input]:rounded-full [&_input]:border-2 [&_input]:border-[var(--color-brand-brown)] [&_input]:bg-transparent [&_input]:px-6 [&_input]:text-base [&_input]:text-[var(--color-brand-brown)] [&_input]:placeholder:text-[var(--color-text-body)] [&_input:focus]:border-[var(--color-brand-green)]"
          >
            <PillInput
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              aria-label="Email đăng nhập"
              placeholder="Email*"
              required
            />
            <PillInput
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              aria-label="Mật khẩu"
              placeholder="Mật khẩu*"
              required
            />
            {loginError && (
              <p
                role="alert"
                className="px-2 text-sm font-semibold text-[var(--color-sale)]"
              >
                {loginError}
              </p>
            )}
            <FuwaButton
              type="submit"
              disabled={busy}
              variant="solid-green"
              size="lg"
              className="w-full rounded-full text-lg font-extrabold tracking-wide uppercase"
            >
              {pending === 'login' ? 'ĐANG ĐĂNG NHẬP…' : 'ĐĂNG NHẬP'}
            </FuwaButton>
          </form>
        </div>

        {/* Right Column: ĐĂNG KÝ */}
        <div>
          <h2 className="flex items-center gap-3 text-3xl font-extrabold tracking-tight text-[var(--color-brand-brown)] uppercase sm:text-4xl">
            <span
              aria-hidden="true"
              className="inline-block h-9 w-1.5 rounded-full bg-[var(--color-brand-brown)]"
            />
            ĐĂNG KÝ
          </h2>

          <form
            onSubmit={submitRegister}
            noValidate
            className="mt-8 space-y-5 [&_input]:h-14 [&_input]:rounded-full [&_input]:border-2 [&_input]:border-[var(--color-brand-brown)] [&_input]:bg-transparent [&_input]:px-6 [&_input]:text-base [&_input]:text-[var(--color-brand-brown)] [&_input]:placeholder:text-[var(--color-text-body)] [&_input:focus]:border-[var(--color-brand-green)]"
          >
            <PillInput
              id="register-name"
              name="fullName"
              autoComplete="name"
              aria-label="Họ và tên"
              placeholder="Họ và tên*"
              required
            />
            <PillInput
              id="register-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              aria-label="Số điện thoại"
              placeholder="Số điện thoại*"
              required
            />
            <PillInput
              id="register-email"
              name="registerEmail"
              type="email"
              autoComplete="email"
              aria-label="Email đăng ký"
              placeholder="Email*"
              required
            />
            <PillInput
              id="register-password"
              name="registerPassword"
              type="password"
              autoComplete="new-password"
              aria-label="Mật khẩu mới"
              placeholder="Mật khẩu mới (tối thiểu 6 ký tự)*"
              required
            />
            <PillInput
              id="register-confirm-password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              aria-label="Nhập lại mật khẩu"
              placeholder="Nhập lại mật khẩu*"
              required
            />
            <p className="px-2 text-xs leading-relaxed text-[var(--color-text-body)]">
              Sau khi đăng ký, hệ thống sẽ gửi liên kết xác thực về email của
              bạn để kích hoạt tài khoản.
            </p>
            {registerError && (
              <p
                role="alert"
                className="px-2 text-sm font-semibold text-[var(--color-sale)]"
              >
                {registerError}
              </p>
            )}
            <FuwaButton
              type="submit"
              disabled={busy}
              variant="solid-green"
              size="lg"
              className="w-full rounded-full text-lg font-extrabold tracking-wide uppercase"
            >
              {pending === 'register' ? 'ĐANG ĐĂNG KÝ…' : 'ĐĂNG KÝ'}
            </FuwaButton>
          </form>
        </div>
      </div>
    </section>
  );
}
