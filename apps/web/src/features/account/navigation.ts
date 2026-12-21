import { ROUTES } from '@/lib/routes';

export const returnCookie = 'fuwa-signup-return';
export const callbackPath = '/tai-khoan/xac-nhan';
export const successPath = '/tai-khoan/thanh-cong';

export function shoppingReturn(value?: string | null) {
  if (
    !value ||
    !/^\/(?:dat-hang|gio-hang|special-offers|san-pham(?:\/[a-z0-9-]+)?)(?:\?[^#]*)?$/.test(
      value,
    )
  )
    return ROUTES.HOME;
  const url = new URL(value, 'https://store.invalid');
  const filters = new URLSearchParams();
  if (url.pathname.startsWith('/san-pham/')) {
    for (const [k, v] of url.searchParams) {
      if (
        (k === 'func' && /^FNC-0[1-7]$/.test(v)) ||
        (k === 'price' && /^PRC-0[1-4]$/.test(v))
      )
        filters.append(k, v);
    }
  }
  return url.pathname + (filters.size ? '?' + filters : '');
}

export function withReturn(path: string, target: string) {
  const next = shoppingReturn(target);
  return next === ROUTES.HOME
    ? path
    : path + '?redirect=' + encodeURIComponent(next);
}
