// Form: doğrular ve başarı mesajı gösterir, hiçbir yere veri göndermez
import { $, metin } from './ortak.js';

const kural = {
  ad: v => v.trim().length > 1,
  eposta: v => /^\S+@\S+\.\S+$/.test(v),
  not: v => v.trim().length > 9,
};
function denetle(k) {
  const alan = $('#' + k), tamam = kural[k](alan.value);
  $('#h-' + k).textContent = tamam ? '' : metin.hata[k];
  alan.setAttribute('aria-invalid', !tamam);
  return tamam;
}
for (const k in kural) $('#' + k).addEventListener('input', () => {
  if ($('#' + k).getAttribute('aria-invalid') === 'true') denetle(k);
});
// Ana sayfada seçilen parçalar nota yazılır
const secilen = (new URLSearchParams(location.search).get('parca') || '').split(',').map(k => metin.urunler[k]).filter(Boolean);
if (secilen.length) $('#not').value = metin.istek + secilen.join(', ') + '.';

const dosya = $('#plan'), dosyaAdi = () => { $('#dosya-adi').textContent = dosya.files[0]?.name || metin.dosyaSec; };
dosya.addEventListener('change', dosyaAdi);

$('form').addEventListener('submit', e => {
  e.preventDefault();
  const mesaj = $('.tamam');
  mesaj.hidden = true;
  const hatali = Object.keys(kural).filter(k => !denetle(k));
  if (hatali.length) return $('#' + hatali[0]).focus();
  mesaj.textContent = metin.tamam.replace('#', () => $('#ad').value.trim().split(/\s+/)[0]);
  e.target.reset();
  dosyaAdi();
  for (const k in kural) $('#' + k).removeAttribute('aria-invalid');
  mesaj.hidden = false;
  mesaj.focus();
});
