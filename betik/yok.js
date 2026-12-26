// 404: evin bütün ışıklarını yakıp söndüren düğme
import { $, $$, metin } from './ortak.js';
let yanik = false;
$('#isik').addEventListener('click', e => {
  yanik = !yanik;
  $$('.isik').forEach((i, n) => { i.style.transitionDelay = n * 120 + 'ms'; i.classList.toggle('on', yanik); });
  e.target.textContent = yanik ? metin.sondur : metin.yak;
});
