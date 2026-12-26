// Ürün sayfası: perde ayarı ve ray uyumluluğu
import { $, $$, metin } from './ortak.js';

const ayar = $('#aciklik'), kutu = $('#urun');
function perde() {
  const v = +ayar.value, yazi = v === 100 ? metin.acik : v === 0 ? metin.kapali : metin.yuzde.replace('#', v);
  kutu.style.setProperty('--v', v / 100); // 0 kapalı, 1 açık; perdeyi stil dosyası çizer
  ayar.style.setProperty('--v', v + '%');
  $('#yaz').textContent = yazi;
  ayar.setAttribute('aria-valuetext', yazi);
}
ayar.addEventListener('input', perde);
perde();

const ray = () => { $('#uyum').textContent = metin.raylar[$('[name=ray]:checked').value].sonuc; };
$$('[name=ray]').forEach(r => r.addEventListener('change', ray));
