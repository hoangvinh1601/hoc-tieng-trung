'use strict';
/* ---------- Bách tộc (vi.html only): 54 ethnic groups by region, village page, timed quiz, titles ---------- */
// Map of Viet Nam from Natural Earth (public domain), with Hoàng Sa and Trường Sa; island dots at their real positions
const VNM = {"land":"M53.1 89L52.8 88L53.4 87.1L52.3 85.7L53.7 85.4L54.4 83.2L52.4 80.9L51.6 81L49.5 78.3L49.7 77.5L51.7 76.8L52.3 75.3L50.9 75.4L49.3 74.1L49.1 73.3L47.7 73L46.7 71.9L46.6 70.7L45.6 71.8L44.9 71.6L44.6 70.1L43.6 69.4L43.5 66.1L42.5 66.1L41.2 63.2L40.2 63.4L35.8 59.3L33.4 54.3L32.1 54.4L30.3 52.8L29.6 51.5L29.9 50.2L30.5 49.9L29.9 49L26.2 48.1L24 46.3L21.2 45L21 44.4L17.8 43L20.1 41.2L19.2 39.2L20.3 39.5L21.4 38.9L22.1 39.5L22.9 39.1L24.1 40L25.1 39.9L25.9 38.6L27 38.1L27.1 37.5L26.5 37.1L28.4 36L28 34.2L25.5 33.9L25.8 32.6L24.9 31.9L22.7 31.6L23.5 30.7L24.2 30.8L25.1 29.5L21.2 26.7L19.8 26.4L17.2 27.5L16.3 29.4L13.8 27.8L11.6 27.8L10.4 27L8.6 23.8L7.7 23.5L8.8 21.6L8.2 21.7L9.4 20.2L9.1 18.6L8.1 19L7.8 17.6L7.2 19.2L6.3 19.4L5.7 17L4.6 16.4L4.6 15.8L1.5 13L1.1 12L2.1 11.9L4.3 8.3L8 10L8.8 11.3L9.7 11.7L12.6 8.1L14.5 10.2L15.8 8L18.8 10.9L19.9 8.2L21.3 7.7L21.5 8.6L22.7 9.1L24.5 7.6L25.8 7.9L27.2 6.7L26.9 5.1L27.7 4.3L30.8 3.5L31.8 2.3L33.9 4.4L34.1 5.4L35.6 5.6L37 7L38.4 6.2L39.7 6.2L40.9 7.5L43.1 6.7L46 8L45 10.2L44 10L43.5 11.5L43.8 12.7L44.6 13L44.7 16.3L45.5 15.9L47.3 16.8L48.2 16.7L48 17.8L50.7 18.8L51.4 20L52.3 19.5L53 20.2L55.5 19.4L57.6 21.1L57 21.6L56.8 20.7L56.2 21.1L55.4 20.8L55.3 21.9L54.5 21.9L53.7 23.1L53.2 22.5L53.2 23L52.1 22.7L52.3 23.1L51.5 23.6L51.7 25.7L50.2 26L50 26.6L48.7 26.4L49.5 25.6L48.3 25.7L48.1 26.5L46.8 26L47.5 26.9L46.9 26.6L46.8 27.2L45.9 26.4L46.2 25.8L44.6 25.8L45.7 26.6L45.2 27.2L46.2 29.2L44.8 29L45.2 29.4L44.1 29.4L44.5 30.1L43.4 30.6L44 30.5L44.1 31L43.4 31.6L44.2 31.5L44 33.4L43.2 32.9L43.8 33.1L43.8 33.8L42.2 33.8L40 36.2L39.5 36.4L39.5 35.7L39.3 36.4L38.7 36L38 36.7L37.8 38.1L37.2 38.3L37.8 38.2L36.4 40L36.6 43.3L34.7 46.1L36.1 48.1L36.1 49.4L36.4 48.5L36.8 50.1L39.3 53.4L41 53.9L41.8 55.4L42.6 54.8L43.5 56.5L42.6 57.2L43.2 59L41.2 58.3L42.6 58.7L42.1 58.8L42.4 59.2L43.1 59L45.8 62.6L49.1 65.1L50 66.7L49.4 67.3L50.1 66.9L54.2 70.1L52.3 69.5L54.4 70.5L54.4 71L54.8 70.8L56.1 72.2L55.7 72.1L56 73L56.7 73.2L57.1 72.4L58.1 72.5L58.6 73.6L58.2 73.6L59.6 73.8L59 74.5L59.9 75.1L59.6 76L60.2 75.9L60 74.4L60.9 74.4L60.7 75L60.2 74.9L60.2 75.7L63.6 80.7L64.2 80.8L63.6 81.3L63.9 81.6L64.4 81.1L65.1 82.7L65.6 82.5L65.6 81.7L66.8 83.5L66 84.6L66.4 84.5L67.1 87.6L68.1 88.7L67.9 90.5L70.2 97.1L70.2 98.4L69.7 97.1L69.4 97.9L70.1 100.7L69.3 99.7L70.6 101.3L70.2 101.9L69.6 101.1L69.5 102.1L70.3 102.6L69.8 103L70.1 103.6L70.4 103.2L70.4 105.2L71.8 106.9L71.7 107.5L70.8 107.8L71.8 109.4L71.6 110.3L71.2 109.1L70.6 109.4L71 109L70.7 108L69.3 109.5L69.3 110.6L69.7 110.1L69.5 110.6L70.6 112L70.1 112.5L69.1 111.4L68.7 111.6L69.6 112.9L69 113.3L70.1 117.3L69.4 117.2L69 114.7L69.3 116.2L68.5 117.4L68.9 117.8L69.3 117.3L69.6 118.6L68.6 120.3L67.5 119.7L67.5 122.4L67 122.9L65.7 122.7L64.7 124.2L63.2 124.2L60.6 126.9L60.2 126.5L58.7 126.8L57.7 129L56.5 128.8L50.7 132.2L49.9 131.9L49.8 131.2L48 131.2L48.4 129.9L47.9 129L48.3 130.6L48 129.8L47.8 131.3L47.5 130L45.9 129.1L45.5 130.8L44.8 130.8L44.2 131.6L44 131.1L44 131.5L45.6 131.3L46.1 133.2L42.5 132.8L46.1 134.4L44.7 136.3L43.2 135.6L41.3 133.4L43.1 135.8L45.1 137L44.9 137.6L44.8 137.2L44.1 137.8L39.5 133.7L44 138.6L43.9 139.9L42.3 140.6L36.7 135.9L39.2 138.5L40.4 140.7L40.3 142.3L34 144.7L31.9 147.9L29.8 149.7L27.5 150.3L26.1 149.9L27.3 149.4L27.2 149L28.5 148.8L27.4 148.9L28.2 148.5L28.1 147.9L27.1 148.3L26.7 147.8L27.2 140.9L27.8 137.5L29.6 136.6L29.9 137.4L29.9 136.5L28.9 135.1L27.9 135L26.6 133.7L25.1 134.6L24 132.3L24.3 131.8L23.9 132.2L23.6 131.8L24.7 130.7L27.4 130.7L29.5 128.9L28.9 127.2L29.6 126.5L31.9 127.6L32.8 126.4L36.1 125.8L37.1 127.6L37.8 127L40.2 128.3L39.6 126.7L40.3 126.2L39.9 125.3L39.3 125.4L36.9 123L37.2 121.6L37.1 120.6L36.4 120.1L36.7 119.6L37.8 119.6L38.6 118.3L42.5 119.4L42.7 117.4L42.2 116.3L45.2 116.3L45.9 115.3L47.6 115.2L50.1 112.9L51.1 112.7L52.1 113.5L53 112.6L53.5 109.9L52.5 105.8L53.9 102.3L53.9 101L52.3 98.2L52.2 96.2L51.5 96L51.1 94.8L51.4 92.6L52.9 90.7L53.1 89ZM40.5 139.8L41.3 140.1L41.2 140.6L40.8 140.7L40.7 140.2L40.3 139.9L40.6 140.3L40.3 140.3L39.3 138.4L40.5 139.8ZM45.4 133.3L45.7 133.4L45.4 133.7L43.4 133L45.4 133.3ZM49.7 131.4L50.1 131.7L49.2 132.3L48.9 132.8L48.8 132.1L49.6 131.8L49.7 131.4ZM47.5 131.6L47.8 131.9L47 132.3L46.9 131.6L47.1 131.2L46.9 131.1L47.4 130.8L47.6 130.9L47.3 131.7L47.5 131.6ZM47.2 130.7L46.7 130.4L46.7 129.7L46.9 129.6L47.4 130L47.3 130.6L47.1 130.2L47.2 130.7ZM70.4 113.8L70.6 113.9L70.5 114.1L70.1 114.1L69.6 113.7L70.4 113.8ZM44.8 148.6L44.6 148.6L44.8 149L44.3 149L44.2 149.5L43.8 149.2L43.9 148.9L44.8 148.3L44.8 148.6ZM43.2 137.1L43.6 137.4L43.6 137.7L42.5 136.6L43.2 137.1ZM20 132.3L20 133.5L19.5 135L19.7 135.9L19.3 135.7L19.1 134.4L18.6 133.3L17.9 132.8L17.7 132.3L18.7 132.3L19.2 131.5L20 132.3ZM46.9 131.4L46.3 131.3L46.7 131.7L46.7 131.9L46.3 131.9L45.7 131.1L45.7 130.3L46 130L45.7 129.3L46.7 130L46.5 130.4L46.8 131L46.5 131.1L46.8 131.1L46.9 131.4ZM48.8 28L49 28.1L48.7 27.9L48.8 28.2L48.4 28.1L48.8 28.7L48.6 28.6L48.5 29L48.5 28.7L48.2 28.7L48.4 28.5L48 28.5L48.1 28.7L47.3 28L47.2 27.6L47.5 27.6L47.7 27.2L48.1 27.6L48.4 27.4L48.6 27.8L49.1 28L48.8 28ZM46.5 27.2L47 28L46.8 28.1L46.5 27.9L46.3 27.2L46.3 27.6L45.8 27.2L46 26.7L46.4 26.8L46.5 27.2ZM53.1 26.9L53.3 26.4L53.4 26.6L52.7 27.9L52.5 27.9L52.6 27.2L53.1 26.9ZM55.2 25.8L55.7 26.1L55.2 26.6L55.4 26.2L55.2 25.8ZM53.2 25.8L53.4 25.6L53.4 25.8L53 26.8L51.9 27L52.8 26.4L52.9 25.8L53.1 25.9L53.2 25.6L53.2 25.8ZM54 24.8L53.6 26.2L53.4 26.1L53.6 26L53.5 25.7L54 24.8ZM53.6 23.9L53.9 23.8L53.7 24.1L53.1 24.4L52.5 25.1L51.8 25.5L51.6 25.4L52.1 24L52.4 23.9L52.4 23.2L53.1 23.7L53.1 24L53.6 23.9ZM55.9 22.4L54.9 22.9L55.9 22.4ZM56.4 22.1L57.7 22L56.3 22.5L56.1 22.5L56.2 22.3L56.5 22.3L56 22.2L56.4 22.1ZM66.7 130.5L67 130.8L66.9 131L66.6 130.9L66.7 130.5ZM71.1 110L71.2 110.3L71 110.4L70.3 109.9L70.8 109.7L71.1 110ZM51.6 27.7L51.8 28L51.4 27.9L51.3 27.6L51.6 27.7ZM51.7 27.1L51.9 27.2L51.8 27.4L51.3 27.2L51.7 27.1ZM56 25.8L56.2 25.6L56.3 25.8L55.9 26.1L56 25.8Z","isl":[[99.4,67.7],[88.4,78.2],[92.4,70.7],[93.3,71.5],[103.1,69.3],[98.7,66.2],[94.0,75.5],[98.0,70.5],[92.1,73.5],[128.5,133.6],[118.9,139.1],[115.6,135.9],[118.9,134.2],[119.8,132.3],[118.8,132.3],[119.7,132.1],[132.9,128.7],[133.0,127.8],[118.0,125.6],[125.1,124.9],[118.8,138.3]]};
const DTR = [ // id, name, map dot [x, y], first provinces that belong here
  ['tb', 'Tây Bắc', [18.3, 23], 'Lai Châu|Sơn La|Hòa Bình'],
  ['db', 'Đông Bắc', [35.6, 15], 'Hà Giang|Tuyên Quang|Lào Cai|Yên Bái|Cao Bằng|Bắc Thái|Hà Bắc|Lạng Sơn|Quảng Ninh|Vĩnh Phú|Hà Tây|Hải Phòng|Hải Hưng|Ninh Bình'],
  ['bt', 'Bắc Trung Bộ', [32.7, 48], 'Thanh Hóa|Nghệ An|Quảng Bình|Quảng Trị|Thừa Thiên-Huế'],
  ['tn', 'Tây Nguyên', [57.7, 108], 'Kon Tum|Gia Lai|Đắc Lắc|Lâm Đồng'],
  ['nt', 'Nam Trung Bộ', [67.3, 90], 'Quảng Nam-Đà Nẵng|Quảng Ngãi|Bình Định|Phú Yên|Khánh Hòa|Ninh Thuận|Bình Thuận'],
  ['nb', 'Nam Bộ', [36.5, 134], 'Sông Bé|Đồng Nai|Tây Ninh|TP Hồ Chí Minh|Hậu Giang|Vĩnh Long|Trà Vinh|Kiên Giang|Minh Hải|An Giang|Châu Đốc']];
