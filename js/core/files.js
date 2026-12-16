'use strict';
/* ---------- read learner files in the browser (.docx, .xlsx, .csv, .txt); nothing is uploaded ---------- */
// Minimal zip reader: central directory + DecompressionStream('deflate-raw').
async function unzip(buf) {
  const v = new DataView(buf), u8 = new Uint8Array(buf), out = {};
  let e = buf.byteLength - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('not a zip');
  let p = v.getUint32(e + 16, true);
  for (let n = v.getUint16(e + 10, true); n > 0; n--) {
    const method = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), off = v.getUint32(p + 42, true);
    const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl));
    const start = off + 30 + v.getUint16(off + 26, true) + v.getUint16(off + 28, true), raw = u8.subarray(start, start + size);
    if (method === 0 || method === 8) { raw.m = method; out[name] = raw; }
    p += 46 + nl + xl + cl;
  }
  return { names: Object.keys(out), text: async n => { const r = out[n]; if (!r) return null;
    const b = r.m === 0 ? r : await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
    return new TextDecoder().decode(b); } };
}
const xml = s => new DOMParser().parseFromString(s, 'application/xml');
const W_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const runText = el => [...el.getElementsByTagNameNS(W_NS, '*')].map(n => n.localName === 't' ? n.textContent : n.localName === 'tab' ? '\t' : n.localName === 'br' ? '\n' : '').join('');
async function readDocx(z) {
  const d = xml(await z.text('word/document.xml')), rows = [], lines = [];
  for (const el of d.getElementsByTagNameNS(W_NS, 'body')[0].children) {
    if (el.localName === 'tbl') for (const tr of el.getElementsByTagNameNS(W_NS, 'tr')) rows.push([...tr.getElementsByTagNameNS(W_NS, 'tc')].map(c => runText(c).trim()));
    else if (el.localName === 'p') lines.push(runText(el));
  }
  return { rows, text: lines.join('\n') };
}
async function readXlsx(z) {
  const ss = await z.text('xl/sharedStrings.xml'), shared = ss ? [...xml(ss).getElementsByTagName('si')].map(si => [...si.getElementsByTagName('t')].map(t => t.textContent).join('')) : [];
  const sheet = z.names.filter(n => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a, b) => parseInt(a.slice(19)) - parseInt(b.slice(19)))[0];
  if (!sheet) return { rows: [], text: '' };
  const col = r => [...r.replace(/\d+/g, '')].reduce((a, c) => a * 26 + c.charCodeAt(0) - 64, 0) - 1;
  const rows = [...xml(await z.text(sheet)).getElementsByTagName('row')].map(r => { const out = [];
    for (const c of r.getElementsByTagName('c')) { const t = c.getAttribute('t'), vv = c.getElementsByTagName('v')[0];
      out[col(c.getAttribute('r') || 'A')] = (t === 's' ? shared[+(vv && vv.textContent)] : t === 'inlineStr' ? [...c.getElementsByTagName('t')].map(x => x.textContent).join('') : vv ? vv.textContent : '') || ''; }
    return Array.from(out, x => (x || '').trim()); });
  return { rows, text: '' };
}
// text lines with | , tab or ; separators become rows; the whole text is kept as a possible passage
const textRows = s => s.split(/\r?\n/).filter(l => /[|\t;]/.test(l)).map(l => l.split(/\s*[|\t;]\s*/));
async function readFile(f) {
  const ext = f.name.toLowerCase().split('.').pop();
  if (ext === 'txt' || ext === 'csv') { const s = await f.text(); return { rows: ext === 'csv' ? s.split(/\r?\n/).map(l => l.split(/\s*[,;\t]\s*/)) : textRows(s), text: ext === 'csv' ? '' : s }; }
  if (ext === 'docx' || ext === 'xlsx') { const z = await unzip(await f.arrayBuffer()); return ext === 'docx' ? readDocx(z) : readXlsx(z); }
  throw new Error(ext === 'doc' || ext === 'xls' ? 'old' : 'type');
}
