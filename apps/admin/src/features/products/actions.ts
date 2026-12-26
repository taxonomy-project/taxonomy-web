'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { catalogSession } from './catalog';
import { categorySchema, productSchema, type ProductInput } from './schema';

function problem(code?: string) {
  if (code === 'PGRST202')
    return 'Cần cập nhật cấu trúc dữ liệu sản phẩm trước khi lưu.';
  if (code === '23505') return 'Đường dẫn hoặc tên tùy chọn đã tồn tại.';
  if (code === '23503')
    return 'Dữ liệu đang được sử dụng. Hãy ẩn sản phẩm hoặc ngừng bán tùy chọn thay vì xóa.';
  if (code === '42501') return 'Không có quyền ghi danh mục.';
  return 'Không thể lưu thay đổi. Vui lòng kiểm tra dữ liệu và thử lại.';
}

export async function saveProduct(input: ProductInput, image: File | null) {
  const { client } = await catalogSession();
  const parsed = productSchema.safeParse(input);
  if (!parsed.success)
    return 'Kiểm tra lại tên, đường dẫn, dung tích và giá từng tùy chọn.';
  const product = parsed.data;
  const bucket = client.storage.from('product-images');
  let uploaded: string | null = null;
  if (image) {
    if (
      !(image instanceof File) ||
      image.size > 800 * 1024 ||
      !['image/png', 'image/webp', 'image/jpeg'].includes(image.type)
    )
      return 'Chọn ảnh PNG, WebP hoặc JPEG tối đa 800 KB.';
    uploaded =
      'catalog/' + crypto.randomUUID() + '.' + image.type.split('/')[1];
    const { error } = await bucket.upload(uploaded, image, {
      contentType: image.type,
    });
    if (error) return 'Không tải được ảnh lên kho sản phẩm.';
    product.image_path = uploaded;
  }
  const { data, error } = await client.rpc('save_catalog_product', {
    payload: product,
  });
  if (error || !data) {
    if (
      uploaded &&
      (error?.code?.startsWith('23') ||
        error?.code === 'PGRST202' ||
        error?.code === '42501' ||
        error?.code === 'P0002')
    )
      await bucket.remove([uploaded]);
    return problem(error?.code);
  }
  revalidatePath('/products', 'layout');
  if (!product.id) redirect('/products/' + data);
  return 'Đã lưu sản phẩm.';
}

export async function saveCategory(form: FormData) {
  const { client } = await catalogSession();
  const parsed = categorySchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return 'Kiểm tra tên và đường dẫn danh mục.';
  const { id, ...fields } = parsed.data;
  const table = client.from('categories');
  const { error } = await (
    id ? table.update(fields).eq('id', id) : table.insert(fields)
  )
    .select('id')
    .single();
  if (error) return problem(error.code);
  revalidatePath('/products', 'layout');
  return 'Đã lưu danh mục.';
}

export async function removeItem(entity: 'product' | 'category', id: string) {
  const { client } = await catalogSession();
  if (
    !z.uuid().safeParse(id).success ||
    !['product', 'category'].includes(entity)
  )
    return 'Mã không hợp lệ.';
  const { error, data } =
    entity === 'product'
      ? await client.rpc('remove_catalog_product', { target: id })
      : await client
          .from('categories')
          .delete()
          .eq('id', id)
          .select('id')
          .single();
  if (error || !data) return problem(error?.code);
  revalidatePath('/products', 'layout');
  if (entity === 'product') redirect('/products');
  return 'Đã xóa danh mục.';
}
