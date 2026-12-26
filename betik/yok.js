// 404: ışıkları yakıp söndüren düğme
import { $, metin } from './ortak.js';
$('#isik').addEventListener('click', e => {
  const yanik = document.body.dataset.mod === 'aksam';
  document.body.dataset.mod = yanik ? 'gece' : 'aksam';
  e.target.textContent = yanik ? metin.yak : metin.sondur;
});
