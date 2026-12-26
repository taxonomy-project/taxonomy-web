begin;

insert into public.admin_role_permissions(role_name, permission)
values ('admin','content.manage') on conflict do nothing;

create table public.cms_entries (
  id uuid primary key default gen_random_uuid(),
  data_scope public.data_scope not null,
  kind text not null check (kind in ('article','page','menu','banner','seo')),
  title text not null check (char_length(btrim(title)) between 1 and 180),
  path text not null check (char_length(path) <= 200 and path ~ '^/([a-z0-9_-]+/)*[a-z0-9_-]*$'),
  category text not null default '' check (char_length(category) <= 100),
  parent text not null default '' check (char_length(parent) <= 180),
  og_title text not null default '' check (char_length(og_title) <= 180),
  og_description text not null default '' check (char_length(og_description) <= 500),
  description text not null default '' check (char_length(description) <= 500),
  body text not null default '' check (char_length(body) <= 50000),
  image text not null default '' check (image = '' or image ~ '^[a-f0-9-]{36}\.(jpg|png|webp)$'),
  alt text not null default '' check (char_length(alt) <= 200),
  position integer not null default 0 check (position between 0 and 9999),
  published boolean not null default false,
  updated_at timestamptz not null default now(),
  check (kind not in ('page','menu') or category in ('Điều hướng','Footer')),
  check (kind <> 'banner' or image <> ''),
  check (kind <> 'article' or path ~ '^/bai-viet/[a-z0-9-]+$')
);

create unique index cms_unique_path on public.cms_entries(data_scope,kind,path)
  where kind in ('article','page','seo');
create index cms_kind_order on public.cms_entries(data_scope,kind,position,updated_at desc);

alter table public.cms_entries enable row level security;
revoke all on public.cms_entries from public, anon, authenticated;
grant select, insert, delete on public.cms_entries to authenticated;
grant update (parent,og_title,og_description,title,path,category,description,body,image,alt,position,published,updated_at)
  on public.cms_entries to authenticated;
create policy cms_managers on public.cms_entries for all to authenticated
  using ((select public.has_permission('content.manage')))
  with check ((select public.has_permission('content.manage')));

-- Private previews. No public read grant for drafts or test content.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('cms-images','cms-images',false,819200,array['image/jpeg','image/png','image/webp']);
create policy cms_images_read on storage.objects for select to authenticated
  using (bucket_id='cms-images' and (select public.has_permission('content.manage')));
create policy cms_images_add on storage.objects for insert to authenticated
  with check (bucket_id='cms-images' and (select public.has_permission('content.manage'))
    and name ~ '^(test|live)/[a-f0-9-]{36}\.(jpg|png|webp)$');

create function public.reorder_cms_menu(requested_scope public.data_scope, requested_id uuid, step integer)
returns boolean language plpgsql security invoker set search_path = ''
as $$
declare selected_category text;
begin
  if not public.has_permission('content.manage') or step not in (-1,1) then return false; end if;
  select category into selected_category from public.cms_entries
    where data_scope=requested_scope and id=requested_id and kind in ('page','menu');
  if not found then return false; end if;
  perform id from public.cms_entries where data_scope=requested_scope and kind in ('page','menu')
    and category=selected_category order by id for update;
  with ranked as (
    select id,row_number() over(order by position,updated_at desc,id) as seq
    from public.cms_entries where data_scope=requested_scope and kind in ('page','menu')
      and category=selected_category
  ), pivot_row as (
    select seq from ranked where id=requested_id
  )
  update public.cms_entries e set position=case when r.id=requested_id then r.seq+step
    when r.seq=p.seq+step then p.seq else r.seq end,updated_at=now()
    from ranked r cross join pivot_row p
    where e.id=r.id and exists(select 1 from ranked where seq=p.seq+step);
  return found;
end;
$$;
revoke all on function public.reorder_cms_menu(public.data_scope,uuid,integer) from public,anon,authenticated;
grant execute on function public.reorder_cms_menu(public.data_scope,uuid,integer) to authenticated;

-- Web reads published rows through a server-only, scope-bound RPC.
create function public.published_content(requested_scope public.data_scope, requested_kind text)
returns setof public.cms_entries language sql stable security definer set search_path = ''
as $$
 select * from public.cms_entries
 where data_scope=requested_scope and published and kind=requested_kind
 order by position,updated_at desc,id;
$$;
revoke all on function public.published_content(public.data_scope,text) from public,anon,authenticated;
grant execute on function public.published_content(public.data_scope,text) to service_role;

commit;