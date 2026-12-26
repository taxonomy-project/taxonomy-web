import Link from 'next/link';
import { PromoCouponBanner } from '@taxonomy/ui';
import type { PromoBanner } from '@/data/types';

export function OfferBanners({ offers }: { offers: PromoBanner[] }) {
  return (
    <div
      className={
        offers.length > 1 ? 'grid gap-6 lg:grid-cols-2' : 'mx-auto max-w-3xl'
      }
    >
      {offers.map((offer) => (
        <Link
          key={offer.id}
          className="block rounded-[var(--radius-xl)] transition hover:brightness-105"
          href={offer.ctaHref}
        >
          <PromoCouponBanner
            eyebrow={offer.title}
            highlight={offer.discountText}
            caption={offer.subtitle + ' · ' + offer.ctaLabel + ' →'}
            tone={offer.id === 'daily' ? 'yellow' : 'green'}
          />
        </Link>
      ))}
    </div>
  );
}
