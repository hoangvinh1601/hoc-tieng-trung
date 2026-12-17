'use strict';
/* ---------- language pack: English (loaded by en.html instead of js/lang/zh.js) ---------- */
const LANG = {
  id: 'en', name: 'Tiếng Anh',
  voice: /^en/i,
  voices: [['en-GB', 'Anh (Anh)'], ['en-US', 'Anh (Mỹ)']],
  sound: 'IPA', sample: 'Hello, my name is Minh. Nice to meet you.', ime: false,
  ex: { ime: 'spell', pinyin: 'spell', typeChar: 'spell', draw: 'meaning' }, // Chinese-only exercise types → English ones
  find: (w, s) => w.t.length > 2 && new RegExp(`\\b${w.t}\\b`, 'i').test(s.t),
  units: t => t.toLowerCase().replace(/[^a-z'\s]/g, ' ').split(/\s+/).filter(Boolean),
  key: p => String(p || '').toLowerCase().replace(/[^a-z]/g, ''),
  levels: [[1, 'Cấp 1 · Giao tiếp và công việc'], [2, 'Cấp 2 · Cuộc sống hằng ngày'], [3, 'Cấp 3 · Chủ đề IELTS']],
  hide: ['ban', 'hsk', 'mine'], // Chinese-only parts (social, HSK bank, personal word store) not in v1
  l0: [
    { id: 'zv', name: 'Nguyên âm', goal: 'Nghe và đọc 20 nguyên âm IPA.', ls: [['v1', 'Nguyên âm ngắn', 0], ['v2', 'Nguyên âm dài', 1], ['v3', 'Nguyên âm đôi', 2]] },
    { id: 'zc', name: 'Phụ âm', goal: 'Đọc 24 phụ âm, nhớ âm cuối.', ls: [['c1', 'Cặp phụ âm', 3], ['c2', 'Phụ âm còn lại', 4]] },
  ].map(u => Object.assign(u, { ls: u.ls.map(([k, name, g]) => ({ key: 'z' + k, name, make: () => sndLesson(g) })) })),
};
