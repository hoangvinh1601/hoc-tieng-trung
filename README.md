# Học tiếng Trung mỗi ngày

Ứng dụng web tự học tiếng Trung cho người Việt mới bắt đầu: thanh điệu, pinyin, nét chữ, chữ phồn thể và giản thể, từ vựng công sở, ngữ pháp, luyện nghe nói đọc viết có tính giờ, ôn tập ngắt quãng.

Người học chọn một trong hai câu chuyện khi vào app (đổi được trong Cài đặt). Bài học và tiến độ dùng chung:

- **Thế giới tu tiên**: lên núi Vân Thư, mỗi chữ Hán là một đạo phù, vượt ải và đột phá cảnh giới.
- **Hành trình vấn đạo**: câu chuyện trưởng thành của nhân viên mới ở một công ty Đài Loan, vượt từng chặng và mở khóa thành tựu.

Không cần cài đặt hay build để chạy. Toàn bộ là HTML, CSS và JavaScript thuần.

## Chạy thử trên máy

```bash
python3 -m http.server 8000
```

Mở http://localhost:8000. Cần chạy qua server (không mở thẳng file) vì app tải `data/strokes.json` bằng `fetch`.

## Cấu trúc thư mục

```
index.html              khung trang, nạp CSS và JS theo thứ tự
css/
  tokens.css            màu, bo góc, font (đổi màu thương hiệu ở đây)
  base.css              thẻ, nút, header, thanh tab
  path.css              bản đồ hành trình, nhân vật, khung truyện
  pages.css             Luyện tập, Ôn tập, Sổ tay, thành tựu, banner chiến dịch
  runner.css            màn làm bài, phần giới thiệu ban đầu
  fx.css                màu, trang trí, hiệu ứng riêng cho từng chế độ (tắt khi máy bật giảm chuyển động)
js/
  config.js             cài đặt cho người biên tập: banner chiến dịch, quảng cáo
  core/
    base.js             tiện ích chung, biểu tượng SVG, danh sách MODES
    text.js             hiển thị chữ Hán, pinyin, thanh điệu
    state.js            tiến độ người học (localStorage), lịch ôn ngắt quãng
    mode.js             chế độ đang dùng: nhân vật, cảnh giới, truyện
    audio.js            đọc tiếng Trung (giọng máy, có dự phòng)
    strokes.js          dữ liệu nét chữ và khung luyện viết
    random.js           ngẫu nhiên có hạt giống, tách câu thành thẻ
    files.js            đọc file .docx, .xlsx, .csv, .txt ngay trên trình duyệt (không thư viện ngoài)
    cultivate.js        cảnh giới theo số bài, thi đột phá, độ thuần thục từng từ và từng bài, phạt khi sai nhiều, đấu tâm ma
    achievements.js     danh sách thành tựu
    items.js            xu, vật phẩm (mũ, áo, phụ kiện, hào quang, uy hiệu), rương rơi đồ, nhân vật mặc đồ, chỗ nối quà tặng bạn bè
  modes/
    tu-tien.js          chế độ Thế giới tu tiên
    van-dao.js          chế độ Hành trình vấn đạo
  learn/
    exercises.js        các dạng câu hỏi (nghe, chọn nghĩa, gõ pinyin chọn chữ, điền từ, vẽ chữ...)
    cards.js            thẻ dạy (từ mới, mẫu câu, ngữ pháp, truyện)
    lessons.js          lộ trình: cấp, chặng, bài
    motivate.js         khi người học dừng lâu: hỏi bận hay chán, chế độ bận, mini game, rương thưởng, giờ nhắc
    pools.js            chọn từ và câu cho bài luyện hằng ngày
    grade-pinyin.js     chấm pinyin gõ tay
    pinyin-input.js     ô gõ pinyin: số → dấu thanh (ni3 → nǐ), nút ā á ǎ à
    hsk.js              kho từ HSK 1–9: tải từng cấp, gói 10 từ, thi thử, tìm từ
    tips.js             kho mẹo nhớ (thanh điệu, âm đầu, vần, chữ dễ nhầm, bộ thủ, ngữ pháp…), dùng chung cho bài học, phần giải thích lỗi và mục Mẹo
    explain.js          giải thích vì sao sai sau mỗi câu: sai thanh hay sai âm, chữ đồng âm, chữ na ná, nhầm nghĩa, sai trật tự câu
    garden.js           thú nuôi và cây: mỗi ngày một từ động vật / thực vật, lớn nhanh hơn khi từ đó thuần thục hơn
    mine.js             Kho của tôi: lưu từ và đoạn văn người học tự thêm, tách từ, tự tạo câu hỏi ôn
  ui/
    runner.js           chạy một bài: tiến độ, mạng, chấm, tổng kết
    exercise-views.js   giao diện từng dạng câu hỏi
    onboarding.js       các câu hỏi lần đầu (chọn chế độ, trình độ, mục tiêu, kiểu chữ)
  views/                bốn tab: path (Hành trình), practice, review, handbook, mine (Kho của tôi); trang Kho từ HSK nằm trong hsk.js
  app.js                điều hướng, sự kiện, hộp thoại, Cài đặt, đồng bộ tài khoản
  vendor/               hanzi-writer (thư viện vẽ chữ, giấy phép MIT)
data/
  data.js               nội dung bài học (sinh tự động, đừng sửa tay)
  strokes.json          nét chữ cho mọi chữ trong bài (sinh tự động)
  hsk/1.json … 7.json   kho từ HSK 3.0: cấp 1–6 và 7–9, mỗi dòng [giản, phồn, pinyin, nghĩa, nguồn nghĩa]
  strokes/*.json        nét chữ cho mọi chữ HSK, chia theo mã chữ, chỉ tải khi cần
tools/
  content.py            NỘI DUNG GỐC: bài học, từ, câu, ngữ pháp, bài đọc, âm, nét, bộ thủ
  build.py              kiểm tra pinyin, tạo giản thể, xuất data/
  hsk.py                tạo data/hsk/ và data/strokes/ từ danh sách HSK và từ điển CVDICT
  hsk_fix.py            nghĩa tiếng Việt đã rà tay, ghi đè nghĩa từ điển
tests/
  smoke.js              kiểm tra tự động bằng Playwright
```

