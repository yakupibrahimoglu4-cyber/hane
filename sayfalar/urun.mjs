import { SITE, yol } from '../ayar.mjs';
import { dugme } from '../bilesenler/dugme.mjs';
import { urunler, para } from '../veri.mjs';

export default function (m, dil) {
  const s = m.urun, raylar = Object.entries(s.raylar);
  const icerik = `<div class="bant"><div class="kap ic-giris" id="urun" style="--v:.5">
  <div class="bas">
    <h1>${s.h1}</h1>
    <p>${s.giris}</p>
    <p class="fiyat">${para(urunler['perde-motoru'].fiyat, dil)}</p>
  </div>
  <figure class="perde-oda" role="img" aria-label="${s.cizimAlt}"><div class="kare">
    <img src="/gorsel/oda/salon1_sabah.webp" width="1280" height="720" alt="" fetchpriority="high">
    ${['kapali-oda', 'kanat sol', 'kanat sag'].map(c => `<img class="${c}" src="/gorsel/oda/salon0_sabah.webp" width="1280" height="720" alt="">`).join('')}
  </div></figure>
  <div class="kontrol">
    <div class="ayar"><label for="aciklik">${s.deneyin}</label><output id="yaz" for="aciklik">${s.yuzde.replace('#', 50)}</output></div>
    <input type="range" id="aciklik" min="0" max="100" step="5" value="50">
    <fieldset class="ray"><legend>${s.ray}</legend>
      ${raylar.map(([k, r], i) => `<label class="sec"><input type="radio" name="ray" value="${k}"${i ? '' : ' checked'}>${r.ad}</label>`).join('\n      ')}
    </fieldset>
    <p class="uyum" id="uyum" aria-live="polite">${raylar[0][1].sonuc}</p>
    <div class="eylem">${dugme(s.teklif, yol('iletisim', dil))}${dugme(s.teknik, '#teknik', 'ikincil')}</div>
  </div>
</div></div>

<section><div class="kap">
  <div class="baslik"><h2>${s.gun.baslik}</h2><p>${s.gun.yazi}</p></div>
  <ol class="gun">
    ${s.gun.saatler.map(g => `<li${g.t ? ` class="${g.t}"` : ''}><time datetime="${g.saat.replace('.', ':')}">${g.saat}</time><div><b>${g.ad}</b><span>${g.yazi}</span></div></li>`).join('\n    ')}
  </ol>
</div></section>

<section class="teknik" id="teknik"><div class="kap iki">
  <div><h2>${s.takma.baslik}</h2>
    <img class="takma-foto" src="/gorsel/urun/perde-motoru.webp" width="640" height="640" alt="${s.h1}" loading="lazy">
    <ol class="adim">
      ${s.takma.adimlar.map(a => `<li><div><h3>${a.ad}</h3><p>${a.yazi}</p></div></li>`).join('\n      ')}
    </ol></div>
  <div><h2>${s.teknik}</h2>
    <table><tbody>
      ${s.tablo.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('\n      ')}
    </tbody></table></div>
</div></section>`;
  return {
    icerik, cagri: s.cagri, betik: 'urun',
    metin: { acik: s.acik, kapali: s.kapali, yuzde: s.yuzde, raylar: s.raylar },
    jsonld: [
      { '@type': 'Product', name: s.h1, description: s.description, brand: { '@type': 'Brand', name: 'Hane' }, image: `${SITE}/gorsel/paylasim-urun-${dil}.jpg`, url: SITE + yol('urun', dil), offers: { '@type': 'Offer', price: urunler['perde-motoru'].fiyat, priceCurrency: 'TRY' } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Hane', item: SITE + yol('ana', dil) }, { '@type': 'ListItem', position: 2, name: s.h1, item: SITE + yol('urun', dil) }] },
    ],
  };
}
