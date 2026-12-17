'use strict';
/* ---------- pools for practice ---------- */
const doneUnits = () => Z.lessons.filter(l => st.done[`${l.id}s`]);
function poolWords(scope) {
  if (scope === 'all') return Z.words;
  if (scope && scope !== 'learned') return Z.lessons.find(l => l.id === scope).words.map(i => W[i]);
  const k = known(); return k.length >= 4 ? k : Z.lessons[0].words.map(i => W[i]);
}
function poolSents(scope) {
  if (scope === 'all') return Z.sents;
  if (scope && scope !== 'learned') return Z.sents.filter(s => s.l === scope);
  const ls = doneUnits(); return ls.length ? ls.flatMap(l => l.sents.map(i => SN[i])) : Z.lessons[0].sents.map(i => SN[i]);
}
const hanPool = p => p.filter(w => [...w.t].some(isHan));
function daily() {
  rnd = seeded('zh' + today());
  const p = poolWords('learned'), ss = poolSents('learned');
  const set = [G.tone(), G.tone(), G.listen(pick(p)), G.listenChar(pick(p)), G.meaning(pick(p)), ...G.read(pick(Z.readings)).slice(0, 2), quiz(pick(p), 'ime'), ss.length ? G.blank(pick(ss)) : quiz(pick(p), 'ime'), G.draw(pick(hanPool(p))), G.speak(pick(ss), 'read'), G.speak(pick(ss), 'trans')];
  rnd = Math.random;
  return [...set, ...madWords().slice(0, 3).map(w => quiz(w, 'meaning'))];
}
