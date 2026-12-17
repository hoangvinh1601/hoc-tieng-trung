-- Test (master) accounts: kept at full level by the app, left out of every ranking and weekly reward.
-- Only the project owner sets the flag (SQL editor); learners cannot update it.
alter table public.profiles add column test boolean not null default false;

create or replace function private.board_rank(b text) returns int language plpgsql stable set search_path = '' as $$
declare
  w date := date_trunc('week', now())::date; r int;
  col text := case b when 'realm' then 'lessons' when 'xp' then 'xp' when 'wxp' then 'wxp' when 'streak' then 'streak' when 'words' then 'words'
    when 'mastery' then 'mastery' when 'pet' then 'pet' when 'tree' then 'tree' when 'mine' then 'mine' when 'mad' then 'mad'
    when 'bless' then 'bless' when 'gift' then 'gift_n' when 'teach' then 'taught' end;
  flt text := case b when 'realm' then format('realm = %s', private.my_realm()) when 'wxp' then format('wk = %L', w)
    when 'mad' then 'show_mad' when 'gift' then format('gift_wk = %L', w) else 'true' end;
begin
  if col is null then return 0; end if;
  execute format('select r from (select id, row_number() over (order by %I desc, id) r from public.profiles where %I > 0 and not test and %s) x where id = $1', col, col, flt)
    into r using (select auth.uid());
  return coalesce(r, 0);
end $$;

update public.profiles set test = true where id = '5fd32bce-2667-4fb2-a61f-9d2b25198570'; -- "Kiếm tiên", the owner's test account
