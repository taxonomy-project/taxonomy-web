'use client';
import { useActionState } from 'react';
import { Check, ClipboardList } from 'lucide-react';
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
    <form action={action} className="admin-panel space-y-5">
      <input type="hidden" name="id" value={id} />
      <fieldset key={status} disabled={pending}>
        <legend className="mb-4 text-lg font-bold">Trạng thái xử lý</legend>
        <div className="flex flex-wrap gap-3">
          {Object.entries(orderStatusLabels).map(([value, label]) => (
            <label key={value} className="cursor-pointer">
              <input
                className="peer sr-only"
                type="radio"
                name="status"
                defaultChecked={status === value}
                value={value}
                required
              />
              <span className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-white px-5 text-sm font-bold text-foreground transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">
                <ClipboardList
                  size={16}
                  aria-hidden
                  className="peer-checked:hidden"
                />
                <Check size={16} aria-hidden className="hidden" />
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Button type="submit" disabled={pending}>
        <Check size={16} aria-hidden />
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
