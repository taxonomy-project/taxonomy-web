export function ProductsUnavailable() {
  return (
    <section>
      <h1 role="alert" className="text-2xl font-semibold">
        Chưa thể tải sản phẩm
      </h1>
      <form method="get">
        <button type="submit" className="mt-4 underline">
          Thử lại
        </button>
      </form>
    </section>
  );
}
