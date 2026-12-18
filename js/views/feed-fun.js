'use strict';
/* ---------- built-in feed content: app news + daily activities, so the feed never starts empty ----------
   One activity of each kind per day (picked by dayN()). Rewards are coins, once a day, kept in st.fun.
   Each text is [traditional, simplified] where they differ. Add content by adding lines. */
const NEWS = [ // newest first: [date, text]
  ['17/12', 'Tặng đồ cho bạn bè: mở Trạng thái, bấm "Tặng bạn" ở món muốn tặng.'],
  ['17/12', 'Có trang Trạng thái: xu, rương, trang phục, cửa hàng, thú nuôi và cây.'],
  ['17/12', 'Có mục Giang hồ: bạn bè, bảng xếp hạng, bảng tin và lớp truyền đạo. Mời bạn bè bằng mã kết bạn.'],
];
const RIDDLES = [ // Đại năng ban phước: parts → character [answer, pinyin, meaning]
  ['日 + 月', '明', 'míng', 'sáng'], ['木 + 木', '林', 'lín', 'rừng'], ['人 + 木', '休', 'xiū', 'nghỉ ngơi'],
  ['女 + 子', '好', 'hǎo', 'tốt'], ['口 + 口 + 口', '品', 'pǐn', 'phẩm'], ['小 + 大', '尖', 'jiān', 'nhọn'],
  ['田 + 力', '男', 'nán', 'nam'], ['不 + 正', '歪', 'wāi', 'lệch'], ['日 + 生', '星', 'xīng', 'ngôi sao'],
  ['火 + 火', '炎', 'yán', 'nóng'], ['木 + 木 + 木', '森', 'sēn', 'rừng rậm'], ['上 + 下', '卡', 'kǎ', 'kẹt, thẻ'],
  ['自 + 心', '息', 'xī', 'hơi thở'], ['少 + 力', '劣', 'liè', 'kém'], ['口 + 鳥|口 + 鸟', '鳴|鸣', 'míng', 'hót, kêu'],
];
const ASKS = [ // Vấn đạo: make a sentence with these words [hanzi, pinyin, meaning]
  [['我', 'wǒ', 'tôi'], ['喜歡|喜欢', 'xǐhuan', 'thích'], ['茶', 'chá', 'trà']],
  [['今天', 'jīntiān', 'hôm nay'], ['學習|学习', 'xuéxí', 'học'], ['漢字|汉字', 'hànzì', 'chữ Hán']],
  [['朋友', 'péngyou', 'bạn'], ['一起', 'yìqǐ', 'cùng nhau'], ['吃飯|吃饭', 'chīfàn', 'ăn cơm']],
  [['老師|老师', 'lǎoshī', 'thầy cô'], ['說|说', 'shuō', 'nói'], ['中文', 'Zhōngwén', 'tiếng Trung']],
  [['明天', 'míngtiān', 'ngày mai'], ['去', 'qù', 'đi'], ['公司', 'gōngsī', 'công ty']],
  [['很', 'hěn', 'rất'], ['高興|高兴', 'gāoxìng', 'vui'], ['認識|认识', 'rènshi', 'quen biết']],
  [['山', 'shān', 'núi'], ['上', 'shàng', 'trên'], ['修煉|修炼', 'xiūliàn', 'tu luyện']],
];
const STORIES = [ // Tin tức tiên giới: [chinese, pinyin, vietnamese, question, question pinyin, question vietnamese]
  ['雲書山今天下雨了。小龍不去練劍，他在家喝茶看書。|云书山今天下雨了。小龙不去练剑，他在家喝茶看书。', 'Yúnshū Shān jīntiān xià yǔ le. Xiǎo Lóng bú qù liàn jiàn, tā zài jiā hē chá kàn shū.',
    'Hôm nay núi Vân Thư mưa. Tiểu Long không đi luyện kiếm, ở nhà uống trà đọc sách.', '下雨的時候你做什麼？|下雨的时候你做什么？', 'Xià yǔ de shíhou nǐ zuò shénme?', 'Trời mưa bạn làm gì?'],
  ['師父說：「每天學十個字，一年就是三千多個字。」|师父说：「每天学十个字，一年就是三千多个字。」', 'Shīfu shuō: "Měitiān xué shí ge zì, yì nián jiù shì sānqiān duō ge zì."',
    'Sư phụ nói: mỗi ngày học mười chữ, một năm là hơn ba nghìn chữ.', '你每天學幾個字？|你每天学几个字？', 'Nǐ měitiān xué jǐ ge zì?', 'Mỗi ngày bạn học mấy chữ?'],
  ['一隻小貓在山上睡覺，仙鶴來了，小貓跑了。|一只小猫在山上睡觉，仙鹤来了，小猫跑了。', 'Yì zhī xiǎo māo zài shān shang shuìjiào, xiānhè lái le, xiǎo māo pǎo le.',
    'Một chú mèo nhỏ ngủ trên núi, tiên hạc bay đến, mèo chạy mất.', '你喜歡什麼動物？|你喜欢什么动物？', 'Nǐ xǐhuan shénme dòngwù?', 'Bạn thích con vật nào?'],
  ['今天市場很熱鬧，大家買包子和水果。|今天市场很热闹，大家买包子和水果。', 'Jīntiān shìchǎng hěn rènao, dàjiā mǎi bāozi hé shuǐguǒ.',
    'Hôm nay chợ rất náo nhiệt, mọi người mua bánh bao và trái cây.', '你喜歡吃什麼？|你喜欢吃什么？', 'Nǐ xǐhuan chī shénme?', 'Bạn thích ăn gì?'],
  ['小月考試沒有過，她不難過，明天再來。|小月考试没有过，她不难过，明天再来。', 'Xiǎo Yuè kǎoshì méiyǒu guò, tā bù nánguò, míngtiān zài lái.',
    'Tiểu Nguyệt thi chưa đạt, cô không buồn, mai thi lại.', '你考試以前做什麼？|你考试以前做什么？', 'Nǐ kǎoshì yǐqián zuò shénme?', 'Trước khi thi bạn làm gì?'],
];
const ZT = s => s.split('|')[sc() === 's' && s.includes('|') ? 1 : 0]; // pick the user's script
const fun = () => st.fun || (st.fun = {});
const todayOf = a => a[dayN() % a.length];
const ASK_TAG = '【問道】', NEWS_TAG = '【仙界新聞】';

