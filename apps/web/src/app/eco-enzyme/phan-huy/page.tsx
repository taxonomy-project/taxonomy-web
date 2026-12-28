import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Breadcrumb,
  fuwaButtonClasses,
  SectionHeading,
  SubNavBar,
} from '@taxonomy/ui';
import { PageTracking } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';
import { cmsMetadata } from '@/lib/cms';
import { ECO_ENZYME_SUB_NAV_ITEMS } from '@/data/about';
import { getAboutContent } from '@/data/repositories/content';
import { ProductGrid } from '@/features/catalog/product-grid';
import { pickFeaturedProducts } from '@/features/catalog/featured';
import { listProducts } from '@/data/repositories/commerce';
import { DiscoverMoreAboutSection } from '@/features/about/discover-more-section';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/eco-enzyme/phan-huy', {
    title: 'Phân hủy sinh học & Kinh tế tuần hoàn 5R',
    description:
      'Sức mạnh của Enzyme trong hành trình làm sạch bền vững — quy trình sản xuất Eco-Enzyme và mô hình kinh tế tuần hoàn 5R của FUWA3E.',
  });
}

const PRODUCTION_STEPS = [
  '1. Làm sạch vỏ dứa',
  '2. Ngâm ủ lên men',
  '3. Lưu trữ Enzyme',
  '4. Cân bằng pH và phối trộn',
  '5. Kiểm tra và chiết rót',
  '6. Hoàn thiện sản phẩm',
];

const FIVE_R_MODEL = [
  { code: 'Reduce', vi: 'Giảm thiểu', badge: '01' },
  { code: 'Reuse', vi: 'Tái sử dụng', badge: '02' },
  { code: 'Recover', vi: 'Thu hồi giá trị', badge: '03' },
  { code: 'Recycle', vi: 'Tái chế', badge: '04' },
  { code: 'Refuse', vi: 'Hạn chế', badge: '05' },
];

const PRODUCTION_EFFORTS = [
  {
    step: '01',
    title: 'Tận dụng phụ phẩm',
    description:
      'Xử lý hơn 1.000 tấn vỏ dứa trong 5 năm, góp phần chuyển hóa phụ phẩm nông nghiệp thành nguồn nguyên liệu có giá trị sử dụng.',
  },
  {
    step: '02',
    title: 'Tiết kiệm nước',
    description:
      'Lượng nước sử dụng được giới thiệu là tiết kiệm hơn 50% so với các sản phẩm thông thường; đồng thời, quá trình rửa nhanh được cho là giúp tiết kiệm khoảng 10 triệu lít nước.',
  },
  {
    step: '03',
    title: 'Giảm chất thải',
    description:
      'Hơn triệu tấn CO2 được giảm trong 5 năm trong quá trình sản xuất.',
  },
  {
    step: '04',
    title: 'Hướng đến giảm phát thải',
    description:
      'FUWA đặt mục tiêu giảm tác động khí thải carbon thông qua hoạt động sản xuất và sử dụng tài nguyên hiệu quả hơn.',
  },
];

