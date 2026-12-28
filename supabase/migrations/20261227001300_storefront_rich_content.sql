begin;
set local lock_timeout = '5s';

-- Additive storefront metadata for products, variants, CMS articles, reviews & Q&A.
-- Safe and backward-compatible with all existing RPCs and Admin screens.

alter table public.products
  add column if not exists gallery_paths text[] not null default '{}',
  add column if not exists function_codes text[] not null default '{}',
  add column if not exists sold_label text not null default '',
  add column if not exists rating numeric(2,1) not null default 5.0 check (rating between 0 and 5),
  add column if not exists review_count integer not null default 0 check (review_count >= 0),
  add column if not exists highlights text[] not null default '{}',
  add column if not exists is_best_seller boolean not null default false,
  add column if not exists faqs jsonb not null default '[]'::jsonb;

alter table public.product_variants
  add column if not exists original_price integer check (original_price is null or original_price >= 0),
  add column if not exists volume text not null default '',
  add column if not exists scent text not null default '';

alter table public.cms_entries
  add column if not exists tags text[] not null default '{}',
  add column if not exists read_time_minutes integer not null default 5 check (read_time_minutes between 1 and 120),
  add column if not exists author text not null default 'FUWA3E',
  add column if not exists published_label text not null default '';

grant update (tags, read_time_minutes, author, published_label)
  on public.cms_entries to authenticated;

create table if not exists public.product_reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  reviewer_name text not null check (char_length(btrim(reviewer_name)) between 1 and 120),
  rating integer not null default 5 check (rating between 1 and 5),
  title text not null default '' check (char_length(title) <= 180),
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists product_reviews_product_idx
  on public.product_reviews(product_id, created_at desc);

create table if not exists public.product_questions (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  asker_name text not null check (char_length(btrim(asker_name)) between 1 and 120),
  question text not null check (char_length(btrim(question)) between 1 and 2000),
  answer text not null default '' check (char_length(answer) <= 2000),
  created_at timestamptz not null default now()
);

create index if not exists product_questions_product_idx
  on public.product_questions(product_id, created_at desc);

alter table public.product_reviews enable row level security;
alter table public.product_questions enable row level security;

revoke all on public.product_reviews, public.product_questions from public, anon, authenticated;
grant select on public.product_reviews, public.product_questions to anon, authenticated, service_role;
grant all on public.product_reviews, public.product_questions to service_role;

drop policy if exists published_product_reviews on public.product_reviews;
create policy published_product_reviews on public.product_reviews
  for select to anon, authenticated
  using (exists (select 1 from public.products p where p.id = product_id and p.published));

drop policy if exists published_product_questions on public.product_questions;
create policy published_product_questions on public.product_questions
  for select to anon, authenticated
  using (exists (select 1 from public.products p where p.id = product_id and p.published));

drop policy if exists managers_edit_product_reviews on public.product_reviews;
create policy managers_edit_product_reviews on public.product_reviews
  for all to authenticated
  using ((select public.has_permission('products.manage')))
  with check ((select public.has_permission('products.manage')));

drop policy if exists managers_edit_product_questions on public.product_questions;
create policy managers_edit_product_questions on public.product_questions
  for all to authenticated
  using ((select public.has_permission('products.manage')))
  with check ((select public.has_permission('products.manage')));

notify pgrst, 'reload schema';
commit;
