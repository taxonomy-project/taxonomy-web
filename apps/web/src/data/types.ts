import type {
  BlogCategoryRouteSlug,
  PolicyRouteSlug,
  ProductCategoryRouteSlug,
} from '@/lib/routes';

export type ProductCategorySlug = Exclude<ProductCategoryRouteSlug, 'tat-ca'>;

export type ProductFunctionCode =
  'FNC-01' | 'FNC-02' | 'FNC-03' | 'FNC-04' | 'FNC-05' | 'FNC-06' | 'FNC-07';

export type PriceRangeCode = 'PRC-01' | 'PRC-02' | 'PRC-03' | 'PRC-04';

export interface ProductVariant {
  id: string;
  label: string;
  volume?: string;
  scent?: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  sku?: string;
}

export interface ProductInfoSection {
  info: string;
  ingredients: string;
  usage: string;
  reviewsSummary?: string;
  faq?: Array<{ question: string; answer: string }>;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategorySlug;
  categoryLabel: string;
  shortDescription: string;
  description?: string;
  imageUrl: string;
  gallery?: string[];
  rating: number;
  reviewCount: number;
  isBestSeller?: boolean;
  badge?: string;
  functionCodes: ProductFunctionCode[];
  variants: ProductVariant[];
  uspBadges?: Array<{ title: string; subtitle?: string }>;
  tabs?: ProductInfoSection;
}

export interface ComboDeal {
  id: string;
  slug: string;
  title: string;
  price: number;
  originalPrice: number;
  priceRangeText: string;
  description: string;
  savingsAmount: number;
  optionA: string;
  optionB: string;
  giftText: string;
  imageUrl: string;
  endsAt?: string;
}

export interface PromoBanner {
  id: string;
  badge?: string;
  discountText: string;
  title: string;
  subtitle?: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl?: string;
  voucherCode?: string;
}

export interface VoucherCode {
  code: string;
  label: string;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  minOrderAmount?: number;
}

export type ArticleCategorySlug = Exclude<BlogCategoryRouteSlug, 'tat-ca'>;

export type ArticleSubcategorySlug =
  | 'san-pham-tay-rua'
  | 'danh-gia-an-toan'
  | 'meo-ve-sinh-nha-bep'
  | 'meo-don-dep-nha-cua'
  | 'meo-giat-giu'
  | 'tin-tuc-su-kien';

export interface ArticleHeading {
  id: string;
  label: string;
  level: 1 | 2;
}

export type ArticleContentBlock =
  | { type: 'heading'; id: string; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'callout'; title?: string; text: string };

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategorySlug;
  categoryLabel: string;
  subcategory: ArticleSubcategorySlug;
  subcategoryLabel: string;
  author: string;
  publishedAt: string;
  readTimeMinutes: number;
  imageUrl: string;
  isFeatured?: boolean;
  tags?: string[];
  headings: ArticleHeading[];
  blocks: ArticleContentBlock[];
  relatedSlugs?: string[];
}

export interface PolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PolicyFaqItem {
  question: string;
  answer: string;
}

export interface PolicyPage {
  slug: PolicyRouteSlug;
  title: string;
  subtitle: string;
  updatedAt: string;
  sections: PolicySection[];
  faqs?: PolicyFaqItem[];
}

export interface ContactFormPayload {
  fullName: string;
  phone: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ContactSubmitResult {
  ok: boolean;
  message: string;
  referenceId?: string;
}

export interface CartItem {
  categorySlug?: string;
  key: string;
  productId: string;
  slug: string;
  name: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  originalUnitPrice?: number;
  quantity: number;
  imageUrl: string;
  selected: boolean;
  kind?: 'product' | 'combo';
}

export interface OrderCustomerInfo {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city?: string;
  district?: string;
  note?: string;
}

export interface OrderPayload {
  customer: OrderCustomerInfo;
  items: CartItem[];
  voucherCode?: string;
  discountAmount: number;
  subtotal: number;
  total: number;
  paymentMethod: 'cod';
}

export interface OrderConfirmation {
  orderCode: string;
  createdAt: string;
  total: number;
  itemCount: number;
}

export interface UserSession {
  id: string;
  email: string;
  fullName: string | null;
  phone: string | null;
}
