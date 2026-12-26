// Ana sayfa: ürün seçme ve kaydırdıkça ilerleyen gün
import './ev.js';
import { $, $$, metin, hareketAz } from './ortak.js';

/* Seçilen ürünlerin toplamı */
const para = n => Math.round(n).toLocaleString(document.documentElement.lang === 'tr' ? 'tr-TR' : 'en-GB') + ' TL';
const teklif = $('#teklif'), teklifYolu = teklif.getAttribute('href');
let toplam = 0, tur = 0;
function say(eski, yeni) { // toplam, eski tutardan yenisine sayarak geçer
  const bas = performance.now(), n = ++tur;
  (function adim(t) {
    if (n !== tur) return;
    const k = hareketAz ? 1 : Math.min(1, Math.max(0, (t - bas) / 450));
    $('#toplam').textContent = para(eski + (yeni - eski) * (1 - (1 - k) ** 3));
    if (k < 1) requestAnimationFrame(adim);
  })(bas);
}
$$('.ekle').forEach(b => b.addEventListener('click', () => {
  const var_ = b.classList.toggle('var');
  b.setAttribute('aria-pressed', var_);
  $('span', b).textContent = var_ ? metin.raf.eklendi : metin.raf.ekle;
  const secilen = $$('.ekle.var'), yeni = secilen.reduce((t, e) => t + +e.dataset.f, 0);
  $('.sepet').hidden = !secilen.length;
  $('#adet').textContent = (secilen.length === 1 ? metin.raf.parca : metin.raf.parcalar).replace('#', secilen.length);
  teklif.href = `${teklifYolu}?parca=${secilen.map(e => e.dataset.u).join(',')}`;
  say(toplam, yeni); toplam = yeni;
}));

/* Kaydırdıkça sabahtan geceye: p, bölümün ne kadarının geçildiği (0-1) */
const gun = $('#gun'), kat = (i, acik) => $('#g' + i).classList.toggle('on', acik);
new IntersectionObserver((e, o) => {
  if (!e[0].isIntersecting) return;
  o.disconnect(); $$('img', gun).forEach(i => { i.src = i.dataset.src; });
}, { rootMargin: '800px' }).observe(gun);
function ilerle() {
  const r = gun.getBoundingClientRect(), p = hareketAz ? .2 : Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
  const saat = p < .42 ? 7 + p / .42 * 10 : p < .76 ? 17 + (p - .42) / .34 * 4.5 : 21.5 + (p - .76) / .24 * 2;
  const dk = Math.round(saat * 12) * 5, i = p < .42 ? 0 : p < .76 ? 1 : 2;
  $('#saat').textContent = `${String(dk / 60 | 0).padStart(2, '0')}.${String(dk % 60).padStart(2, '0')}`;
  gun.dataset.mod = ['sabah', 'aksam', 'gece'][i];
  $$('.olay p').forEach((e, k) => e.classList.toggle('on', k === i));
  $('#gun-isi').textContent = ['21°', '22°', '18°'][i];
  kat(1, p > .03 && p < .42); kat(2, p >= .42 && p < .76); kat(3, p >= .45 && p < .76); kat(4, p >= .49 && p < .76); kat(5, p >= .76);
}
addEventListener('scroll', ilerle, { passive: true });
addEventListener('resize', ilerle);
ilerle();
