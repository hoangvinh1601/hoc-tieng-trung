-- Accounts, profiles, synced progress, admins, shared helpers.
create schema if not exists private;
grant usage on schema private to authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 24),
  code text not null unique default upper(substr(md5(gen_random_uuid()::text), 1, 6)),
  realm smallint not null default 0 check (realm between 0 and 30),
  lessons int not null default 0 check (lessons between 0 and 100000),
  words int not null default 0 check (words between 0 and 100000),
  xp int not null default 0 check (xp between 0 and 10000000),
  streak int not null default 0 check (streak between 0 and 100000),
  mode text not null default 'tt' check (mode in ('tt', 'vd')),
  last_seen date not null default current_date,
  created_at timestamptz not null default now()
);
create table public.progress (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  data jsonb not null check (pg_column_size(data) < 3000000),
  ts bigint not null default 0,
  updated_at timestamptz not null default now()
);
create table public.admins (user_id uuid primary key references public.profiles(id) on delete cascade);

alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.admins enable row level security;
revoke all on public.profiles, public.progress, public.admins from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (name, realm, lessons, words, xp, streak, mode, last_seen) on public.profiles to authenticated;
grant select, insert, update on public.progress to authenticated;
grant select on public.admins to authenticated;

create policy "profiles readable by members" on public.profiles for select to authenticated using (true);
create policy "own profile update" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "own progress read" on public.progress for select to authenticated using (user_id = (select auth.uid()));
create policy "own progress insert" on public.progress for insert to authenticated with check (user_id = (select auth.uid()));
create policy "own progress update" on public.progress for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "see own admin row" on public.admins for select to authenticated using (user_id = (select auth.uid()));

-- a profile for every new account; name comes from sign-up data
create function private.new_profile() returns trigger language plpgsql security definer set search_path = '' as $$
declare n text := btrim(left(coalesce(new.raw_user_meta_data->>'name', ''), 24));
begin
  if char_length(n) < 2 then n := 'Đạo hữu'; end if;
  insert into public.profiles (id, name) values (new.id, n);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function private.new_profile();

create function private.is_admin() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;
create function private.my_realm() returns int language sql stable security definer set search_path = '' as
$$ select coalesce((select realm from public.profiles where id = (select auth.uid())), 0) $$;

-- rate limit: TG_ARGV = user column, max per minute, max per day
create function private.rate_limit() returns trigger language plpgsql security definer set search_path = '' as $$
declare uid uuid := (select auth.uid()); m int; d int;
begin
  if uid is null then return new; end if;
  execute format('select count(*) filter (where created_at > now() - interval ''1 minute''), count(*) from %I.%I where %I = $1 and created_at > now() - interval ''1 day''',
                 TG_TABLE_SCHEMA, TG_TABLE_NAME, TG_ARGV[0]) into m, d using uid;
  if m >= TG_ARGV[1]::int or d >= TG_ARGV[2]::int then raise exception 'RATE_LIMIT' using errcode = 'P0001'; end if;
  return new;
end $$;
revoke all on function private.new_profile(), private.rate_limit() from public, anon, authenticated;
revoke all on function private.is_admin(), private.my_realm() from public, anon;
grant execute on function private.is_admin(), private.my_realm() to authenticated;