Các file JS là script thường (không dùng `import`), nạp theo thứ tự trong `index.html`. File nào cũng chỉ dùng những gì file phía trên đã khai báo. Khi thêm file mới, thêm một dòng `<script>` vào đúng chỗ.

## Thêm bài học hoặc từ vựng

1. Sửa `tools/content.py`. Mỗi bài trong `LESSONS` có dạng:
   ```python
   {"id": "l10", "lv": 2, "name": "Tên bài", "goal": "Học xong bài này bạn làm được gì.",
    "words": [("電話", "diànhuà", "điện thoại", "điện thoại")],   # chữ phồn thể, pinyin, nghĩa, Hán Việt
    "sents": [("請打電話給我。", "Qǐng dǎ diànhuà gěi wǒ.", "Hãy gọi điện cho tôi.")],
    "grammar": ["time"]},                                          # khóa trong GRAMMAR
   ```
   Chỉ viết chữ phồn thể. Giản thể được tạo tự động.
2. Chạy build (cần Python 3):
   ```bash
   pip install opencc-python-reimplemented pypinyin
   npm pack hanzi-writer-data && mkdir -p tools/hanzi-writer-data && tar -xzf hanzi-writer-data-*.tgz -C tools/hanzi-writer-data
   python3 tools/build.py
   ```
   Build báo lỗi nếu pinyin bạn gõ khác pinyin chuẩn, và báo chữ nào thiếu dữ liệu nét.
3. Viết truyện cho bài mới trong **cả hai** file `js/modes/tu-tien.js` và `js/modes/van-dao.js`, mục `story`, với khóa là id bài (`l10`). Bài chưa có truyện vẫn chạy, chỉ hiện tên bài.

