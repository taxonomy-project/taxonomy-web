'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { removeItem, saveCategory } from './actions';

export function RemoveButton({
  entity,
  id,
}: {
  entity: 'category' | 'product';
  id: string;
}) {
  const [message, setMessage] = useState('');
  const [pending, start] = useTransition();
  const label = entity === 'category' ? 'danh mục' : 'sản phẩm';
  return (
    <div>
      <Button
        type="button"
        variant="outline"
        disabled={pending}
        className="text-[var(--color-error)]"
        onClick={() => {
          if (
            window.confirm(
              'Xóa ' + label + ' này? Thao tác này không thể hoàn tác.',
            )
          )
            start(async () => setMessage(await removeItem(entity, id)));
        }}
      >
        Xóa {label}
      </Button>
      {message && (
        <p role="alert" className="mt-2 text-sm">
          {message}
        </p>
      )}
    </div>
  );
}

export function CategoryForm({
  category,
}: {
  category?: { name: string; slug: string; id: string };
}) {
  const [message, setMessage] = useState('');
  const [pending, start] = useTransition();
  return (
    <form
      className="grid items-end gap-3 border-b py-4 text-sm sm:grid-cols-2 xl:grid-cols-[1fr_1fr_auto_auto]"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        start(async () => {
          const result = await saveCategory(data);
          setMessage(result);
          if (!category && result === 'Đã lưu danh mục.') form.reset();
        });
      }}
    >
      {category && <input type="hidden" name="id" value={category.id} />}
      <label>
        Tên danh mục
        <Input
          required
          maxLength={180}
          name="name"
          defaultValue={category?.name}
        />
      </label>
      <label>
        Đường dẫn
        <Input
          required
          maxLength={180}
          name="slug"
          placeholder="ve-sinh-nha-cua"
          defaultValue={category?.slug}
        />
      </label>
      <Button disabled={pending}>{category ? 'Lưu' : 'Thêm danh mục'}</Button>
      {category && <RemoveButton entity="category" id={category.id} />}
      {message && (
        <p className="col-span-full" role="status">
          {message}
        </p>
      )}
    </form>
  );
}
