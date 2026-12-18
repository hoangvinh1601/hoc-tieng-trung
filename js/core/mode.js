'use strict';
/* ---------- active mode: characters, realm names and story come from MODES[st.set.mode] ---------- */
let NPC = MODES.tt.npc;
const TH = () => MODES[st.set.mode] || MODES.tt;
const tx = k => TH().w[k];
// Social tab words: Hành trình vấn đạo is a career story, so its titles are modern (CEO, Shark), not tu tiên. Longest first.
const VD_WORDS = [['Đại năng ban phước', 'Câu đố của CEO'], ['đại năng lại ban phước', 'CEO lại ra câu đố mới'], ['Tin tức tiên giới', 'Tin thương trường'],
  ['Danh sư truyền đạo', 'Mentor xuất sắc'], ['lớp truyền đạo', 'lớp học nhóm'], ['Lớp truyền đạo', 'Lớp học nhóm'], ['Vấn đạo', 'Thử thách đặt câu'],
  ['Đồng cảnh giới', 'Cùng giai đoạn'], ['cảnh giới', 'giai đoạn'], ['Tinh tiến tuần này', 'Tiến bộ tuần này'], ['Tu vi thâm hậu', 'Kinh nghiệm dày dặn'],
  ['Tu vi', 'Điểm kinh nghiệm'], ['tu vi', 'điểm kinh nghiệm'], ['nhập môn', 'bắt đầu'], ['Đạo tâm bền bỉ', 'Bền bỉ mỗi ngày'], ['Tàng kinh các', 'Kho từ vựng'],
  ['Công pháp viên mãn', 'Thành thạo nhất'], ['Linh thú mạnh nhất', 'Thú cưng khỏe nhất'], ['Linh thú', 'Thú cưng'], ['linh thú', 'thú cưng'],
  ['Tiên thực xanh tốt', 'Cây xanh tốt nhất'], ['tiên thực', 'cây xanh'], ['Cây linh mộc', 'Cây'], ['linh lực', 'sức khỏe'], ['linh khí', 'độ xanh'],
  ['Phúc duyên dày', 'Shark giải đố'], ['Tự sáng công pháp', 'Tự soạn bài'], ['Hào sảng giang hồ', 'Đồng nghiệp hào phóng'], ['Tâm ma sắp hắc hóa', 'Sai nhiều nhất'],
  ['Kết Đan', () => typeof realmName === 'function' && typeof TEACH_AT !== 'undefined' ? realmName(TEACH_AT) : 'giai đoạn 3'], ['Giang hồ', 'Đồng hành']];
const vdw = h => st.set.mode !== 'vd' ? h : VD_WORDS.reduce((s, [a, b]) => s.split(a).join(typeof b === 'function' ? b() : b), String(h));
// Re-point every unit's story and realm label at the active mode. Called at start and when the mode changes.
function applyMode() {
  const m = TH();
  NPC = m.npc;
  LEVELS.forEach((lv, i) => { lv.realm = m.realm[i] || (lv.rn && lv.rn[m.id]) || [lv.name, '']; });
  ALL.forEach(x => { if (x !== x.u.ls[0]) return;
    const u = x.u, s = m.story[u.id] || (u.gen && u.gen(m)) || [u.name, 'mac', u.goal, null, '', ''], l = Z.lessons.find(y => y.id === u.id);
    u.s = { ai: s[0], npc: s[1], intro: s[2], say: s[3] != null && l ? SN[l.sents[s[3]]] : null, boss: s[4], out: s[5] }; });
  document.documentElement.dataset.mode = m.id;
  document.documentElement.classList.toggle('deco', st.set.deco !== false);
}
