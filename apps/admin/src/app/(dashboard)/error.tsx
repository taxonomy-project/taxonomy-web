'use client';

export default function DashboardError({ reset }: { reset: () => void }) {
  return (
    <main className="p-6">
      <h1 role="alert" className="text-xl font-semibold">
        Chưa thể tải dữ liệu quản trị
      </h1>
      <button className="mt-3 underline" type="button" onClick={reset}>
        Thử lại
      </button>
    </main>
  );
}