Thêm cả một cấp mới (ví dụ `"lv": 3`): thêm một dòng vào danh sách cấp trong `js/learn/lessons.js` (chỗ `[[1, 'Cấp 1 ...'], [2, 'Cấp 2 ...']]`) và thêm một mục vào `realm` của mỗi chế độ.

## Kho từ HSK 1–9

`data/hsk/` có 10.057 từ theo danh sách HSK 3.0 bản mới (2025): HSK 1 (294), 2 (197), 3 (487), 4 (972), 5 (1547), 6 (1684), 7–9 (4876). Mỗi từ có giản thể, phồn thể (Đài Loan), pinyin và nghĩa tiếng Việt. Cột cuối cho biết nguồn nghĩa: `2` đã rà tay (nghĩa trong bài học hoặc `tools/hsk_fix.py`), `0` lấy tự động từ CVDICT. App ghi “nghĩa tự động” cạnh các từ loại `0`.

Sửa nghĩa: thêm vào `FIX` trong `tools/hsk_fix.py` (khóa là chữ giản thể), rồi tạo lại:

```bash
mkdir -p tools/sources && cd tools/sources
curl -LO https://raw.githubusercontent.com/drkameleon/complete-hsk-vocabulary/main/complete.json
curl -L https://raw.githubusercontent.com/ph0ngp/CVDICT/main/CVDICT.u8 -o CVDICT.u8
cd ../.. && HWD=tools/hanzi-writer-data/package python3 tools/hsk.py
```

`tools/sources/` không đưa lên git.



Chép `js/modes/van-dao.js` thành file mới, đổi `MODES.vd` thành khóa mới (ví dụ `MODES.kd`), viết lại `name`, `pitch`, `icon`, nhân vật `npc`, `realm`, `story`, chữ giao diện `w` và lời giới thiệu `ob`. Thêm một dòng `<script>` ngay sau hai file chế độ trong `index.html`. Chế độ mới tự hiện ở bước chọn đầu tiên và trong Cài đặt.

## Kho của tôi (nội dung người học tự thêm)

Trang `#mine`, vào từ tab Luyện tập. Người học có thể:

- Gõ một từ: chữ Hán, pinyin (không bắt buộc, gõ số cũng được), nghĩa. Bỏ trống nghĩa thì app lấy từ kho HSK nếu có.
- Dán nhiều dòng `chữ | pinyin | nghĩa`, hoặc chép thẳng các dòng từ Excel.
- Tải file: `.xlsx` (đọc trang tính đầu tiên; mỗi hàng có ô chữ Hán là một từ, ô pinyin và ô nghĩa ở các cột khác), `.docx` (bảng thành từ vựng, đoạn chữ thành đoạn văn), `.csv`, `.txt`. File `.doc`, `.xls` đời cũ chưa đọc được.
- Thêm đoạn văn hoặc hội thoại (ghi `A：` hay `Tên:` đầu dòng để app biết ai nói).

Từ đoạn văn, app tự tạo bài ôn ngay trên trình duyệt, không cần AI: đọc bài có pinyin, điền chỗ trống, chọn nghĩa của từ trong bài, nghe chọn câu, ghép câu, đoán ai nói (hội thoại), viết pinyin. App tách từ bằng cách so với kho HSK nên chữ đa âm hoặc từ chuyên ngành có thể sai pinyin, nghĩa.

Bản chạy trong Claude có thêm nút “Nhờ Claude dịch và soạn câu hỏi” (khả năng `sample`): Claude dịch từng câu sang tiếng Việt và soạn 5 câu hỏi đọc hiểu; nút chỉ hiện khi có Claude. Trên GitHub Pages không có nút này.

Nội dung tự thêm lưu trong `localStorage` khóa `zh-hoc-mine`, chỉ trên máy đó, không đồng bộ. Chỉ khi bấm nút Claude thì đoạn văn đó mới được gửi cho Claude.

## Sửa lỗi và mẹo nhớ

