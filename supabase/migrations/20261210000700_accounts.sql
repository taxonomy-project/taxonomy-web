begin;

-- Do not silently expand or override roles that already exist on this project.
do $$
begin
 if exists (select 1 from public.admin_roles where name in ('editor','support','analyst')) then
   raise exception 'Existing admin role conflicts with new portal roles. Review role assignments before applying migration 700.';
 end if;
end;
$$;

insert into public.admin_roles(name) values ('editor'), ('support'), ('analyst') on conflict do nothing;
insert into public.admin_role_permissions(role_name,permission) values
 ('admin','accounts.manage'), ('editor','products.manage'),
 ('editor','content.manage'), ('support','orders.read'), ('support','orders.update'),
 ('analyst','analytics.read') on conflict do nothing;

create table public.admin_profiles (
 user_id uuid primary key references auth.users on delete cascade,
 full_name text not null check (char_length(btrim(full_name)) between 1 and 120),
 locked boolean not null default false
);
alter table public.admin_profiles enable row level security;
revoke all on public.admin_profiles from public, anon, authenticated;

create or replace function public.has_permission(requested_permission text)
returns boolean language sql stable security definer set search_path = ''
as $$
 select exists (
   select 1 from public.admin_user_roles ur
   join public.admin_role_permissions rp using (role_name)
   left join public.admin_profiles p on p.user_id=ur.user_id
   where ur.user_id=(select auth.uid()) and rp.permission=requested_permission
     and not coalesce(p.locked,false)
 );
$$;

create function public.admin_directory()
returns table(id uuid, email text, full_name text, locked boolean, roles text[])
language sql stable security definer set search_path = ''
as $$
 select u.id,u.email::text,coalesce(p.full_name,u.raw_user_meta_data->>'full_name',''),
   coalesce(p.locked,false),array_agg(r.role_name order by r.role_name)
 from auth.users u join public.admin_user_roles r on r.user_id=u.id
 left join public.admin_profiles p on p.user_id=u.id
 where (select public.has_permission('accounts.manage'))
 group by u.id,u.email,p.full_name,p.locked order by u.email;
$$;

create function public.set_admin_access(target_email text, display_name text, new_role text, disabled boolean, expected_id uuid default null)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare target_id uuid;
begin
 -- Serialize changes to prevent concurrent administrators disabling each other.
 lock table public.admin_user_roles in share row exclusive mode;
 if not public.has_permission('accounts.manage') then raise insufficient_privilege; end if;
 if new_role is null or new_role not in ('admin','support','editor','analyst') then return false; end if;
 select u.id into target_id from auth.users u where lower(u.email)=lower(btrim(target_email))
 and u.email_confirmed_at is not null and u.deleted_at is null;
 if target_id is null or target_id=auth.uid() or (expected_id is not null and expected_id<>target_id) then return false; end if;
 if (expected_id is null) = (exists(select 1 from public.admin_user_roles where user_id=target_id)) then return false; end if;
 if (select count(*) from public.admin_user_roles where user_id=target_id)>1 then return false; end if;
 if exists(select 1 from public.admin_user_roles where user_id=target_id and role_name not in ('admin','support','editor','analyst')) then return false; end if;
 insert into public.admin_profiles(user_id,full_name,locked) values(target_id,btrim(display_name),disabled)
 on conflict(user_id) do update set full_name=excluded.full_name,locked=excluded.locked;
 delete from public.admin_user_roles where user_id=target_id;
 insert into public.admin_user_roles(user_id,role_name) values(target_id,new_role);
 return true;
end;
$$;
revoke all on function public.admin_directory(), public.set_admin_access(text,text,text,boolean,uuid) from public, anon, authenticated;
grant execute on function public.admin_directory(), public.set_admin_access(text,text,text,boolean,uuid) to authenticated;
commit;
