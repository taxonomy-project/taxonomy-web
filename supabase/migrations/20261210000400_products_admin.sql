begin;

alter table public.products
  add column ingredients text not null default '',
  add column instructions text not null default '';
alter table public.product_variants
  add column price integer check (price >= 0);

-- Keep the existing public read policies. Only managers can access drafts
-- or write via their authenticated session. IDs and variant parents are fixed.
grant insert (name, slug), update (name, slug)
  on public.categories to authenticated;
grant insert (name, slug, category_id, description, ingredients, instructions, published, is_sample, image_path),
      update (name, slug, category_id, description, ingredients, instructions, published, is_sample, image_path)
  on public.products to authenticated;
grant insert (product_id, name, price, available), update (name, price, available)
  on public.product_variants to authenticated;
grant delete on public.categories, public.products, public.product_variants to authenticated;

create policy managers_edit_categories on public.categories for all to authenticated
  using ((select public.has_permission('products.manage')))
  with check ((select public.has_permission('products.manage')));

create policy managers_edit_products on public.products for all to authenticated
  using ((select public.has_permission('products.manage')))
  with check ((select public.has_permission('products.manage')));

create policy managers_edit_variants on public.product_variants for all to authenticated
  using ((select public.has_permission('products.manage')))
  with check ((select public.has_permission('products.manage')));

-- Product and its options change together. A referenced option prevents the
-- entire write. Delete only explicit IDs so a concurrent addition survives.
create function public.save_catalog_product(payload jsonb)
returns uuid language plpgsql security invoker set search_path = ''
as $$
declare
  p public.products;
  v public.product_variants;
begin
  if not public.has_permission('products.manage') then
    raise insufficient_privilege;
  end if;
  select * into p from jsonb_populate_record(null::public.products, payload);
  if p.id is null then
    insert into public.products(name, slug, category_id, description, ingredients,
      instructions, published, is_sample, image_path)
    values (p.name, p.slug, p.category_id, p.description, p.ingredients,
      p.instructions, p.published, p.is_sample, p.image_path)
    returning id into p.id;
  else
    update public.products set name=p.name, slug=p.slug, category_id=p.category_id,
      description=p.description, ingredients=p.ingredients, instructions=p.instructions,
      published=p.published, is_sample=p.is_sample, image_path=p.image_path
    where id=p.id;
    if not found then raise no_data_found; end if;
  end if;
  delete from public.product_variants where product_id=p.id
    and id in (select value::uuid from jsonb_array_elements_text(payload->'removed'));
  for v in select * from jsonb_populate_recordset(null::public.product_variants, payload->'variants')
  loop
    if v.id is null then
      insert into public.product_variants(product_id, name, price, available)
      values (p.id, v.name, v.price, v.available);
    else
      update public.product_variants set name=v.name, price=v.price, available=v.available
      where id=v.id and product_id=p.id;
      if not found then raise no_data_found; end if;
    end if;
  end loop;
  return p.id;
end;
$$;

create function public.remove_catalog_product(target uuid)
returns boolean language plpgsql security invoker set search_path = ''
as $$
begin
  if not public.has_permission('products.manage') then
    raise insufficient_privilege;
  end if;
  delete from public.product_variants where product_id=target;
  delete from public.products where id=target;
  return found;
end;
$$;

revoke all on function public.save_catalog_product(jsonb), public.remove_catalog_product(uuid) from public, anon;
grant execute on function public.save_catalog_product(jsonb), public.remove_catalog_product(uuid) to authenticated;
commit;
