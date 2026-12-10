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
    <form action={action} className="min-w-38 space-y-1.5">
      <input type="hidden" name="id" value={id} />
      <select
        name="status"
        aria-label={'Trạng thái đăng ký ' + id}
        defaultValue={status}
        disabled={pending}
        className="w-full rounded border border-input bg-white px-2 py-1"
      >
        {Object.entries(orderStatusLabels).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <Button size="sm" variant="outline" type="submit" disabled={pending}>
        {pending ? 'Đang lưu…' : 'Lưu'}
      </Button>
      {message && (
        <p role="status" className="text-xs">
          {message}
        </p>
      )}
    </form>
  );
}
