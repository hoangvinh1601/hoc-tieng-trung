-- Feed: posts and comments written only in pinyin or Chinese characters; likes; reports.
create function private.py_set() returns text[] language sql immutable set search_path = '' as
$$ select array['a','ai','an','ang','ao','ba','bai','ban','bang','bao','bei','ben','beng','bi','bian','biao','bie','bin','bing','bo','bu','ca','cai','can','cang','cao','ce','cen','ceng','cha','chai','chan','chang','chao','che','chen','cheng','chi','chong','chou','chu','chua','chuai','chuan','chuang','chui','chun','chuo','ci','cong','cou','cu','cuan','cui','cun','cuo','da','dai','dan','dang','dao','de','dei','den','deng','di','dia','dian','diao','die','ding','diu','dong','dou','du','duan','dui','dun','duo','e','ei','en','eng','er','fa','fan','fang','fei','fen','feng','fo','fou','fu','ga','gai','gan','gang','gao','ge','gei','gen','geng','gong','gou','gu','gua','guai','guan','guang','gui','gun','guo','ha','hai','han','hang','hao','he','hei','hen','heng','hong','hou','hu','hua','huai','huan','huang','hui','hun','huo','ji','jia','jian','jiang','jiao','jie','jin','jing','jiong','jiu','ju','juan','jue','jun','ka','kai','kan','kang','kao','ke','kei','ken','keng','kong','kou','ku','kua','kuai','kuan','kuang','kui','kun','kuo','la','lai','lan','lang','lao','le','lei','leng','li','lia','lian','liang','liao','lie','lin','ling','liu','lo','long','lou','lu','luan','lun','luo','lü','lüe','lue','ma','mai','man','mang','mao','me','mei','men','meng','mi','mian','miao','mie','min','ming','miu','mo','mou','mu','na','nai','nan','nang','nao','ne','nei','nen','neng','ni','nian','niang','niao','nie','nin','ning','niu','nong','nou','nu','nuan','nuo','nü','nüe','nue','o','ou','pa','pai','pan','pang','pao','pei','pen','peng','pi','pian','piao','pie','pin','ping','po','pou','pu','qi','qia','qian','qiang','qiao','qie','qin','qing','qiong','qiu','qu','quan','que','qun','ran','rang','rao','re','ren','reng','ri','rong','rou','ru','rua','ruan','rui','run','ruo','sa','sai','san','sang','sao','se','sen','seng','sha','shai','shan','shang','shao','she','shei','shen','sheng','shi','shou','shu','shua','shuai','shuan','shuang','shui','shun','shuo','si','song','sou','su','suan','sui','sun','suo','ta','tai','tan','tang','tao','te','teng','ti','tian','tiao','tie','ting','tong','tou','tu','tuan','tui','tun','tuo','wa','wai','wan','wang','wei','wen','weng','wo','wu','xi','xia','xian','xiang','xiao','xie','xin','xing','xiong','xiu','xu','xuan','xue','xun','ya','yan','yang','yao','ye','yi','yin','ying','yo','yong','you','yu','yuan','yue','yun','za','zai','zan','zang','zao','ze','zei','zen','zeng','zha','zhai','zhan','zhang','zhao','zhe','zhei','zhen','zheng','zhi','zhong','zhou','zhu','zhua','zhuai','zhuan','zhuang','zhui','zhun','zhuo','zi','zong','zou','zu','zuan','zui','zun','zuo','r','m','n','ng','hm'] $$;

-- can a run of latin letters be split into pinyin syllables?
create function private.py_ok(t text) returns boolean language plpgsql immutable set search_path = '' as $$
declare n int := char_length(t); ok boolean[]; s text[] := private.py_set(); i int; j int;
begin
  ok := array_fill(false, array[n + 1]); ok[1] := true;
  for i in 1..n loop
    continue when not ok[i];
    for j in 1..least(6, n - i + 1) loop
      if substr(t, i, j) = any(s) then ok[i + j] := true; end if;
    end loop;
  end loop;
  return ok[n + 1];
end $$;

-- only pinyin (tone marks or numbers), Chinese characters, digits and punctuation
create function private.zh_only(body text) returns boolean language plpgsql immutable set search_path = '' as $$
declare b text; tok text;
begin
  b := lower(translate(body, 'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛÜvV', 'aaaaeeeeiiiioooouuuuüüüüaaaaeeeeiiiioooouuuuüüüüüüü'));
  if b !~ '^[a-zü0-9\s\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff00-\uffef.,!?;:''"()…~-]+$' then return false; end if;
  if b !~ '[a-zü\u3400-\u4dbf\u4e00-\u9fff]' then return false; end if;
  foreach tok in array regexp_split_to_array(b, '[^a-zü]+') loop
    if tok <> '' and not private.py_ok(tok) then return false; end if;
  end loop;
  return true;
