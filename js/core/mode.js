'use strict';
/* ---------- active mode: characters, realm names and story come from MODES[st.set.mode] ---------- */
let NPC = MODES.tt.npc;
const TH = () => MODES[st.set.mode] || MODES.tt;
const tx = k => TH().w[k];
// Re-point every unit's story and realm label at the active mode. Called at start and when the mode changes.
function applyMode() {
  const m = TH();
  NPC = m.npc;
  LEVELS.forEach((lv, i) => { lv.realm = m.realm[i] || (lv.rn && lv.rn[m.id]) || [lv.name, '']; });
  ALL.forEach(x => { if (x !== x.u.ls[0]) return;
    const u = x.u, s = m.story[u.id] || (u.gen && u.gen(m)) || [u.name, 'mac', u.goal, null, '', ''], l = Z.lessons.find(y => y.id === u.id);
    u.s = { ai: s[0], npc: s[1], intro: s[2], say: s[3] != null && l ? SN[l.sents[s[3]]] : null, boss: s[4], out: s[5] }; });
  document.documentElement.dataset.mode = m.id;
}