function funHtml() {
  const r = todayOf(RIDDLES), done = fun().bless === today(), pool = RIDDLES.map(x => ZT(x[1]));
  const opts = shuffle([ZT(r[1]), ...shuffle(pool.filter(c => c !== ZT(r[1]))).slice(0, 3)]);
  const a = todayOf(ASKS), s = todayOf(STORIES);
  return `<div class="card fun"><h3>Đại năng ban phước</h3><p>Ghép chữ: <span class="zh big">${ZT(r[0])}</span> = ?</p>
    ${done ? `<p>Đáp án: <span class="zh">${ZT(r[1])}</span> ${r[2]}, ${r[3]}. ${fun().blessOk ? 'Bạn đã nhận phước hôm nay.' : 'Mai thử lại nhé.'}</p>`
      : `<div class="row">${opts.map(c => `<button class="btn alt zh" data-s="bless" data-id="${c}">${c}</button>`).join('')}</div><p class="small mute">Đúng ngay lần đầu được 10 xu.</p>`}</div>
  <div class="card fun"><h3>Vấn đạo</h3><p>Đặt một câu có đủ các từ:</p><ul class="fwords">${a.map(w => `<li><span class="zh">${ZT(w[0])}</span> ${w[1]} · ${w[2]}</li>`).join('')}</ul>
    <button class="btn alt" data-s="ask">Đặt câu</button> <span class="small mute">${fun().ask === today() ? 'Đã nhận thưởng hôm nay.' : 'Đăng câu đủ từ được 5 xu.'}</span></div>
  <div class="card fun"><h3>Tin tức tiên giới</h3><p class="zh">${ZT(s[0])}</p><p class="small">${s[1]}</p>
    <details><summary class="small">Nghĩa</summary><p class="small">${s[2]}</p></details>
    <p>Bàn luận: <span class="zh">${ZT(s[3])}</span> <span class="small">${s[4]} · ${s[5]}</span></p>
    <div class="row"><button class="btn alt" data-s="hear">Nghe</button><button class="btn alt" data-s="discuss">Bàn luận</button></div></div>
  <details class="card fun"><summary><b>Tin từ Học tiếng Trung</b></summary>${NEWS.map(n => `<p class="small"><b>${n[0]}</b> ${n[1]}</p>`).join('')}</details>`;
}
function funCoins(n, why) { st.coin = coin() + n; save(); toast(vdw(`+${n} xu: ${why}`)); }
function startPost(tag) { const t = $('#pTxt'); t.value = tag + ' '; t.focus(); t.scrollIntoView({ block: 'center' }); }
// called by the post action in social.js after a post is saved
function funPosted(body) {
  if (!body.startsWith(ASK_TAG) || fun().ask === today()) return;
  const b = body.toLowerCase(), plain = p => p.normalize('NFD').replace(/[\u0300-\u036f\s]/g, '').toLowerCase();
  const has = w => w[0].split('|').some(z => b.includes(z)) || plain(b).includes(plain(w[1]));
  if (todayOf(ASKS).every(has)) { fun().ask = today(); funCoins(5, 'Vấn đạo'); }
}
Object.assign(SACT, {
  bless(c) {
    if (fun().bless === today()) return;
    const ok = c === ZT(todayOf(RIDDLES)[1]); fun().bless = today(); fun().blessOk = ok; if (ok) fun().bn = (fun().bn | 0) + 1;
    ok ? funCoins(10, 'Đại năng ban phước') : (save(), toast(vdw('Chưa đúng. Mai đại năng lại ban phước.')));
    render();
  },
  ask() { startPost(ASK_TAG); },
  discuss() { startPost(NEWS_TAG); },
  hear() { say(ZT(todayOf(STORIES)[0])); },
});