end $$;

create table public.posts (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  parent_id bigint references public.posts(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 500 and private.zh_only(body)),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.posts (user_id, created_at);
create index on public.posts (parent_id, id);
create index on public.posts (id desc) where parent_id is null;
create table public.post_likes (
  post_id bigint not null references public.posts(id) on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  primary key (post_id, user_id)
);
create index on public.post_likes (user_id);
create table public.reports (
  id bigint generated always as identity primary key,
  post_id bigint not null references public.posts(id) on delete cascade,
  reporter uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  reason text not null default '' check (char_length(reason) <= 200),
  created_at timestamptz not null default now(),
  unique (post_id, reporter)
);
create index on public.reports (reporter, created_at);

-- three reports hide a post until the owner of the app looks at it
create function private.on_report() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.reports where post_id = new.post_id) >= 3 then
    update public.posts set hidden = true where id = new.post_id;
  end if;
  return new;
end $$;
revoke all on function private.on_report() from public, anon, authenticated;
create trigger after_report after insert on public.reports for each row execute function private.on_report();
create trigger posts_rate before insert on public.posts for each row execute function private.rate_limit('user_id', 5, 100);
create trigger reports_rate before insert on public.reports for each row execute function private.rate_limit('reporter', 10, 50);
revoke all on function private.py_set(), private.py_ok(text), private.zh_only(text) from public, anon;
grant execute on function private.py_set(), private.py_ok(text), private.zh_only(text) to authenticated;

alter table public.posts enable row level security;
alter table public.post_likes enable row level security;
alter table public.reports enable row level security;
revoke all on public.posts, public.post_likes, public.reports from anon, authenticated;
grant select, insert, delete on public.posts to authenticated;
grant update (hidden) on public.posts to authenticated;
grant select, insert, delete on public.post_likes to authenticated;
grant select, insert, delete on public.reports to authenticated;

create policy "read posts" on public.posts for select to authenticated
  using ((not hidden or user_id = (select auth.uid()) or private.is_admin()) and not private.blocked((select auth.uid()), user_id));
create policy "write post" on public.posts for insert to authenticated with check (user_id = (select auth.uid()) and not hidden);
create policy "admin hides post" on public.posts for update to authenticated using (private.is_admin()) with check (private.is_admin());
create policy "delete own post or as admin" on public.posts for delete to authenticated using (user_id = (select auth.uid()) or private.is_admin());

create policy "read likes" on public.post_likes for select to authenticated using (true);
create policy "like" on public.post_likes for insert to authenticated with check (user_id = (select auth.uid()));
create policy "unlike" on public.post_likes for delete to authenticated using (user_id = (select auth.uid()));

create policy "report post" on public.reports for insert to authenticated with check (reporter = (select auth.uid()));
create policy "own or admin reads reports" on public.reports for select to authenticated using (reporter = (select auth.uid()) or private.is_admin());
create policy "admin clears reports" on public.reports for delete to authenticated using (private.is_admin());

-- one call for a page of the feed (or the comments of one post); RLS applies
create function public.feed(p_parent bigint default null, p_before bigint default null, p_limit int default 20)
returns table (id bigint, user_id uuid, name text, realm smallint, mode text, body text, hidden boolean, created_at timestamptz, likes bigint, liked boolean, comments bigint, reports bigint)
language sql stable security invoker set search_path = '' as $$
  select p.id, p.user_id, pr.name, pr.realm, pr.mode, p.body, p.hidden, p.created_at,
    (select count(*) from public.post_likes l where l.post_id = p.id),
    exists (select 1 from public.post_likes l where l.post_id = p.id and l.user_id = (select auth.uid())),
    (select count(*) from public.posts c where c.parent_id = p.id),
    (select count(*) from public.reports r where r.post_id = p.id)
  from public.posts p join public.profiles pr on pr.id = p.user_id
  where p.parent_id is not distinct from p_parent and (p_before is null or p.id < p_before)
  order by case when p_parent is null then -p.id else p.id end
  limit least(greatest(p_limit, 1), 50)
$$;
revoke all on function public.feed(bigint, bigint, int) from public, anon;
grant execute on function public.feed(bigint, bigint, int) to authenticated;
