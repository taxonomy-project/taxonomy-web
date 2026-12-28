import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb, fuwaButtonClasses, SectionHeading } from '@taxonomy/ui';
import { cmsMetadata } from '@/lib/cms';
import { listProducts } from '@/data/repositories/commerce';
import { HOME_CATEGORY_ROWS } from '@/data/home';
import { HomeCategoryShowcase } from '@/features/home/home-interactive';
import { DiscoverMoreAboutSection } from '@/features/about/discover-more-section';
import { PageTracking, TrackedLink } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';
import { ROUTES } from '@/lib/routes';

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata('/ve-fuwa3e/trach-nhiem', {
    title: 'Cam kết phát triển bền vững & Trách nhiệm cộng đồng',
    description:
      'Hành trình xanh từ vỏ dứa xứ Thanh — 3 trụ cột ESG, SDG 3/8/12 và những dấu ấn tác động tích cực của FUWA3E.',
  });
}

const ESG_PILLARS = [
  {
    key: 'Environmental',
    title: 'Environmental',
    description:
      'Thu gom vỏ dứa phụ phẩm nông nghiệp, lên men Eco-Enzyme tự nhiên giúp giảm hóa chất tẩy rửa và bảo vệ nguồn nước.',
    imageUrl: '/images/about/mission-hero.webp',
  },
  {
    key: 'Social',
    title: 'Social',
    description:
      'Tạo việc làm bền vững tại địa phương, lan tỏa giáo dục môi trường và đồng hành chia sẻ cùng cộng đồng khó khăn.',
    imageUrl: '/images/about/story-journey-3.webp',
  },
  {
    key: 'Governance',
    title: 'Governance',
    description:
      'Minh bạch thành phần, kiểm soát chất lượng chuẩn ISO 9001:2015 và HACCP Codex 2020 xuyên suốt chuỗi giá trị.',
    imageUrl: '/images/about/story-journey-2.webp',
  },
];

const DAILY_VALUES = [
  {
    step: '01',
    title: 'Nâng cao giá trị phụ phẩm nông nghiệp',
    description:
      'Từ nguồn vỏ dứa sau quá trình chế biến tại Thanh Hóa, FUWA ứng dụng công nghệ lên men Eco-Enzyme để tạo ra chế phẩm sinh học phục vụ sản xuất các sản phẩm làm sạch. Việc tiếp tục khai thác giá trị của nguồn nguyên liệu này góp phần hạn chế lãng phí tài nguyên và thúc đẩy mô hình kinh tế tuần hoàn tại địa phương.',
    linkLabel: 'Khám phá khả năng phân hủy sinh học →',
    linkHref: ROUTES.ECO_ENZYME_BIODEGRADATION,
  },
  {
    step: '02',
    title: 'Gieo mầm ý thức xanh',
    description:
      'Thông qua các chương trình workshop, hoạt động đổi rác lấy quà và những buổi trải nghiệm tại trường học, FUWA đồng hành cùng học sinh, sinh viên tìm hiểu về phụ phẩm nông nghiệp, phân loại rác và những phương pháp sử dụng tài nguyên hiệu quả trong đời sống.',
  },
  {
    step: '03',
    title: 'Đồng hành và sẻ chia cùng cộng đồng',
    description:
      'Từ những sản phẩm làm sạch được gửi đến đồng bào chịu ảnh hưởng bởi thiên tai đến các chương trình trao tặng sản phẩm và nhu yếu phẩm cho người khuyết tật, bệnh nhân bại não và những gia đình có hoàn cảnh khó khăn, FUWA mong muốn góp phần đáp ứng những nhu cầu thiết thực của cộng đồng.',
  },
];

const IMPACT_STATS = [
  {
    prefix: 'XỬ LÝ HƠN',
    value: '1.000+',
    suffix: 'Tấn vỏ dứa trong 5 năm',
  },
  {
    prefix: 'TÁI CHẾ',
    value: '13,5',
    suffix: 'Tấn rác tính đến hiện tại',
  },
  {
    prefix: 'THU HÚT',
    value: '10.000+',
    suffix: 'Người tham gia chương trình cộng đồng',
  },
  {
    prefix: 'ĐỒNG HÀNH',
    value: '30+',
    suffix: 'Trường học trong giáo dục môi trường',
  },
];

const GLOBAL_AWARDS = [
  {
    name: 'CLIMATELAUNCHPAD',
    imageUrl: '/images/awards/climate-launchpad.webp',
  },
  {
    name: 'SOCIAL BUSINESS CREATION',
    imageUrl: '/images/awards/sbc.webp',
  },
  {
    name: 'HUMAN ACT PRIZE',
    imageUrl: '/images/awards/human-act-prize.webp',
  },
];