const dtReg = d => (DTR.find(r => r[3].split('|').includes(d.pv[0])) || DTR[1])[0];
const DT_TITLES = [[0, 'Lữ khách'], [3, 'Khách của bản'], [10, 'Người quen của bản'], [25, 'Bạn của núi rừng'], [40, 'Người giữ chuyện'], [53, 'Sứ giả văn hóa']];
const dtSt = () => st.dt || (st.dt = { v: {}, bad: {} });
const dtDone = () => Object.keys(dtSt().v).length;
const dtTitle = () => DT_TITLES.filter(([n]) => dtDone() >= n).pop()[1];
const dtNum = n => n.toLocaleString('vi-VN');
let dtR = 'tb';

function vToc() {
  const s = dtSt(), next = DT_TITLES.find(([n]) => n > dtDone()), list = DTOC.filter(d => d.n !== 'Kinh' && dtReg(d) === dtR);
  const map = `<svg class="dtmap" viewBox="0 0 146.1 163" role="img" aria-label="Bản đồ Việt Nam, có quần đảo Hoàng Sa và quần đảo Trường Sa"><path d="${VNM.land}"/>
    ${VNM.isl.map(([x, y]) => `<circle class="isl" cx="${x}" cy="${y}" r="1.1"/>`).join('')}<ellipse class="arch" cx="98" cy="64" rx="11" ry="9"/><ellipse class="arch" cx="111" cy="116" rx="22" ry="20"/>
    <g class="lb"><text x="86" y="47">QĐ. Hoàng Sa</text><text x="88" y="52.5">(Đà Nẵng)</text><text x="100" y="141">QĐ. Trường Sa</text><text x="104" y="146.5">(Khánh Hòa)</text><text x="2" y="140">Phú Quốc</text><text x="36" y="157">Côn Đảo</text><text class="sea" x="88" y="96">BIỂN ĐÔNG</text></g>
    ${DTR.map(([id, , [x, y]]) => `<circle data-dtr="${id}" class="${id === dtR ? 'on' : ''}" cx="${x}" cy="${y}" r="${id === dtR ? 6 : 4.5}"/>`).join('')}</svg>`;
  return `<div class="card dthead"><span class="dtb">Bản thử</span><h2>Bách tộc · 54 dân tộc Việt Nam</h2>
    <p class="mute small">Danh hiệu: <b>${dtTitle()}</b> · đã ghé ${dtDone()}/53 bản${next ? ` · còn ${next[0] - dtDone()} bản nữa để thành <b>${next[1]}</b>` : ''}</p></div>${tgBar()}
  <div class="dtwrap">${map}<div class="dtregs" role="tablist" aria-label="Vùng">${DTR.map(([id, n]) => `<button role="tab" data-dtr="${id}" aria-selected="${id === dtR}">${n} <span class="mute small">${DTOC.filter(d => d.n !== 'Kinh' && dtReg(d) === id).length}</span></button>`).join('')}</div></div>
  <div class="dtgrid">${list.map(d => `<button class="card dtc${s.v[d.n] ? ' done' : ''}" data-dt="${d.n}"><b>${d.n}</b><span class="small mute">${d.fam} · ${dtNum(d.pop)} người</span>${TG[d.n] ? '<span class="small tgtag">Có bài học tiếng</span>' : ''}${s.v[d.n] ? `<span class="small">${ICON.check} ${s.v[d.n]}%</span>` : ''}</button>`).join('')}</div>
  <p class="small mute">Người Kinh (${dtNum(DTOC[0].pop)} người) sống khắp cả nước, nên không xếp vào vùng nào. Ảnh chụp thật của từng dân tộc sẽ được thêm sau.<br>Nguồn: ${DT_SRC.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('; ')}. Bản đồ nền: Natural Earth (phạm vi công cộng).</p>`;
}

