'use client';
import { useState, useTransition } from 'react';
import Image from 'next/image';
import { Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Asset } from './model';
import { addImage } from './actions';

export function Gallery({
  assets,
  selected,
  select,
}: {
  assets: Asset[];
  selected?: string;
  select: (name: string) => void;
}) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState('');
  return (
    <section className="space-y-4">
      <form
        className="flex flex-wrap items-center gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const file = form.querySelector('input')?.files?.[0];
          if (!file || file.size > 819200) {
            setMessage('Chọn ảnh có kích thước tối đa 800 KB.');
            return;
          }
          const payload = new FormData(form);
          setMessage('');
          start(async () => {
            try {
              const result = await addImage(payload);
              if (result.name) {
                form.reset();
                select(result.name);
                setMessage('Đã tải ảnh lên.');
              } else setMessage(result.error ?? 'Tải ảnh thất bại.');
            } catch {
              setMessage('Không thể kết nối. Vui lòng thử lại.');
            }
          });
        }}
      >
        <Input
          type="file"
          aria-label="Chọn ảnh"
          name="image"
          accept="image/jpeg,image/webp,image/png"
          className="h-auto max-w-sm cursor-pointer py-2 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-primary file:px-4 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-primary/90"
          disabled={pending}
          required
        />
        <Button type="submit" disabled={pending}>
          <Upload size={16} />
          {pending ? 'Đang tải…' : 'Tải ảnh lên'}
        </Button>
      </form>
      <p role="status" className="text-sm">
        {message || 'JPEG, PNG hoặc WebP, tối đa 800 KB.'}
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {assets.map((asset) => (
          <button
            type="button"
            key={asset.name}
            aria-label={'Chọn ảnh ' + asset.name}
            aria-pressed={asset.name === selected}
            onClick={() => select(asset.name)}
            className="overflow-hidden rounded-md bg-background aria-pressed:ring-4 aria-pressed:ring-primary"
          >
            <Image
              unoptimized
              width={360}
              height={210}
              src={asset.url}
              alt=""
              className="aspect-video w-full object-cover"
            />
          </button>
        ))}
      </div>
      {selected && (
        <Button variant="outline" type="button" onClick={() => select('')}>
          Bỏ chọn ảnh
        </Button>
      )}
    </section>
  );
}
