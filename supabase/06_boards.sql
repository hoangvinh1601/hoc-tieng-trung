-- "Bảng vàng" leaderboards, weekly top-3 rewards, and the shared word bank ("Kho chung").
-- Most board numbers are reported by the app itself (like the existing ranking); gifts and class bookings are counted here on the server.

alter table public.profiles
  add column pet int not null default 0 check (pet between 0 and 100000),
  add column tree int not null default 0 check (tree between 0 and 100000),
  add column mastery int not null default 0 check (mastery between 0 and 1000000),
  add column mine int not null default 0 check (mine between 0 and 100000),
  add column mad int not null default 0 check (mad between 0 and 10000000),
  add column show_mad boolean not null default false,
  add column bless int not null default 0 check (bless between 0 and 100000),
  add column wk date,
  add column wxp int not null default 0 check (wxp between 0 and 10000000),
  add column gift_wk date,
  add column gift_n int not null default 0,
  add column taught int not null default 0;
grant update (pet, tree, mastery, mine, mad, show_mad, bless, wk, wxp) on public.profiles to authenticated;

-- server-counted boards: gifts sent this week, seats booked in classes you teach
create function private.count_gift() returns trigger language plpgsql security definer set search_path = '' as $$
declare w date := date_trunc('week', now())::date;
begin
  update public.profiles set gift_n = case when gift_wk = w then gift_n + 1 else 1 end, gift_wk = w where id = new.from_id;
  return null;
end $$;
create function private.count_taught() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  update public.profiles set taught = greatest(0, taught + case when tg_op = 'INSERT' then 1 else -1 end)
   where id = (select teacher_id from public.classes where id = coalesce(new.class_id, old.class_id));
  return null;
end $$;
revoke all on function private.count_gift(), private.count_taught() from public, anon, authenticated;
create trigger gifts_count after insert on public.gifts for each row execute function private.count_gift();
create trigger bookings_count after insert or delete on public.bookings for each row execute function private.count_taught();

-- the caller's place on a board (0 = not ranked). Same order the app shows: value desc, then id.
create function private.board_rank(b text) returns int language plpgsql stable set search_path = '' as $$
declare
  w date := date_trunc('week', now())::date; r int;
  col text := case b when 'realm' then 'lessons' when 'xp' then 'xp' when 'wxp' then 'wxp' when 'streak' then 'streak' when 'words' then 'words'
    when 'mastery' then 'mastery' when 'pet' then 'pet' when 'tree' then 'tree' when 'mine' then 'mine' when 'mad' then 'mad'
    when 'bless' then 'bless' when 'gift' then 'gift_n' when 'teach' then 'taught' end;
  flt text := case b when 'realm' then format('realm = %s', private.my_realm()) when 'wxp' then format('wk = %L', w)
    when 'mad' then 'show_mad' when 'gift' then format('gift_wk = %L', w) else 'true' end;
begin
  if col is null then return 0; end if;
  execute format('select r from (select id, row_number() over (order by %I desc, id) r from public.profiles where %I > 0 and %s) x where id = $1', col, col, flt)
    into r using (select auth.uid());
  return coalesce(r, 0);
end $$;
revoke all on function private.board_rank(text) from public, anon;
grant execute on function private.board_rank(text) to authenticated;

create table public.board_claims (
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  board text not null check (board in ('realm', 'xp', 'wxp', 'streak', 'words', 'mastery', 'pet', 'tree', 'mine', 'mad', 'bless', 'gift', 'teach')),
  week date not null default date_trunc('week', now())::date,
  rank smallint not null check (rank between 1 and 3),
  created_at timestamptz not null default now(),
  primary key (user_id, board, week)
);
alter table public.board_claims enable row level security;
revoke all on public.board_claims from anon, authenticated;
grant select, insert (board, rank) on public.board_claims to authenticated;
create policy "my claims" on public.board_claims for select to authenticated using (user_id = (select auth.uid()));
create policy "claim my top-3 place once a week" on public.board_claims for insert to authenticated
  with check (user_id = (select auth.uid()) and week = date_trunc('week', now())::date and rank = private.board_rank(board));

-- shared word bank: learners offer words from "Kho của tôi"; an admin approves before others see them
create table public.shared_words (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  t text not null check (t ~ '^[㐀-鿿]{1,12}$'),
  s text not null check (s ~ '^[㐀-鿿]{1,12}$'),
  p text not null check (char_length(p) between 1 and 80),
  v text not null check (char_length(v) between 1 and 200),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  unique (user_id, t)
);
create index on public.shared_words (status, created_at desc);
create trigger shared_words_rate before insert on public.shared_words for each row execute function private.rate_limit('user_id', 30, 200);
alter table public.shared_words enable row level security;
revoke all on public.shared_words from anon, authenticated;
grant select, delete on public.shared_words to authenticated;
grant insert (t, s, p, v) on public.shared_words to authenticated;
grant update (status) on public.shared_words to authenticated;
create policy "see approved, own or as admin" on public.shared_words for select to authenticated
  using (status = 'approved' or user_id = (select auth.uid()) or (select private.is_admin()));
create policy "offer own words" on public.shared_words for insert to authenticated with check (user_id = (select auth.uid()) and status = 'pending');
create policy "admin reviews" on public.shared_words for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "remove own or as admin" on public.shared_words for delete to authenticated using (user_id = (select auth.uid()) or (select private.is_admin()));
