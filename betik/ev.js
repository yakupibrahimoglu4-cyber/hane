// 3D ev: günün saati, odaya yakınlaşma ve eşyaları açıp kapatma
import { $, $$, metin, hareketAz } from './ortak.js';

const PERDELI = ['yatak', 'calisma', 'salon'], ODALAR = ['yatak', 'calisma', 'salon', 'mutfak', 'giris'];
// Her saatin başlangıç durumu: yanan ışıklar (yüzde), perde, oda sıcaklıkları
const MOD = {
  sabah: { isik: {}, perde: 1, isi: [20, 21, 21, 20, 19] },
  aksam: { isik: { calisma: 85, salon: 100, mutfak: 100, giris: 80 }, perde: 0, isi: [20, 22, 22, 21, 20] },
  gece: { isik: { giris: 75 }, perde: 0, isi: [18, 17, 18, 17, 18] },
};
const durum = Object.fromEntries(ODALAR.map(o => [o, { parlak: 100, isi: 21 }]));
const ev = $('.ev3'), dunya = $('.dunya'), baslik = $('.sec-yazi');
const oda = o => $(`.oda-ic[data-o=${o}]`), alan = o => $(`.alan[data-o=${o}]`);
let secili = 'salon', icerde = null, sayac = 0, zamanlar = [];

// Ekrandaki her şeyi "durum" nesnesine göre günceller
function ciz() {
  const m = document.body.dataset.mod, guc = m === 'sabah' ? .45 : 1; // gündüz lambalar daha az belli olur
  $$('.isik').forEach(e => { const d = durum[e.dataset.o]; e.style.opacity = d.tavan && +e.dataset.p === +!!d.perde ? d.parlak / 100 * guc : 0; });
  $$('.acik-perde').forEach(e => e.classList.toggle('on', !!durum[e.dataset.o].perde));
  $$('.alan,.dunya .ad').forEach(e => e.classList.toggle('sec', e.dataset.o === secili));
  $$('.odalar button').forEach(b => b.setAttribute('aria-pressed', b.dataset.o === secili));
  $$('.satirlar').forEach(e => { e.hidden = e.dataset.o !== secili; });
  $$('.der').forEach(e => { e.textContent = durum[e.dataset.o].isi + '°'; });
  $$('.hal').forEach(e => { e.textContent = durum[e.dataset.o][e.dataset.k] ? e.dataset.acik : e.dataset.kapali; });

  const d = durum[secili], pano = $(`.satirlar[data-o=${secili}]`), parlak = $('.parlak', pano);
  $$('.anahtar', pano).forEach(e => { e.checked = !!d[e.dataset.k]; });
  parlak.value = d.parlak; parlak.disabled = !d.tavan;
  parlak.style.setProperty('--v', (d.parlak - 10) / .9 + '%');

  const k = oda(secili), a = secili === 'giris' ? +!!d.kapi : +!!d.perde; // a: perde ya da kapı açık mı
  $$('.ob', k).forEach(e => e.classList.toggle('on', e.dataset.m === m && +e.dataset.a <= a));
  $$('.ol', k).forEach(e => { e.style.opacity = d[e.dataset.k] && +e.dataset.a === a ? (e.dataset.k === 'tavan' ? d.parlak / 100 : 1) * guc : 0; });
  $$('.olcekli>*', k).forEach(e => e.classList.toggle('on', !!d[e.dataset.k]));
  $$('.esya', k).forEach(e => { if (e.dataset.k in durum[secili]) e.setAttribute('aria-pressed', !!d[e.dataset.k] && e.dataset.k !== 'isi'); });
  $('.esya[data-k=isi]', k).removeAttribute('aria-pressed');
}

/* Görselleri gerektiği anda yükleme */
// Bağlantı koparsa bir kez daha dener; yine olmazsa kırık resim simgesi göstermez
const yukle = (i, tekrar = true) => new Promise(r => {
  if (i.src) return r();
  i.onload = r;
  i.onerror = () => { i.removeAttribute('src'); tekrar ? setTimeout(() => yukle(i, false).then(r), 800) : r(); };
  i.src = i.dataset.src;
});
const hazir = {};
function getir(o) { // önce o anki saat, sonra odanın kalan katmanları
  return hazir[o] ??= (async () => {
    const h = $$('img', oda(o)), m = document.body.dataset.mod;
    await Promise.all(h.filter(i => i.dataset.m === m || i.dataset.k === 'tavan').map(i => yukle(i)));
    h.forEach(i => yukle(i));
  })();
}

/* Odaya girme ve eve dönme */
async function gir(o) {
  secili = o; ciz();
  if (icerde === o) return;
  const n = ++sayac, bekle = hareketAz || icerde ? 0 : 520;
  ev.classList.add('yakin');
  dunya.style.transform = alan(o).dataset.yakin;
  await Promise.all([getir(o), new Promise(r => setTimeout(r, bekle))]);
  if (n !== sayac) return; // bu arada başka bir oda seçildi
  icerde = o;
  ev.classList.add('icerde');
  baslik.textContent = metin.ev.odalar[o].ad;
  $$('.oda-ic').forEach(e => { e.classList.toggle('on', e.dataset.o === o); e.classList.toggle('tanit', e.dataset.o === o); });
  termoKapat(); ciz();
}
function cik() {
  sayac++;
  const o = icerde; icerde = null;
  baslik.textContent = metin.ev.sor;
  ev.classList.remove('icerde', 'yakin');
  dunya.style.transform = '';
  $$('.oda-ic').forEach(e => e.classList.remove('on', 'tanit'));
  termoKapat();
  if (o) $(`.dunya .ad[data-o=${o}]`).focus({ preventScroll: true });
}
const termoKapat = () => $$('.termo').forEach(e => { e.hidden = true; });

