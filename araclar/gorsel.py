"""Font ve görselleri hazırlar: python araclar/gorsel.py <msedge.exe yolu>
Site klasöründe, `node sunucu.mjs` açıkken çalışır. Gerekli: Pillow, fontTools, Node."""
import io, os, subprocess, sys, tempfile, types
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

EDGE, KOK = sys.argv[1], os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(KOK)

def cek(adres, w, h, olcek=1):
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
        p = os.path.join(d, 'a.png')
        subprocess.run([EDGE, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-prefers-reduced-motion', f'--user-data-dir={d}/p',
                        f'--force-device-scale-factor={olcek}', f'--window-size={w},{h}', '--virtual-time-budget=4000', f'--screenshot={p}', adres], check=True, capture_output=True, timeout=50)
        return Image.open(io.BytesIO(open(p, 'rb').read())).convert('RGB')

if '--font' in sys.argv:  # TTF -> WOFF2, yalnızca Latin ve Türkçe harfler
    sikistir = lambda veri, *a, **k: subprocess.run(['node', '-e', "const z=require('zlib'),p=[];process.stdin.on('data',d=>p.push(d)).on('end',()=>process.stdout.write(z.brotliCompressSync(Buffer.concat(p))))"], input=bytes(veri), capture_output=True, check=True).stdout
    sys.modules['brotli'] = types.SimpleNamespace(compress=sikistir, MODE_FONT=2, MODE_GENERIC=0)
    from fontTools import subset
    for f in ['MonaSans-Regular', 'MonaSans-Medium', 'MonaSans-SemiBold', 'MonaSansWide-SemiBold', 'MonaSansExpanded-Bold']:
        o = subset.Options(flavor='woff2', layout_features=['*']); t = subset.load_font(f'../fontlar/{f}.ttf', o)
        s = subset.Subsetter(o); s.populate(unicodes=[*range(0x20, 0x7F), *range(0xA0, 0x180), 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2026, 0x2212]); s.subset(t)
        subset.save_font(t, f'acik/font/{f}.woff2', o)

for dil in ('tr', 'en'):
    svg = subprocess.run(['node', '--input-type=module', '-e', f"import m from './icerik/{dil}.mjs';import {{plan}} from './bilesenler/cizim.mjs';process.stdout.write(plan(m.ana.plan.odalar))"], capture_output=True, check=True, encoding='utf-8').stdout
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
        p = os.path.join(d, 'plan.html')
        open(p, 'w', encoding='utf-8').write(f'<!DOCTYPE html><meta charset=utf-8><style>:root{{--ana:#10286B;--gunduz:#DCE8FF;--soluk:#DEE6F8;--lamba:#FFC83D}}body{{margin:0;background:#F2F5FD}}svg{{display:block;width:660px;height:460px}}</style>{svg}')
        g = cek('file:///' + p.replace(os.sep, '/'), 660, 460, 2)
    g.save(f'acik/gorsel/plan-{dil}-1320.webp', quality=88, method=6)
    g.resize((700, 488), Image.LANCZOS).save(f'acik/gorsel/plan-{dil}-700.webp', quality=88, method=6)
def paylas(i):
    cek('http://localhost:4180' + i[1], 1200, 630).save(f'acik/gorsel/paylasim-{i[0]}.jpg', quality=86, optimize=True)

with ThreadPoolExecutor(3) as h:
    list(h.map(paylas, {'ana-tr': '/?mod=aksam', 'ana-en': '/en/?mod=aksam', 'urun-tr': '/perde-motoru/', 'urun-en': '/en/curtain-motor/', 'iletisim-tr': '/iletisim/', 'iletisim-en': '/en/contact/'}.items()))
print({f: os.path.getsize(os.path.join(k, f)) for k in ('acik/font', 'acik/gorsel') for f in os.listdir(k)})
