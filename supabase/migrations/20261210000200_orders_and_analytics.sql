begin;

create type public.data_scope as enum ('test', 'live');
create type public.order_status as enum ('pending', 'contacted', 'completed');
create type public.traffic_source as enum ('direct', 'social', 'survey', 'referral', 'other');
create type public.event_name as enum (
  'page_viewed', 'product_viewed', 'cta_clicked', 'order_form_opened',
  'order_form_started', 'order_form_submitted'
);

create table public.form_attempts (
  data_scope public.data_scope not null,
  id uuid not null,
  visitor_id uuid not null,
  session_id uuid not null,
  product_id uuid not null references public.products on delete restrict,
  opened_at timestamptz not null default now(),
  started_at timestamptz check (started_at >= opened_at),
  submitted_at timestamptz check (submitted_at >= opened_at and (started_at is null or submitted_at >= started_at)),
  primary key (data_scope, id)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  data_scope public.data_scope not null,
  idempotency_key uuid not null,
  product_id uuid not null references public.products on delete restrict,
  variant_id uuid not null,
  product_name text not null,
  variant_name text not null,
  quantity integer not null check (quantity between 1 and 99),
  customer_name text not null check (char_length(btrim(customer_name)) between 1 and 120),
  phone text not null check (phone ~ '^[0-9]{10}$'),
  email text check (char_length(email) <= 254),
  address text not null check (char_length(btrim(address)) between 1 and 300),
  note text check (char_length(note) <= 500),
  status public.order_status not null default 'pending',
  form_attempt_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (data_scope, idempotency_key),
  unique (data_scope, form_attempt_id),
  foreign key (product_id, variant_id) references public.product_variants (product_id, id) on delete restrict,
  foreign key (data_scope, form_attempt_id) references public.form_attempts (data_scope, id) on delete restrict
);

create table public.analytics_events (
  data_scope public.data_scope not null,
  id uuid not null,
  name public.event_name not null,
  visitor_id uuid not null,
  session_id uuid not null,
  source public.traffic_source not null,
  product_id uuid references public.products on delete restrict,
  form_attempt_id uuid,
  page text check (page in ('home', 'products', 'product')),
  cta_id text check (cta_id = 'home-products'),
  occurred_at timestamptz not null default now(),
  check (
    case name
      when 'page_viewed' then page is not null and product_id is null and form_attempt_id is null and cta_id is null
      when 'cta_clicked' then cta_id is not null and product_id is null and form_attempt_id is null and page is null
      when 'product_viewed' then product_id is not null and form_attempt_id is null and page is null and cta_id is null
      when 'order_form_submitted' then product_id is not null and page is null and cta_id is null
      else product_id is not null and form_attempt_id is not null and page is null and cta_id is null
    end
  ),
  primary key (data_scope, id),
  foreign key (data_scope, form_attempt_id) references public.form_attempts (data_scope, id) on delete restrict
);

create index orders_scope_time on public.orders (data_scope, created_at desc, id);
create index events_scope_time on public.analytics_events (data_scope, occurred_at);
create index attempts_scope_time on public.form_attempts (data_scope, opened_at);
create unique index one_event_per_attempt_phase on public.analytics_events (data_scope, form_attempt_id, name)
  where form_attempt_id is not null;

alter table public.orders enable row level security;
alter table public.form_attempts enable row level security;
alter table public.analytics_events enable row level security;
revoke all on public.orders, public.form_attempts, public.analytics_events from public, anon, authenticated;
grant select on public.orders to authenticated;

create policy assigned_admin_reads_orders on public.orders for select to authenticated
  using ((select public.has_permission('orders.read')));

create function public.update_order_status(
  requested_id uuid, requested_scope public.data_scope, requested_status public.order_status
) returns boolean language plpgsql security definer set search_path = ''
as $$
begin
  if not public.has_permission('orders.update') or not public.has_permission('orders.read') then
    return false;
  end if;
  update public.orders set status = requested_status, updated_at = now()
    where id = requested_id and data_scope = requested_scope;
  return found;
end;
$$;
revoke all on function public.update_order_status(uuid, public.data_scope, public.order_status)
  from public, anon, authenticated;
grant execute on function public.update_order_status(uuid, public.data_scope, public.order_status) to authenticated;

