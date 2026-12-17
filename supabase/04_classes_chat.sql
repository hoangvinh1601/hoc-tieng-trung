-- "Truyền đạo" classes (teachers from realm 2 up), bookings, meeting links, private messages.
create table public.classes (
  id bigint generated always as identity primary key,
  teacher_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 3 and 80),
  about text not null default '' check (char_length(about) <= 500),
  starts_at timestamptz not null,
  minutes smallint not null default 30 check (minutes between 15 and 180),
  seats smallint not null default 5 check (seats between 1 and 50),
  created_at timestamptz not null default now()
);
create index on public.classes (starts_at);
create index on public.classes (teacher_id, created_at);
create table public.class_links (
  class_id bigint primary key references public.classes(id) on delete cascade,
  url text not null check (char_length(url) between 12 and 300 and url ~ '^https://[^\s<>"]+$')
);
create table public.bookings (
  class_id bigint not null references public.classes(id) on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (class_id, user_id)
);
create index on public.bookings (user_id);
create table public.messages (
  id bigint generated always as identity primary key,
  from_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  to_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 1000),
  read_at timestamptz,
  created_at timestamptz not null default now(),
  check (from_id <> to_id)
);
create index on public.messages (from_id, created_at);
create index on public.messages (to_id, created_at);

create function private.teaches(c bigint) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.classes where id = c and teacher_id = (select auth.uid())) $$;
create function private.booked(c bigint) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.bookings where class_id = c and user_id = (select auth.uid())) $$;
create function private.seats_taken(c bigint) returns bigint language sql stable security definer set search_path = '' as
$$ select count(*) from public.bookings where class_id = c $$;
-- friends, or teacher and student of a class, may message each other
create function private.can_dm(x uuid, y uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select not private.blocked(x, y) and (private.are_friends(x, y) or exists (
    select 1 from public.bookings b join public.classes c on c.id = b.class_id
    where (c.teacher_id = x and b.user_id = y) or (c.teacher_id = y and b.user_id = x)))
$$;
-- booking: future class, not your own, a seat left, nobody blocked
create function private.check_booking() returns trigger language plpgsql security definer set search_path = '' as $$
declare c public.classes;
begin
  select * into c from public.classes where id = new.class_id for update;
  if c.starts_at <= now() then raise exception 'CLASS_STARTED'; end if;
  if c.teacher_id = new.user_id then raise exception 'OWN_CLASS'; end if;
  if private.blocked(c.teacher_id, new.user_id) then raise exception 'BLOCKED'; end if;
  if (select count(*) from public.bookings where class_id = new.class_id) >= c.seats then raise exception 'CLASS_FULL'; end if;
  return new;
end $$;
revoke all on function private.check_booking() from public, anon, authenticated;
revoke all on function private.teaches(bigint), private.booked(bigint), private.seats_taken(bigint), private.can_dm(uuid, uuid) from public, anon;
grant execute on function private.teaches(bigint), private.booked(bigint), private.seats_taken(bigint), private.can_dm(uuid, uuid) to authenticated;
create trigger booking_check before insert on public.bookings for each row execute function private.check_booking();
create trigger classes_rate before insert on public.classes for each row execute function private.rate_limit('teacher_id', 3, 10);
create trigger messages_rate before insert on public.messages for each row execute function private.rate_limit('from_id', 20, 500);

alter table public.classes enable row level security;
alter table public.class_links enable row level security;
alter table public.bookings enable row level security;
alter table public.messages enable row level security;
revoke all on public.classes, public.class_links, public.bookings, public.messages from anon, authenticated;
grant select, insert, delete on public.classes to authenticated;
grant update (title, about, starts_at, minutes, seats) on public.classes to authenticated;
grant select, insert, update, delete on public.class_links to authenticated;
grant select, insert, delete on public.bookings to authenticated;
grant select, insert on public.messages to authenticated;
grant update (read_at) on public.messages to authenticated;

create policy "see classes" on public.classes for select to authenticated using (not private.blocked((select auth.uid()), teacher_id));
create policy "open a class" on public.classes for insert to authenticated
  with check (teacher_id = (select auth.uid()) and private.my_realm() >= 2 and starts_at > now());
create policy "edit own class" on public.classes for update to authenticated using (teacher_id = (select auth.uid())) with check (teacher_id = (select auth.uid()));
create policy "cancel own class or as admin" on public.classes for delete to authenticated using (teacher_id = (select auth.uid()) or private.is_admin());

create policy "link for teacher and students" on public.class_links for select to authenticated using (private.teaches(class_id) or private.booked(class_id));
create policy "teacher adds link" on public.class_links for insert to authenticated with check (private.teaches(class_id));
create policy "teacher edits link" on public.class_links for update to authenticated using (private.teaches(class_id)) with check (private.teaches(class_id));
create policy "teacher removes link" on public.class_links for delete to authenticated using (private.teaches(class_id));

create policy "see own and taught bookings" on public.bookings for select to authenticated using (user_id = (select auth.uid()) or private.teaches(class_id));
create policy "book a seat" on public.bookings for insert to authenticated with check (user_id = (select auth.uid()));
create policy "cancel a seat" on public.bookings for delete to authenticated using (user_id = (select auth.uid()) or private.teaches(class_id));

create policy "my messages" on public.messages for select to authenticated using ((select auth.uid()) in (from_id, to_id));
create policy "send message" on public.messages for insert to authenticated
  with check (from_id = (select auth.uid()) and read_at is null and private.can_dm(from_id, to_id));
create policy "mark read" on public.messages for update to authenticated using (to_id = (select auth.uid())) with check (to_id = (select auth.uid()));

create function public.class_list()
returns table (id bigint, teacher_id uuid, teacher text, realm smallint, title text, about text, starts_at timestamptz, minutes smallint, seats smallint, taken bigint, mine boolean, booked boolean)
language sql stable security invoker set search_path = '' as $$
  select c.id, c.teacher_id, p.name, p.realm, c.title, c.about, c.starts_at, c.minutes, c.seats, private.seats_taken(c.id),
    c.teacher_id = (select auth.uid()), private.booked(c.id)
  from public.classes c join public.profiles p on p.id = c.teacher_id
  where c.starts_at > now() - make_interval(mins => c.minutes)
  order by c.starts_at limit 100
$$;
-- one row per person I have messages with: last message and unread count
create function public.chat_list()
returns table (other uuid, name text, realm smallint, body text, created_at timestamptz, unread bigint)
language sql stable security invoker set search_path = '' as $$
  with m as (select *, case when from_id = (select auth.uid()) then to_id else from_id end as other from public.messages)
  select distinct on (m.other) m.other, p.name, p.realm, m.body, m.created_at,
    (select count(*) from m m2 where m2.other = m.other and m2.to_id = (select auth.uid()) and m2.read_at is null)
  from m join public.profiles p on p.id = m.other
  order by m.other, m.created_at desc
$$;
revoke all on function public.class_list(), public.chat_list() from public, anon;
grant execute on function public.class_list(), public.chat_list() to authenticated;
