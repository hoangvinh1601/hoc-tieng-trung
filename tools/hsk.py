# Builds the HSK 1–9 word banks (data/hsk/N.json) and per-block stroke files (data/strokes/XX.json).
# Sources (see README): complete-hsk-vocabulary (MIT) for the HSK 3.0 lists, pinyin and Traditional forms;
# CVDICT (CC BY-SA 4.0) for Vietnamese meanings; hanzi-writer-data for strokes.
# Usage: HSK=complete.json CVDICT=CVDICT.u8 HWD=hanzi-writer-data/package python3 hsk.py
import json, os, re, collections, sys, unicodedata
import opencc
from pypinyin import lazy_pinyin, Style
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import content as C
from hsk_fix import FIX
s2t = opencc.OpenCC('s2tw').convert

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'data')
src = lambda k, d: os.environ.get(k, os.path.join(HERE, 'sources', d))
HSK, CV, HWD = src('HSK', 'complete.json'), src('CVDICT', 'CVDICT.u8'), src('HWD', 'hanzi-writer-data/package')

key = lambda p: re.sub(r'[\s\'·-]', '', p.lower().replace('u:', 'v').replace('ü', 'v'))
cv = collections.defaultdict(list)  # simplified -> [(trad, numeric pinyin, senses)]
for line in open(CV, encoding='utf8'):
    m = re.match(r'(\S+) (\S+) \[([^\]]*)\] /(.*)/$', line.strip())
    if m: cv[m[2]].append((m[1], m[3], m[4].split('/')))

SKIP = re.compile(r'^(LT:|lượng từ:|cũng đọc là|xem |biến thể|dạng cổ|dạng cũ|cũng viết|cũng được viết|dạng giản thể|dạng phồn thể|viết tắt của|\(cổ\)|\(cũ\))', re.I)
def meaning(s, t, num):
    rows = cv.get(s, [])
    best = ([r for r in rows if r[0] == t and key(r[1]) == key(num) and r[1][:1].islower()] or
            [r for r in rows if key(r[1]) == key(num)] or [r for r in rows if r[0] == t and r[1][:1].islower()] or rows)
    out = []
    for r in best:
        for x in r[2]:
            x = re.sub(r'\s*\(Đài Loan\)|\s*\[[^\]]*\]|\s*\(LT:[^)]*\)', '', x).strip()
            if x and not SKIP.match(x) and x not in out and not (x.startswith('họ ') and len(r[2]) > 1): out.append(x)
    txt = ''
    for x in out:
        if txt and len(txt) + len(x) > 48: break
        txt = f'{txt}; {x}' if txt else x
    return txt

# hand-written meanings from the lessons win (marked checked)
MINE = {t: v for L in C.LESSONS for t, p, v, hv in L['words']}
BAD = re.compile(r'variant|used in|surname|old form', re.I)
def form(e):  # the common form: standard Traditional, lowercase pinyin, a real meaning
    common = key(' '.join(lazy_pinyin(e['simplified'], style=Style.TONE3, neutral_tone_with_five=True)))
    num = lambda f: key(f['transcriptions']['numeric']).replace('5', '')
    return max(e['forms'], key=lambda f: (f['traditional'] == s2t(e['simplified']), num(f) == common.replace('5', ''),
        f['transcriptions']['pinyin'][:1].islower(), not any(BAD.search(m) for m in f['meanings'][:1]), -e['forms'].index(f)))

bare = lambda x: ''.join(c for c in unicodedata.normalize('NFD', x) if unicodedata.category(c) != 'Mn')
def spaced(s, p):  # one space between syllables, so the app can grade tone by syllable
    han = [c for c in s if '一' <= c <= '鿿']
    if len(p.split()) == len(han): return p
    ref = [len(bare(x)) for x in lazy_pinyin(''.join(han), style=Style.TONE)]
    flat = unicodedata.normalize('NFC', re.sub(r"[\s']", '', p))
    if sum(ref) != len(bare(flat)): return p
    out, i = [], 0
    for n in ref: out.append(flat[i:i + n]); i += n
    return ' '.join(out)

levels = collections.defaultdict(list)
miss = []
for e in json.load(open(HSK, encoding='utf8')):
    lv = sorted(int(l.split('-')[1]) for l in e['level'] if l.startswith('newest'))
    if not lv: continue
    f = form(e); tr = f['transcriptions']; t = f['traditional']
    v, src = MINE.get(t) or FIX.get(e['simplified']), 2
    if not v: v, src = meaning(e['simplified'], t, tr['numeric']), 0
    if not v and e['simplified'].endswith('儿'): v = meaning(e['simplified'][:-1], t[:-1], tr['numeric'].rsplit(' ', 1)[0])
    if not v: miss.append(e['simplified']); v, src = (f['meanings'][0][:48] if f['meanings'] else ''), 1
    levels[lv[0]].append((e.get('frequency') or 99999, [e['simplified'], t, spaced(e['simplified'], tr['pinyin']), v, src]))

os.makedirs(f'{OUT}/hsk', exist_ok=True)
chars = set()
for lv, rows in sorted(levels.items()):
    ws = [r for _, r in sorted(rows, key=lambda x: x[0])]
    json.dump(ws, open(f'{OUT}/hsk/{lv}.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    chars |= {c for w in ws for c in w[0] + w[1] if '一' <= c <= '鿿'}
    print('HSK', lv, len(ws), 'words', os.path.getsize(f'{OUT}/hsk/{lv}.json') // 1024, 'KB')
print('no Vietnamese meaning (English kept, marked):', len(miss), ' '.join(miss[:40]))

# strokes grouped by Unicode block of 256 code points, so the app can find the file from the character alone
os.makedirs(f'{OUT}/strokes', exist_ok=True)
blocks, nost = collections.defaultdict(dict), []
for c in sorted(chars):
    p = os.path.join(HWD, f'{c}.json')
    if not os.path.exists(p): nost.append(c); continue
    d = json.load(open(p, encoding='utf8'))
    blocks[f'{ord(c) >> 8:x}'][c] = {'strokes': d['strokes'], 'medians': d['medians']}
for b, d in blocks.items():
    json.dump(d, open(f'{OUT}/strokes/{b}.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print('chars', len(chars), 'stroke files', len(blocks), 'no strokes', ''.join(nost))