function dtCard(n) {
  const d = DTOC.find(x => x.n === n), s = dtSt(), note = DT_NOTE[n] || [];
  openDlg(`<span class="dtb">Bản thử</span><h2>Bản người ${d.n}</h2>
    <div class="dtph" role="img" aria-label="Chỗ để ảnh chụp thật">Ảnh chụp thật: đang chờ</div>
    <dl class="dtdl"><dt>Tên gọi khác</dt><dd>${d.o.join(', ') || 'Không có'}</dd><dt>Sống nhiều ở</dt><dd>${d.pv.join(', ')}</dd>
    <dt>Ngữ hệ</dt><dd>${d.fam}</dd><dt>Dân số (2019)</dt><dd>${dtNum(d.pop)} người</dd></dl>
    ${note.length ? `<ul>${note.slice(0, -1).map(x => `<li>${x}</li>`).join('')}</ul><p class="small mute">Nguồn: ${note[note.length - 1]}</p>` : ''}
    <p class="small mute">Nguồn chung: danh sách của Chính phủ và Tổng điều tra 2019. Tên tỉnh theo danh sách cũ.${s.v[n] ? ` Điểm cao nhất của bạn: ${s.v[n]}%.` : ''}</p>
    <div class="row">${TG[n] ? `<button class="btn" data-tgo="${n}">Học ${TG[n].lang} (7 bài)</button>` : ''}<button class="btn${TG[n] ? ' alt' : ''}" data-dtq="${n}">Thử thách bản (5 câu, 15 giây mỗi câu)</button>
    <button class="btn alt" data-dtbad="${n}">${s.bad[n] ? 'Đã báo sai' : 'Báo sai'}</button></div>`, 'wide');
}

