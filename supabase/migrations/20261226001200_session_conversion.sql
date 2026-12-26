begin;

set local lock_timeout = '5s';
-- Reuse an open journey without rewriting the original event or its source.
create or replace function public.record_checkout_open(
  scope public.data_scope, event_id uuid, visitor uuid, session_id uuid,
  source public.traffic_source, attempt uuid, products uuid[]
) returns boolean language plpgsql security definer set search_path = ''
as $$
begin
  if products is null or cardinality(products) not between 1 and 100
    or array_ndims(products) <> 1 or array_lower(products, 1) <> 1
    or cardinality(products) <> (
      select count(*) from public.products p where p.id = any(products)
        and p.published and (scope = 'test' or not p.is_sample)
    ) then return false; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(
    'journey:' || scope::text || ':' || attempt::text,0));
  if exists(select from public.form_attempts a where a.data_scope=scope and a.id=attempt) then
    update public.form_attempts a set checkout_products=products
      where a.data_scope=scope and a.id=attempt and a.visitor_id=visitor
        and a.session_id=record_checkout_open.session_id and a.submitted_at is null
        and a.checkout_products is not null and a.checkout_products is distinct from products;
    -- False suppresses a duplicate open in downstream event consumers.
    return false;
  end if;
  if not public.record_event(scope, event_id, 'order_form_opened', visitor,
      session_id, source, products[1], attempt) then return false; end if;
  update public.form_attempts set checkout_products = products
    where data_scope = scope and id = attempt;
  return found;
end;
$$;
revoke all on function public.record_checkout_open(public.data_scope,uuid,uuid,uuid,public.traffic_source,uuid,uuid[]) from public, anon, authenticated;
grant execute on function public.record_checkout_open(public.data_scope,uuid,uuid,uuid,public.traffic_source,uuid,uuid[]) to service_role;

-- Only aggregate counts leave the database. Dates are inclusive in Vietnam.
create or replace function public.admin_analytics(
  requested_scope public.data_scope, first_day date, last_day date
) returns jsonb language plpgsql stable security definer set search_path = ''
as $$
declare
  start_at timestamptz;
  end_at timestamptz;