export default async function EcoEnzymeBiodegradationPage() {
  const { certBadges } = await getAboutContent();
  const allProducts = await listProducts();
  const bestSellers = allProducts.filter((p) => p.isBestSeller).slice(0, 3);
  const featuredProducts =
    bestSellers.length >= 3
      ? bestSellers
      : pickFeaturedProducts(allProducts, 3);

  return (
    <div className="w-full bg-[var(--color-bg-surface)]">
      {analyticsEnabled() && <PageTracking page="content" />}
      <SubNavBar
        items={ECO_ENZYME_SUB_NAV_ITEMS}
        activeKey="phan-huy"
        tone="subtle"
      />

      {/* 1. Hero matching eco-1.webp */}
      <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-[var(--color-brand-brown)] text-white lg:min-h-[480px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/home/eco-enzyme.webp"
          alt="Sức mạnh của Enzyme trong hành trình làm sạch bền vững"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--color-brand-brown)]/85 via-[var(--color-brand-brown)]/65 to-[var(--color-brand-brown)]/30"
        />
        <div className="absolute top-3 right-0 left-0 mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <Breadcrumb
            tone="light"
            items={[
              { label: 'Trang chủ', href: ROUTES.HOME },
              { label: 'Về Fuwa3e', href: ROUTES.ABOUT_STORY },
              { label: 'Sức mạnh của enzymes' },
              { label: 'Phân hủy sinh học' },
            ]}
          />
        </div>
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--container-pad)] py-16">
          <div className="max-w-xl space-y-4">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-yellow)] uppercase">
              CÂU CHUYỆN VỀ NỖ LỰC PHÂN HỦY SINH HỌC CỦA FUWA3E
            </p>
            <h1 className="text-3xl leading-tight font-extrabold text-white sm:text-5xl">
              Sức mạnh của Enzyme trong hành trình làm sạch bền vững
            </h1>
            <p className="text-sm leading-relaxed text-white/90 sm:text-[15px]">
              Trong tự nhiên, quá trình phân hủy các chất hữu cơ diễn ra liên
              tục nhờ sự tham gia của vi sinh vật và enzyme. Những tác nhân sinh
              học này góp phần chuyển hóa các chất phức tạp thành những thành
              phần đơn giản hơn, đóng vai trò quan trọng trong chu trình tuần
              hoàn vật chất của hệ sinh thái. Lấy cảm hứng từ cơ chế tự nhiên
              ấy, FUWA Biotech ứng dụng công nghệ Eco-Enzyme từ vỏ dứa vào phát
              triển các sản phẩm làm sạch sinh học.
            </p>
            <div className="pt-2">
              <a
                href="#mo-hinh-5r"
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/80 bg-white/15 px-6 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white hover:text-[var(--color-brand-brown)]"
              >
                Xem mô hình kinh tế tuần hoàn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tận dụng nguồn nguyên liệu bản địa (2-col) */}
      <section className="mx-auto grid max-w-[var(--container-max)] items-center gap-10 px-[var(--container-pad)] py-14 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-4">
          <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-brown)] uppercase">
            ECO-ENZYME TỪ VỎ DỨA
          </p>
          <h2 className="text-3xl font-extrabold text-[var(--color-brand-green)] sm:text-4xl">
            Tận dụng nguồn nguyên liệu bản địa
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
            Tại FUWA Biotech, vỏ dứa được lựa chọn làm nguyên liệu đầu vào cho
            quá trình sản xuất Eco-Enzyme. Thay vì chỉ được xem là phụ phẩm sau
            chế biến nông sản, nguồn nguyên liệu này được thu gom và đưa vào quy
            trình ngâm ủ, lên men để tạo ra dịch Eco-Enzyme phục vụ nghiên cứu
            và phát triển sản phẩm.
          </p>
          <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
            Vỏ dứa chứa nhiều hợp chất tự nhiên, trong đó có bromelain – một
            nhóm enzyme có khả năng phân giải protein. Thông qua quá trình
            nghiên cứu và ứng dụng công nghệ lên men, FUWA khai thác nguồn
            nguyên liệu này để phát triển giải pháp làm sạch sinh học, kết hợp
            cùng tinh dầu và thành phần phụ trợ.
          </p>
        </div>

        <div className="overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about/story-journey-1.webp"
            alt="Thu gom vỏ dứa bản địa tại Thanh Hóa"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </section>

      {/* 3. Quy trình sản xuất Eco-enzyme (6-Step Grid) */}
      <section className="bg-[var(--color-bg-subtle)] py-12 lg:py-16">
        <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)]">
          <SectionHeading title="Quy trình sản xuất Eco-enzyme" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTION_STEPS.map((label, idx) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-5 shadow-xs"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green-tint)] text-sm font-extrabold text-[var(--color-brand-green)]">
                  0{idx + 1}
                </span>
                <span className="text-sm font-bold text-[var(--color-brand-brown)]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Mô hình kinh tế tuần hoàn 5R — Khép kín vòng đời (2-col) */}
      <section
        id="mo-hinh-5r"
        className="mx-auto grid max-w-[var(--container-max)] scroll-mt-24 items-center gap-10 px-[var(--container-pad)] py-14 lg:grid-cols-2 lg:gap-14"
      >
        <div className="overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about/mission-aquaculture.webp"
            alt="Mô hình kinh tế tuần hoàn 5R của FUWA3E"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div className="space-y-4">
          <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-brown)] uppercase">
            MÔ HÌNH KINH TẾ TUẦN HOÀN 5R
          </p>
          <h2 className="text-3xl font-extrabold text-[var(--color-brand-green)] sm:text-4xl">
            Khép kín vòng đời trên mỗi sản phẩm
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-[15px]">
            FUWA Biotech định hướng phát triển sản phẩm Eco-Enzyme theo mô hình
            kinh tế tuần hoàn 5R. Thay vì vận hành theo mô hình “khai thác – sản
            xuất – tiêu dùng – thải bỏ”, doanh nghiệp hướng đến việc duy trì giá
            trị của nguyên liệu và sản phẩm thông qua chuỗi hoạt động thu gom,
            tái chế, tái sử dụng và hoàn lưu nguồn lực.
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--color-text-body)]">
            <li>Manufacturing – Sản xuất</li>
            <li>Distribution – Phân phối</li>
            <li>Consumption – Tiêu dùng</li>
            <li>Refill – Đong đầy, tái sử dụng bao bì</li>
            <li>Collection – Thu gom</li>
            <li>Recycling – Tái chế</li>
          </ul>
        </div>
      </section>

      {/* 5. Yellow Band: Mô hình kinh tế tuần hoàn 5R (5 Cards) */}
      <section className="bg-[var(--color-brand-yellow)] py-14">
        <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)]">
          <h2 className="text-center text-2xl font-extrabold text-white sm:text-3xl">
            Mô hình kinh tế tuần hoàn 5R
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FIVE_R_MODEL.map((item) => (
              <div
                key={item.code}
                className="flex flex-col items-center gap-3 rounded-[var(--radius-lg)] bg-[var(--color-brand-yellow-soft)] p-6 text-center shadow-xs"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-base font-extrabold text-white">
                  {item.badge}
                </span>
                <p className="text-lg font-extrabold text-[var(--color-brand-green)]">
                  {item.code}
                </p>
                <p className="text-xs font-semibold text-[var(--color-brand-brown)]">
                  {item.vi}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Hiệu quả giảm tác động môi trường (01..04 + Photo) */}
      <section className="mx-auto grid max-w-[var(--container-max)] items-center gap-10 px-[var(--container-pad)] py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-brown)] uppercase">
              HIỆU QUẢ GIẢM TÁC ĐỘNG MÔI TRƯỜNG
            </p>
            <h2 className="text-3xl leading-tight font-extrabold text-[var(--color-brand-green)] sm:text-4xl">
              Nỗ lực của chúng tôi trong quá trình sản xuất
            </h2>
          </div>

          <div className="divide-y divide-[var(--color-border-subtle)]">
            {PRODUCTION_EFFORTS.map((item) => (
              <div key={item.step} className="space-y-1.5 py-4 first:pt-0">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-base font-extrabold text-[var(--color-brand-brown)] sm:text-lg">
                    {item.title}
                  </h3>
                  <span className="text-sm font-bold text-[var(--color-text-muted)] tabular-nums">
                    {item.step}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about/story-journey-3.webp"
            alt="Đội ngũ FUWA3E tại nhà máy sản xuất xanh"
            className="aspect-[4/4] w-full object-cover"
          />
        </div>
      </section>

      {/* 7. 5 Certifications Strip */}
      <section className="bg-[var(--color-brand-yellow-soft)]/70 py-12">
        <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)]">
          <SectionHeading
            title="Làm sạch theo cách tự nhiên hơn"
            subtitle="Công nghệ enzyme phản ánh cách tiếp cận có trách nhiệm của FUWA3E trong chọn nguyên liệu và phát triển sản phẩm."
          />
          <div className="grid grid-cols-2 items-start gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {certBadges.map((cert) => (
              <Link
                key={cert.id}
                href={cert.href}
                className="group flex flex-col items-center gap-2.5 text-center transition hover:-translate-y-1"
              >
                <div className="flex h-20 w-full items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.imageUrl}
                    alt={cert.fullName}
                    className="max-h-full w-auto object-contain"
                  />
                </div>
                <span className="text-[11px] font-bold text-[var(--color-brand-green)] uppercase">
                  {cert.fullName}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Sản phẩm bán chạy */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)] py-14 lg:py-18">
        <SectionHeading
          title="Sản phẩm bán chạy"
          subtitle="Những giải pháp làm sạch hiệu quả vượt trội, đáng tin cậy để giữ cho ngôi nhà luôn sạch thơm qua từng ngày."
        />
        {featuredProducts.length > 0 && (
          <ProductGrid products={featuredProducts} />
        )}
        <div className="text-center">
          <Link
            href={ROUTES.PRODUCTS_ALL}
            className={fuwaButtonClasses({ variant: 'primary', size: 'md' })}
          >
            TẤT CẢ SẢN PHẨM
          </Link>
        </div>
      </section>

      {/* 9. Tìm hiểu thêm về chúng tôi? */}
      <DiscoverMoreAboutSection
        tiles={[
          {
            title: 'Hoạt động của enzymes',
            href: ROUTES.ECO_ENZYME_ORIGIN,
            imageUrl: '/images/about/eco-origin-hero.webp',
          },
          {
            title: 'Quy trình lên men',
            href: ROUTES.ECO_ENZYME_PROCESS,
            imageUrl: '/images/home/rebirth-story.webp',
          },
          {
            title: 'Chứng nhận và Giải thưởng',
            href: ROUTES.ABOUT_CERTIFICATIONS,
            imageUrl: '/images/about/cert-award-banner.webp',
          },
          {
            title: 'Cam kết phát triển bền vững',
            href: ROUTES.ABOUT_RESPONSIBILITY,
            imageUrl: '/images/about/story-journey-1.webp',
          },
        ]}
      />
    </div>
  );
}