// questions built only from the sourced rows, so every answer can be checked against the card
function dtQs(d) {
  const oth = shuffle(DTOC.filter(x => x.n !== d.n && x.n !== 'Kinh')), q = [];
  const four = (ok, bad) => shuffle([ok, ...shuffle([...new Set(bad)].filter(x => x !== ok)).slice(0, 3)]);
  q.push({ q: `Người ${d.n} nói tiếng thuộc ngữ hệ nào?`, ok: d.fam, a: four(d.fam, DTOC.map(x => x.fam)) });
  const far = oth.filter(x => dtReg(x) !== dtReg(d)).map(x => x.pv[0]).filter(p => !d.pv.includes(p));
  q.push({ q: `Tỉnh nào có nhiều người ${d.n} sinh sống?`, ok: d.pv[0], a: four(d.pv[0], far) });
  if (d.o.length) q.push({ q: `Tên gọi khác của người ${d.n} là gì?`, ok: d.o[0], a: four(d.o[0], oth.flatMap(x => x.o)) });
  const band = p => p >= 1e6 ? 'Trên 1 triệu' : p >= 1e5 ? '100 nghìn đến 1 triệu' : p >= 1e4 ? '10 nghìn đến 100 nghìn' : 'Dưới 10 nghìn';
  q.push({ q: `Năm 2019 có khoảng bao nhiêu người ${d.n}?`, ok: band(d.pop), a: ['Trên 1 triệu', '100 nghìn đến 1 triệu', '10 nghìn đến 100 nghìn', 'Dưới 10 nghìn'] });
  q.push({ q: `Người ${d.n} sống nhiều nhất ở vùng nào?`, ok: DTR.find(r => r[0] === dtReg(d))[1], a: shuffle(DTR.map(r => r[1])).slice(0, 4) });
  const last = q[q.length - 1]; if (!last.a.includes(last.ok)) last.a[0] = last.ok, last.a = shuffle(last.a);
  return q.slice(0, 5);
}
let DQ = null, dqT = 0;
function dtQuiz(n) { DQ = { d: DTOC.find(x => x.n === n), qs: null, i: 0, ok: 0 }; DQ.qs = dtQs(DQ.d); dtAsk(); }
function dtAsk() {
  clearInterval(dqT); const { qs, i, d } = DQ;
  if (i >= qs.length) return dtEnd();
  const q = qs[i]; let left = 15;
  openDlg(`<p class="small mute">Bản người ${d.n} · câu ${i + 1}/${qs.length} · <b id="dqL">${left}</b> giây</p><div class="dqbar"><i id="dqB"></i></div>
    <h3>${q.q}</h3><div class="dqa">${q.a.map(a => `<button class="btn alt" data-dqa="${a}">${a}</button>`).join('')}</div><p id="dqF" class="small" role="status"></p>`);
  dqT = setInterval(() => { left--; const l = $('#dqL'); if (!l) return clearInterval(dqT); l.textContent = left; $('#dqB').style.width = (left / 15 * 100) + '%'; if (left <= 0) dtPick(null); }, 1000);
}
function dtPick(a) {
  clearInterval(dqT); const q = DQ.qs[DQ.i], good = a === q.ok; if (good) DQ.ok++;
  $$('[data-dqa]').forEach(b => { b.disabled = true; if (b.dataset.dqa === q.ok) b.classList.add('ok'); else if (b.dataset.dqa === a) b.classList.add('bad'); });
  $('#dqF').textContent = good ? 'Đúng rồi!' : `${a ? 'Chưa đúng' : 'Hết giờ'}. Đáp án: ${q.ok}.`;
  DQ.i++; setTimeout(() => DQ && dtAsk(), good ? 900 : 1800);
}
function dtEnd() {
  const { d, ok, qs } = DQ, p = Math.round(ok / qs.length * 100), s = dtSt(), was = dtTitle(); DQ = null;
  if (p >= 60) { s.v[d.n] = Math.max(s.v[d.n] || 0, p); save(); }
  const now = dtTitle();
  openDlg(`<h2>${p >= 60 ? 'Đã ghé thăm bản người ' + d.n : 'Chưa qua thử thách'}</h2><p>Bạn đúng ${ok}/${qs.length} câu (${p}%). ${p >= 60 ? '' : 'Cần đúng ít nhất 3 câu.'}</p>
    ${now !== was ? `<p><b>Danh hiệu mới: ${now}</b></p>` : ''}<div class="row"><button class="btn" data-dtq="${d.n}">Làm lại</button><button class="btn alt" data-dt="${d.n}">Xem lại thẻ</button></div>`);
  if ($('#toc.on')) render();
}
// Kiếm tiên test account: every village visited, last title
function dtUp() { const s = dtSt(); DTOC.forEach(d => { if (d.n !== 'Kinh') s.v[d.n] = 100; }); tgUp(); save(); } // tgUp: js/vi/tieng.js

document.addEventListener('click', e => {
  const t = e.target.closest('[data-dtr],[data-dt],[data-dtq],[data-dtbad],[data-dqa]'); if (!t) return; const d = t.dataset;
  if (d.dtr) { dtR = d.dtr; render(); }
  else if (d.dt) dtCard(d.dt);
  else if (d.dtq) dtQuiz(d.dtq);
  else if (d.dtbad) { dtSt().bad[d.dtbad] = Date.now(); save(); t.textContent = 'Đã báo sai'; toast('Đã ghi lại trên máy này. Cảm ơn bạn!'); }
  else if (d.dqa && DQ) dtPick(d.dqa);
});
TABS.splice(1, 0, ['toc', 'Bách tộc', 'users']);
$('#tabs').innerHTML = TABS.map(([id, n, ic]) => `<a href="#${id}" data-tab="${id}">${ICON[ic]}<span>${n}</span></a>`).join('');
addEventListener('DOMContentLoaded', () => { V.toc = vToc; if (location.hash === '#toc') render(); });
