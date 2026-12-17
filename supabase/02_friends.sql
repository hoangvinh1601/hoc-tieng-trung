-- Friends, blocks, nudges.
create table public.blocks (
  blocker uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  blocked uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker, blocked), check (blocker <> blocked)
);
create index on public.blocks (blocked);
create table public.friends (
  a uuid not null default auth.uid() references public.profiles(id) on delete cascade, -- asked
  b uuid not null references public.profiles(id) on delete cascade,                    -- was asked
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (a, b), check (a <> b)
);
create unique index friends_pair on public.friends (least(a, b), greatest(a, b));
create index on public.friends (b);
create index on public.friends (a, created_at);
create table public.nudges (
  id bigint generated always as identity primary key,
  from_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  to_id uuid not null references public.profiles(id) on delete cascade,
  day date not null default current_date,
  seen boolean not null default false,
  created_at timestamptz not null default now(),
  unique (from_id, to_id, day)
);
create index on public.nudges (to_id, seen);

create function private.blocked(x uuid, y uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.blocks where (blocker = x and blocked = y) or (blocker = y and blocked = x)) $$;
create function private.are_friends(x uuid, y uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.friends where status = 'accepted' and ((a = x and b = y) or (a = y and b = x))) $$;
revoke all on function private.blocked(uuid, uuid), private.are_friends(uuid, uuid) from public, anon;
grant execute on function private.blocked(uuid, uuid), private.are_friends(uuid, uuid) to authenticated;

-- blocking someone ends the friendship
create function private.on_block() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  delete from public.friends where (a = new.blocker and b = new.blocked) or (a = new.blocked and b = new.blocker);
  return new;
end $$;
revoke all on function private.on_block() from public, anon, authenticated;
create trigger after_block after insert on public.blocks for each row execute function private.on_block();
create trigger friends_rate before insert on public.friends for each row execute function private.rate_limit('a', 10, 50);

alter table public.blocks enable row level security;
alter table public.friends enable row level security;
alter table public.nudges enable row level security;
revoke all on public.blocks, public.friends, public.nudges from anon, authenticated;
grant select, insert, delete on public.blocks to authenticated;
grant select, insert, delete on public.friends to authenticated;
grant update (status) on public.friends to authenticated;
grant select, insert, delete on public.nudges to authenticated;
grant update (seen) on public.nudges to authenticated;

create policy "own blocks" on public.blocks for select to authenticated using (blocker = (select auth.uid()));
create policy "block someone" on public.blocks for insert to authenticated with check (blocker = (select auth.uid()));
create policy "unblock" on public.blocks for delete to authenticated using (blocker = (select auth.uid()));

create policy "my friendships" on public.friends for select to authenticated using ((select auth.uid()) in (a, b));
create policy "ask to be friends" on public.friends for insert to authenticated
  with check (a = (select auth.uid()) and status = 'pending' and not private.blocked(a, b));
create policy "accept request" on public.friends for update to authenticated
  using (b = (select auth.uid())) with check (b = (select auth.uid()) and status = 'accepted');
create policy "remove friendship" on public.friends for delete to authenticated using ((select auth.uid()) in (a, b));

create policy "my nudges" on public.nudges for select to authenticated using ((select auth.uid()) in (from_id, to_id));
create policy "nudge a friend" on public.nudges for insert to authenticated
  with check (from_id = (select auth.uid()) and private.are_friends(from_id, to_id) and not private.blocked(from_id, to_id));
create policy "mark nudge seen" on public.nudges for update to authenticated using (to_id = (select auth.uid())) with check (to_id = (select auth.uid()));
create policy "clear nudge" on public.nudges for delete to authenticated using (to_id = (select auth.uid()));
