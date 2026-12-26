begin;
set local lock_timeout='5s';

-- Old registration rows keep their original fields and have null checkout fields.
alter table public.orders
  add column checkout_items jsonb,
  add column customer_id uuid references auth.users(id) on delete set null,
  add column subtotal bigint,
  add column discount_amount bigint,
  add column total bigint,
  add column voucher_code text,
  add constraint checkout_amounts check (checkout_items is null or (
    jsonb_typeof(checkout_items)='array' and jsonb_array_length(checkout_items) between 1 and 100
    and subtotal is not null and discount_amount is not null and total is not null
    and subtotal>0 and discount_amount between 0 and subtotal and total=subtotal-discount_amount
  ));

create function public.checkout_cart(
  requested_scope public.data_scope, buyer uuid, request_key uuid,
  shipping jsonb, lines jsonb, expected_total bigint, voucher text default null
) returns jsonb language plpgsql security definer set search_path=''
as $$
declare
  saved public.orders%rowtype;
  item record;
  snapshot jsonb := '[]';
  amount bigint := 0;
  eligible bigint := 0;
  units integer := 0;
  reduction bigint := 0;
  first_item jsonb;
begin
  if buyer is null or request_key is null or requested_scope is null
    or jsonb_typeof(lines) is distinct from 'array'
    or jsonb_array_length(lines) not between 1 and 100
    or (voucher is not null and voucher <> 'FUWA10') then
    return '{"outcome":"invalid"}';
  end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(requested_scope::text || ':' || request_key::text,0));
  select * into saved from public.orders where data_scope=requested_scope and idempotency_key=request_key;
  if found then
    if saved.customer_id is distinct from buyer or saved.total is distinct from expected_total
      or saved.voucher_code is distinct from voucher
      or saved.customer_name is distinct from shipping->>'fullName'
      or saved.phone is distinct from shipping->>'phone'
      or saved.address is distinct from shipping->>'address'
      or saved.email is distinct from shipping->>'email'
      or saved.note is distinct from nullif(shipping->>'note','')
      or (select jsonb_agg(e - 'product_name' - 'variant_name' order by n)
          from jsonb_array_elements(saved.checkout_items) with ordinality t(e,n)) is distinct from lines then
      return '{"outcome":"conflict"}';
    end if;
  else
    if (select count(distinct x->>'variant_id') from jsonb_array_elements(lines) x) <> jsonb_array_length(lines) then
      return '{"outcome":"invalid"}';
    end if;
    for item in
      select p.id as product_id, p.name as product_name, v.id as variant_id, v.name as variant_name,
        v.price as unit_price, l.quantity, c.slug
      from jsonb_array_elements(lines) with ordinality t(e,n)
      cross join lateral jsonb_to_record(e) l(product_id uuid,variant_id uuid,quantity int,unit_price int)
      join public.products p on p.id=l.product_id
      join public.product_variants v on v.product_id=p.id and v.id=l.variant_id
      left join public.categories c on c.id=p.category_id
      where p.published and (requested_scope='test' or not p.is_sample) and v.available
        and v.price>0 and v.price=l.unit_price and l.quantity between 1 and 99
      order by t.n for share of p,v
    loop
      snapshot := snapshot || jsonb_build_array(to_jsonb(item)-'slug');
      amount := amount + item.unit_price::bigint*item.quantity;
      if item.slug='ve-sinh-hang-ngay' then
        units := units+item.quantity;
        eligible := eligible+item.unit_price::bigint*item.quantity;
      end if;
    end loop;
    if jsonb_array_length(snapshot)<>jsonb_array_length(lines) then
      return '{"outcome":"unavailable"}';
    end if;
    if units>=3 then reduction:=round(eligible*0.15); end if;
    if voucher='FUWA10' then reduction:=reduction+round((amount-reduction)*0.10); end if;
    if expected_total is distinct from amount-reduction then return '{"outcome":"changed"}'; end if;
    first_item:=snapshot->0;
    insert into public.orders(data_scope,idempotency_key,customer_id,product_id,variant_id,product_name,variant_name,quantity,
      customer_name,phone,email,address,note,checkout_items,subtotal,discount_amount,total,voucher_code)
    values(requested_scope,request_key,buyer,(first_item->>'product_id')::uuid,(first_item->>'variant_id')::uuid,
      first_item->>'product_name',first_item->>'variant_name',(first_item->>'quantity')::integer,
      shipping->>'fullName',shipping->>'phone',shipping->>'email',shipping->>'address',nullif(shipping->>'note',''),
      snapshot,amount,reduction,amount-reduction,voucher) returning * into saved;
  end if;
  return jsonb_build_object('outcome','saved','id',saved.id,'createdAt',saved.created_at,'total',saved.total,
    'itemCount',(select sum((e->>'quantity')::integer) from jsonb_array_elements(saved.checkout_items) e));
end;
$$;
revoke all on function public.checkout_cart(public.data_scope,uuid,uuid,jsonb,jsonb,bigint,text) from public,anon,authenticated;
grant execute on function public.checkout_cart(public.data_scope,uuid,uuid,jsonb,jsonb,bigint,text) to service_role;
notify pgrst,'reload schema';
commit;
