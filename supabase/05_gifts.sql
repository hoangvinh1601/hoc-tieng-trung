-- Friend gifts: an item sent to an accepted friend, picked up once by the receiver.
-- Inventories live in each user's own progress (client side), so the server checks who may send, not that the sender owns the item.
create table public.gifts (
  id bigint generated always as identity primary key,
  from_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  to_id uuid not null references public.profiles(id) on delete cascade,
  item text not null check (item ~ '^[a-z][0-9]{1,2}$'),
  claimed boolean not null default false,
  created_at timestamptz not null default now(),
  check (from_id <> to_id)
);
create index on public.gifts (to_id, claimed);
create index on public.gifts (from_id);
create trigger gifts_rate before insert on public.gifts for each row execute function private.rate_limit('from_id', 5, 20);

alter table public.gifts enable row level security;
revoke all on public.gifts from anon, authenticated;
grant select, insert on public.gifts to authenticated;
grant update (claimed) on public.gifts to authenticated;

create policy "my gifts" on public.gifts for select to authenticated using ((select auth.uid()) in (from_id, to_id));
create policy "gift a friend" on public.gifts for insert to authenticated
  with check (from_id = (select auth.uid()) and not claimed and private.are_friends(from_id, to_id) and not private.blocked(from_id, to_id));
create policy "pick up a gift" on public.gifts for update to authenticated
  using (to_id = (select auth.uid()) and not claimed) with check (to_id = (select auth.uid()));
