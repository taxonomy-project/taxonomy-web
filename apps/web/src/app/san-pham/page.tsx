import Link from 'next/link';
import Image from 'next/image';
import { NeedPosterCard, SectionHeading } from '@taxonomy/ui';
import { listProducts } from '@/data/repositories/commerce';
import { categories } from '@/features/catalog/category-nav';
import { ProductGrid } from '@/features/catalog/product-grid';
import { createPlaceholderImage } from '@/lib/placeholder-image';
import { ROUTES } from '@/lib/routes';

export const metadata = { title: 'Sản phẩm' };
const linkStyle =
  'inline-flex min-h-12 items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-brand-green)] px-6 font-bold text-white hover:bg-[var(--color-brand-green-hover)]';
const needs = [
  { accent: 'green', subtitle: 'Sàn nhà, bề mặt và phòng tắm' },
  { accent: 'yellow', subtitle: 'Bát đĩa, máy rửa chén và thực phẩm' },
  { accent: 'brown', subtitle: 'Giặt giũ và chăm sóc cá nhân' },
] as const;

export default function ProductHub() {
  const favorites = listProducts()
    .filter((p) => p.isBestSeller)
    .slice(0, 3);
  return (
    <>
      <section className="bg-[var(--color-brand-green-tint)]">
        <div className="mx-auto grid max-w-[var(--container-max)] items-center gap-8 px-[var(--container-pad)] py-12 md:grid-cols-2 lg:py-20">
          <div className="space-y-6">
            <p className="font-bold tracking-widest text-[var(--color-brand-green)]">
              FUWA3E · ECO-ENZYME
            </p>
            <h1 className="text-4xl leading-tight font-extrabold text-[var(--color-brand-brown)] lg:text-6xl">
              Chăm sóc từng góc nhà
            </h1>
            <p>
              Tìm sản phẩm từ enzyme vỏ dứa cho căn bếp, phòng tắm và những mẻ
              giặt hằng ngày.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link className={linkStyle} href={ROUTES.PRODUCTS_ALL}>
                Tất cả sản phẩm
              </Link>
              <a
                href="#deal-hot"
                className="font-bold underline underline-offset-4"
              >
                Deal HOT ↓
              </a>
            </div>
          </div>
          <Image
            unoptimized
            priority
            width={800}
            height={600}
            className="w-full rounded-[var(--radius-xl)]"
            alt="Bộ sản phẩm FUWA3E"
            src={createPlaceholderImage({
              label: 'FUWA3E',
              subtitle: 'Vệ sinh nhà cửa • Nhà bếp • Hằng ngày',
            })}
          />
        </div>
      </section>
      <div className="mx-auto max-w-[var(--container-max)] space-y-16 px-[var(--container-pad)] py-12 lg:py-20">
        <section
          id="deal-hot"
          className="flex scroll-mt-24 flex-wrap items-center justify-between gap-6 rounded-[var(--radius-xl)] bg-[var(--color-brand-yellow-soft)] p-8"
        >
          <SectionHeading
            variant="accent-bar"
            title="Deal HOT"
            subtitle="Chọn combo tiết kiệm cho cả nhà"
          />
          <Link className={linkStyle} href={ROUTES.SPECIAL_OFFERS}>
            Khám phá ưu đãi →
          </Link>
        </section>
        <section>
          <SectionHeading title="Danh mục theo nhu cầu" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {categories.slice(1).map(({ key, label, href }, index) => (
              <NeedPosterCard
                key={key}
                title={label}
                href={href}
                {...needs[index]}
                className="aspect-[4/3]! md:aspect-[2/3]!"
              />
            ))}
          </div>
        </section>
        <section>
          <SectionHeading title="Sản phẩm bán chạy" className="mb-8" />
          <ProductGrid products={favorites} />
        </section>
      </div>
      <section className="bg-[var(--color-brand-yellow-soft)] px-6 py-16 text-center">
        <SectionHeading
          title="Eco-enzymes"
          subtitle="Từ vỏ dứa đến sản phẩm làm sạch, khám phá hành trình lên men trong 90 ngày của FUWA3E."
        />
        <Link
          className="mt-6 inline-block font-bold text-[var(--color-brand-green)] underline underline-offset-4"
          href={ROUTES.ECO_ENZYME_PROCESS}
        >
          Tìm hiểu quy trình →
        </Link>
      </section>
    </>
  );
}
