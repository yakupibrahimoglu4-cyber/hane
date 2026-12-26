import { yol } from '../ayar.mjs';
import { odalar } from '../veri.mjs';
import { dugme } from '../bilesenler/dugme.mjs';
import { gokyuzu } from '../bilesenler/cizim.mjs';

// 404: ev gece modunda; ziyaretçi bütün odaların ışığını yakabilir
export default function (m, dil) {
  const s = m.yok, g = (ad, ek) => `<img src="/gorsel/ev/${ad}.webp" width="1440" height="810" ${ek}>`;
  return {
    mod: 'gece', betik: 'yok', metin: { yak: s.yak, sondur: s.sondur },
    icerik: `<div class="sahne">${gokyuzu}<div class="kap yok-duzen">
<div class="soz"><h1>${s.h1}</h1><p>${s.giris}</p>
<div class="eylem">${dugme(s.don, yol('ana', dil))}<button class="dugme ikincil" type="button" id="isik">${s.yak}</button></div></div>
<div class="ev3"><div class="golge"></div>${g('e0_gece', `alt="${s.evAlt}"`)}${Object.keys(odalar).map(o => g('e0_l_' + o, `class="isik${o === 'giris' ? ' on' : ''}" alt=""`)).join('')}</div>
</div></div>`,
  };
}
