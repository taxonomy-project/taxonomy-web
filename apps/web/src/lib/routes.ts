export const PRODUCT_CATEGORY_SLUGS = [
  'tat-ca',
  've-sinh-nha-cua',
  've-sinh-nha-bep',
  've-sinh-hang-ngay',
] as const;

export type ProductCategoryRouteSlug = (typeof PRODUCT_CATEGORY_SLUGS)[number];

export const BLOG_CATEGORY_SLUGS = [
  'tat-ca',
  'cam-nang',
  'meo-vat',
  'tin-tuc',
] as const;

export type BlogCategoryRouteSlug = (typeof BLOG_CATEGORY_SLUGS)[number];

export const POLICY_SLUGS = [
  'hoi-dap',
  'huong-dan-mua-hang',
  'chinh-sach-ban-hang',
  'giai-quyet-khieu-nai',
  'thong-bao-phap-ly',
] as const;

export type PolicyRouteSlug = (typeof POLICY_SLUGS)[number];

export const ROUTES = {
  HOME: '/',

  // Thương hiệu & Eco-Enzyme (7 trang khớp Mega Menu Figma 300:439)
  ABOUT_STORY: '/ve-fuwa3e/cau-chuyen',
  ABOUT_MISSION: '/ve-fuwa3e/tam-nhin',
  ABOUT_HISTORY: '/ve-fuwa3e/lich-su',
  ABOUT_CERTIFICATIONS: '/ve-fuwa3e/chung-nhan',
  ABOUT_AWARDS: '/ve-fuwa3e/giai-thuong',
  ABOUT_RESPONSIBILITY: '/ve-fuwa3e/trach-nhiem',
  ECO_ENZYME_ORIGIN: '/eco-enzyme/khoi-nguon',
  ECO_ENZYME_PROCESS: '/eco-enzyme/quy-trinh',
  ECO_ENZYME_BIODEGRADATION: '/eco-enzyme/phan-huy',

  // Commerce & Conversion (Luồng 1)
  PRODUCTS: '/san-pham',
  PRODUCTS_ALL: '/san-pham/tat-ca',
  PRODUCT_CATEGORY: (category: ProductCategoryRouteSlug) =>
    `/san-pham/${category}` as const,
  PRODUCT_DETAIL: (slug: string) => `/san-pham/${slug}` as const,
  SPECIAL_OFFERS: '/special-offers',
  CART: '/gio-hang',
  CHECKOUT: '/dat-hang',
  ACCOUNT: '/tai-khoan',

  // Bài viết (Luồng 2)
  BLOG: '/bai-viet',
  BLOG_ALL: '/bai-viet/tat-ca',
  BLOG_CATEGORY: (category: BlogCategoryRouteSlug) =>
    `/bai-viet/${category}` as const,
  BLOG_DETAIL: (slug: string) => `/bai-viet/${slug}` as const,

  // Liên hệ & Chính sách (Luồng 2)
  CONTACT: '/lien-he',
  POLICY: (slug: PolicyRouteSlug) => `/chinh-sach/${slug}` as const,
} as const;

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    value,
  );
}

export function isProductCategorySlug(
  value: string,
): value is ProductCategoryRouteSlug {
  return (PRODUCT_CATEGORY_SLUGS as readonly string[]).includes(value);
}

export function isBlogCategorySlug(
  value: string,
): value is BlogCategoryRouteSlug {
  return (BLOG_CATEGORY_SLUGS as readonly string[]).includes(value);
}

export function isPolicySlug(value: string): value is PolicyRouteSlug {
  return (POLICY_SLUGS as readonly string[]).includes(value);
}

/**
 * Resolve active primary navbar key from current pathname.
 */
export function resolveActiveNavKey(pathname: string): string | undefined {
  if (pathname === '/' || pathname === '') return undefined;
  if (pathname.startsWith('/san-pham')) return 'products';
  if (pathname.startsWith('/ve-fuwa3e') || pathname.startsWith('/eco-enzyme')) {
    return 'about';
  }
  if (pathname.startsWith('/special-offers')) return 'offers';
  if (pathname.startsWith('/bai-viet')) return 'articles';
  if (pathname.startsWith('/lien-he') || pathname.startsWith('/chinh-sach')) {
    return 'contact';
  }
  return undefined;
}

/**
 * Sanitize internal redirect path to prevent open redirects.
 */
export function sanitizeRedirectPath(
  rawPath: string | null | undefined,
  fallback: string = ROUTES.HOME,
): string {
  if (!rawPath) return fallback;
  const trimmed = rawPath.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) {
    return fallback;
  }
  return trimmed;
}

export function buildLoginRedirectUrl(nextPath: string): string {
  const safeNext = sanitizeRedirectPath(nextPath, ROUTES.CHECKOUT);
  return `${ROUTES.ACCOUNT}?redirect=${encodeURIComponent(safeNext)}`;
}
