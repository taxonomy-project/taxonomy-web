import { connection } from 'next/server';
import { HomeProductsLink, PageTracking } from '@/features/analytics/tracking';
import { analyticsEnabled } from '@/lib/supabase';

export default async function HomePage() {
  await connection();
  const trackingEnabled = analyticsEnabled();
  return (
    <section className="max-w-3xl rounded-3xl bg-emerald-100/60 px-6 py-12 sm:px-12 sm:py-20">
      {trackingEnabled && <PageTracking page="home" />}
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
        Khám phá sản phẩm
      </h1>
      <p className="mt-5 mb-7 max-w-xl leading-7">
        Chọn sản phẩm và gửi thông tin để đội ngũ liên hệ với bạn.
      </p>
      <HomeProductsLink trackingEnabled={trackingEnabled} />
    </section>
  );
}
