'use strict';
/* ---------- pet and tree: three animal words / three plant words a day ----------
   st.pet / st.tree = { fed: {wordId: day}, bx: bonus, bd: {day: n} }. Growth = sum over fed words of (1 + that word's mastery level)
   + bonus from finished tests, exams, reviews and practice (70%+, up to 3 a day). Words join review like any other word. */
const GW = (pre, rows) => rows.map(([t, s, p, v, hv], i) => {
  const old = Z.words.find(w => w.t === t); if (old) return old; // share mastery with a lesson word
  const w = { id: pre + i, t, s, p, v, hv, y: LANG.ime ? p.split(' ') : undefined }; W[w.id] = w; ALLW.push(w); return w;
});
const PET_W = GW('pa', Z.pet || [
  ['狗', '狗', 'gǒu', 'con chó', 'cẩu'], ['貓', '猫', 'māo', 'con mèo', 'miêu'], ['鳥', '鸟', 'niǎo', 'con chim', 'điểu'], ['魚', '鱼', 'yú', 'con cá', 'ngư'],
  ['馬', '马', 'mǎ', 'con ngựa', 'mã'], ['牛', '牛', 'niú', 'con bò', 'ngưu'], ['羊', '羊', 'yáng', 'con dê, con cừu', 'dương'], ['豬', '猪', 'zhū', 'con lợn', 'trư'],
  ['雞', '鸡', 'jī', 'con gà', 'kê'], ['鴨子', '鸭子', 'yā zi', 'con vịt', 'áp tử'], ['兔子', '兔子', 'tù zi', 'con thỏ', 'thố tử'], ['老虎', '老虎', 'lǎo hǔ', 'con hổ', 'lão hổ'],
  ['熊貓', '熊猫', 'xióng māo', 'gấu trúc', 'hùng miêu'], ['猴子', '猴子', 'hóu zi', 'con khỉ', 'hầu tử'], ['大象', '大象', 'dà xiàng', 'con voi', 'đại tượng'], ['蛇', '蛇', 'shé', 'con rắn', 'xà'],
  ['龍', '龙', 'lóng', 'con rồng', 'long'], ['老鼠', '老鼠', 'lǎo shǔ', 'con chuột', 'lão thử'], ['熊', '熊', 'xióng', 'con gấu', 'hùng'], ['獅子', '狮子', 'shī zi', 'sư tử', 'sư tử'],
  ['蝴蝶', '蝴蝶', 'hú dié', 'con bướm', 'hồ điệp'], ['蜜蜂', '蜜蜂', 'mì fēng', 'con ong', 'mật phong'], ['烏龜', '乌龟', 'wū guī', 'con rùa', 'ô quy'], ['青蛙', '青蛙', 'qīng wā', 'con ếch', 'thanh oa'],
]);
const PLANT_W = GW('pl', Z.plant || [
  ['花', '花', 'huā', 'hoa', 'hoa'], ['樹', '树', 'shù', 'cây', 'thụ'], ['草', '草', 'cǎo', 'cỏ', 'thảo'], ['葉子', '叶子', 'yè zi', 'lá cây', 'diệp tử'],
  ['竹子', '竹子', 'zhú zi', 'cây tre, trúc', 'trúc tử'], ['茶', '茶', 'chá', 'trà', 'trà'], ['蘋果', '苹果', 'píng guǒ', 'quả táo', 'tần quả'], ['香蕉', '香蕉', 'xiāng jiāo', 'quả chuối', 'hương tiêu'],
  ['西瓜', '西瓜', 'xī guā', 'dưa hấu', 'tây qua'], ['玫瑰', '玫瑰', 'méi guī', 'hoa hồng', 'mai khôi'], ['菜', '菜', 'cài', 'rau', 'thái'], ['森林', '森林', 'sēn lín', 'rừng', 'sâm lâm'],
  ['種子', '种子', 'zhǒng zi', 'hạt giống', 'chủng tử'], ['水果', '水果', 'shuǐ guǒ', 'trái cây', 'thủy quả'], ['葡萄', '葡萄', 'pú tao', 'quả nho', 'bồ đào'], ['橘子', '橘子', 'jú zi', 'quả quýt', 'quất tử'],
  ['荷花', '荷花', 'hé huā', 'hoa sen', 'hà hoa'], ['松樹', '松树', 'sōng shù', 'cây thông', 'tùng thụ'], ['蘑菇', '蘑菇', 'mó gu', 'cây nấm', 'ma cô'], ['玉米', '玉米', 'yù mǐ', 'bắp ngô', 'ngọc mễ'],
  ['米', '米', 'mǐ', 'gạo', 'mễ'], ['根', '根', 'gēn', 'rễ cây', 'căn'], ['櫻花', '樱花', 'yīng huā', 'hoa anh đào', 'anh hoa'], ['梅花', '梅花', 'méi huā', 'hoa mai', 'mai hoa'],
]);
PET_W.forEach(w => w.pool = PET_W); PLANT_W.forEach(w => w.pool = PLANT_W);
const GROW_AT = [0, 3, 8, 15, 25, 40];
const GD = {
  pet: { words: PET_W, name: 'Linh thú', verb: 'Cho ăn', done: 'đã cho ăn', stages: ['Trứng linh thú', 'Ấu thú', 'Tiểu thú', 'Linh thú', 'Thần thú', 'Thánh thú'] },
  tree: { words: PLANT_W, name: 'Cây linh mộc', verb: 'Tưới cây', done: 'đã tưới', stages: ['Hạt giống', 'Mầm non', 'Cây non', 'Cây lớn', 'Ra hoa', 'Kết trái'] },
};
const gd = k => st[k] || (st[k] = { fed: {} });
function grow(k) {
  const fed = Object.keys(gd(k).fed), pts = fed.reduce((a, id) => a + 1 + wLv(id), 0) + (gd(k).bx | 0);
  const s = GROW_AT.reduce((n, t, i) => pts >= t ? i : n, 0);
  return { fed, pts, s, next: GROW_AT[s + 1], today: Object.values(gd(k).fed).includes(today()) };
}
const FEED_N = 3;
const nextWords = k => GD[k].words.filter(w => !gd(k).fed[w.id]).slice(0, FEED_N);
function gardenBonus() { // a good test or practice also feeds the pet and waters the tree, 3 times a day at most
  const d = today(), b = gd('pet').bd || (gd('pet').bd = {});
  if ((b[d] | 0) >= 3) return 0;
  Object.keys(b).forEach(x => x !== d && delete b[x]); b[d] = (b[d] | 0) + 1;
  ['pet', 'tree'].forEach(k => { gd(k).bx = (gd(k).bx | 0) + 1; });
  return 1;
}

