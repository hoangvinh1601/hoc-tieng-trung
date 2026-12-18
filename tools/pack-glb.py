"""Shrink a Meshy .glb for the 3D forest: 1024px JPEG textures, uint16 indices, int8 normals, uint16 uvs.
Usage: python3 tools/pack-glb.py in.glb out.glb   (keeps one mesh, one material; needs Pillow + numpy)"""
import io, json, struct, sys
import numpy as np
from PIL import Image

def read(path):
    d = open(path, 'rb').read(); n = struct.unpack('<I', d[12:16])[0]
    j = json.loads(d[20:20 + n]); b = d[28 + n:28 + n + struct.unpack('<I', d[20 + n:24 + n])[0]]
    return j, b

def view(j, b, i):
    bv = j['bufferViews'][i]; o = bv.get('byteOffset', 0); return b[o:o + bv['byteLength']]

def acc(j, b, i):
    a = j['accessors'][i]; dt = {5126: np.float32, 5125: np.uint32, 5123: np.uint16}[a['componentType']]
    k = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}[a['type']]
    return np.frombuffer(view(j, b, a['bufferView']), dt, a['count'] * k, a.get('byteOffset', 0)).reshape(-1, k)

j, b = read(sys.argv[1]); p = j['meshes'][0]['primitives'][0]; at = p['attributes']
pos, nor, uv, idx = acc(j, b, at['POSITION']), acc(j, b, at['NORMAL']), acc(j, b, at['TEXCOORD_0']), acc(j, b, p['indices']).ravel()
assert len(pos) < 65536
out, views, accs = bytearray(), [], []
def put(arr, ctype, typ, norm=False, target=None, mm=False):
    while len(out) % 4: out.append(0)
    views.append({'buffer': 0, 'byteOffset': len(out), 'byteLength': arr.nbytes, **({'target': target} if target else {})}); out.extend(arr.tobytes())
    a = {'bufferView': len(views) - 1, 'componentType': ctype, 'count': len(arr) if typ != 'SCALAR' else arr.size, 'type': typ, 'normalized': norm}
    if mm: a['min'] = arr.min(0).tolist(); a['max'] = arr.max(0).tolist()
    accs.append(a); return len(accs) - 1
iP = put(pos.astype(np.float32), 5126, 'VEC3', target=34962, mm=True)
iN = put(np.clip(np.round(nor * 127), -127, 127).astype(np.int8), 5120, 'VEC3', True, 34962)
iU = put(np.clip(np.round(uv * 65535), 0, 65535).astype(np.uint16), 5123, 'VEC2', True, 34962)
iI = put(idx.astype(np.uint16), 5123, 'SCALAR', target=34963)
imgs = []
for k, im in enumerate(j['images']):
    pic = Image.open(io.BytesIO(view(j, b, im['bufferView']))).convert('RGB').resize((1024, 1024), Image.LANCZOS)
    f = io.BytesIO(); pic.save(f, 'JPEG', quality=88 if k == 2 else 82, optimize=True)
    while len(out) % 4: out.append(0)
    views.append({'buffer': 0, 'byteOffset': len(out), 'byteLength': f.tell()}); out.extend(f.getvalue())
    imgs.append({'bufferView': len(views) - 1, 'mimeType': 'image/jpeg'})
while len(out) % 4: out.append(0)
m = j['materials'][0]
g = {'asset': {'version': '2.0', 'generator': 'pack-glb.py'}, 'extensionsUsed': ['KHR_mesh_quantization'], 'extensionsRequired': ['KHR_mesh_quantization'],
     'scene': 0, 'scenes': [{'nodes': [0]}], 'nodes': [{'mesh': 0}],
     'meshes': [{'primitives': [{'attributes': {'POSITION': iP, 'NORMAL': iN, 'TEXCOORD_0': iU}, 'indices': iI, 'material': 0}]}],
     'materials': [m], 'textures': j['textures'], 'samplers': j['samplers'], 'images': imgs,
     'accessors': accs, 'bufferViews': views, 'buffers': [{'byteLength': len(out)}]}
js = json.dumps(g, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
o = struct.pack('<III', 0x46546C67, 2, 28 + len(js) + len(out)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(out), 0x004E4942) + out
open(sys.argv[2], 'wb').write(o); print(sys.argv[2], len(o))
