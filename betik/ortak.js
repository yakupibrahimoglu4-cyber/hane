// Bütün sayfalarda çalışır: mobil menü ve dil bağlantısı
export const $ = (s, k = document) => k.querySelector(s);
export const $$ = (s, k = document) => [...k.querySelectorAll(s)];
export const hareketAz = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const metin = JSON.parse($('#metin').textContent);

const dugme = $('.menu-ac'), liste = $('#menu');
function menu(acik) {
  liste.classList.toggle('acik', acik);
  dugme.setAttribute('aria-expanded', acik);
  $('span', dugme).textContent = acik ? metin.menu.kapat : metin.menu.ac;
  $('main').inert = $('footer').inert = acik; // menü açıkken klavye arkaya geçmesin
}
dugme.addEventListener('click', () => menu(!liste.classList.contains('acik')));
liste.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && liste.classList.contains('acik')) { menu(false); dugme.focus(); }
});
matchMedia('(min-width:1000px)').addEventListener('change', () => menu(false));

// Dil değişince aynı sayfada, aynı bölümde ve aynı modda kalınır
$('.dil').addEventListener('click', e => {
  const adres = new URL(e.currentTarget.href), secili = $('[name=mod]:checked');
  if (secili) adres.searchParams.set('mod', secili.value);
  adres.hash = location.hash;
  e.currentTarget.href = adres;
});

// Alttaki sokağın pencereleri görününce sırayla yanar
const pencereler = $$('.sokak .p');
new IntersectionObserver((e, o) => {
  if (!e[0].isIntersecting) return;
  o.disconnect();
  pencereler.forEach((p, i) => { if ((i * 7) % 5 < 3) setTimeout(() => p.classList.add('on'), hareketAz ? 0 : ((i * 37) % pencereler.length) * 22); });
}, { threshold: .2 }).observe($('.sokak'));
