import Link from 'next/link';
import { getCategories } from '@/features/products/catalog';
import { CategoryForm } from '@/features/products/categories';

export default async function CategoriesPage() {
  const categories = await getCategories();
  return (
    <section className="space-y-5">
      <Link href="/products">← Sản phẩm</Link>
      <h1 className="admin-title">Danh mục sản phẩm</h1>
      <div className="admin-panel">
        <CategoryForm />
      </div>
      <div className="rounded-xl border bg-background p-5">
        {categories.map((category) => (
          <CategoryForm key={category.id} category={category} />
        ))}
        {!categories.length && 'Chưa có danh mục.'}
      </div>
    </section>
  );
}
