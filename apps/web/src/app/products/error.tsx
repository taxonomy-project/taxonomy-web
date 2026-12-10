'use client';
export default function ProductsError({ reset }: { reset: () => void }) {
  return (
    <section>
      <h1 role="alert" className="text-2xl font-semibold">
        Chưa thể tải sản phẩm
      </h1>
      <button type="button" className="mt-4 underline" onClick={reset}>
        Thử lại
      </button>
    </section>
  );
}