export default async function AboutResponsibilityPage() {
  const products = await listProducts();
  const productIdsBySlug: Record<string, string> = {};
  for (const p of products) {
    productIdsBySlug[p.slug] = p.id;
  }

  return (
    <div className="w-full bg-[var(--color-bg-surface)]">
      {analyticsEnabled() && <PageTracking page="content" />}
      {/* 1. Top Breadcrumb + Centered Header matching eco-2.webp */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-6 px-[var(--container-pad)] py-8">
        <Breadcrumb
          items={[
            { label: 'Trang chủ', href: ROUTES.HOME },
            { label: 'Về Fuwa3e', href: ROUTES.ABOUT_STORY },
            { label: 'Cam kết phát triển bền vững' },
          ]}
        />
        <header className="mx-auto max-w-3xl space-y-2 text-center">
          <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-green)] uppercase sm:text-sm">
            CAM KẾT PHÁT TRIỂN BỀN VỮNG
          </p>
          <h1 className="text-3xl leading-tight font-extrabold text-[var(--color-brand-yellow)] sm:text-5xl">
            Hành trình xanh từ vỏ dứa xứ Thanh
          </h1>
          <p className="pt-1 text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
            Hành trình của FUWA3E bắt đầu từ mong muốn tìm kiếm những giá trị
            mới cho phụ phẩm nông nghiệp Việt Nam. Từ chiếc vỏ dứa sau mùa thu
            hoạch đến sản phẩm làm sạch sinh học trong mỗi gia đình, chúng tôi
            từng bước gắn kết hoạt động sản xuất, kinh doanh với trách nhiệm
            dành cho con người, cộng đồng và môi trường.
          </p>
        </header>
      </section>

      {/* 2. Full-Width Pineapple Peel Photo */}
      <section className="w-full overflow-hidden bg-[var(--color-bg-subtle)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/about/story-journey-1.webp"
          alt="Vỏ dứa tươi nguyên liệu lên men Eco-Enzyme FUWA3E"
          className="h-[260px] w-full object-cover sm:h-[360px]"
        />
      </section>

      {/* 3. Ba trụ cột cho hành trình bền vững (ESG) */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-10 px-[var(--container-pad)] py-14 lg:py-18">
        <SectionHeading
          title="Ba trụ cột cho hành trình bền vững"
          subtitle="FUWA Biotech hướng đến xây dựng một hệ sinh thái kinh doanh có trách nhiệm, nơi sự phát triển của doanh nghiệp gắn liền với lợi ích của con người, xã hội và môi trường."
        />

        <div className="space-y-6">
          {ESG_PILLARS.map((pillar) => (
            <article
              key={pillar.key}
              className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]"
            >
              <div className="grid items-center md:grid-cols-[1.2fr_1fr]">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pillar.imageUrl}
                    alt={pillar.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-2 p-6 sm:p-8">
                  <h3 className="text-xl font-extrabold text-[var(--color-brand-green)] sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-body)] sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Solid Green SDG 3 / SDG 8 / SDG 12 Bar */}
      <section className="bg-[var(--color-brand-green)] py-8 text-white">
        <div className="mx-auto grid max-w-[var(--container-max)] gap-6 px-[var(--container-pad)] text-center sm:grid-cols-3">
          <div>
            <p className="text-xl font-extrabold sm:text-2xl">SDG 3</p>
            <p className="mt-1 text-xs text-white/90 sm:text-sm">
              Sức khỏe và cuộc sống tốt
            </p>
          </div>
          <div>
            <p className="text-xl font-extrabold sm:text-2xl">SDG 8</p>
            <p className="mt-1 text-xs text-white/90 sm:text-sm">
              Công việc tốt và tăng trưởng kinh tế
            </p>
          </div>
          <div>
            <p className="text-xl font-extrabold sm:text-2xl">SDG 12</p>
            <p className="mt-1 text-xs text-white/90 sm:text-sm">
              Tiêu dùng và sản xuất có trách nhiệm
            </p>
          </div>
        </div>
      </section>

      {/* 5. Từ cam kết đến hành động (01..03 + Photo) */}
      <section className="mx-auto grid max-w-[var(--container-max)] items-center gap-10 px-[var(--container-pad)] py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-brown)] uppercase">
              TỪ CAM KẾT ĐẾN HÀNH ĐỘNG
            </p>
            <h2 className="text-3xl leading-tight font-extrabold text-[var(--color-brand-green)] sm:text-4xl">
              Những giá trị được vun đắp mỗi ngày
            </h2>
          </div>

          <div className="divide-y divide-[var(--color-border-subtle)]">
            {DAILY_VALUES.map((item) => (
              <div key={item.step} className="space-y-2 py-4 first:pt-0">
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
                {item.linkHref && item.linkLabel && (
                  <TrackedLink
                    ctaId="explore"
                    href={item.linkHref}
                    className="inline-block text-xs font-extrabold text-[var(--color-brand-green)] underline underline-offset-4"
                  >
                    {item.linkLabel}
                  </TrackedLink>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about/history-2.webp"
            alt="Hoạt động cộng đồng và nông trại xanh của FUWA3E"
            className="aspect-[4/4] w-full object-cover"
          />
        </div>
      </section>

      {/* 6. Yellow Band: Dấu ấn trên hành trình xanh (4 Big Stats) */}
      <section className="bg-[var(--color-brand-yellow)] py-14">
        <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)] text-center">
          <div className="space-y-1">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-brown)] uppercase">
              NHỮNG TÁC ĐỘNG TÍCH CỰC
            </p>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Dấu ấn trên hành trình xanh
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col items-center justify-center gap-2 rounded-[var(--radius-xl)] bg-[var(--color-brand-yellow-soft)] px-5 py-8 shadow-xs"
              >
                <span className="text-xs font-extrabold tracking-wider text-[var(--color-brand-brown)] uppercase">
                  {stat.prefix}
                </span>
                <span className="text-4xl leading-none font-black text-[var(--color-brand-green)] tabular-nums sm:text-5xl">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold text-[var(--color-text-body)]">
                  {stat.suffix}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Local Towards Global — 3 International Awards */}
      <section className="bg-[var(--color-brand-yellow-soft)]/70 py-14">
        <div className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)] text-center">
          <div className="space-y-2">
            <p className="text-xs font-extrabold tracking-widest text-[var(--color-brand-brown)] uppercase">
              LOCAL TOWARDS GLOBAL
            </p>
            <h2 className="text-2xl font-extrabold text-[var(--color-brand-green)] sm:text-3xl">
              Mang bản sắc Việt vươn ra thế giới
            </h2>
            <p className="text-xs text-[var(--color-text-body)] sm:text-sm">
              Những nỗ lực tạo tác động xã hội của FUWA đã được ghi nhận tại các
              tổ chức và chương trình trong nước lẫn quốc tế.
            </p>
          </div>

          <div className="grid items-center gap-8 sm:grid-cols-3">
            {GLOBAL_AWARDS.map((award) => (
              <div
                key={award.name}
                className="flex flex-col items-center gap-3"
              >
                <div className="flex h-20 items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={award.imageUrl}
                    alt={award.name}
                    className="max-h-full w-auto object-contain"
                  />
                </div>
                <span className="text-xs font-bold text-[var(--color-brand-green)] uppercase">
                  {award.name}
                </span>
              </div>
            ))}
          </div>

          <div>
            <Link
              href={ROUTES.ABOUT_AWARDS}
              className="inline-block text-xs font-extrabold tracking-wide text-[var(--color-brand-brown)] underline underline-offset-4 hover:text-[var(--color-brand-green)]"
            >
              XEM THÊM CHỨNG NHẬN VÀ GIẢI THƯỞNG CỦA CHÚNG TÔI →
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Từ hành trình xanh đến ngôi nhà của bạn (3 Category Bottle Rows with UUID links) */}
      <section className="mx-auto max-w-[var(--container-max)] space-y-8 px-[var(--container-pad)] py-14 lg:py-18">
        <SectionHeading
          title="Từ hành trình xanh đến ngôi nhà của bạn"
          subtitle="Khám phá các sản phẩm dành cho gian bếp, không gian sống và những hoạt động chăm sóc hàng ngày của bạn."
        />
        <HomeCategoryShowcase
          categories={HOME_CATEGORY_ROWS}
          productIdsBySlug={productIdsBySlug}
        />
        <div className="text-center">
          <Link
            href={ROUTES.PRODUCTS_ALL}
            className={fuwaButtonClasses({
              variant: 'outline-green',
              size: 'md',
            })}
          >
            Tất cả sản phẩm
          </Link>
        </div>
      </section>

      {/* 9. Tìm hiểu thêm về chúng tôi? */}
      <DiscoverMoreAboutSection
        featured={{
          title: 'Ở đây có chuyện về chúng mình',
          ctaLabel: 'XEM TẤT CẢ BÀI VIẾT →',
          href: ROUTES.BLOG,
          imageUrl: '/images/products/nuoc-rua-chen.webp',
        }}
        tiles={[
          {
            title: 'Chúng tôi là ai?',
            href: ROUTES.ABOUT_STORY,
            imageUrl: '/images/about/story-banner.webp',
          },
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
        ]}
      />
    </div>
  );
}
