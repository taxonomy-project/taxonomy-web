import { redirect } from 'next/navigation';
import { getCurrentWebUser } from '@/lib/supabase-auth';
import { ROUTES } from '@/lib/routes';
import { shoppingReturn, withReturn } from '@/features/account/navigation';
import { RegistrationStatus } from '@/features/account/registration-status';

export default async function Success({
  searchParams,
}: PageProps<'/tai-khoan/thanh-cong'>) {
  const { redirect: next } = await searchParams;
  const target = shoppingReturn(typeof next === 'string' ? next : null);
  if (!(await getCurrentWebUser()))
    redirect(withReturn(ROUTES.ACCOUNT, target));
  return <RegistrationStatus target={target} success />;
}
