import { yol } from '../ayar.mjs';
import { dugme } from '../bilesenler/dugme.mjs';
import { ev } from '../bilesenler/cizim.mjs';

// 404: ev gece modunda; ziyaretçi ışıkları yakabilir
export default function (m, dil) {
  const s = m.yok;
  return {
    mod: 'gece', betik: 'yok', metin: { yak: s.yak, sondur: s.sondur },
    icerik: `<div class="sahne">
  <div class="kap giris"><div>
    <h1>${s.h1}</h1>
    <p>${s.giris}</p>
    <div class="eylem">${dugme(s.don, yol('ana', dil))}<button class="dugme ikincil" type="button" id="isik">${s.yak}</button></div>
  </div></div>
  <div class="ev-kap">${ev(s.evAlt)}</div>
</div>`,
  };
}
