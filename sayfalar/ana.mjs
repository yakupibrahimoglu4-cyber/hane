import { SITE, yol } from '../ayar.mjs';
import { dugme } from '../bilesenler/dugme.mjs';
import { kart } from '../bilesenler/kart.mjs';
import { ev } from '../bilesenler/cizim.mjs';

// Evin üzerindeki noktaların yeri (yüzde)
const yer = { lamba: [34.2, 69.5], perde: [46.3, 74], termostat: [29.2, 69.5], kilit: [78.8, 85.6] };

export default function (m, dil) {
  const s = m.ana, ilk = s.durum.aksam;
  const icerik = `<div class="sahne">
  <div class="kap giris">
    <div>
      <h1>${s.h1}</h1>
      <p>${s.giris}</p>
      <div class="eylem">${dugme(s.planGonder, yol('iletisim', dil))}${dugme(s.urunlereBak, '#urunler', 'ikincil')}</div>
    </div>
    <fieldset class="modlar">
      <legend>${s.modBaslik}</legend>
      <div class="mod-sira">
        ${Object.entries(s.modlar).map(([k, v]) => `<label><input type="radio" name="mod" value="${k}"${k === 'aksam' ? ' checked' : ''}>${v}</label>`).join('\n        ')}
      </div>
    </fieldset>
  </div>
  <div class="ev-kap">
    ${ev(s.evAlt)}
    ${Object.entries(s.noktalar).map(([k, v]) => `<button class="nokta${k === 'kilit' ? ' uzak' : ''}" type="button" style="left:${yer[k][0]}%;top:${yer[k][1]}%" data-u="${k}" aria-expanded="false" aria-label="${v.dugme}"></button>`).join('\n    ')}
    <div class="etiket" id="etiket" hidden><strong></strong><span></span><br><a href="#urunler">${s.urunlereGit}</a></div>
  </div>
  <div class="durum" aria-live="polite"><dl class="kap">
    ${Object.entries(s.durumAd).map(([k, v]) => `<div><dt>${v}</dt><dd data-d="${k}">${ilk[k]}</dd></div>`).join('')}
  </dl></div>
</div>

<section id="urunler"><div class="kap">
  <div class="baslik"><h2>${s.raf.baslik}</h2><p>${s.raf.yazi}</p></div>
  <div class="raf">
    ${s.raf.urunler.map(u => kart(u, dil)).join('\n    ')}
  </div>
</div></section>

<section class="plan" id="tasarim"><div class="kap">
  <figure><img src="/gorsel/plan-${dil}-1320.webp" srcset="/gorsel/plan-${dil}-700.webp 700w, /gorsel/plan-${dil}-1320.webp 1320w" sizes="(min-width:1000px) 690px, calc(100vw - 40px)" width="1320" height="920" loading="lazy" decoding="async" alt="${s.plan.alt}"></figure>
  <div class="metin">
    <h2>${s.plan.baslik}</h2>
    <ol class="adim">
      ${s.plan.adimlar.map(a => `<li><div><h3>${a.ad}</h3><p>${a.yazi}</p></div></li>`).join('\n      ')}
    </ol>
    ${dugme(s.planGonder, yol('iletisim', dil))}
  </div>
</div></section>

<section class="sorular" id="sorular"><div class="kap">
  <h2>${s.sorular.baslik}</h2>
  <div class="liste">
    ${s.sorular.liste.map((q, i) => `<details${i ? '' : ' open'}><summary>${q.s}</summary><p>${q.c}</p></details>`).join('\n    ')}
  </div>
</div></section>`;
  return {
    icerik, cagri: s.cagri, betik: 'ana', mod: 'aksam',
    metin: { durum: s.durum, noktalar: s.noktalar, incele: s.incele, urunlereGit: s.urunlereGit, urunYolu: yol('urun', dil) },
    jsonld: [
      { '@type': 'WebSite', name: 'Hane', url: SITE + yol('ana', dil), inLanguage: dil, description: s.description },
      { '@type': 'FAQPage', inLanguage: dil, mainEntity: s.sorular.liste.map(q => ({ '@type': 'Question', name: q.s, acceptedAnswer: { '@type': 'Answer', text: q.c } })) },
    ],
  };
}
