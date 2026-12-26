import { yol } from '../ayar.mjs';
import { dugme } from './dugme.mjs';
import { sokak } from './cizim.mjs';

// Alt bölüm: çağrı (başlık + buton) isteğe bağlı
export function alt(m, dil, cagri) {
  const ana = yol('ana', dil);
  return `<footer class="alt"><div class="kap">
  ${cagri ? `<h2>${cagri.baslik}</h2>\n  ${dugme(cagri.buton, yol('iletisim', dil))}` : ''}
  <div class="alt-satir"><span>${m.alt.not}</span><a href="${ana}#urunler">${m.menu.urunler}</a><a href="${ana}#tasarim">${m.menu.tasarim}</a><a href="${ana}#sorular">${m.menu.sorular}</a><a href="${yol('iletisim', dil)}">${m.menu.iletisim}</a></div>
</div>${sokak}</footer>`;
}
