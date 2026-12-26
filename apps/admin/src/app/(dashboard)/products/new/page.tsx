import { getCategories } from '@/features/products/catalog';
import { ProductEditor } from '@/features/products/editor';
export default async function NewProductPage() {
  return <ProductEditor categories={await getCategories()} />;
}
