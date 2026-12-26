begin;

-- Keep checkout_cart available for deployments that do not send analytics.
create function public.checkout_with_attempt(
  requested_scope public.data_scope, buyer uuid, request_key uuid,
  shipping jsonb, lines jsonb, expected_total bigint,
  attempt uuid, visitor uuid, visit_session uuid, voucher text default null
) returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  receipt jsonb;
  opened public.analytics_events%rowtype;
  order_id uuid;
  cart_products uuid[];
  previous boolean;
begin
  -- Serialize with checkout_cart, including retries from older deployments.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(
    requested_scope::text || ':' || request_key::text, 0));
  select exists(select 1 from public.orders
    where data_scope = requested_scope and idempotency_key = request_key)
    into previous;
  receipt := public.checkout_cart(requested_scope, buyer, request_key,
    shipping, lines, expected_total, voucher);
  if previous or receipt->>'outcome' is distinct from 'saved' then
    return receipt;
  end if;

  order_id := (receipt->>'id')::uuid;
  select array_agg(distinct (e->>'product_id')::uuid) into cart_products
    from jsonb_array_elements(lines) e;

  -- Use the stored source, never a source claimed during submission.
  select ev.* into opened
    from public.form_attempts a
    join public.analytics_events ev on ev.data_scope = a.data_scope
      and ev.form_attempt_id = a.id and ev.name = 'order_form_opened'
      and ev.session_id = a.session_id and ev.visitor_id = a.visitor_id
      and ev.product_id = a.product_id
    where a.data_scope = requested_scope and a.id = attempt
      and a.visitor_id = visitor and a.session_id = visit_session
      and a.submitted_at is null
      and a.checkout_products @> cart_products and a.checkout_products <@ cart_products
    for update of a;
  if not found then return receipt; end if;

  update public.form_attempts set submitted_at = greatest(now(), opened_at, started_at)
    where data_scope = requested_scope and id = attempt;
  update public.orders set form_attempt_id = attempt
    where data_scope = requested_scope and id = order_id;
  insert into public.analytics_events
    (id, data_scope, name, visitor_id, session_id, source, product_id, form_attempt_id)
    values (gen_random_uuid(), requested_scope, 'order_form_submitted', visitor, visit_session,
      opened.source, opened.product_id, attempt);
  return receipt || jsonb_build_object('attributedSource', opened.source,
    'attributedProduct', opened.product_id);
end;
$$;
revoke all on function public.checkout_with_attempt(public.data_scope,uuid,uuid,jsonb,jsonb,bigint,uuid,uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.checkout_with_attempt(public.data_scope,uuid,uuid,jsonb,jsonb,bigint,uuid,uuid,uuid,text) to service_role;
notify pgrst,'reload schema';
commit;
