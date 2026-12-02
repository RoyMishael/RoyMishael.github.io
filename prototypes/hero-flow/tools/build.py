# Rebuilds the three drawings of the flow hero (desktop, middle and phone) from the Python beside this file and writes
# them into ../assets/hero-flow.js, where they sit as one JSON object near the top of the script. That object is the
# only generated part of what ships: the rest of hero-flow.js, hero-flow.css and index.html are edited by hand.
# Run it from anywhere with Python 3 and no packages, for example: python3 prototypes/hero-flow/tools/build.py
import gzip, hashlib, json, os, sys

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import desktop, middle, phone

JS = os.path.join(ROOT, 'assets', 'hero-flow.js')
MARK = '{"w":"<svg'
src = open(JS, encoding='utf-8', newline='').read()
i = src.find(MARK)
if i < 0 or src.find(MARK, i + 1) >= 0:
    sys.exit('Expected one drawings object in ' + JS)
end = json.JSONDecoder().raw_decode(src, i)[1]
data = json.dumps({'w': desktop.build()[0], 'm': middle.build()[0], 't': phone.build()[0]}, separators=(',', ':'))
out = src[:i] + data + src[end:]
if out == src:
    print('drawings unchanged')
else:
    open(JS, 'w', encoding='utf-8', newline='').write(out)
    print('drawings rewritten')
for rel in ('index.html', 'assets/hero-flow.css', 'assets/hero-flow.js'):
    b = open(os.path.join(ROOT, rel), 'rb').read()
    print(hashlib.sha256(b).hexdigest()[:16], len(b), len(gzip.compress(b, 9)), rel)
ship = sum(len(gzip.compress(open(os.path.join(ROOT, 'assets', n), 'rb').read(), 9)) for n in ('hero-flow.js', 'hero-flow.css'))
print('ships gzipped', ship, 'bytes,', round(ship / 1024, 1), 'KiB')