Sau mỗi câu, app báo đúng hay sai và đáp án. Khi sai, khung bên dưới nói thêm vì sao sai và kèm tối đa 2 mẹo hợp với lỗi đó. Áp dụng cho mọi bài: bài học, luyện tập, bộ ngẫu nhiên mỗi ngày, gói HSK, thi thử và Kho của tôi. Thi thử cũng hiện giải thích ngay sau từng câu (không gom đến cuối), vì chạy chung khung làm bài.

- Gõ pinyin: chỉ ra âm tiết sai, sai thanh hay sai âm, và nhận ra lỗi hay gặp (zh/z, n/ng, l/n, iu/ui/un viết tắt, y/w, ü sau j q x, thanh 3 biến điệu).
- Chọn đáp án: nói lựa chọn kia nghĩa là gì, hai từ có chung chữ nào, nghe nhầm thanh hay nhầm âm, gợi ý Hán Việt và mẹo chữ dễ nhầm.
- Gõ chữ Hán: chữ đồng âm hay chữ na ná. Ghép câu: chỉ chỗ sai đầu tiên và quy tắc trật tự câu.
- Bài nói và bài viết tay do người học tự chấm nên chỉ có mẹo, không có giải thích chi tiết.

Thêm mẹo: thêm một dòng `[id, nhóm, tiêu đề, nội dung]` vào `TIPS` trong `js/learn/tips.js`. Mẹo tự hiện trong mục Sổ tay › Mẹo. Muốn gắn mẹo vào bài học thì thêm `tipCard('id')` trong `js/learn/lessons.js`; muốn app nhắc khi sai thì nối vào bảng trong `js/learn/explain.js` (ví dụ `INI_TIP`, `LOOK`).

## Gõ pinyin, chọn chữ và điền từ

- **Gõ pinyin, chọn chữ** (`ime`): giống bàn phím tiếng Trung thật. Người học gõ pinyin (không cần dấu thanh, ü gõ v), app hiện danh sách chữ khớp, gồm cả từ đồng âm khác nghĩa, theo phồn hoặc giản thể đang chọn. Chọn bằng cách bấm hoặc bấm số, Enter chọn chữ đầu. Thứ tự chữ cố định trong mỗi câu và không để lộ đáp án. Chọn sai thì app giải thích: đồng âm khác nghĩa, hay gõ sai pinyin.
- **Điền từ vào câu**: câu mẫu có một chỗ trống, người học gõ pinyin rồi chọn từ còn thiếu.
- **Pinyin có dấu** (`pinyin`) chỉ còn ở bài Từ mới (lần đầu gặp từ, luyện phát âm) và trong Tự luyện > Viết. Mọi bài ôn, thi, bài hằng ngày, HSK, Kho của tôi dùng Gõ pinyin, chọn chữ.
- Khi làm bài có thanh trên cùng hiện **Câu X/Y** cạnh đồng hồ đếm ngược.
- Ý tưởng lấy từ ảnh chụp màn hình web forumflashstudy.com mà người dùng gửi (đếm giờ, số câu, giải thích khi sai, câu điền chỗ trống). Web đó chặn đọc tự động nên chỉ tham khảo qua ảnh; nội dung, câu hỏi và giao diện ở đây là của app.

## Thêm ngôn ngữ

Phần riêng của từng ngôn ngữ nằm trong `js/lang/zh.js` (biến `LANG`): tên, giọng đọc, các kiểu chữ (phồn/giản), tên phiên âm và cách tính "phím gõ" của một từ cho bài Gõ chọn chữ. Phần còn lại (chạy bài, ôn tập ngắt quãng, cảnh giới, cửa hàng) dùng chung. Để thêm ngôn ngữ: chép `zh.js` thành file mới, điền các trường, làm bộ dữ liệu cùng dạng `data/data.js` (từ có `t`, `p`, `v`), rồi nạp file đó thay cho `zh.js` trong `index.html`. Bài viết chữ theo nét và thanh điệu là riêng tiếng Trung.

## Cảnh giới và độ thuần thục

