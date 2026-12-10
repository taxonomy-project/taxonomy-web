begin;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880, array['image/jpeg','image/png','image/webp']);

create policy product_image_admin_select on storage.objects for select to authenticated
  using (bucket_id = 'product-images' and (select public.has_permission('products.manage')));
create policy product_image_admin_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'product-images' and (select public.has_permission('products.manage')));
create policy product_image_admin_update on storage.objects for update to authenticated
  using (bucket_id = 'product-images' and (select public.has_permission('products.manage')))
  with check (bucket_id = 'product-images' and (select public.has_permission('products.manage')));
create policy product_image_admin_delete on storage.objects for delete to authenticated
  using (bucket_id = 'product-images' and (select public.has_permission('products.manage')));

commit;
