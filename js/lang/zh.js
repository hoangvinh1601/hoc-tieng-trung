'use strict';
/* ---------- language pack: Chinese ----------
   What is specific to one language lives here; the shared engine (runner, exercises, review, realms) reads LANG.
   Adding a language later: copy this file (e.g. js/lang/ja.js), fill the same fields, point data/data.js at its words,
   and load that file instead of this one in index.html. See README "Thêm ngôn ngữ". */
const LANG = {
  id: 'zh', name: 'Tiếng Trung',
  voice: /^(zh|cmn)/i,                       // speech voices that count for this language
  scripts: { t: 'Phồn thể', s: 'Giản thể' }, // word fields t / s; txt() shows the one chosen in settings
  sound: 'pinyin',                           // name of the sound spelling in word field p
  // what a learner types on a pinyin keyboard to find a word: no tones, no spaces, ü typed as v (or u)
  key: p => String(p || '').toLowerCase().normalize('NFD').replace(/u\u0308|v/g, 'u').replace(/[^a-z]/g, ''),
};
