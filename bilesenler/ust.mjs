import { yol } from '../ayar.mjs';

// Üst menü: bütün sayfalarda aynı bileşen
export function ust(m, dil, sayfa) {
  const ana = yol('ana', dil), oteki = dil === 'tr' ? 'en' : 'tr';
  const bag = (adres, yazi, secili) => `<a href="${adres}"${secili ? ` aria-current="${secili}"` : ''}>${yazi}</a>`;
  return `<header class="${sayfa === 'ana' || sayfa === 'yok' ? 'sahne-ust' : 'bant'}"><div class="kap ust">
  <a class="logo" href="${ana}"${sayfa === 'ana' ? ' aria-current="page"' : ''}>hane</a>
  <button class="menu-ac" type="button" aria-expanded="false" aria-controls="menu"><span>${m.menu.ac}</span></button>
  <nav class="menu" id="menu" aria-label="${m.menu.ad}">
    ${bag(ana + '#urunler', m.menu.urunler, sayfa === 'urun' && 'true')}
    ${bag(ana + '#tasarim', m.menu.tasarim)}
    ${bag(ana + '#sorular', m.menu.sorular)}
    ${bag(yol('iletisim', dil), m.menu.iletisim, sayfa === 'iletisim' && 'page')}
    <a class="dil" href="${yol(sayfa, oteki)}" lang="${oteki}" hreflang="${oteki}">${m.menu.dil}</a>
  </nav>
</div></header>`;
}
