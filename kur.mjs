// Siteyi dist/ klasörüne kurar: node kur.mjs
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { SITE, yollar, yol } from './ayar.mjs';
import { sayfaKur } from './bilesenler/sayfa.mjs';
import tr from './icerik/tr.mjs';
import en from './icerik/en.mjs';
import ana from './sayfalar/ana.mjs';
import urun from './sayfalar/urun.mjs';
import iletisim from './sayfalar/iletisim.mjs';
import yok from './sayfalar/yok.mjs';

process.chdir(import.meta.dirname);
const yaz = (p, t) => { const f = join('dist', p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, t); };
rmSync('dist', { recursive: true, force: true });
cpSync('acik', 'dist', { recursive: true });
cpSync('betik', 'dist/betik', { recursive: true });

// Stil dosyaları numara sırasıyla tek dosyada birleşir
const css = readdirSync('stil').sort().map(f => readFileSync(join('stil', f), 'utf8')).join('\n')
  .replace(/\/\*[^]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/\n+/g, '\n').trim();
yaz('stil.css', css);
const surum = createHash('sha1').update(css).digest('hex').slice(0, 8);

const diller = { tr, en }, sayfalar = { ana, urun, iletisim, yok };

// Bir dilde olup ötekinde olmayan metin varsa kurulum durur
const anahtar = (o, k = '') => o && typeof o === 'object' ? Object.entries(o).flatMap(([a, v]) => anahtar(v, `${k}.${a}`)) : [k];
const fark = (a, b) => anahtar(a).filter(k => !anahtar(b).includes(k));
const eksik = [...fark(tr, en), ...fark(en, tr)];
if (eksik.length) throw new Error('Çevirisi eksik: ' + eksik.join(', '));

for (const dil in diller) for (const sayfa in sayfalar) {
  const m = diller[dil], adres = yollar[sayfa][dil];
  yaz(adres.endsWith('/') ? adres + 'index.html' : adres, sayfaKur({ m, dil, sayfa, surum, ...sayfalar[sayfa](m, dil) }));
}

const acik = ['ana', 'urun', 'iletisim'];
yaz('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${acik.flatMap(s => ['tr', 'en'].map(d => `<url><loc>${SITE + yol(s, d)}</loc>${['tr', 'en'].map(x => `<xhtml:link rel="alternate" hreflang="${x}" href="${SITE + yol(s, x)}"/>`).join('')}</url>`)).join('\n')}
</urlset>
`);
yaz('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
yaz('llms.txt', `# Hane

> ${tr.ana.description} Bu site bir öğrenci tasarım projesidir; Hane gerçek bir şirket değildir ve ürünleri satılmaz.

## Türkçe sayfalar
${acik.map(s => `- [${tr[s].h1}](${SITE + yol(s, 'tr')}): ${tr[s].description}`).join('\n')}

## English pages
${acik.map(s => `- [${en[s].h1}](${SITE + yol(s, 'en')}): ${en[s].description}`).join('\n')}

## Sorular
${tr.ana.sorular.liste.map(q => `- ${q.s} ${q.c}`).join('\n')}
`);
console.log(`dist hazır: ${SITE}, ${Object.keys(sayfalar).length * 2} sayfa`);
