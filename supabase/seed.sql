begin;

insert into public.categories (id, slug, name)
values ('8b53621b-477c-4b34-96da-55917fe9ee82', 'mau-thu', 'Mẫu minh họa')
on conflict do nothing;

insert into public.products (id, category_id, slug, name, description, published, is_sample)
select p.id, c.id, p.slug, p.name, p.description, true, true
from (values
  ('b863031b-a5a5-478c-a8c4-8c5db2203bad'::uuid, 'ao-mau', 'Áo minh họa', 'Dữ liệu mẫu để thử luồng đăng ký.'),
  ('3a48152e-193d-41eb-8254-5a0b00976e07'::uuid, 'tui-mau', 'Túi minh họa', 'Dữ liệu mẫu để thử lựa chọn phiên bản.')
) as p(id, slug, name, description)
left join public.categories c on c.id = '8b53621b-477c-4b34-96da-55917fe9ee82'
on conflict do nothing;

insert into public.product_variants (product_id, name)
select p.id, requested.name
from (values
  ('b863031b-a5a5-478c-a8c4-8c5db2203bad'::uuid, 'S'),
  ('b863031b-a5a5-478c-a8c4-8c5db2203bad'::uuid, 'M'),
  ('b863031b-a5a5-478c-a8c4-8c5db2203bad'::uuid, 'L'),
  ('3a48152e-193d-41eb-8254-5a0b00976e07'::uuid, 'Tiêu chuẩn')
) as requested(product_id, name)
join public.products p on p.id = requested.product_id and p.is_sample
on conflict do nothing;

commit;
