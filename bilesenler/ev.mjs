import { odalar, urunler, para } from '../veri.mjs';
import { sahne } from './sahne-olcu.mjs';
import { televizyon, bilgisayar } from './cizim.mjs';

const MODLAR = ['sabah', 'aksam', 'gece'], PERDELI = ['yatak', 'calisma', 'salon'];
const boy = { ev: 'width="1440" height="810"', oda: 'width="1280" height="720"' };
// Görseller data-src ile gelir; hangisinin ne zaman yükleneceğine betik/ev.js karar verir
const gorsel = (yer, ad, sinif, ek = '') => `<img class="${sinif}" data-src="/gorsel/${yer}/${ad}.webp" ${boy[yer]} alt="" ${ek}>`;
const hal = (m, o, k) => { const [a, b] = m.ana.ev.haller[odalar[o][k][1]]; return `<b class="hal" data-o="${o}" data-k="${k}" data-acik="${a}" data-kapali="${b}"></b>`; };

// Evin dışarıdan görünümü: üst üste binen saat, perde ve ışık katmanları
const disKatmanlar = () => MODLAR.map(m => `<div class="kat" data-m="${m}">${gorsel('ev', 'e0_' + m, '')}${PERDELI.map(o => gorsel('ev', 'e1_' + m, 'acik-perde', `data-o="${o}" style="clip-path:polygon(${sahne[o].kes})"`)).join('')}</div>`).join('\n')
  + Object.keys(odalar).map(o => gorsel('ev', 'e0_l_' + o, 'isik', `data-o="${o}" data-p="0"`) + (PERDELI.includes(o) ? gorsel('ev', 'e1_l_' + o, 'isik', `data-o="${o}" data-p="1"`) : '')).join('\n');

// Bir odanın içi: saat ve ışık katmanları, hareketli eşyalar, basılabilen sınırlar
function odaIci(m, o) {
  const s = m.ana.ev, v = sahne[o], haller = o === 'mutfak' ? ['0'] : ['0', '1'];
  const isiklar = ['tavan', 'ikinci', ...(odalar[o].ekran ? ['ekran'] : [])];
  const taban = MODLAR.flatMap(x => haller.map(a => gorsel('oda', `${o}${a}_${x}`, 'ob', `data-a="${a}" data-m="${x}"`))).join('');
  const isik = isiklar.flatMap(k => haller.map(a => gorsel('oda', `${o}${a}_l_${k}`, 'ol', `data-a="${a}" data-k="${k}"`))).join('');
  const ampul = Object.entries(v.ampul).map(([k, [x, y, r]]) => `<div class="ampul" data-k="${k}" style="left:${x}px;top:${y}px;width:${r}px;height:${r}px"></div>`).join('');
  const ekran = v.ekran ? `<div class="ekran" data-k="ekran" style="${o === 'salon' ? 'width:560px;height:300px' : 'width:480px;height:270px'};transform:${v.ekran}">${o === 'salon' ? televizyon : bilgisayar}</div>` : '';
  const su = v.su ? `<div class="su" data-k="musluk" style="left:${v.su[0]}px;top:${v.su[1]}px;height:${v.su[2]}px"><i></i><i></i></div><div class="buhar" data-k="ketil" style="left:${v.buhar[0]}px;top:${v.buhar[1]}px"><i></i><i></i><i></i><i></i></div>` : '';
  const ad = k => k === 'isi' ? s.isi : k === 'kedi' ? s.kediSev : s.esyalar[o][k];
  const sinirlar = Object.entries(v.esya).map(([k, e]) => `<polygon class="esya" tabindex="0" role="button" data-k="${k}" aria-label="${ad(k)}" points="${e.sinir}"/>`).join('');
  const etiketler = Object.entries(v.esya).filter(([k]) => k !== 'kedi').map(([k, e]) => `<span class="es-ad ${e.etiket[2]}" data-k="${k}" style="left:${e.etiket[0]}%;top:${e.etiket[1]}%">${ad(k)} ${k === 'isi' ? `<b class="der" data-o="${o}"></b>` : hal(m, o, k)}</span>`).join('');
  const t = v.esya.isi;
  return `<div class="oda-ic" data-o="${o}">${taban}${isik}<div class="olcekli">${ampul}${ekran}${su}</div><div class="hava"></div>
<svg viewBox="0 0 1280 720">${sinirlar}</svg>${etiketler}
<span class="duvar-isi der" data-o="${o}" style="left:${t.merkez[0]}%;top:${t.merkez[1]}%" aria-hidden="true"></span>
<div class="termo" style="left:${t.kutu[0]}%;top:${t.kutu[1]}%" hidden>${derece(s, o)}</div></div>`;
}
const derece = (s, o) => `<button type="button" data-i="-1" aria-label="${s.dusur}">–</button><output class="der" data-o="${o}"></output><button type="button" data-i="1" aria-label="${s.artir}">+</button>`;

