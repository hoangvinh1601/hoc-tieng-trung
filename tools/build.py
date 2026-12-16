import json, sys, re, unicodedata, shutil, os
sys.path.insert(0, os.path.dirname(__file__))
import content as C
import opencc
from pypinyin import pinyin, Style

t2s = opencc.OpenCC('tw2s')
S = lambda t: t2s.convert(t)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data')
os.makedirs(OUT, exist_ok=True)
warn = []

def strip_tone(p):
    return ''.join(c for c in unicodedata.normalize('NFD', p) if unicodedata.category(c) != 'Mn')

TONES={'\u0304':1,'\u0301':2,'\u030c':3,'\u0300':4}
def tone_of(x):
    for c in unicodedata.normalize('NFD', x):
        if c in TONES: return TONES[c]
    return 5
def check(t, p):
    t = re.sub(r'^[A-Z我同事]+[：:]', '', t); p = re.sub(r'^(A|B|Wǒ|Tóngshì|Jīnglǐ shuō): ', '', p)
    han = [c for c in t if '\u4e00' <= c <= '\u9fff']
    ref = [x[0] for x in pinyin(''.join(han), style=Style.TONE)]
    mine = unicodedata.normalize('NFC', re.sub(r"[^a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]", '', unicodedata.normalize('NFC', p).lower()))
    i = 0
    for ch, r in zip(han, ref):
        n = len(strip_tone(r)); seg = mine[i:i+n]; i += n
        if strip_tone(seg) != strip_tone(r): warn.append(f'LETTERS {t} | {p} | at {ch}: {seg} vs {r}'); return
        a, b = tone_of(seg), tone_of(r)
        if a != b and not (a == 5 or ch in '不一'): warn.append(f'TONE {t} | {p} | {ch}: mine {seg} ref {r}')
    if i != len(mine): warn.append(f'LEN {t} | {p}')


def seg(t, p):
    p = re.sub(r'^(A|B): ', '', p)
    han = [c for c in t if '\u4e00' <= c <= '\u9fff']
    ref = [x[0] for x in pinyin(''.join(han), style=Style.TONE)]
    mine = unicodedata.normalize('NFC', re.sub(r"[^a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]", '', unicodedata.normalize('NFC', p).lower()))
    out, i = [], 0
    for r in ref:
        n = len(strip_tone(r)); out.append(mine[i:i+n]); i += n
    assert i == len(mine), (t, p)
    assert len(S(t)) == len(t), t
    return out

def addy(o):
    o["y"] = seg(o["t"], o["p"]); return o

words, sents = [], []
lessons = []
for L in C.LESSONS:
    wids = []
    for (t, p, v, hv) in L['words']:
        wid = f"w{len(words)}"
        words.append({"id": wid, "t": t, "s": S(t), "p": p, "v": v, "hv": hv, "l": L['id']})
        wids.append(wid); check(t, p)
    sids = []
    for (t, p, v) in L['sents']:
        sid = f"s{len(sents)}"
        sents.append({"id": sid, "t": t, "s": S(t), "p": p, "v": v, "l": L['id']})
        sids.append(sid); check(t, p)
    lessons.append({"id": L['id'], "lv": L.get('lv', 1), "name": L['name'], "goal": L['goal'], "words": wids, "sents": sids, "grammar": L['grammar']})

grammar = {}
for k, (title, ex, exs) in C.GRAMMAR.items():
    grammar[k] = {"title": title, "ex": ex, "eg": [{"t": t, "s": S(t), "p": p, "v": v} for t, p, v in exs]}
    for t, p, v in exs: check(t, p)

readings = []
for title, lines, qs, unit in C.READINGS:
    readings.append({"title": title, "u": unit, "lines": [{"t": t, "s": S(t), "p": p, "v": v} for t, p, v in lines],
                     "qs": [{"q": q, "o": o, "a": a} for q, o, a in qs]})
    for t, p, v in lines: check(t.split('：', 1)[-1], p.split(': ', 1)[-1] if p[:2] in ('A:', 'B:') else p)

def tri(items):
    return [{"k": k, "c": c, "cs": S(c), "p": p, "tip": tip} for k, c, p, tip in items]

data = {
    "words": words, "sents": sents, "lessons": lessons, "grammar": grammar, "readings": readings,
    "initials": [{"g": g, "items": tri(i)} for g, i in C.INITIALS],
    "finals": [{"g": g, "items": tri(i)} for g, i in C.FINALS],
    "toneSets": [{"b": b, "items": [{"c": c, "cs": S(c), "p": p, "v": v} for c, p, v in it]} for b, it in C.TONE_SETS],
    "toneDrill": [{"c": c, "cs": S(c), "p": p, "n": n} for c, p, n in C.TONE_DRILL],
    "sandhi": [{"title": a, "ex": b, "eg": [{"t": t, "s": S(t), "p": p, "v": v} for t, p, v in e]} for a, b, e in C.SANDHI],
    "strokes": [{"t": t, "p": p, "v": v, "c": c, "tip": tip} for t, p, v, c, tip in C.STROKES],
    "rules": [{"v": v, "c": c} for v, c in C.STROKE_RULES],
    "radicals": [{"f": f, "fs": fs, "n": n, "hv": hv, "v": v, "eg": eg, "egs": S(eg)} for f, fs, n, hv, v, eg in C.RADICALS],
    "pairs": [{"t": c, "s": S(c)} for c in C.TS_PAIRS],
}
for c, p, n in C.TONE_DRILL: check(c, p)
for g, items in C.INITIALS + C.FINALS:
    for k, c, p, tip in items: check(c, p)

# stroke data for every Han character in the data (both scripts)
blob = json.dumps(data, ensure_ascii=False)
chars = sorted({c for c in blob if '一' <= c <= '鿿'})
# stroke data: npm package hanzi-writer-data, unpacked (see README)
HWD = os.environ.get('HWD', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'hanzi-writer-data', 'package'))
strokes, missing = {}, []
for c in chars:
    f = os.path.join(HWD, f'{c}.json')
    if os.path.exists(f):
        d = json.load(open(f))
        strokes[c] = {"strokes": d["strokes"], "medians": d["medians"]}
    else:
        missing.append(c)
for coll in (words, sents, [e for g in grammar.values() for e in g["eg"]], [l for r in readings for l in r["lines"]], [e for x in data["sandhi"] for e in x["eg"]]):
    for o in coll: addy(o)
blob = json.dumps(data, ensure_ascii=False)
json.dump(strokes, open(f'{OUT}/strokes.json', 'w'), ensure_ascii=False, separators=(',', ':'))
open(f'{OUT}/data.js', 'w').write('window.ZH=' + blob + ';\n')
print('words', len(words), 'sents', len(sents), 'chars', len(chars), 'missing strokes', ''.join(missing))
print('strokes.json KB', os.path.getsize(f'{OUT}/strokes.json') // 1024)
print('\n'.join(warn))
print('\nSIMP:', ' '.join(f"{w['t']}>{w['s']}" for w in words if w['t'] != w['s']))