function petSvg(s) {
  if (!s) return '<ellipse cx="50" cy="60" rx="20" ry="26" fill="#f4ead2" stroke="#c9a25e" stroke-width="2"/><path d="M36 56l6 4 6-5 6 5 6-4" fill="none" stroke="#c9a25e" stroke-width="2"/>';
  const r = 12 + s * 4, y = 78 - r;
  return `${s >= 5 ? `<circle cx="50" cy="${y}" r="${r + 10}" fill="#f2c230" opacity=".25"/>` : ''}${s >= 4 ? `<path d="M${50 - r} ${y}q-14-10-10-22q8 6 14 14M${50 + r} ${y}q14-10 10-22q-8 6-14 14" fill="#bfe3f2" stroke="#6aa9c4"/>` : ''}
    <path d="M${50 - r * .7} ${y - r * .6}l-4-${8 + s * 2} ${10 + s} ${6 + s}zM${50 + r * .7} ${y - r * .6}l4-${8 + s * 2} -${10 + s} ${6 + s}z" fill="#e8a35c"/>
    <circle cx="50" cy="${y}" r="${r}" fill="#f0b46a" stroke="#c97f34" stroke-width="2"/><circle cx="${50 - r * .35}" cy="${y - 2}" r="2.5" fill="#3b2f2a"/><circle cx="${50 + r * .35}" cy="${y - 2}" r="2.5" fill="#3b2f2a"/>
    <path d="M${50 - 4} ${y + r * .35}q4 3 8 0" fill="none" stroke="#3b2f2a" stroke-width="1.5"/>${s >= 3 ? `<path d="M46 ${y - r}l4-8 4 8" fill="#f2c230"/>` : ''}`;
}
function treeSvg(s) {
  const soil = '<ellipse cx="50" cy="86" rx="30" ry="6" fill="#a5824a"/>';
  if (!s) return `${soil}<ellipse cx="50" cy="82" rx="5" ry="4" fill="#7a5a2f"/>`;
  if (s === 1) return `${soil}<path d="M50 84v-14" stroke="#3fa35f" stroke-width="3"/><path d="M50 72q-10-2-10-10q10 0 10 10q0-10 10-10q0 8-10 10" fill="#5cc17d"/>`;
  const h = 18 + s * 8, cr = 10 + s * 5;
  const dots = (c, n) => Array.from({ length: n }, (_, i) => `<circle cx="${50 + Math.cos(i * 2.4) * cr * .6}" cy="${86 - h - 4 + Math.sin(i * 2.4) * cr * .5}" r="${s === 5 ? 3.5 : 2.5}" fill="${c}"/>`).join('');
  return `${soil}<path d="M50 86v-${h}" stroke="#7a5a2f" stroke-width="${3 + s}"/><circle cx="50" cy="${86 - h - 4}" r="${cr}" fill="#4caf6e"/><circle cx="${50 - cr * .5}" cy="${86 - h + 2}" r="${cr * .6}" fill="#5cc17d"/><circle cx="${50 + cr * .5}" cy="${86 - h + 2}" r="${cr * .6}" fill="#5cc17d"/>${s === 4 ? dots('#f7a8c4', 7) : s === 5 ? dots('#e8503a', 7) : ''}`;
}
function gardenCard(k) {
  const g = GD[k], r = grow(k), ws = nextWords(k);
  const bar = r.next ? `<div class="bar"><i style="width:${(r.pts - GROW_AT[r.s]) / (r.next - GROW_AT[r.s]) * 100}%"></i></div><p class="small mute">Còn ${r.next - r.pts} điểm để lên ${g.stages[r.s + 1]}.</p>` : '<p class="small">Đã trưởng thành hoàn toàn.</p>';
  return `<div class="card gcard"><svg viewBox="0 0 100 100" aria-hidden="true">${k === 'pet' ? petSvg(r.s) : treeSvg(r.s)}</svg><div style="flex:1;min-width:0">
    <h3>${g.name} · ${g.stages[r.s]}</h3><p class="small mute" style="margin:0">${r.fed.length}/${g.words.length} từ ${g.done}. Mỗi lần học ${FEED_N} từ mới. Làm bài kiểm tra, thi, ôn tập hay luyện tập đạt 70% trở lên cũng giúp ${k === 'pet' ? 'thú' : 'cây'} lớn (tối đa 3 lần mỗi ngày).</p>${bar}
    <div class="row">${r.today ? `<span class="small"><b>Hôm nay ${g.done} rồi.</b></span>` : ws.length ? `<button class="btn" data-it="feed:${k}">${g.verb}: <span class="zh">${ws.map(txt).join(' · ')}</span></button>` : ''}${r.fed.length ? `<button class="btn alt" data-it="train:${k}">Ôn từ ${k === 'pet' ? 'con vật' : 'cây cỏ'}</button>` : ''}</div></div></div>`;
}
function feed(k) {
  const ws = nextWords(k); if (!ws.length || grow(k).today) return;
  // teach the new words, then a check mixed with words fed before; options come from the same topic
  const old = shuffle(grow(k).fed.map(id => W[id]).filter(Boolean)).slice(0, 2);
  const check = shuffle([...ws.flatMap((w, i) => [quiz(w, QZ[i % 3]), quiz(w, QZ[(i + 1) % 3 + 1])]), ...old.map(w => quiz(w, pick(QZ)))]);
  runSet(`${GD[k].verb}: ${ws.map(w => w.v).join(', ')}`, [...ws.map(w => T.word(w)), ...check], { garden: 1, onDone: pct => {
    if (pct < 70) return toast('Chưa đủ 70%, thử lại nhé.');
    ws.forEach(w => { learn(w.id); gd(k).fed[w.id] = today(); }); st.coin = coin() + 3;
  }, end: pct => pct < 70 ? 'Chưa đủ 70%, thử lại nhé' : `${GD[k].name} ${GD[k].done}: +3 xu` });
}
function trainGarden(k) {
  const ws = shuffle(grow(k).fed.map(id => W[id]).filter(Boolean)).slice(0, 8);
  runSet(`Ôn từ ${k === 'pet' ? 'con vật' : 'cây cỏ'}`, shuffle(ws.flatMap((w, i) => [quiz(w, QZ[i % 3]), quiz(w, QZ[(i + 1) % 3])])));
}
