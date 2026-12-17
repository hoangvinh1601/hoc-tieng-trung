# Kế hoạch phần tài khoản và mạng xã hội (chưa làm)

Đây chỉ là bản phác thảo. Chưa tạo project, bảng hay khóa nào trên Supabase.
Khi bắt đầu làm, tạo một project riêng cho app này và chạy đoạn SQL dưới đây trong SQL Editor.

## Cần gì

- Mỗi người học có tài khoản riêng, tiến độ đi theo tài khoản (đổi máy không mất).
- Kết bạn, bảng xếp hạng giữa bạn bè, rủ bạn học khi bạn ấy dừng lâu.
- Trang mạng xã hội chỉ cho viết bằng pinyin và chữ Hán.
- Người ở cảnh giới cao mở lớp, người khác đặt lịch, nhắn tin riêng để hỏi bài.

## Bảng

```sql
-- hồ sơ, 1 dòng cho mỗi tài khoản (auth.users do Supabase quản lý)
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  mode text not null default 'tt' check (mode in ('tt','vd')),
  realm int not null default 0,          -- st.cg
  lessons int not null default 0,        -- lessonsDone()
  xp int not null default 0,
  last_active date,
  created_at timestamptz default now()
);

-- toàn bộ tiến độ của app (object st), lưu nguyên khối như bản artifact đang làm
create table progress (
  user_id uuid primary key references profiles on delete cascade,
  data jsonb not null,
  updated_at timestamptz default now()
);

-- kết bạn: a gửi lời mời, b chấp nhận
create table friends (
  a uuid references profiles on delete cascade,
  b uuid references profiles on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted')),
  created_at timestamptz default now(),
  primary key (a, b), check (a <> b)
);

-- bài đăng: chỉ chữ Hán, pinyin, số và dấu câu (không có chữ Latin không dấu thanh ngoài pinyin)
create table posts (
  id bigint generated always as identity primary key,
  user_id uuid not null references profiles on delete cascade,
  body text not null check (char_length(body) between 1 and 500
    and body ~ '^[\u3400-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffefa-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü0-9\s.,!?''"-]+$'),
  created_at timestamptz default now()
);
create table post_likes (post_id bigint references posts on delete cascade, user_id uuid references profiles on delete cascade, primary key (post_id, user_id));

-- lớp truyền đạo do người cảnh giới cao mở
create table classes (
  id bigint generated always as identity primary key,
  teacher uuid not null references profiles on delete cascade,
  title text not null, starts_at timestamptz not null, minutes int not null default 30,
  seats int not null default 5, meet_url text,
  created_at timestamptz default now()
);
create table bookings (class_id bigint references classes on delete cascade, user_id uuid references profiles on delete cascade, created_at timestamptz default now(), primary key (class_id, user_id));

-- nhắn tin riêng giữa hai người đã là bạn
create table messages (
  id bigint generated always as identity primary key,
  sender uuid not null references profiles on delete cascade,
  receiver uuid not null references profiles on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz default now()
);

-- rủ bạn học (nút "Nhờ bạn rủ học" trong app, APP.social.nudge)
create table nudges (
  id bigint generated always as identity primary key,
  sender uuid not null references profiles on delete cascade,
  receiver uuid not null references profiles on delete cascade,
  created_at timestamptz default now()
);
```

## Quyền đọc ghi (row-level security)

```sql
alter table profiles enable row level security;
alter table progress enable row level security;
alter table friends enable row level security;
alter table posts enable row level security;
alter table post_likes enable row level security;
alter table classes enable row level security;
alter table bookings enable row level security;
alter table messages enable row level security;
alter table nudges enable row level security;

create function is_friend(x uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from friends where status = 'accepted' and ((a = auth.uid() and b = x) or (b = auth.uid() and a = x)))
$$;

-- hồ sơ: ai đăng nhập cũng xem được (để tìm bạn, bảng xếp hạng), chỉ chủ sửa
create policy p_read on profiles for select to authenticated using (true);
create policy p_write on profiles for all to authenticated using (id = auth.uid()) with check (id = auth.uid());
-- tiến độ: chỉ chủ
create policy g_own on progress for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
-- bạn bè: hai người trong cặp xem; người gửi tạo; người nhận chấp nhận; ai trong cặp cũng xóa được
create policy f_read on friends for select to authenticated using (auth.uid() in (a, b));
create policy f_ask on friends for insert to authenticated with check (a = auth.uid() and status = 'pending');
create policy f_accept on friends for update to authenticated using (b = auth.uid()) with check (b = auth.uid());
create policy f_del on friends for delete to authenticated using (auth.uid() in (a, b));
-- bài đăng: ai đăng nhập cũng đọc, chỉ chủ viết và xóa
create policy po_read on posts for select to authenticated using (true);
create policy po_write on posts for insert to authenticated with check (user_id = auth.uid());
create policy po_del on posts for delete to authenticated using (user_id = auth.uid());
create policy pl_all on post_likes for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy pl_read on post_likes for select to authenticated using (true);
-- lớp: ai cũng xem; chỉ người có cảnh giới từ Kết Đan (2) trở lên mới mở lớp
create policy c_read on classes for select to authenticated using (true);
create policy c_open on classes for insert to authenticated with check (teacher = auth.uid() and (select realm from profiles where id = auth.uid()) >= 2);
create policy c_own on classes for update to authenticated using (teacher = auth.uid());
create policy c_del on classes for delete to authenticated using (teacher = auth.uid());
-- đặt lịch: người đặt và giáo viên của lớp xem
create policy b_read on bookings for select to authenticated using (user_id = auth.uid() or auth.uid() = (select teacher from classes where id = class_id));
create policy b_own on bookings for insert to authenticated with check (user_id = auth.uid());
create policy b_del on bookings for delete to authenticated using (user_id = auth.uid());
-- tin nhắn và lời rủ: chỉ hai người liên quan, chỉ gửi cho bạn bè (hoặc giáo viên của lớp mình đã đặt)
create policy m_read on messages for select to authenticated using (auth.uid() in (sender, receiver));
create policy m_send on messages for insert to authenticated with check (sender = auth.uid() and (is_friend(receiver)
  or exists (select 1 from bookings k join classes c on c.id = k.class_id where k.user_id = auth.uid() and c.teacher = receiver)));
create policy n_read on nudges for select to authenticated using (auth.uid() in (sender, receiver));
create policy n_send on nudges for insert to authenticated with check (sender = auth.uid() and is_friend(receiver));
```

## Ghi chú

- Khóa dùng trong app là khóa `anon` công khai; mọi bảo vệ dựa vào các policy ở trên. Khóa `service_role` không bao giờ đưa vào code.
- Bảng xếp hạng bạn bè: đọc `profiles` của những người `is_friend`, xếp theo `lessons` hoặc `xp`.
- Gói miễn phí của Supabase tạm dừng project sau khoảng 1 tuần không có truy cập. Repo này **không** làm công cụ gửi truy cập giả để né việc đó. Nếu cần, có thể thêm một GitHub Action chạy mỗi tuần chỉ để kiểm tra trạng thái project và báo cho bạn khi nó bị dừng, rồi bạn bấm Restore trong trang Supabase.
