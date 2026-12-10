import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">Tổng quan</h1>
      <Button asChild>
        <Link href="/orders">Xem danh sách đăng ký</Link>
      </Button>
    </section>
  );
}
