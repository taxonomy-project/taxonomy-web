import { cmsMetadata } from '@/lib/cms';
import { SectionHeading } from '@taxonomy/ui';
import { availableOffers, dailyCategory, purchasable } from '@/data/promotions';
import { getCatalog } from '@/data/repositories/commerce';
import { ProductGrid } from '@/features/catalog/product-grid';
import { OfferBanners } from './offers';

export function generateMetadata() {
  return cmsMetadata('/special-offers', { title: 'Ưu đãi nổi bật' });
}

export default async function OffersRoute() {
  const { products, unavailable } = await getCatalog();
  const offers = availableOffers(products);
  const eligible = products.filter(purchasable);
  const daily = eligible.filter(
    (product) => product.category === dailyCategory,
  );
  return (
    <div className="mx-auto max-w-[var(--container-max)] space-y-12 px-[var(--container-pad)] py-12 lg:py-16">
      <h1 className="text-center text-3xl font-extrabold text-[var(--color-brand-brown)] sm:text-5xl">
        Ưu đãi nổi bật
      </h1>
      {offers.length ? (
        <>
          <OfferBanners offers={offers} />
          <section className="space-y-8">
            <SectionHeading
              title={
                daily.length
                  ? 'Vệ sinh hàng ngày'
                  : 'Sản phẩm áp dụng mã FUWA10'
              }
              subtitle={
                daily.length
                  ? 'Chọn từ 3 sản phẩm trong nhóm này để được tự động giảm 15% khi đặt hàng.'
                  : 'Nhập mã FUWA10 khi đặt hàng để được giảm 10%.'
              }
            />
            <ProductGrid products={daily.length ? daily : eligible} />
          </section>
        </>
      ) : (
        <p role="status" className="text-center">
          {unavailable
            ? 'Chưa tải được ưu đãi. Vui lòng thử lại sau.'
            : 'Hiện chưa có sản phẩm áp dụng ưu đãi.'}
        </p>
      )}
    </div>
  );
}