/* Eşyalar */
const dur = () => { zamanlar.forEach(clearTimeout); zamanlar = []; };
function bas(k) {
  dur();
  const d = durum[secili]; d[k] = +!d[k];
  if (k === 'kapi' && d.kapi && document.body.dataset.mod !== 'sabah') d.tavan = 1; // karanlıkta kapı açılınca ışık da yanar
  ciz();
}
function isit(y) {
  const d = durum[secili], yeni = Math.min(28, Math.max(15, d.isi + y));
  if (yeni === d.isi) return;
  d.isi = yeni; ciz();
  for (const e of [alan(secili), $('.hava', oda(secili))]) {
    e.classList.remove('isindi', 'sogudu'); void e.getBoundingClientRect();
    e.classList.add(y > 0 ? 'isindi' : 'sogudu');
  }
}
function miyav(o, e) {
  const r = e.getBoundingClientRect(), q = o.getBoundingClientRect(), b = document.createElement('div');
  b.className = 'miyav'; b.setAttribute('role', 'status');
  b.innerHTML = metin.ev.miyav + '<i></i><i></i><i></i>';
  b.style.left = r.left + r.width * .72 - q.left + 'px'; b.style.top = r.top - q.top + 'px';
  o.append(b); setTimeout(() => b.remove(), 1700);
}

/* Günün saati: ışıklar sırayla yanar */
function modSec(m, yavas) {
  dur();
  document.body.dataset.mod = m;
  const h = MOD[m];
  ODALAR.forEach((o, i) => {
    const d = durum[o];
    d.isi = h.isi[i]; d.perde = PERDELI.includes(o) ? h.perde : 0; d.kapi = 0;
    d.parlak = h.isik[o] || 100;
    if (!h.isik[o] || yavas) d.tavan = 0;
    if (m === 'sabah') d.ikinci = 0;
  });
  ciz();
  Object.keys(h.isik).forEach((o, i) => zamanlar.push(setTimeout(() => { durum[o].tavan = 1; ciz(); }, hareketAz ? 0 : (yavas ? 700 : 180) + i * (yavas ? 420 : 170))));
}

$$('[name=mod]').forEach(r => r.addEventListener('change', () => modSec(r.value)));
for (const o of ODALAR) {
  const a = alan(o), ad = $(`.dunya .ad[data-o=${o}]`);
  for (const [e, es, sinif] of [[a, ad, 'gor'], [ad, a, 'uz']]) {
    e.addEventListener('click', () => { es.classList.remove(sinif); gir(o); });
    e.addEventListener('pointerenter', () => { es.classList.add(sinif); getir(o); });
    e.addEventListener('pointerleave', () => es.classList.remove(sinif));
  }
  ad.addEventListener('click', e => { if (!e.detail) setTimeout(() => $('.geri').focus({ preventScroll: true }), hareketAz ? 50 : 1000); }); // klavyeyle girildi
}
$$('.odalar button').forEach(b => b.addEventListener('click', () => gir(b.dataset.o)));
$('.geri').addEventListener('click', cik);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && icerde) cik(); });
$$('.esya').forEach(e => {
  const k = e.dataset.k, o = e.closest('.oda-ic'), ad = $(`.es-ad[data-k=${k}]`, o);
  const calis = () => { if (k === 'isi') { const t = $('.termo', o); t.hidden = !t.hidden; } else if (k === 'kedi') miyav(o, e); else bas(k); };
  e.addEventListener('click', calis);
  e.addEventListener('keydown', v => { if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); calis(); } });
  if (ad) for (const [t, g] of [['pointerenter', true], ['focus', true], ['pointerleave', false], ['blur', false]]) e.addEventListener(t, () => ad.classList.toggle('gor', g));
});
$$('.termo,.pano').forEach(e => e.addEventListener('click', v => { const b = v.target.closest('[data-i]'); if (b) isit(+b.dataset.i); }));
$('.pano').addEventListener('change', e => { if (e.target.matches('.anahtar')) bas(e.target.dataset.k); });
$('.pano').addEventListener('input', e => { if (e.target.matches('.parlak')) { durum[secili].parlak = +e.target.value; ciz(); } });
new ResizeObserver(() => ev.style.setProperty('--o', ev.clientWidth / 1280)).observe(ev);

// Görünen saatin dışındaki ev görselleri sayfa açıldıktan sonra yüklenir
const kalan = () => $$('.dunya img').forEach(i => yukle(i));
document.readyState === 'complete' ? kalan() : addEventListener('load', kalan);

const ilk = document.body.dataset.mod;
$(`[name=mod][value=${ilk}]`).checked = true;
modSec(ilk, true);
