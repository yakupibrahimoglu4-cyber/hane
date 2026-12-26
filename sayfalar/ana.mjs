import { SITE, yol } from '../ayar.mjs';
import { urunler, setler, para } from '../veri.mjs';
import { dugme } from '../bilesenler/dugme.mjs';
import { kart } from '../bilesenler/kart.mjs';
import { ev, pano, gun } from '../bilesenler/ev.mjs';
import { gokyuzu, plan } from '../bilesenler/cizim.mjs';

const set = (m, dil, k) => {
  const s = setler[k], y = m.ana.setler.liste[k], ayri = s.parcalar.reduce((t, u) => t + urunler[u].fiyat, 0);
  const resim = k === 'isik' ? s.parcalar.slice(1) : s.parcalar;
  return `<article class="set"><div class="grup">${resim.map(u => `<img src="/gorsel/urun/${u}.webp" width="128" height="128" alt="" loading="lazy" decoding="async">`).join('')}</div>
<h3>${y.ad}</h3><p>${y.yazi}</p><div class="fiyat">${para(s.fiyat, dil)}</div><p class="ayri">${m.ana.setler.ayri} <s>${para(ayri, dil)}</s></p>${dugme(m.ana.setler.iste, `${yol('iletisim', dil)}?parca=${[...new Set(s.parcalar)].join(',')}`, 'ikincil')}</article>`;
};

export default function (m, dil) {
  const s = m.ana;
  const icerik = `<div class="sahne">${gokyuzu}<div class="kap evduzen">
<div class="soz"><h1>${s.h1}</h1><p>${s.giris}</p><div class="eylem">${dugme(s.planGonder, yol('iletisim', dil))}${dugme(s.urunlereBak, '#urunler', 'ikincil')}</div></div>
<div class="ev-yer"><fieldset class="modlar"><legend>${s.modBaslik}</legend><div class="mod-sira">
${Object.entries(s.modlar).map(([k, v]) => `<label><input type="radio" name="mod" value="${k}"${k === 'aksam' ? ' checked' : ''}>${v}</label>`).join('\n')}
</div></fieldset>
${ev(m)}
<script>/* İlk görünen saatin görselleri beklemeden yüklenir */
for (const i of document.querySelectorAll('.kat[data-m=' + document.body.dataset.mod + '] img')) i.src = i.dataset.src;</script>
<noscript><img src="/gorsel/ev/e0_aksam.webp" width="1440" height="810" alt="${s.ev.alt}" style="width:100%;height:auto"></noscript></div>
${pano(m, dil)}</div></div>

<section class="urunler" id="urunler"><div class="kap">
<div class="baslik"><h2>${s.raf.baslik}</h2><p>${s.raf.yazi}</p></div>
<div class="vitrin">${Object.keys(urunler).map(k => kart(m, dil, k)).join('\n')}</div>
<div class="sepet" role="status" hidden><span id="adet"></span><span class="top" id="toplam"></span><a class="dugme" id="teklif" href="${yol('iletisim', dil)}">${s.raf.teklif}</a></div>
</div></section>

${gun(m)}

<section class="setler" id="setler"><div class="kap">
<div class="baslik"><h2>${s.setler.baslik}</h2><p>${s.setler.yazi}</p></div>
<div class="sira">${Object.keys(setler).map(k => set(m, dil, k)).join('\n')}</div>
</div></section>

<section class="plan" id="tasarim"><div class="kap">
<figure>${plan(s.plan.odalar, s.plan.alt)}</figure>
<div class="metin"><h2>${s.plan.baslik}</h2>
<ol class="adim">${s.plan.adimlar.map(a => `<li><div><h3>${a.ad}</h3><p>${a.yazi}</p></div></li>`).join('\n')}</ol>
${dugme(s.planGonder, yol('iletisim', dil))}</div>
</div></section>

<section class="sorular" id="sorular"><div class="kap">
<h2>${s.sorular.baslik}</h2>
<div class="liste">${s.sorular.liste.map((q, i) => `<details${i ? '' : ' open'}><summary>${q.s}</summary><p>${q.c}</p></details>`).join('\n')}</div>
</div></section>`;
  const { sor, miyav, odalar } = s.ev, { ekle, eklendi, parca, parcalar } = s.raf;
  return {
    icerik, cagri: s.cagri, betik: 'ana', mod: 'aksam',
    metin: { ev: { sor, miyav, odalar }, raf: { ekle, eklendi, parca, parcalar } },
    jsonld: [
      { '@type': 'WebSite', name: 'Hane', url: SITE + yol('ana', dil), inLanguage: dil, description: s.description },
      { '@type': 'FAQPage', inLanguage: dil, mainEntity: s.sorular.liste.map(q => ({ '@type': 'Question', name: q.s, acceptedAnswer: { '@type': 'Answer', text: q.c } })) },
    ],
  };
}
