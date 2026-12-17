'use strict';
/* ---------- audio ---------- */
let tts = null, dict = null;
// voices for this language, best first: downloaded "Enhanced/Premium" and online neural voices, then known clear ones.
// Cantonese (zh-HK, yue) is left out because the app teaches Mandarin.
const VQ = v => (/premium|enhanced|natural|neural|nâng cao|cao cấp/i.test(v.name) ? 6 : 0) + (/google|online/i.test(v.name) ? 4 : 0)
  + (/mei-?jia|ting-?ting|li-?li|yu-?shu|hsiao|xiao|yun|samantha|daniel|serena|karen|ava|zoe/i.test(v.name) ? 3 : 0)
  - (/compact|eloquence|grand|rocko|shelley|flo\b|reed|sandy|bad news|bells|bubbles|whisper|zarvox|trinoids|organ|jester|cellos|albert|boing|superstar|wobble/i.test(v.name) ? 8 : 0);
const voices = () => ('speechSynthesis' in window ? speechSynthesis.getVoices() : [])
  .filter(v => LANG.voice.test(v.lang) && !/zh[-_]HK|yue/i.test(v.lang)).sort((a, b) => VQ(b) - VQ(a));
const region = v => v.lang.replace('_', '-');
function pickVoice() {
  const vs = voices(), want = st.set.voice;
  return vs.find(v => v.name === st.set.vname) || vs.find(v => region(v) === want) || vs.find(v => (/TW|Hant/i.test(v.lang)) === (want === 'zh-TW')) || vs[0];
}
if ('speechSynthesis' in window) speechSynthesis.getVoices();
function say(text) {
  const want = st.set.voice, v = pickVoice();
  if (v || !tts) {
    if (!('speechSynthesis' in window)) return toast('Trình duyệt này không phát được âm thanh.');
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (v) u.voice = v;
    u.lang = v ? v.lang : want; u.rate = st.set.rate;
    speechSynthesis.speak(u);
    if (!v && !say.warned) say.warned = toast(`Máy chưa có giọng đọc ${LANG.name.toLowerCase()}, âm có thể không chuẩn. Có thể cài thêm giọng này trong cài đặt máy.`);
    return;
  }
  tts.speak(text, { language: want, rate: Math.min(1.5, Math.max(0.7, st.set.rate)) }).catch(() => toast('Chưa phát được âm thanh.'));
}
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say); });
let tT = 0;
function toast(m) { const t = $('#toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(tT); tT = setTimeout(() => t.style.display = 'none', 3500); return true; }