Quy tắc nằm ở đầu `js/core/cultivate.js`, tên gọi theo từng chế độ nằm trong `cg` của `js/modes/*.js` (tu tiên: Luyện Khí, Trúc Cơ…; vấn đạo: Thực tập sinh, Nhân viên mới…). Các tầng trên bản đồ Hành trình giờ gọi là “Tầng” để không trùng với cảnh giới.

- **Cảnh giới** theo số bài đã học (bài trên Hành trình và gói HSK): `CG_AT = [0, 10, 25, 45, 70, 100, 140, 190, 250, 320, 400, 490, 590, 700, 820, 950]`. 9 bậc đầu thuộc Nhân giới (Luyện Khí → Độ Kiếp), 7 bậc sau thuộc Tiên giới (Chân Tiên, Huyền Tiên, Kim Tiên, Thái Ất, Đại La, Tiên Vương, Tiên Đế); chế độ vấn đạo đi tiếp Chuyên gia cấp cao → Huyền thoại. Tên thế giới nằm ở `worlds` trong `cg`. Thêm bậc mới thì thêm một số vào `CG_AT` và một tên vào `realms` của cả hai chế độ. Mỗi cảnh giới chia sơ, trung, hậu kỳ. Đủ bài thì tới bình cảnh, phải thi đột phá (12 từ đã học + 3 câu thanh điệu, có tính giờ, 3 mạng, đúng từ 80%). Bậc đã qua lưu ở `st.cg`.
- **Thuần thục từng từ** (`MW = [0, 3, 6, 10, 15, 20, 30]`): mỗi lần học thẻ từ hoặc trả lời đúng là 1 lần luyện. Lưu ở `st.wd[id].m`.
- **Thuần thục từng bài** (`ML = [0, 1, 2, 3, 5, 8]`): số lần học xong bài, lưu ở `st.lc`.
- **Sai nhiều**: sai 10 lần thì tụt một bậc (luyện sai công pháp). Sai 15 lần thì tẩu hỏa nhập ma: từ đó luôn có trong Ôn tập và thêm vào Bài hôm nay. Đúng 3 lần liền hoặc thắng Đấu tâm ma (các từ sai nhiều nhất, 3 mạng, đúng từ 70%) là thoát.

Tab **Giang hồ** (`#ban`) cần tài khoản, dữ liệu nằm ở Supabase (dự án `hoc-tieng-trung`):
- Phần Tài khoản (tên, mã kết bạn, lưu, đăng xuất) và danh sách bài bị báo cáo cho admin nằm trong cửa sổ Cài đặt (`sbSettings` trong js/views/social.js).
- Tài khoản thử: chủ dự án bật `profiles.test` trong SQL. App tự mở khóa mọi bài, từ, đồ, thành tựu mỗi lần đăng nhập (js/net/master.js), giữ chuỗi ngày học; máy chủ loại tài khoản này khỏi mọi bảng xếp hạng và phần thưởng.

