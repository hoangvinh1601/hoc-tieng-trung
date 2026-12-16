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
    achievements.js     danh sách thành tựu
  modes/
    tu-tien.js          chế độ Thế giới tu tiên
    van-dao.js          chế độ Hành trình vấn đạo
  learn/
    exercises.js        các dạng câu hỏi (nghe, chọn nghĩa, viết pinyin, vẽ chữ...)
    cards.js            thẻ dạy (từ mới, mẫu câu, ngữ pháp, truyện)
    lessons.js          lộ trình: cấp, chặng, bài
    pools.js            chọn từ và câu cho bài luyện hằng ngày
    grade-pinyin.js     chấm pinyin gõ tay
    pinyin-input.js     ô gõ pinyin: số → dấu thanh (ni3 → nǐ), nút ā á ǎ à
  ui/
    runner.js           chạy một bài: tiến độ, mạng, chấm, tổng kết
    exercise-views.js   giao diện từng dạng câu hỏi
    onboarding.js       các câu hỏi lần đầu (chọn chế độ, trình độ, mục tiêu, kiểu chữ)
  views/                bốn tab: path (Hành trình), practice, review, handbook
  app.js                điều hướng, sự kiện, hộp thoại, Cài đặt, đồng bộ tài khoản
  vendor/               hanzi-writer (thư viện vẽ chữ, giấy phép MIT)
data/
  data.js               nội dung bài học (sinh tự động, đừng sửa tay)
  strokes.json          nét chữ cho mọi chữ trong bài (sinh tự động)
tools/
  content.py            NỘI DUNG GỐC: bài học, từ, câu, ngữ pháp, bài đọc, âm, nét, bộ thủ
  build.py              kiểm tra pinyin, tạo giản thể, xuất data/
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

## Thêm một chế độ (câu chuyện) mới

Chép `js/modes/van-dao.js` thành file mới, đổi `MODES.vd` thành khóa mới (ví dụ `MODES.kd`), viết lại `name`, `pitch`, `icon`, nhân vật `npc`, `realm`, `story`, chữ giao diện `w` và lời giới thiệu `ob`. Thêm một dòng `<script>` ngay sau hai file chế độ trong `index.html`. Chế độ mới tự hiện ở bước chọn đầu tiên và trong Cài đặt.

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

Tiến độ lưu trong `localStorage` (khóa `zh-hoc-v1`). Khi chạy trong Claude, app đồng bộ thêm vào tài khoản người học (xem cuối `js/app.js`). Không có máy chủ riêng.

## Nguồn và giấy phép bên thứ ba

- Dữ liệu nét chữ: [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) (từ Make Me a Hanzi, giấy phép Arphic Public License).
- Thư viện vẽ chữ: [hanzi-writer](https://github.com/chanind/hanzi-writer) (MIT).
- Chuyển phồn sang giản: OpenCC. Kiểm tra pinyin: pypinyin.
- Cốt truyện và nhân vật của hai chế độ được viết riêng cho app này.
