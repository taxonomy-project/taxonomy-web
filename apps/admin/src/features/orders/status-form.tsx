'use client';
import { useActionState } from 'react';
import { orderStatusLabels, type OrderStatus } from '@taxonomy/shared';
import { Button } from '@/components/ui/button';
import { updateStatus } from './actions';

export function StatusForm({
  id,
  status,
}: {
  id: string;
  status: OrderStatus;
}) {
  const [message, action, pending] = useActionState(updateStatus, '');
  return (
    <form action={action} className="admin-panel space-y-4">
      <input type="hidden" name="id" value={id} />
      <fieldset key={status} disabled={pending}>
        <legend className="mb-4 text-lg font-semibold">Trạng thái xử lý</legend>
        <div className="flex flex-wrap gap-5">
          {Object.entries(orderStatusLabels).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2"
            >
              <input
                className="size-4 accent-primary"
                type="radio"
                name="status"
                defaultChecked={status === value}
                value={value}
                required
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <Button type="submit" disabled={pending}>
        {pending ? 'Đang lưu…' : 'Lưu trạng thái'}
      </Button>
      {message && (
        <p role="status" className="text-sm">
          {message}
        </p>
      )}
    </form>
  );
}
