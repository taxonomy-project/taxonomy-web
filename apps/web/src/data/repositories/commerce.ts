import { products } from '../products';
import type { ProductCategoryRouteSlug } from '@/lib/routes';

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}
export function listProducts(category: ProductCategoryRouteSlug = 'tat-ca') {
  return category === 'tat-ca'
    ? products
    : products.filter((product) => product.category === category);
}
