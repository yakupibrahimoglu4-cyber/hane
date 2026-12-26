// Ana sayfa: günün saatleri ve evin üzerindeki noktalar
import { $, $$, metin } from './ortak.js';

function modSec(m) {
  document.body.dataset.mod = m;
  for (const [k, v] of Object.entries(metin.durum[m])) $(`[data-d=${k}]`).textContent = v;
}
const ilk = document.body.dataset.mod;
$(`[name=mod][value=${ilk}]`).checked = true;
modSec(ilk);
$$('[name=mod]').forEach(i => i.addEventListener('change', () => modSec(i.value)));

const etiket = $('#etiket'), noktalar = $$('.nokta');
function kapat() { etiket.hidden = true; noktalar.forEach(n => n.setAttribute('aria-expanded', 'false')); }
noktalar.forEach(n => n.addEventListener('click', () => {
  const acikti = n.getAttribute('aria-expanded') === 'true';
  kapat();
  if (acikti) return;
  const u = metin.noktalar[n.dataset.u], detay = n.dataset.u === 'perde', a = $('a', etiket);
  $('strong', etiket).textContent = u.ad;
  $('span', etiket).textContent = u.yazi;
  a.href = detay ? metin.urunYolu : '#urunler';
  a.textContent = detay ? metin.incele : metin.urunlereGit;
  etiket.style.setProperty('--x', n.style.left);
  etiket.style.setProperty('--y', n.style.top);
  etiket.classList.toggle('sola', n.dataset.u === 'kilit');
  n.after(etiket);
  etiket.hidden = false;
  n.setAttribute('aria-expanded', 'true');
}));
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || etiket.hidden) return;
  const n = noktalar.find(x => x.getAttribute('aria-expanded') === 'true');
  kapat(); n.focus();
});
