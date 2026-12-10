begin;

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories on delete restrict,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  description text not null default '',
  published boolean not null default false,
  is_sample boolean not null default false,
  image_path text check (image_path ~ '^[a-zA-Z0-9_-]+/[a-zA-Z0-9_-]+\.(webp|png|jpg|jpeg)$')
);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products on delete restrict,
  name text not null,
  available boolean not null default true,
  unique (product_id, name),
  unique (product_id, id)
);

create table public.admin_roles (
  name text primary key
);

create table public.admin_role_permissions (
  role_name text not null references public.admin_roles on delete cascade,
  permission text not null,
  primary key (role_name, permission)
);

create table public.admin_user_roles (
  user_id uuid not null references auth.users on delete cascade,
  role_name text not null references public.admin_roles on delete cascade,
  primary key (user_id, role_name)
);

insert into public.admin_roles values ('admin');
insert into public.admin_role_permissions values
  ('admin', 'orders.read'), ('admin', 'orders.update'), ('admin', 'products.manage');

alter table public.products enable row level security;
alter table public.categories enable row level security;
alter table public.product_variants enable row level security;
alter table public.admin_roles enable row level security;
alter table public.admin_role_permissions enable row level security;
alter table public.admin_user_roles enable row level security;

revoke all on public.products, public.categories, public.product_variants,
  public.admin_roles, public.admin_role_permissions, public.admin_user_roles from public, anon, authenticated;

grant select on public.products, public.categories, public.product_variants to anon, authenticated, service_role;

create policy published_products on public.products for select to anon, authenticated using (published);
create policy public_variants on public.product_variants for select to anon, authenticated
  using (available and exists (select 1 from public.products p where p.id = product_id and p.published));
create policy public_categories on public.categories for select to anon, authenticated
  using (exists (select 1 from public.products p where p.category_id = categories.id and p.published));

create function public.has_permission(requested_permission text)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.admin_user_roles ur
    join public.admin_role_permissions rp using (role_name)
    where ur.user_id = (select auth.uid()) and rp.permission = requested_permission
  );
$$;

revoke all on function public.has_permission(text) from public, anon, authenticated;
grant execute on function public.has_permission(text) to authenticated;

commit;