export function ev(m) {
  const s = m.ana.ev, O = Object.keys(odalar);
  return `<p class="sec-yazi" aria-live="polite">${s.sor}</p>
<div class="ev3" role="group" aria-label="${s.alt}">
<div class="dunya"><div class="golge"></div>
${disKatmanlar()}
<svg viewBox="0 0 160 90" aria-hidden="true">${O.map(o => `<polygon class="alan" data-o="${o}" data-yakin="${sahne[o].yakin}" points="${sahne[o].sinir}"/>`).join('')}</svg>
${O.map(o => `<button type="button" class="ad" data-o="${o}" style="left:${sahne[o].ad[0]}%;top:${sahne[o].ad[1]}%">${s.odalar[o].kisa} <b class="der" data-o="${o}"></b><span class="gizli">, ${s.gir}</span></button>`).join('\n')}
</div>
<div class="ic">${O.map(o => odaIci(m, o)).join('\n')}<button type="button" class="geri">${s.don}</button></div>
</div>`;
}

// Oda paneli: aynı eşyalar, ürün adı ve fiyatıyla
export function pano(m, dil) {
  const s = m.ana.ev, fiyat = u => `${m.ana.raf.urunler[u].ad}, ${para(urunler[u].fiyat, dil)}`;
  const satir = (o, k) => `<div class="satir"><label for="c-${o}-${k}"><b>${s.esyalar[o][k]}</b><small>${fiyat(odalar[o][k][0])}</small></label>${k === 'tavan' ? `<input type="range" class="parlak" min="10" max="100" step="5" aria-label="${s.parlaklik}">` : hal(m, o, k)}<input class="anahtar" type="checkbox" role="switch" id="c-${o}-${k}" data-k="${k}"></div>`;
  return `<div class="pano" role="group" aria-label="${s.kontroller}">
<div class="odalar">${Object.keys(odalar).map(o => `<button type="button" data-o="${o}" aria-pressed="false">${s.odalar[o].kisa}</button>`).join('')}</div>
${Object.keys(odalar).map(o => `<div class="satirlar" data-o="${o}"${o === 'salon' ? '' : ' hidden'}>${Object.keys(odalar[o]).map(k => satir(o, k)).join('\n')}
<div class="satir"><span><b>${s.isi}</b><small>${fiyat('termostat')}</small></span><div class="derece">${derece(s, o)}</div></div></div>`).join('\n')}
</div>`;
}

// Kaydırdıkça sabahtan geceye geçen salon
export function gun(m) {
  const s = m.ana.gun, g = (ad, i) => gorsel('oda', ad, '', `id="g${i}"`);
  return `<section class="gun-boy" id="gun" data-mod="sabah"><div class="yapis"><div class="gun-yazi"><h2>${s.baslik}</h2><div class="saat" id="saat">07.00</div><div class="olay">${s.olaylar.map((o, i) => `<p${i ? '' : ' class="on"'}>${o}</p>`).join('')}</div><p>${s.isi} <b id="gun-isi">21°</b></p></div>
<div class="salon3" role="img" aria-label="${s.alt}">${['salon0_sabah', 'salon1_sabah', 'salon1_aksam', 'salon0_aksam', 'salon0_l_tavan', 'salon0_gece'].map(g).join('')}</div></div></section>`;
}
