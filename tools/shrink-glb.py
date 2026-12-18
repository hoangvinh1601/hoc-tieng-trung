"""Shrink a rigged Meshy .glb and keep its skin and animations: 1024px JPEG textures, int8 normals,
uint16 uvs and skin weights (KHR_mesh_quantization). Usage: python3 tools/shrink-glb.py in.glb out.glb"""
import io, json, struct, sys
import numpy as np
from PIL import Image

d = open(sys.argv[1], 'rb').read(); n = struct.unpack('<I', d[12:16])[0]
j = json.loads(d[20:20 + n]); b = d[28 + n:28 + n + struct.unpack('<I', d[20 + n:24 + n])[0]]
assert all('byteStride' not in v for v in j['bufferViews'])
DT = {5126: np.float32, 5125: np.uint32, 5123: np.uint16, 5121: np.uint8}
K = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
def raw(i):
    v = j['bufferViews'][i]; o = v.get('byteOffset', 0); return b[o:o + v['byteLength']]
def arr(a):
    return np.frombuffer(raw(a['bufferView']), DT[a['componentType']], a['count'] * K[a['type']], a.get('byteOffset', 0))
# accessors to quantize: (array -> (new array, componentType, normalized))
p = j['meshes'][0]['primitives'][0]['attributes']
Q = {p['NORMAL']: lambda x: (np.clip(np.round(x * 127), -127, 127).astype(np.int8), 5120),
     p['TEXCOORD_0']: lambda x: (np.clip(np.round(x * 65535), 0, 65535).astype(np.uint16), 5123)}
if 'WEIGHTS_0' in p: Q[p['WEIGHTS_0']] = lambda x: (np.clip(np.round(x * 65535), 0, 65535).astype(np.uint16), 5123)
out, views = bytearray(), []
def put(data, target=None):
    while len(out) % 4: out.append(0)
    views.append({'buffer': 0, 'byteOffset': len(out), 'byteLength': len(data), **({'target': target} if target else {})}); out.extend(data); return len(views) - 1
for i, a in enumerate(j['accessors']):
    old = j['bufferViews'][a['bufferView']]; x = arr(a)
    if i in Q: x, a['componentType'] = Q[i](x); a['normalized'] = True; a.pop('min', None); a.pop('max', None)
    a['bufferView'] = put(x.tobytes(), old.get('target')); a.pop('byteOffset', None)
for k, im in enumerate(j['images']):
    pic = Image.open(io.BytesIO(raw(im['bufferView']))).convert('RGB'); pic = pic.resize((1024, 1024), Image.LANCZOS)
    f = io.BytesIO(); pic.save(f, 'JPEG', quality=86, optimize=True); im['bufferView'] = put(f.getvalue()); im['mimeType'] = 'image/jpeg'
while len(out) % 4: out.append(0)
j['bufferViews'] = views; j['buffers'] = [{'byteLength': len(out)}]
j['extensionsUsed'] = sorted(set(j.get('extensionsUsed', [])) | {'KHR_mesh_quantization'}); j['extensionsRequired'] = sorted(set(j.get('extensionsRequired', [])) | {'KHR_mesh_quantization'})
js = json.dumps(j, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
o = struct.pack('<III', 0x46546C67, 2, 28 + len(js) + len(out)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(out), 0x004E4942) + out
open(sys.argv[2], 'wb').write(o); print(sys.argv[2], len(o))