- **Tài khoản:** đăng ký bằng email và mật khẩu. Không đăng nhập vẫn học như cũ trên máy. Lần đầu đăng nhập, app hỏi có đưa tiến độ trên máy vào tài khoản không. Tiến độ tự lưu lên tài khoản sau mỗi lần lưu (chờ 2,5 giây), nên học trên máy khác vẫn tiếp được. Đăng xuất thì máy quay về tiến độ khách cũ.
- **Bạn bè:** kết bạn bằng mã 6 ký tự, bảng xếp hạng bạn bè và toàn bộ, nút Rủ học (mỗi người một lần một ngày). Nút "Nhờ bạn rủ học" khi dừng lâu gửi lời rủ cho mọi bạn.
- **Bảng tin:** chỉ cho viết chữ Hán (phồn hoặc giản) và pinyin, gõ số thanh tự đổi thành dấu. Kiểm ở cả máy (`zhCheck` trong `js/net/sb.js`) lẫn máy chủ (`private.zh_only`). Thích, bình luận, báo cáo, chặn. Bài bị 3 người báo cáo tự ẩn; người trong bảng `admins` ẩn, hiện lại hoặc xóa bài.
- **Hoạt động trên bảng tin** (`js/views/feed-fun.js`): mỗi ngày một câu đố ghép chữ (Đại năng ban phước, đúng lần đầu +10 xu), một bộ từ để đặt câu (Vấn đạo, đăng câu đủ từ +5 xu), một mẩu chuyện tiên giới có nghe và câu hỏi bàn luận, và tin của app. Thêm nội dung bằng cách thêm dòng vào các mảng ở đầu file.
- **Tặng bạn:** bảng `gifts` (`supabase/05_gifts.sql`): chỉ tặng bạn đã kết, không bị chặn, 5 món/phút, 20 món/ngày; người nhận lấy một lần khi mở app. Kho đồ nằm trong tiến độ của từng người nên máy chủ không kiểm người tặng có món đó hay không.
- **Bảng vàng** (`js/views/boards.js`, `supabase/06_boards.sql`): 13 bảng: đồng cảnh giới, tinh tiến tuần này, tu vi, đạo tâm bền bỉ (chuỗi ngày), tàng kinh các (từ), công pháp viên mãn (độ thuần thục), linh thú, tiên thực, phúc duyên (đố đúng), tự sáng công pháp (kho riêng), hào sảng (quà tặng, máy chủ đếm), danh sư (chỗ đặt lớp, máy chủ đếm), tâm ma sắp hắc hóa (câu sai, chỉ người tự bật). Top 3 mỗi bảng mỗi tuần nhận thưởng một lần (50/30/15 xu, hạng 1 thêm uy hiệu Bảng vàng đề danh); máy chủ kiểm thứ hạng khi nhận. Phần lớn số liệu do app tự báo nên chỉ dùng thưởng nhỏ.
- **Kho chung:** người học chọn từ trong Kho của tôi để góp (bảng `shared_words`, 30 từ/phút, 200/ngày); từ chỉ hiện cho người khác sau khi quản trị viên duyệt.
- **Lớp truyền đạo:** từ Kết Đan (cảnh giới 2) trở lên được mở lớp có giờ, số chỗ và link phòng họp ngoài (Meet, Zoom). Link chỉ hiện cho thầy và người đã đặt chỗ.
- **Tin nhắn:** nhắn riêng giữa bạn bè, hoặc giữa thầy và học viên của lớp.

Mã nguồn: `js/net/sb.js` (đăng nhập, đồng bộ, gọi máy chủ bằng `fetch`), `js/views/social.js` (giao diện), `css/social.css`. Bảng dữ liệu, quyền từng dòng (RLS) và giới hạn tần suất nằm trong `supabase/01_accounts.sql` đến `04_classes_chat.sql`, chạy theo thứ tự. App chỉ dùng khóa publishable, không có khóa dịch vụ nào trong repo.

Cài đặt cần làm trong Supabase (Authentication): Site URL và Redirect URLs là link Pages; tắt "Confirm email" hoặc cài SMTP riêng, vì SMTP mặc định chỉ gửi thư cho thành viên nhóm dự án. Số liệu trên bảng xếp hạng do máy người học tự báo nên có thể bị sửa. Gói miễn phí tạm dừng dự án sau một tuần không dùng; mở lại trong bảng điều khiển Supabase.

## Khi người học dừng lâu

Nằm trong `js/learn/motivate.js`, lưu ở `st.mo`.