create function public.record_event(
  scope public.data_scope, event_id uuid, event_name public.event_name, visitor uuid,
  session_id uuid, source public.traffic_source, product uuid default null,
  attempt uuid default null, page_name text default null, cta text default null
) returns boolean language plpgsql security definer set search_path = ''
as $$
begin
  if event_name = 'order_form_submitted' then return false; end if;
  if product is not null and not exists (
    select 1 from public.products p where p.id = product and p.published and (scope = 'test' or not p.is_sample)
  ) then return false; end if;

  if event_name = 'order_form_opened' then
    insert into public.form_attempts (data_scope, id, visitor_id, session_id, product_id)
      values (scope, attempt, visitor, record_event.session_id, product) on conflict do nothing;
  elsif event_name = 'order_form_started' then
    update public.form_attempts a set started_at = greatest(now(), opened_at)
      where a.data_scope = scope and a.id = attempt and a.visitor_id = visitor
        and a.session_id = record_event.session_id and a.product_id = product
        and a.started_at is null and a.submitted_at is null;
    if not found then return false; end if;
  end if;
  if attempt is not null and not exists (
    select 1 from public.form_attempts a where a.data_scope = scope and a.id = attempt
      and a.visitor_id = visitor and a.session_id = record_event.session_id and a.product_id = product
  ) then return false; end if;

  insert into public.analytics_events (data_scope, id, name, visitor_id, session_id, source,
    product_id, form_attempt_id, page, cta_id)
    values (scope, event_id, event_name, visitor, record_event.session_id,
      record_event.source, product, attempt, page_name, cta) on conflict do nothing;
  return found;
end;
$$;
revoke all on function public.record_event(public.data_scope, uuid, public.event_name, uuid, uuid,
  public.traffic_source, uuid, uuid, text, text) from public, anon, authenticated;
grant execute on function public.record_event(public.data_scope, uuid, public.event_name, uuid, uuid,
  public.traffic_source, uuid, uuid, text, text) to service_role;

create function public.register_order(
  scope public.data_scope, request_key uuid, product uuid, variant uuid, units integer,
  full_name text, phone_number text, email_address text, delivery_address text, customer_note text,
  attempt uuid default null, visitor uuid default null, session_id uuid default null,
  source public.traffic_source default null
) returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  existing public.orders%rowtype;
  saved_id uuid;
  product_title text;
  variant_title text;
  linked_attempt uuid;
begin
  -- Serialize retries before checking availability and preserve the original result after catalog edits.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(scope::text || ':' || request_key::text, 0));
  select * into existing from public.orders o where o.data_scope = scope and o.idempotency_key = request_key;
  if found then
    if row(existing.product_id, existing.variant_id, existing.quantity, existing.customer_name,
           existing.phone, existing.email, existing.address, existing.note)
       is distinct from row(product, variant, units, full_name, phone_number,
         nullif(email_address, ''), delivery_address, nullif(customer_note, ''))
    then return jsonb_build_object('outcome', 'conflict'); end if;
    return jsonb_build_object('outcome', 'duplicate', 'id', existing.id);
  end if;

  select p.name, v.name into product_title, variant_title
    from public.products p join public.product_variants v on v.product_id = p.id
    where p.id = product and v.id = variant and p.published and v.available
      and (scope = 'test' or not p.is_sample)
    for share of p, v;
  if not found then return jsonb_build_object('outcome', 'unavailable'); end if;

  if attempt is not null and visitor is not null and session_id is not null and source is not null then
    update public.form_attempts a set submitted_at = greatest(now(), a.opened_at, a.started_at)
      where a.data_scope = scope and a.id = attempt and a.product_id = product
        and a.visitor_id = visitor and a.session_id = register_order.session_id and a.submitted_at is null
      returning a.id into linked_attempt;
  end if;

  insert into public.orders (data_scope, idempotency_key, product_id, variant_id, product_name,
    variant_name, quantity, customer_name, phone, email, address, note, form_attempt_id)
    values (scope, request_key, product, variant, product_title, variant_title, units,
      full_name, phone_number, nullif(email_address, ''), delivery_address, nullif(customer_note, ''), linked_attempt)
    returning id into saved_id;

  if visitor is not null and session_id is not null and source is not null then
    insert into public.analytics_events (data_scope, id, name, visitor_id, session_id,
      source, product_id, form_attempt_id)
      values (scope, gen_random_uuid(), 'order_form_submitted', visitor, register_order.session_id,
        register_order.source, product, linked_attempt);
  end if;
  return jsonb_build_object('outcome', 'created', 'id', saved_id);
end;
$$;
revoke all on function public.register_order(public.data_scope, uuid, uuid, uuid, integer, text,
  text, text, text, text, uuid, uuid, uuid, public.traffic_source) from public, anon, authenticated;
grant execute on function public.register_order(public.data_scope, uuid, uuid, uuid, integer, text,
  text, text, text, text, uuid, uuid, uuid, public.traffic_source) to service_role;

commit;
