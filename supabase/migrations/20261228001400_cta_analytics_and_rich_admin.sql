begin;
set local lock_timeout = '5s';

-- Expand analytics_events check constraints to support all 5 CTA groups
-- (while staying 100% backward-compatible with legacy 'home-products')
-- and full page impression tracking across cart, checkout, and content pages.
alter table public.analytics_events
  drop constraint if exists analytics_events_page_check,
  drop constraint if exists analytics_events_cta_id_check;

alter table public.analytics_events
  add constraint analytics_events_page_check
    check (page in ('home', 'products', 'product', 'cart', 'checkout', 'content')),
  add constraint analytics_events_cta_id_check
    check (cta_id in (
      'home-products',
      'buy-now',
      'learn-more',
      'add-to-cart',
      'quantity-change',
      'explore',
      'place-order'
    ));

-- Grant authenticated catalog managers insert/update on 001300 storefront metadata columns.
grant insert (
  gallery_paths, function_codes, sold_label, rating, review_count,
  highlights, is_best_seller, faqs
), update (
  gallery_paths, function_codes, sold_label, rating, review_count,
  highlights, is_best_seller, faqs
) on public.products to authenticated;

grant insert (original_price, volume, scent),
      update (original_price, volume, scent)
  on public.product_variants to authenticated;

-- Upgrade save_catalog_product to persist 001300 rich fields when supplied,
-- while preserving existing rich values if an older payload omits those keys.
create or replace function public.save_catalog_product(payload jsonb)
returns uuid language plpgsql security invoker set search_path = ''
as $$
declare
  p public.products;
  v public.product_variants;
  v_item jsonb;
begin
  if not public.has_permission('products.manage') then
    raise insufficient_privilege;
  end if;
  select * into p from jsonb_populate_record(null::public.products, payload);
  if p.id is null then
    insert into public.products(
      name, slug, category_id, description, ingredients,
      instructions, published, is_sample, image_path,
      gallery_paths, function_codes, sold_label, highlights,
      is_best_seller, faqs
    )
    values (
      p.name, p.slug, p.category_id, p.description, p.ingredients,
      p.instructions, p.published, p.is_sample, p.image_path,
      coalesce(p.gallery_paths, '{}'),
      coalesce(p.function_codes, '{}'),
      coalesce(p.sold_label, ''),
      coalesce(p.highlights, '{}'),
      coalesce(p.is_best_seller, false),
      coalesce(p.faqs, '[]'::jsonb)
    )
    returning id into p.id;
  else
    update public.products set
      name = p.name,
      slug = p.slug,
      category_id = p.category_id,
      description = p.description,
      ingredients = p.ingredients,
      instructions = p.instructions,
      published = p.published,
      is_sample = p.is_sample,
      image_path = p.image_path,
      gallery_paths = case when payload ? 'gallery_paths' then coalesce(p.gallery_paths, '{}') else gallery_paths end,
      function_codes = case when payload ? 'function_codes' then coalesce(p.function_codes, '{}') else function_codes end,
      sold_label = case when payload ? 'sold_label' then coalesce(p.sold_label, '') else sold_label end,
      highlights = case when payload ? 'highlights' then coalesce(p.highlights, '{}') else highlights end,
      is_best_seller = case when payload ? 'is_best_seller' then coalesce(p.is_best_seller, false) else is_best_seller end,
      faqs = case when payload ? 'faqs' then coalesce(p.faqs, '[]'::jsonb) else faqs end
    where id = p.id;
    if not found then raise no_data_found; end if;
  end if;

  delete from public.product_variants where product_id = p.id
    and id in (select value::uuid from jsonb_array_elements_text(payload->'removed'));

  for v_item in select value from jsonb_array_elements(coalesce(payload->'variants', '[]'::jsonb))
  loop
    select * into v from jsonb_populate_record(null::public.product_variants, v_item);
    if v.id is null then
      insert into public.product_variants(
        product_id, name, price, available, original_price, volume, scent
      )
      values (
        p.id, v.name, v.price, v.available,
        v.original_price, coalesce(v.volume, ''), coalesce(v.scent, '')
      );
    else
      update public.product_variants set
        name = v.name,
        price = v.price,
        available = v.available,
        original_price = case when v_item ? 'original_price' then v.original_price else original_price end,
        volume = case when v_item ? 'volume' then coalesce(v.volume, '') else volume end,
        scent = case when v_item ? 'scent' then coalesce(v.scent, '') else scent end
      where id = v.id and product_id = p.id;
      if not found then raise no_data_found; end if;
    end if;
  end loop;
  return p.id;
end;
$$;

revoke all on function public.save_catalog_product(jsonb) from public, anon;
grant execute on function public.save_catalog_product(jsonb) to authenticated;

