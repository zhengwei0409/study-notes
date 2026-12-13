begin;
create table public.study_revision (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  revision uuid not null default gen_random_uuid(),
  records jsonb not null check (jsonb_typeof(records) = 'array')
);
alter table public.study_revision enable row level security;
revoke all on public.study_revision from public, anon, authenticated;
grant select, insert(records), update(records, revision) on public.study_revision to authenticated;
create policy own_revision on public.study_revision for all to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);
commit;