- **Khi nào hỏi:** nghỉ từ 3 ngày (`STALL_GAP`) hoặc đứng yên một bậc cảnh giới từ 7 ngày (`STALL_STAY`). Trang Hành trình hỏi “Đang bận / Thấy hơi chán / Vẫn ổn”, mỗi lần cách nhau ít nhất 7 ngày.
- **Đang bận:** mục tiêu tạm còn 1 bài mỗi ngày (mục tiêu cũ lưu lại), có bài nhanh 6 câu khoảng 3 phút và giờ nhắc. Bấm “Hết bận rồi” để trở lại.
- **Thấy chán:** hai mini game (Ghép cặp chữ và nghĩa; Đua thanh điệu 30 giây, có kỷ lục riêng), rương thưởng sau khi xong bài hôm nay, giờ nhắc. Mini game cũng có ở tab Luyện tập cho mọi người.
- **Giờ nhắc:** quá giờ mà chưa xong bài thì trang Hành trình hiện lời nhắc. Thông báo của trình duyệt chỉ bật khi người học bấm cho phép, và chỉ hiện khi trang đang mở (chưa có máy chủ gửi thông báo).
- **Bạn bè rủ học:** để sẵn chỗ ở `APP.social` trong `js/config.js`. Khi có tài khoản và bạn bè, gán `social: { nudge() {...} }` thì nút “Nhờ bạn rủ học” hiện ra.

## Trạng thái, cửa hàng, thú nuôi và cây

- **Trạng thái nhân vật** (cửa sổ bật lên khi bấm hình nhân vật ở góc phải đầu trang, `openStatus()` trong `js/views/status.js`): cảnh giới, xu, thú nuôi và cây, uy hiệu, toàn bộ thành tựu, trang phục và phụ kiện. Cửa hàng mở từ ô xu (`#shop`). Trang **Ôn tập** giờ chứa bí kíp đang tu luyện (bài đã học, mức thuần thục) và từ đã học theo mức.
- **Phát hành:** khi đổi file js/css, tăng số `?v=` của file đó trong `index.html` để trình duyệt không giữ bản cũ (GitHub Pages lưu bản cũ khoảng 10 phút).
- **Xu** (`st.coin`): mỗi lần xong bài được 2–6 xu theo % đúng, bài thi được gấp đôi; mini game +3, rương thưởng +10, cho thú ăn hoặc tưới cây +2.
- **Rương rơi đồ** sau mỗi lần xong: thi (từ 80%) 50%, bài hôm nay 40%, bài học 25%, ôn tập 15%. Độ hiếm: Thường 60, Hiếm 28, Quý 10, Huyền thoại 2.
- **Thêm vật phẩm:** thêm một dòng vào `ITEMS` trong `js/core/items.js`. `price: null` là chỉ có trong rương. Gói trả phí nằm ở `PAID`, hiện là "Sắp có", app không thu tiền.
- **Quà tặng bạn bè:** phần bạn bè gán `GIFT.send = async itemId => true/false` để gửi, và gọi `giveItem(itemId, tenBan)` khi nhận. Khi `GIFT.send` có giá trị, nút "Tặng bạn" hiện ở túi đồ.
- **Thú nuôi và cây** (`st.pet`, `st.tree`): mỗi ngày học một từ mới (24 con vật, 24 cây cỏ), qua 60% là cho ăn được. Điểm lớn = tổng (1 + mức thuần thục) của các từ đã cho ăn, mốc 0, 3, 8, 15, 25, 40.
- Tất cả nằm trong `st`, nên đi theo tài khoản khi đã đăng nhập.

## Thêm thành tựu

Thêm một dòng vào `ACH` trong `js/core/achievements.js`: `[id, tên, cách đạt, hàm kiểm tra]`. Thành tựu được kiểm tra sau mỗi bài và báo cho người học một lần.

## Chiến dịch, sự kiện, quảng cáo

Thêm một mục vào `campaigns` trong `js/config.js`:

```js
{ id: 'tet-2027', from: '2027-01-20', to: '2027-02-10', title: 'Học từ vựng Tết', text: '10 từ về Tết trong tuần này.',
  link: { label: 'Xem thêm', url: 'https://...' } }
```

Banner hiện ở đầu tab Hành trình trong khoảng ngày đó. Người học bấm dấu x để ẩn. Đổi màu thương hiệu trong `css/tokens.css`, tên app trong `index.html` (thẻ `<title>`, logo `.brand`, thẻ mô tả `claude:search`).

## Kiểm tra trước khi đăng

```bash
npm i -D playwright && npx playwright install chromium
python3 -m http.server 8000 &
node tests/smoke.js
```

