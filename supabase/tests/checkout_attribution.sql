-- Run against a disposable database with migrations 100–1100 applied.
begin;
do $$
declare
  customer uuid := gen_random_uuid();
  session_key uuid := gen_random_uuid();
  visitor_key uuid := gen_random_uuid();
  opened uuid := gen_random_uuid();
  request_id uuid := gen_random_uuid();
  product uuid := gen_random_uuid();
  variant uuid := gen_random_uuid();
  shipping jsonb := '{"fullName":"Test checkout","phone":"0000000000","address":"Test address"}';
  cart jsonb;
  receipt jsonb;
  retry jsonb;
begin
  insert into auth.users(id) values (customer);
  insert into public.products(id, name, slug, published, is_sample)
    values (product, 'Test checkout', product::text, true, true);
  insert into public.product_variants(id, product_id, name, price)
    values (variant, product, 'Test', 10000);
  cart := jsonb_build_array(jsonb_build_object('product_id', product,
    'variant_id', variant, 'quantity', 1, 'unit_price', 10000));
  perform public.record_checkout_open('test', gen_random_uuid(), visitor_key,
    session_key, 'survey', opened, array[product]);

  receipt := public.checkout_with_attempt('test', customer, gen_random_uuid(),
    shipping, cart, 10000, opened, visitor_key, gen_random_uuid());
  if receipt->>'outcome' is distinct from 'saved' or receipt ? 'attributedSource' then
    raise exception 'Wrong session should save without attribution';
  end if;
  receipt := public.checkout_with_attempt('test', customer, request_id,
    shipping, cart, 10000, opened, visitor_key, session_key);
  retry := public.checkout_with_attempt('test', customer, request_id,
    shipping, cart, 10000, opened, visitor_key, session_key);
  if receipt->>'attributedSource' is distinct from 'survey' or retry ? 'attributedSource'
    or retry->>'id' is distinct from receipt->>'id' then
    raise exception 'Wrong source or repeated attribution';
  end if;
  if (select count(*) from public.orders o
    join public.form_attempts a on a.id = o.form_attempt_id and a.data_scope = o.data_scope
    join public.analytics_events e on e.form_attempt_id = a.id and e.data_scope = a.data_scope
    where o.id = (receipt->>'id')::uuid and a.id = opened and a.submitted_at is not null
      and e.name = 'order_form_submitted' and e.source = 'survey') <> 1 then
    raise exception 'Missing attribution or duplicate event';
  end if;
end;
$$;
rollback;
