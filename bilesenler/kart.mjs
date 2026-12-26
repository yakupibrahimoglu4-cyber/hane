import { urunler, para } from '../veri.mjs';
import { yol } from '../ayar.mjs';

// Ürün kartı: detay sayfası olan ürünün adı bağlantı olur
export function kart(m, dil, k) {
  const u = urunler[k], y = m.ana.raf.urunler[k];
  return `<article class="parca ${u.gorunum || ''}"><div class="foto"><img src="/gorsel/urun/${k}.webp" width="640" height="640" alt="" loading="lazy" decoding="async"></div>
<div class="yazi"><h3>${u.sayfa ? `<a href="${yol(u.sayfa, dil)}">${y.ad}</a>` : y.ad}</h3><p>${y.yazi}</p><div class="alis"><span class="fiyat">${para(u.fiyat, dil)}</span><button type="button" class="ekle" data-u="${k}" data-f="${u.fiyat}" aria-pressed="false"><span>${m.ana.raf.ekle}</span><span class="gizli"> ${y.ad}</span></button></div></div></article>`;
}
