begin;
set local lock_timeout = '5s';

-- Add display label to admin_roles so custom roles support Vietnamese names.
alter table public.admin_roles
  add column if not exists label text not null default ''
  check (char_length(label) <= 80);

update public.admin_roles set label = case name
  when 'admin' then 'Quản trị viên'
  when 'editor' then 'Biên tập viên'
  when 'support' then 'Chăm sóc khách hàng'
  when 'analyst' then 'Phân tích'
  else name
end
where label = '';

-- List all roles with their granted permissions and assigned member count.
create or replace function public.admin_roles_list()
returns table(name text, label text, permissions text[], member_count integer)
language sql stable security definer set search_path = ''
as $$
  select
    r.name,
    coalesce(nullif(btrim(r.label), ''), r.name) as label,
    coalesce(
      (
        select array_agg(rp.permission order by rp.permission)
        from public.admin_role_permissions rp
        where rp.role_name = r.name
      ),
      '{}'::text[]
    ) as permissions,
    (
      select count(*)::integer
      from public.admin_user_roles ur
      where ur.role_name = r.name
    ) as member_count
  from public.admin_roles r
  where (select public.has_permission('accounts.manage'))
  order by case r.name
    when 'admin' then 1
    when 'editor' then 2
    when 'support' then 3
    when 'analyst' then 4
    else 5
  end, r.name;
$$;

-- Create or update a role and its permissions atomically.
create or replace function public.save_admin_role(
  target_name text,
  display_label text,
  granted_permissions text[]
) returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  clean_name text := lower(btrim(coalesce(target_name, '')));
  clean_label text := btrim(coalesce(display_label, ''));
  allowed constant text[] := array[
    'orders.read',
    'orders.update',
    'analytics.read',
    'products.manage',
    'content.manage',
    'accounts.manage'
  ];
  final_perms text[];
begin
  if not public.has_permission('accounts.manage') then
    raise insufficient_privilege;
  end if;
  if clean_name !~ '^[a-z0-9][a-z0-9_-]{1,39}$' then
    return false;
  end if;
  if char_length(clean_label) < 1 or char_length(clean_label) > 80 then
    return false;
  end if;

  -- Reject any unknown permission key.
  if exists (
    select 1
    from unnest(coalesce(granted_permissions, '{}'::text[])) p
    where not (p = any(allowed))
  ) then
    return false;
  end if;

  select coalesce(array_agg(distinct p order by p), '{}'::text[])
  into final_perms
  from unnest(coalesce(granted_permissions, '{}'::text[])) p;

  -- Protect super-admin from ever losing account management access.
  if clean_name = 'admin' and not ('accounts.manage' = any(final_perms)) then
    final_perms := array_append(final_perms, 'accounts.manage');
  end if;

  -- Orders update implies orders read so the support screen remains functional.
  if 'orders.update' = any(final_perms) and not ('orders.read' = any(final_perms)) then
    final_perms := array_append(final_perms, 'orders.read');
  end if;

  lock table public.admin_roles in share row exclusive mode;

  insert into public.admin_roles(name, label)
  values (clean_name, clean_label)
  on conflict (name) do update set label = excluded.label;

  delete from public.admin_role_permissions where role_name = clean_name;

  if cardinality(final_perms) > 0 then
    insert into public.admin_role_permissions(role_name, permission)
    select clean_name, p from unnest(final_perms) p
    on conflict do nothing;
  end if;

  return true;
end;
$$;

-- Delete an unused non-admin role.
create or replace function public.delete_admin_role(target_name text)
returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  clean_name text := lower(btrim(coalesce(target_name, '')));
begin
  if not public.has_permission('accounts.manage') then
    raise insufficient_privilege;
  end if;
  if clean_name = '' or clean_name = 'admin' then
    return false;
  end if;
  lock table public.admin_roles, public.admin_user_roles in share row exclusive mode;
  if exists (select 1 from public.admin_user_roles where role_name = clean_name) then
    return false;
  end if;
  delete from public.admin_role_permissions where role_name = clean_name;
  delete from public.admin_roles where name = clean_name;
  return found;
end;
$$;

-- Allow set_admin_access to assign any existing role from public.admin_roles.
create or replace function public.set_admin_access(
  target_email text,
  display_name text,
  new_role text,
  disabled boolean,
  expected_id uuid default null
) returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  target_id uuid;
  clean_role text := lower(btrim(coalesce(new_role, '')));
begin
  lock table public.admin_user_roles in share row exclusive mode;
  if not public.has_permission('accounts.manage') then
    raise insufficient_privilege;
  end if;
  if not exists (select 1 from public.admin_roles where name = clean_role) then
    return false;
  end if;
  select u.id into target_id
  from auth.users u
  where lower(u.email) = lower(btrim(target_email))
    and u.email_confirmed_at is not null
    and u.deleted_at is null;
  if target_id is null
     or target_id = auth.uid()
     or (expected_id is not null and expected_id <> target_id) then
    return false;
  end if;
  if (expected_id is null) = (exists(select 1 from public.admin_user_roles where user_id = target_id)) then
    return false;
  end if;
  if (select count(*) from public.admin_user_roles where user_id = target_id) > 1 then
    return false;
  end if;
  insert into public.admin_profiles(user_id, full_name, locked)
  values (target_id, btrim(display_name), disabled)
  on conflict (user_id) do update
    set full_name = excluded.full_name, locked = excluded.locked;
  delete from public.admin_user_roles where user_id = target_id;
  insert into public.admin_user_roles(user_id, role_name)
  values (target_id, clean_role);
  return true;
end;
$$;

revoke all on function
  public.admin_roles_list(),
  public.save_admin_role(text, text, text[]),
  public.delete_admin_role(text),
  public.set_admin_access(text, text, text, boolean, uuid)
from public, anon, authenticated;

grant execute on function
  public.admin_roles_list(),
  public.save_admin_role(text, text, text[]),
  public.delete_admin_role(text),
  public.set_admin_access(text, text, text, boolean, uuid)
to authenticated;

notify pgrst, 'reload schema';
commit;
