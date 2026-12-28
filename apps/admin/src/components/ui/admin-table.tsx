import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type AdminTableProps = {
  label?: string;
  headers: ReactNode[];
  children: ReactNode;
  className?: string;
  tableClassName?: string;
};

export function AdminTable({
  label,
  headers,
  children,
  className,
  tableClassName,
}: AdminTableProps) {
  return (
    <div
      className={cn('admin-table-wrap', className)}
      role={label ? 'region' : undefined}
      aria-label={label}
      tabIndex={label ? 0 : undefined}
    >
      <table className={cn('admin-table', tableClassName)}>
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={typeof header === 'string' ? header : index} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function AdminSelect({ className, ...props }: ComponentProps<'select'>) {
  return (
    <select
      className={cn(
        'h-11 rounded-lg border border-input bg-white px-4 py-2 text-sm text-foreground',
        className,
      )}
      {...props}
    />
  );
}
