// SVG çizimler: ekran görüntüleri, ev planı, gökyüzü ve sokak
// Her kurulumda aynı sonucu veren küçük rastgele sayı üreteci
const zar = t => () => (t = (t * 16807) % 2147483647) / 2147483647;

export const televizyon = `<svg viewBox="0 0 560 300" preserveAspectRatio="none"><defs><linearGradient id="tvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B5D86"/><stop offset=".6" stop-color="#F0B27A"/></linearGradient></defs><rect width="560" height="300" fill="url(#tvg)"/><circle class="tv-gunes" cx="380" cy="150" r="34" fill="#FFF1CF"/><path class="tv-dag" d="M-60 200l90-70 70 50 110-100 120 110 80-50 90 60 80-40 90 50v90H-60z" fill="#35506E"/><path class="tv-d1" d="M-120 214q35-14 70 0t70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0v90h-770z" fill="#1F4766"/><path class="tv-d2" d="M-120 246q35-12 70 0t70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0 70 0v70h-770z" fill="#163650"/><path class="tv-yel" d="M0 0l0-54 34 48zM-6-4v-38l-22 34zM-34 2h72l-12 14h-48z" fill="#fff"/></svg>`;
export const bilgisayar = `<svg viewBox="0 0 480 270" preserveAspectRatio="none"><rect width="480" height="270" fill="#F4F2ED"/><rect width="96" height="270" fill="#16243C"/><g fill="#fff" opacity=".7"><rect x="16" y="24" width="50" height="8"/><rect x="16" y="52" width="62" height="6"/><rect x="16" y="70" width="44" height="6"/><rect x="16" y="88" width="56" height="6"/></g><g class="pc-ciz" fill="none" stroke="#16243C" stroke-width="6"><path pathLength="1" d="M140 40h300v190H140z"/><path pathLength="1" d="M280 40v80M280 150v80M140 140h100M320 140h120"/></g><g fill="#FFC24A"><circle class="pc-n" cx="200" cy="90" r="9"/><circle class="pc-n" cx="360" cy="90" r="9"/><circle class="pc-n" cx="210" cy="186" r="9"/><circle class="pc-n" cx="380" cy="186" r="9"/></g></svg>`;

const dalgalar = [[145, 35], [475, 35], [465, 165], [230, 130], [150, 310], [312, 240], [450, 425]].map(([x, y], i) => `<circle class="dalga" cx="${x}" cy="${y}" r="62" style="animation-delay:${(i * .45).toFixed(2)}s"/>`).join('');
export const plan = (o, ad) => `<svg viewBox="0 0 660 460" role="img" aria-label="${ad}">
    <path d="M12 12h636v436H12z" fill="#fff" style="stroke:var(--ana)" stroke-width="12"/>
    <g style="stroke:var(--ana)" stroke-width="8" fill="none"><path d="M290 12v120M290 200v248M12 250h180M250 250h40M290 270h130M480 270h168M480 270v178"/></g>
    <g style="stroke:var(--gunduz)" stroke-width="12"><path d="M80 12h130M390 12h170M12 310v80M648 90v100"/></g>
    <g style="fill:var(--soluk)"><rect x="50" y="60" width="110" height="130" rx="6"/><rect x="380" y="190" width="170" height="50" rx="6"/><rect x="420" y="90" width="90" height="50" rx="6"/><rect x="40" y="390" width="210" height="38"/><rect x="520" y="390" width="106" height="38" rx="6"/></g>
    <g font-family="Mona Sans,sans-serif" font-size="17" style="fill:var(--ana)"><text x="172" y="225">${o.yatak}</text><text x="560" y="50">${o.salon}</text><text x="90" y="350">${o.mutfak}</text><text x="340" y="420">${o.giris}</text><text x="535" y="350">${o.banyo}</text></g>
    ${dalgalar}
    <g style="fill:var(--lamba);stroke:var(--ana)" stroke-width="3"><circle cx="145" cy="35" r="12"/><circle cx="475" cy="35" r="12"/><circle cx="465" cy="165" r="12"/><circle cx="230" cy="130" r="12"/><circle cx="150" cy="310" r="12"/><circle cx="312" cy="240" r="12"/><circle cx="450" cy="425" r="12"/></g>
  </svg>`;

const y = zar(8);
export const gokyuzu = `<svg class="gokyuzu" viewBox="-300 -330 1800 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g class="yildizlar" fill="#fff">${Array.from({ length: 70 }, () => `<circle cx="${Math.round(y() * 1800 - 300)}" cy="${Math.round(y() * 560 - 330)}" r="${[1.2, 1.6, 2.2][Math.floor(y() * 3)]}"/>`).join('')}</g></svg>`;

// Sayfanın altındaki sokak: pencereler sayfa sonuna gelince yanar
export const sokak = (() => {
  const s = zar(2026); let x = 0, c = '';
  while (x < 1440) {
    const w = Math.round(90 + s() * 80), h = Math.round(80 + s() * 130), ust = 260 - h;
    c += `<path d="M${x} 260V${ust}${s() < .6 ? `l${w / 2} -36 ${w / 2} 36` : `h${w}`}V260z" fill="#16233A"/>`;
    for (let a = x + 18; a < x + w - 22; a += 34) for (let b = ust + 20; b < 232; b += 40) c += `<rect class="p" x="${a}" y="${b}" width="15" height="20"/>`;
    x += w + 4;
  }
  return `<svg class="sokak" viewBox="0 0 1440 260" aria-hidden="true">${c}</svg>`;
})();
