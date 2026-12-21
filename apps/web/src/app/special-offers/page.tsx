import { connection } from 'next/server';
import {
  CountdownTimer,
  PromoCouponBanner,
  SectionHeading,
} from '@taxonomy/ui';
import Link from 'next/link';
import { banners, campaignDeadline, combos } from '@/data/promotions';
import { ComboPicker, OfferSlider } from './offers';

export const metadata = { title: 'Ưu đãi nổi bật' };
export default async function OffersRoute() {
  await connection();
  const now = new Date();
  const remaining = Math.ceil((campaignDeadline(now) - now.getTime()) / 1000);
  return (
    <>
      <OfferSlider />
      <div className="mx-auto max-w-[var(--container-max)] space-y-16 px-[var(--container-pad)] py-12 lg:py-20">
        <section id="combo" className="scroll-mt-24">
          <SectionHeading
            title="Ưu đãi nổi bật"
            subtitle="Thời gian còn lại trong tuần"
          />
          <div className="my-8 flex justify-center">
            <CountdownTimer initialSeconds={remaining} />
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {combos.map((deal) => (
              <ComboPicker key={deal.id} deal={deal} />
            ))}
          </div>
        </section>
        <section>
          <SectionHeading title="Chương trình khuyến mãi" className="mb-8" />
          <div className="grid gap-6">
            {banners.map((banner, index) => (
              <Link
                className="block rounded-[var(--radius-xl)] transition hover:brightness-105"
                key={banner.id}
                href={banner.ctaHref}
              >
                <PromoCouponBanner
                  eyebrow={banner.title}
                  highlight={banner.discountText}
                  caption={banner.subtitle + ' · ' + banner.ctaLabel + ' →'}
                  tone={index === 1 ? 'yellow' : 'green'}
                />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
