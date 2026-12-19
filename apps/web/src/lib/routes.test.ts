import { describe, expect, it } from 'vitest';
import {
  buildLoginRedirectUrl,
  isBlogCategorySlug,
  isPolicySlug,
  isProductCategorySlug,
  resolveActiveNavKey,
  ROUTES,
  sanitizeRedirectPath,
} from './routes';

describe('routes and allowlists', () => {
  it('validates product category allowlist for [slug] dispatch', () => {
    expect(isProductCategorySlug('tat-ca')).toBe(true);
    expect(isProductCategorySlug('ve-sinh-nha-cua')).toBe(true);
    expect(isProductCategorySlug('ve-sinh-nha-bep')).toBe(true);
    expect(isProductCategorySlug('ve-sinh-hang-ngay')).toBe(true);
    expect(isProductCategorySlug('nuoc-lau-san')).toBe(false);
  });

  it('validates blog category allowlist for [slug] dispatch', () => {
    expect(isBlogCategorySlug('tat-ca')).toBe(true);
    expect(isBlogCategorySlug('cam-nang')).toBe(true);
    expect(isBlogCategorySlug('meo-vat')).toBe(true);
    expect(isBlogCategorySlug('tin-tuc')).toBe(true);
    expect(isBlogCategorySlug('eco-enzyme-vo-dua')).toBe(false);
  });

  it('validates policy slugs including legal notice', () => {
    expect(isPolicySlug('hoi-dap')).toBe(true);
    expect(isPolicySlug('huong-dan-mua-hang')).toBe(true);
    expect(isPolicySlug('chinh-sach-ban-hang')).toBe(true);
    expect(isPolicySlug('giai-quyet-khieu-nai')).toBe(true);
    expect(isPolicySlug('thong-bao-phap-ly')).toBe(true);
    expect(isPolicySlug('khong-ton-tai')).toBe(false);
  });

  it('resolves active navbar keys across all 5 storefront branches', () => {
    expect(resolveActiveNavKey('/')).toBeUndefined();
    expect(resolveActiveNavKey('/san-pham')).toBe('products');
    expect(resolveActiveNavKey('/san-pham/nuoc-lau-san')).toBe('products');
    expect(resolveActiveNavKey('/ve-fuwa3e/cau-chuyen')).toBe('about');
    expect(resolveActiveNavKey('/eco-enzyme/quy-trinh')).toBe('about');
    expect(resolveActiveNavKey('/special-offers')).toBe('offers');
    expect(resolveActiveNavKey('/bai-viet/cam-nang')).toBe('articles');
    expect(resolveActiveNavKey('/lien-he')).toBe('contact');
    expect(resolveActiveNavKey('/chinh-sach/hoi-dap')).toBe('contact');
  });

  it('sanitizes redirect paths to prevent open redirects', () => {
    expect(sanitizeRedirectPath('/dat-hang')).toBe('/dat-hang');
    expect(sanitizeRedirectPath('https://evil.example')).toBe(ROUTES.HOME);
    expect(sanitizeRedirectPath('//evil.example')).toBe(ROUTES.HOME);
    expect(sanitizeRedirectPath('', ROUTES.CHECKOUT)).toBe(ROUTES.CHECKOUT);
    expect(buildLoginRedirectUrl('/dat-hang')).toBe(
      '/tai-khoan?redirect=%2Fdat-hang',
    );
  });
});
