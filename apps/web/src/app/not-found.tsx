import Link from 'next/link';
export default function NotFound() {
  return (
    <>
      <h1 className="mb-4 text-3xl font-semibold">Không tìm thấy trang</h1>
      <Link className="underline" href="/products">
        Về danh mục sản phẩm
      </Link>
    </>
  );
}
