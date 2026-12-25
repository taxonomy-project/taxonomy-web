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
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [visible, setVisible] = useState(false);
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
        onBack={() => {
          setWaiting('');
          setVisible(false);
          setMode('login');
        }}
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
  const registering = mode === 'register';
  const error = registering ? registerError : loginError;
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-8 lg:py-14">
      <div className="grid overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] shadow-[var(--shadow-nav)] md:grid-cols-[42%_1fr]">
        <aside className="relative hidden overflow-hidden bg-[var(--color-brand-yellow-soft)] p-10 md:block">
          <p className="text-xs font-bold tracking-[0.18em] text-[var(--color-brand-green)]">
            FUWA3E · ECO-ENZYME
          </p>
          <p className="mt-5 text-4xl leading-tight font-bold tracking-tight text-[var(--color-brand-brown)]">
            Nhà sạch,
            <br />
            <span className="text-[var(--color-brand-green)]">sống xanh.</span>
          </p>
          <PineappleArt />
        </aside>
        <div className="my-auto px-5 py-7 sm:p-10 lg:px-14">
          <div className="flex rounded-full bg-[var(--color-brand-green-tint)] p-1">
            {(['login', 'register'] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={mode === option}
                disabled={busy}
                onClick={() => {
                  if (mode === option) return;
                  setMode(option);
                  setVisible(false);
                  setLoginError('');
                  setRegisterError('');
                  setNotice('');
                }}
                className="h-11 flex-1 cursor-pointer rounded-full text-sm font-semibold text-[var(--color-text-secondary)] transition hover:text-[var(--color-brand-green)] aria-pressed:bg-[var(--color-bg-surface)] aria-pressed:text-[var(--color-brand-green)] aria-pressed:shadow-[var(--shadow-nav)]"
              >
                {option === 'login' ? 'Đăng nhập' : 'Đăng ký'}
              </button>
            ))}
          </div>
          <h1 className="mt-7 text-2xl font-bold tracking-tight text-[var(--color-brand-brown)] sm:text-3xl">
            {registering ? 'Tạo tài khoản' : 'Chào bạn trở lại!'}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {registering
              ? 'Bạn sẽ nhận được email xác nhận sau khi đăng ký.'
              : 'Đăng nhập để tiếp tục mua sắm cùng FUWA3E.'}
          </p>
          {notice && (
            <p
              role="status"
              className="mt-4 rounded-[var(--radius-md)] bg-[var(--color-brand-yellow-soft)] p-4 text-sm"
            >
              {notice}
            </p>
          )}
          <form
            key={mode}
            onSubmit={registering ? submitRegister : submitLogin}
            noValidate
            className="mt-6 space-y-4 [&_label]:pl-1 [&_input]:h-12 [&_input]:rounded-[var(--radius-md)] [&_input]:border [&_input]:border-[var(--color-border-subtle)] [&_input]:pl-4 [&_input:focus]:border-[var(--color-brand-green)]"
          >
            {registering && (
              <>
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
              </>
            )}
            <PillInput
              id={mode + '-email'}
              name={registering ? 'registerEmail' : 'email'}
              type="email"
              autoComplete="email"
              label="Email"
              placeholder="ban@example.com"
              required
            />
            <div className="relative">
              <PillInput
                id={mode + '-password'}
                name={registering ? 'registerPassword' : 'password'}
                type={visible ? 'text' : 'password'}
                autoComplete={registering ? 'new-password' : 'current-password'}
                label="Mật khẩu"
                placeholder={
                  registering ? 'Tối thiểu 6 ký tự' : 'Nhập mật khẩu'
                }
                className="pr-14!"
                required
              />
              <button
                type="button"
                aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                onClick={() => setVisible(!visible)}
                className="absolute right-1 bottom-0 grid size-12 cursor-pointer place-items-center text-[var(--color-text-secondary)] hover:text-[var(--color-brand-green)]"
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                >
                  <path d="M2 12Q12 -3 22 12Q12 27 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                  {visible && <path d="M3 3L21 21" />}
                </svg>
              </button>
            </div>
            {error && (
              <p
                role="alert"
                className="text-sm font-medium text-[var(--color-brand-brown)]"
              >
                {error}
              </p>
            )}
            <FuwaButton
              type="submit"
              disabled={busy}
              variant="solid-green"
              className="mt-2 w-full"
            >
              {pending === 'login'
                ? 'Đang đăng nhập…'
                : pending === 'register'
                  ? 'Đang đăng ký…'
                  : registering
                    ? 'Đăng ký'
                    : 'Đăng nhập'}
            </FuwaButton>
          </form>
        </div>
      </div>
    </section>
  );
}

function PineappleArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 340"
      className="absolute inset-x-0 -bottom-6 w-full"
      fill="var(--color-brand-green)"
    >
      <circle
        cx="207"
        cy="203"
        r="135"
        fill="var(--color-brand-yellow)"
        opacity=".28"
      />
      <path
        d="M0 340V215Q70 214 133 340M400 340V140Q304 179 271 340"
        fill="var(--color-brand-green-light)"
      />
      <path d="M0 340V275Q80 260 190 340M400 340V239Q330 234 226 340" />
      <g transform="rotate(13 200 210)">
        <path d="M200 154Q129 146 103 90Q152 86 181 112Q138 56 147 22Q193 45 205 97Q221 40 264 35Q262 80 224 114Q273 86 303 102Q264 160 200 154" />
        <path
          d="M200 154Q166 92 204 4Q241 97 200 154M200 155Q190 94 121 60Q130 131 200 155M200 155Q222 86 286 67Q268 134 200 155"
          fill="var(--color-brand-green-hover)"
        />
        <rect
          x="115"
          y="126"
          width="170"
          height="210"
          rx="84"
          fill="var(--color-brand-yellow)"
        />
        <g
          stroke="var(--color-brand-yellow-hover)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        >
          {[0, 1, 2, 3, 4].map((row) => (
            <g
              key={row}
              transform={`translate(${row % 2 ? 144 : 161} ${162 + row * 32})`}
            >
              {Array.from({ length: row % 2 ? 4 : 3 }, (_, i) => (
                <path
                  key={i}
                  transform={`translate(${i * 38})`}
                  d="M-10 0L0 9L10 0"
                />
              ))}
            </g>
          ))}
        </g>
      </g>
      <g fill="var(--color-bg-surface)">
        <path d="M80 106q0 28 26 28-26 0-26 28 0-28-26-28 26 0 26-28M314 169q0 19 19 19-19 0-19 19 0-19-19-19 19 0 19-19" />
        <circle cx="99" cy="199" r="9" />
        <circle cx="337" cy="103" r="13" />
        <circle cx="51" cy="87" r="6" />
      </g>
    </svg>
  );
}
