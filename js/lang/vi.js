'use strict';
/* ---------- language pack: Vietnamese for foreigners (loaded by vi.html instead of js/lang/zh.js) ---------- */
// Vietnamese letters carry diacritics, so \b (ASCII only) can't mark word edges: use Unicode letter look-arounds
const viRe = t => new RegExp(`(?<![\\p{L}])${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'iu');
const LANG = {
  id: 'vi', name: 'Tiếng Việt', word: 'Vietnamese word',
  voice: /^vi/i,
  voices: [['vi-VN', 'Việt Nam']],
  sound: 'thanh', sample: 'Xin chào, tôi tên là Minh. Rất vui được gặp bạn.', ime: false,
  ex: { ime: 'spell', pinyin: 'spell', typeChar: 'spell', draw: 'meaning' }, // Chinese-only exercise types → spelling ones
  find: (w, s) => [...w.t].length > 1 && viRe(w.t).test(s.t),
  wre: viRe,
  units: t => t.toLowerCase().replace(/[^\p{L}'\s]/gu, ' ').split(/\s+/).filter(Boolean),
  key: p => String(p || '').toLowerCase().normalize('NFD').replace(/[^a-z]/g, ''),
  levels: [[1, 'Cấp 1 · Basics'], [2, 'Cấp 2 · Daily life'], [3, 'Cấp 3 · People and culture']],
  hide: ['ban', 'hsk', 'mine'], // social, HSK bank and personal word store are Chinese-only for now
  l0: [
    { id: 'zt', name: 'Six tones', goal: 'Hear and name the 6 tones.', ls: [['t', 'The six tones', 0]] },
    { id: 'zv', name: 'Vowels', goal: 'Read the 12 vowels and the common vowel pairs.', ls: [['v1', 'Single vowels', 1], ['v2', 'Vowel pairs', 2]] },
    { id: 'zc', name: 'Consonants', goal: 'Read every first consonant and the word endings.', ls: [['c1', 'First consonants', 3], ['c2', 'Two-letter consonants and endings', 4]] },
  ].map(u => Object.assign(u, { ls: u.ls.map(([k, name, g]) => ({ key: 'z' + k, name, make: () => sndLesson(g) })) })),
};