begin
  if not public.has_permission('analytics.read') then
    raise insufficient_privilege using message = 'Analytics access denied';
  end if;
  if requested_scope is null or first_day is null or last_day is null
      or not isfinite(first_day) or not isfinite(last_day)
      or last_day < first_day or last_day - first_day > 365 then
    raise invalid_parameter_value using message = 'Invalid reporting range';
  end if;
  start_at := first_day::timestamp at time zone 'Asia/Ho_Chi_Minh';
  end_at := (last_day + 1)::timestamp at time zone 'Asia/Ho_Chi_Minh';

  return (
    with events as (
      select id, visitor_id, session_id, source, name, page, cta_id, product_id, form_attempt_id,
        occurred_at, (occurred_at at time zone 'Asia/Ho_Chi_Minh')::date as day
      from public.analytics_events
      where data_scope = requested_scope and occurred_at >= start_at and occurred_at < end_at
    ), sessions as (
      select distinct on (session_id) session_id, source from events
      order by session_id, occurred_at, id
    ), daily as (
      select day, count(distinct visitor_id) as users,
        count(*) filter (where name = 'product_viewed') as views,
        count(*) filter (where name = 'cta_clicked' and cta_id = 'home-products') as clicks,
        count(*) filter (where name = 'page_viewed' and page = 'home') as home
      from events group by day
    ), attempts as (
      select (opened_at at time zone 'Asia/Ho_Chi_Minh')::date as day, count(*) as opens
      from public.form_attempts
      where data_scope = requested_scope and opened_at >= start_at and opened_at < end_at
      group by 1
    ), submissions as (
      select (created_at at time zone 'Asia/Ho_Chi_Minh')::date as day, count(*) as orders
      from public.orders
      where data_scope = requested_scope and created_at >= start_at and created_at < end_at
      group by 1
    ), linked as (
      select distinct o.id, e.session_id, e.form_attempt_id
      from events e join public.orders o on o.data_scope=requested_scope
        and o.form_attempt_id=e.form_attempt_id
      where e.name='order_form_submitted' and o.created_at>=start_at and o.created_at<end_at
    ), journey_products as (
      select a.id, item.product_id
      from public.form_attempts a
      cross join lateral unnest(coalesce(a.checkout_products,array[a.product_id])) item(product_id)
      where a.data_scope=requested_scope and a.opened_at>=start_at and a.opened_at<end_at
    ), order_products as (
      -- Legacy registrations have a single product. A checkout can contain
      -- multiple variants of the same product, counted once per order.
      select o.id as order_id, coalesce(i.product_id, o.product_id) as product_id,
        i.product_name
      from public.orders o
      left join lateral jsonb_to_recordset(o.checkout_items)
        as i(product_id uuid, product_name text) on true
      where o.data_scope = requested_scope and o.created_at >= start_at and o.created_at < end_at
    ), product_stats as (
      select product_id, sum(views) as views, sum(opens) as opens, sum(orders) as orders
      from (
        select product_id, count(*) as views, 0 as opens, 0 as orders
        from events where name = 'product_viewed' group by product_id
        union all
        select product_id, 0, count(*), 0 from journey_products group by product_id
        union all
        select product_id, 0, 0, count(distinct order_id) from order_products
        group by product_id
      ) p group by product_id
    ), purchases as (
      select distinct op.product_id,l.session_id,l.form_attempt_id
      from order_products op join linked l on l.id=op.order_id
    ), product_views as (
      select e.product_id,count(distinct e.session_id) as viewers,
        count(distinct p.session_id) as buyers
      from events e left join purchases p using(product_id,session_id)
      where e.name='product_viewed' group by e.product_id
    ), completions as (
      select j.product_id,count(distinct j.id) as completed
      from journey_products j join purchases p on p.form_attempt_id=j.id and p.product_id=j.product_id
      group by j.product_id
    ), sources as (
      select s.source,count(distinct e.visitor_id) as users,
        count(*) filter(where e.name='product_viewed') as views,
        count(distinct l.id) as orders,count(distinct l.session_id) as converted
      from events e join sessions s using(session_id)
      left join linked l on e.name='order_form_submitted' and l.form_attempt_id=e.form_attempt_id
      group by s.source
    ), series as (
      select day, coalesce(users,0) as users, coalesce(views,0) as views,
        coalesce(clicks,0) as clicks, coalesce(home,0) as home,
        coalesce(opens,0) as opens, coalesce(orders,0) as orders
      from (select first_day + n as day from generate_series(0, last_day - first_day) n) dates
      left join daily using (day)
      left join attempts using (day)
      left join submissions using (day)
    )
    select jsonb_build_object(
      'converted', (select count(distinct session_id) from linked),
      'completed', (select count(distinct j.id) from journey_products j join linked l on l.form_attempt_id=j.id),
      'totalUsers', (select count(distinct visitor_id) from events),
      'trafficSources', (select jsonb_build_object(
        'direct', count(*) filter (where source = 'direct'),
        'social', count(*) filter (where source = 'social'),
        'survey', count(*) filter (where source = 'survey'),
        'referral', count(*) filter (where source = 'referral'),
        'other', count(*) filter (where source = 'other')
      ) from sessions),
      'sources', coalesce((select jsonb_agg(sources) from sources), '[]'::jsonb),
      'products', coalesce((select jsonb_agg(jsonb_build_object(
        'id', a.product_id, 'name', coalesce(p.name, (
          select max(op.product_name) from order_products op where op.product_id = a.product_id
        )), 'views', a.views, 'opens', a.opens, 'orders', a.orders,
        'viewers', coalesce(v.viewers,0), 'buyers', coalesce(v.buyers,0), 'completed', coalesce(c.completed,0)
      ) order by a.orders desc, a.views desc, a.product_id)
        from product_stats a left join public.products p on a.product_id = p.id
        left join product_views v on v.product_id=a.product_id
        left join completions c on c.product_id=a.product_id
        where a.product_id is not null), '[]'::jsonb),
      'daily', (select jsonb_agg(series order by day) from series)
    )
  );
end;
$$;

revoke all on function public.admin_analytics(public.data_scope, date, date) from public, anon, authenticated;
grant execute on function public.admin_analytics(public.data_scope, date, date) to authenticated;

notify pgrst, 'reload schema';
commit;
