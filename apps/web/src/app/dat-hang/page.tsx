import { analyticsEnabled } from '@/lib/supabase';
import { redirect } from 'next/navigation';
import { AuthGuard } from '@/features/auth/auth-context';
import { CheckoutPage } from '@/features/checkout/checkout-page';
import { getCurrentWebUser } from '@/lib/supabase-auth';
import { ROUTES, buildLoginRedirectUrl } from '@/lib/routes';

export const metadata = { title: 'Đặt hàng', robots: { index: false } };
export default async function CheckoutRoute() {
  const user = await getCurrentWebUser();
  if (!user) redirect(buildLoginRedirectUrl(ROUTES.CHECKOUT));
  return (
    <AuthGuard redirectTo={ROUTES.CHECKOUT}>
      <CheckoutPage trackingEnabled={analyticsEnabled()} user={user} />
    </AuthGuard>
  );
}