Kết quả phải có chiều rộng trang bằng chiều rộng màn hình (không tràn ngang) và danh sách lỗi rỗng, ở cả 390 px và 1280 px.

## Dữ liệu người học

Tiến độ lưu trong `localStorage` (khóa `zh-hoc-v1`); từ và đoạn văn tự thêm lưu riêng ở khóa `zh-hoc-mine` và không đồng bộ. Khi chạy trong Claude, app đồng bộ thêm vào tài khoản người học (xem cuối `js/app.js`), nên mỗi tài khoản có tiến độ, cảnh giới và chế độ học riêng. Trên GitHub Pages thì riêng theo từng trình duyệt. Không có máy chủ riêng.

## Nguồn và giấy phép bên thứ ba

- Dữ liệu nét chữ: [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) (từ Make Me a Hanzi, giấy phép Arphic Public License).
- Thư viện vẽ chữ: [hanzi-writer](https://github.com/chanind/hanzi-writer) (MIT).
- Chuyển phồn sang giản: OpenCC. Kiểm tra pinyin: pypinyin.
- Danh sách từ HSK: [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) © Yanis Zafirópulos (MIT).
- Nghĩa tiếng Việt cho kho từ HSK: [CVDICT](https://github.com/ph0ngp/CVDICT) của Phong Phan (CC BY-SA 4.0), dịch máy từ CC-CEDICT và được tác giả rà phần lớn. Vì vậy nội dung `data/hsk/*.json` cũng theo giấy phép CC BY-SA 4.0.
- Cốt truyện và nhân vật của hai chế độ được viết riêng cho app này.
- Mẹo nhớ trong `js/learn/tips.js` được viết lại bằng lời riêng, dựa trên kiến thức dạy tiếng Trung phổ biến và các trang tham khảo:
  - https://prepedu.com/vi/blog/cach-nho-chu-han
  - https://prepedu.com/vi/blog/thanh-dieu-tieng-trung
  - https://prepedu.com/vi/blog/214-bo-thu-tieng-trung
  - https://studycli.org/vi/learn-chinese/what-is-pinyin/
  - https://studycli.org/vi/learn-chinese/chinese-measure-words/
  - https://web.mit.edu/jinzhang/www/pinyin/spellingrules/

## Gói tiếng Anh (`en.html`)

Cùng bộ máy bài học, chạy với ngôn ngữ thứ hai. Mỗi ngôn ngữ là một cặp file:

- `js/lang/<mã>.js`: cấu hình (`LANG`): giọng đọc, có gõ ký tự hay không (`ime`), loại bài tập thay thế (`ex`), các tab ẩn (`hide`), Level 0 (`l0`) và danh sách level.
- `data/<mã>.js`: nội dung: từ, câu, bài học, ngữ pháp, bài đọc, âm, mẹo, đề viết và nói, câu chuyện của hai chế độ.
- `js/en/en-app.js`: phần riêng của tiếng Anh (bảng IPA, bài chính tả, bài viết và bài nói có giờ, Sổ tay, tra từ). Nạp trước `js/app.js`.

Nội dung bản đầu: 44 âm IPA chia 5 nhóm có hướng dẫn khẩu hình, 15 bài với 300 từ, 20 điểm ngữ pháp có giải thích khi sai, 8 bài đọc, 8 đề viết và 8 đề nói kiểu IELTS (có giờ, bài mẫu, bảng tự chấm). Bài nói tự ghi âm rồi so với bài mẫu, chưa chấm tự động.

Tiến độ tiếng Anh lưu ở khóa `en-hoc-v1` trên máy, chưa đồng bộ tài khoản và chưa có phần Giang hồ.

Toàn bộ nội dung tiếng Anh được viết riêng cho app. Cách chia bài và dạng bài có tham khảo cấu trúc của British Council LearnEnglish (https://learnenglish.britishcouncil.org/free-resources), forumflashstudy.com và Duolingo, không chép văn bản, bài tập, âm thanh hay hình ảnh của các trang này. Sổ tay có mục Tài liệu trỏ tới các trang miễn phí đó.
