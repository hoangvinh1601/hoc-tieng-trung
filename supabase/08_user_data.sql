-- Data that used to stay on one device (Kho của tôi, view choices, English/Vietnamese progress), one row per account and key.
create table public.user_data (
  user_id uuid not null references public.profiles(id) on delete cascade,
  k text not null check (k ~ '^[a-z0-9-]{1,20}$'),
  data jsonb not null check (pg_column_size(data) < 3000000),
  ts bigint not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, k)
);
alter table public.user_data enable row level security;
revoke all on public.user_data from anon, authenticated;
grant select, insert, update on public.user_data to authenticated;
create policy "own data read" on public.user_data for select to authenticated using (user_id = (select auth.uid()));
create policy "own data insert" on public.user_data for insert to authenticated with check (user_id = (select auth.uid()));
create policy "own data update" on public.user_data for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