-- Upgrade admin_analytics to return per-CTA breakdown (with impressions/CTR),
-- form start/drop-off funnel counts, and average completion duration.
-- Fully backward-compatible with all existing fields.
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
    ), page_counts as (
      select
        count(*) filter (where name = 'page_viewed' and page = 'home') as home_views,
        count(*) filter (where name = 'page_viewed' and page = 'products') as products_views,
        count(*) filter (where name = 'product_viewed') as product_views,
        count(*) filter (where name = 'page_viewed' and page = 'cart') as cart_views,
        count(*) filter (where name = 'page_viewed' and page = 'checkout') as checkout_views,
        count(*) filter (where name = 'page_viewed' and page = 'content') as content_views
      from events
    ), daily as (
      select day, count(distinct visitor_id) as users,
        count(*) filter (where name = 'product_viewed') as views,
        count(*) filter (where name = 'cta_clicked') as clicks,
        count(*) filter (where name = 'page_viewed' and page = 'home') as home
      from events group by day
    ), attempts_in_period as (
      select id, opened_at, started_at, submitted_at, product_id, checkout_products
      from public.form_attempts
      where data_scope = requested_scope and opened_at >= start_at and opened_at < end_at
    ), attempts as (
      select (opened_at at time zone 'Asia/Ho_Chi_Minh')::date as day, count(*) as opens
      from attempts_in_period
      group by 1
    ), submissions as (
      select (created_at at time zone 'Asia/Ho_Chi_Minh')::date as day, count(*) as orders
      from public.orders
      where data_scope = requested_scope and created_at >= start_at and created_at < end_at
      group by 1
    ), linked as (
      select distinct o.id, e.session_id, e.form_attempt_id
      from events e join public.orders o on o.data_scope = requested_scope
        and o.form_attempt_id = e.form_attempt_id
      where e.name = 'order_form_submitted' and o.created_at >= start_at and o.created_at < end_at
    ), journey_products as (
      select a.id, item.product_id
      from attempts_in_period a
      cross join lateral unnest(coalesce(a.checkout_products, array[a.product_id])) item(product_id)
    ), order_products as (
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
      select distinct op.product_id, l.session_id, l.form_attempt_id
      from order_products op join linked l on l.id = op.order_id
    ), product_views as (
      select e.product_id, count(distinct e.session_id) as viewers,
        count(distinct p.session_id) as buyers
      from events e left join purchases p using(product_id, session_id)
      where e.name = 'product_viewed' group by e.product_id
    ), completions as (
      select j.product_id, count(distinct j.id) as completed
      from journey_products j join purchases p on p.form_attempt_id = j.id and p.product_id = j.product_id
      group by j.product_id
    ), cta_clicks as (
      select
        case when cta_id = 'home-products' then 'buy-now' else cta_id end as id,
        count(*) as clicks
      from events
      where name = 'cta_clicked' and cta_id is not null
      group by 1
    ), cta_catalog as (
      select v.id, v.impressions, coalesce(c.clicks, 0) as clicks
      from page_counts pc
      cross join lateral (
        values
          ('buy-now', pc.home_views + pc.products_views + pc.product_views),
          ('learn-more', pc.home_views + pc.content_views),
          ('add-to-cart', pc.product_views),
          ('quantity-change', pc.product_views + pc.cart_views),
          ('explore', pc.home_views + pc.products_views + pc.content_views + pc.cart_views),
          ('place-order', greatest(pc.checkout_views, (select count(*) from attempts_in_period)) + pc.cart_views)
      ) as v(id, impressions)
      left join cta_clicks c on c.id = v.id
    ), sources as (
      select s.source, count(distinct e.visitor_id) as users,
        count(*) filter(where e.name = 'product_viewed') as views,
        count(distinct l.id) as orders, count(distinct l.session_id) as converted
      from events e join sessions s using(session_id)
      left join linked l on e.name = 'order_form_submitted' and l.form_attempt_id = e.form_attempt_id
      group by s.source
    ), series as (
      select day, coalesce(users, 0) as users, coalesce(views, 0) as views,
        coalesce(clicks, 0) as clicks, coalesce(home, 0) as home,
        coalesce(opens, 0) as opens, coalesce(orders, 0) as orders
      from (select first_day + n as day from generate_series(0, last_day - first_day) n) dates
      left join daily using (day)
      left join attempts using (day)
      left join submissions using (day)
    )
    select jsonb_build_object(
      'converted', (select count(distinct session_id) from linked),
      'completed', (select count(distinct j.id) from journey_products j join linked l on l.form_attempt_id = j.id),
      'started', (select count(*) from attempts_in_period where started_at is not null),
      'avgFillSeconds', (
        select round(avg(extract(epoch from (submitted_at - opened_at))))::integer
        from attempts_in_period
        where submitted_at is not null and submitted_at >= opened_at
      ),
      'totalUsers', (select count(distinct visitor_id) from events),
      'trafficSources', (select jsonb_build_object(
        'direct', count(*) filter (where source = 'direct'),
        'social', count(*) filter (where source = 'social'),
        'survey', count(*) filter (where source = 'survey'),
        'referral', count(*) filter (where source = 'referral'),
        'other', count(*) filter (where source = 'other')
      ) from sessions),
      'ctas', (select jsonb_agg(jsonb_build_object(
        'id', id,
        'clicks', clicks,
        'impressions', impressions
      )) from cta_catalog),
      'sources', coalesce((select jsonb_agg(sources) from sources), '[]'::jsonb),
      'products', coalesce((select jsonb_agg(jsonb_build_object(
        'id', a.product_id, 'name', coalesce(p.name, (
          select max(op.product_name) from order_products op where op.product_id = a.product_id
        )), 'views', a.views, 'opens', a.opens, 'orders', a.orders,
        'viewers', coalesce(v.viewers, 0), 'buyers', coalesce(v.buyers, 0), 'completed', coalesce(c.completed, 0)
      ) order by a.orders desc, a.views desc, a.product_id)
        from product_stats a left join public.products p on a.product_id = p.id
        left join product_views v on v.product_id = a.product_id
        left join completions c on c.product_id = a.product_id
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
