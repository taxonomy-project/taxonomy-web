'use server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { cmsAccess } from './repository';
import { contentSchema, routes, kinds } from './model';

const targetSchema = z.object({
  id: z.uuid(),
  updated_at: z.iso.datetime({ offset: true }),
  kind: kinds,
});
const noAccess = 'Bạn chưa có quyền quản lý nội dung.';
const invalid = 'Thông tin chưa hợp lệ. Kiểm tra lại các trường.';
const conflict = 'Dữ liệu đã thay đổi. Hãy tải lại trang trước khi tiếp tục.';

export async function saveContent(value: unknown, target?: unknown) {
  const parsed = contentSchema.safeParse(value);
  if (!parsed.success)
    return {
      error:
        parsed.error.issues[0]?.code === 'custom'
          ? parsed.error.issues[0].message
          : invalid,
    };
  const record = targetSchema.safeParse(target).data;
  const { kind, ...fields } = parsed.data;
  if (target !== undefined && record?.kind !== kind) return { error: invalid };
  const access = await cmsAccess();
  if (!access) return { error: noAccess };
  const { scope, entries } = access;
  const request = record
    ? entries()
        .update({ ...fields, updated_at: new Date().toISOString() })
        .eq('id', record.id)
        .eq('kind', kind)
        .eq('data_scope', scope)
        .eq('updated_at', record.updated_at)
    : entries().insert({ ...parsed.data, data_scope: scope });
  const { data, error } = await request.select('id').maybeSingle();
  if (error)
    return {
      error:
        error.code === '23505'
          ? 'Đường dẫn đã tồn tại.'
          : 'Không thể lưu nội dung.',
    };
  if (!data) return { error: conflict };
  revalidatePath(routes[kind]);
  return { ok: true };
}

export async function removeContent(target: unknown) {
  const record = targetSchema.safeParse(target).data;
  if (!record) return { error: invalid };
  const access = await cmsAccess();
  if (!access) return { error: noAccess };
  const { data, error } = await access
    .entries()
    .delete()
    .eq('id', record.id)
    .eq('kind', record.kind)
    .eq('data_scope', access.scope)
    .eq('updated_at', record.updated_at)
    .select('id')
    .maybeSingle();
  if (error) return { error: 'Không thể xóa nội dung.' };
  if (!data) return { error: conflict };
  revalidatePath(routes[record.kind]);
  return { ok: true };
}

export async function addImage(form: FormData) {
  const access = await cmsAccess();
  if (!access) return { error: noAccess };
  const file = form.get('image');
  if (!(file instanceof File) || file.size > 819200 || !file.size)
    return { error: 'Chọn một ảnh tối đa 800 KB.' };
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const starts = (...pattern: number[]) =>
    pattern.every((b, i) => bytes[i] === b);
  const ext =
    file.type === 'image/jpeg' && starts(255, 216, 255)
      ? 'jpg'
      : file.type === 'image/png' && starts(137, 80, 78, 71, 13, 10, 26, 10)
        ? 'png'
        : file.type === 'image/webp' &&
            starts(82, 73, 70, 70) &&
            String.fromCharCode(...bytes.slice(8)) === 'WEBP'
          ? 'webp'
          : null;
  if (!ext) return { error: 'Chỉ hỗ trợ ảnh JPEG, PNG và WebP.' };
  const name = crypto.randomUUID() + '.' + ext;
  const { error } = await access.bucket.upload(access.scope + '/' + name, file);
  if (error) return { error: 'Không thể tải ảnh lên.' };
  for (const path of new Set(Object.values(routes))) revalidatePath(path);
  return { name };
}
export async function moveEntry(id: string, step: number) {
  const access = await cmsAccess();
  if (!access) return noAccess;
  if (!z.uuid().safeParse(id).success || ![-1, 1].includes(step))
    return invalid;
  const { data, error } = await access.client.rpc('reorder_cms_menu', {
    requested_scope: access.scope,
    requested_id: id,
    step,
  });
  if (error || !data) return 'Không thể cập nhật thứ tự.';
  revalidatePath('/pages');
  return 'Đã cập nhật thứ tự.';
}
