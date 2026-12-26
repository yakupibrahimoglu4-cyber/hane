// Sitedeki vektör çizimler. "ad" ekran okuyucunun okuyacağı açıklamadır.
export const ev = ad => `<svg class="ev" viewBox="0 0 1200 530" role="img" aria-label="${ad}">
        <circle cx="850" cy="120" r="42" style="fill:var(--gok-renk);transform:translateY(var(--gok-y))"/>
        <g style="fill:var(--agac)">
          <ellipse cx="130" cy="350" rx="66" ry="96"/><rect x="125" y="400" width="10" height="100"/>
          <ellipse cx="1070" cy="385" rx="52" ry="74"/><rect x="1066" y="430" width="9" height="70"/>
          <ellipse cx="1150" cy="420" rx="36" ry="50"/><rect x="1146" y="450" width="8" height="50"/>
        </g>
        <rect x="-900" y="500" width="3000" height="60" style="fill:var(--zemin)"/>
        <path d="M216 128 L664 48 V296 H984 V312 H964 V500 H240 V150 L216 154Z" style="fill:var(--duvar)"/>
        <path d="M254 164 L436 131 V300 H254Z" style="fill:var(--yatak)"/>
        <path d="M448 129 L638 95 V300 H448Z" style="fill:var(--calisma)"/>
        <rect x="254" y="314" width="384" height="186" style="fill:var(--salon)"/>
        <rect x="650" y="314" width="178" height="186" style="fill:var(--mutfak)"/>
        <rect x="840" y="314" width="110" height="186" style="fill:var(--giris)"/>
        <g style="fill:var(--cam)"><rect x="290" y="190" width="74" height="62"/><rect x="560" y="160" width="58" height="76"/><rect x="500" y="346" width="112" height="98"/><rect x="676" y="352" width="62" height="50"/></g>
        <g style="fill:var(--kumas)"><rect class="perde" x="290" y="190" width="74" height="62"/><rect class="perde" x="560" y="160" width="58" height="76"/><rect class="perde" x="500" y="346" width="112" height="98"/></g>
        <g style="fill:var(--mob)">
          <path d="M268 272h118v28h-8v-8H276v8h-8zM268 250h8v24h-8zM280 262h28v10h-28z"/>
          <path d="M470 250h72v7h-6v43h-6v-43h-48v43h-6v-43h-6zM492 222h34v22h-14v6h-6v-6h-14z"/>
          <path d="M352 446q0-10 10-10h96q10 0 10 10v14h12v32h-8v8h-8v-8h-108v8h-8v-8h-8v-32h12z"/>
          <path d="M276 470h40v5h-6v25h-5v-25h-18v25h-5v-25h-6z"/>
          <path d="M650 446h110v54H650zM774 372h42v128h-42z"/>
          <path d="M856 474h36v5h-4v21h-5v-21h-18v21h-5v-21h-4z"/>
        </g>
        <g style="fill:var(--mob)"><rect x="268" y="410" width="54" height="5"/><rect x="274" y="390" width="7" height="20"/><rect x="284" y="394" width="9" height="16"/><rect x="296" y="388" width="6" height="22"/></g>
        <g style="fill:var(--mob)"><rect x="339" y="149" width="2" height="16"/><rect x="505" y="119" width="2" height="34"/><rect x="409" y="314" width="2" height="44"/><rect x="705" y="314" width="2" height="22"/></g>
        <path d="M326 178q0-14 14-14t14 14z" style="fill:var(--l1)"/>
        <path d="M490 168q0-16 16-16t16 16z" style="fill:var(--l2)"/>
        <path d="M384 382q0-26 26-26t26 26z" style="fill:var(--l3)"/>
        <path d="M692 348q0-14 14-14t14 14z" style="fill:var(--l4)"/>
        <rect x="872" y="314" width="46" height="8" style="fill:var(--l5)"/>
        <circle cx="350" cy="368" r="11" style="fill:var(--mob)"/><circle cx="350" cy="368" r="6" style="fill:var(--duvar)"/>
        <rect x="950" y="396" width="14" height="104" style="fill:var(--mob)"/><rect x="942" y="444" width="8" height="20" style="fill:var(--mob)"/>
        <g style="fill:var(--mob)"><path d="M720 290l60-26 3 7-60 26zM800 290l60-26 3 7-60 26zM770 270h5v26h-5zM850 270h5v26h-5z"/></g>
      </svg>`;

export const pencere = ad => `<svg class="pencere" viewBox="0 0 680 540" role="img" aria-label="${ad}">
        <rect width="680" height="540" style="fill:color-mix(in srgb,#fff var(--isik),#9DB4EE)"/>
        <rect y="470" width="680" height="70" style="fill:var(--vurgu)"/>
        <rect x="150" y="96" width="380" height="310" fill="#fff"/>
        <g><rect x="164" y="110" width="352" height="282" style="fill:#A9C4FF"/><circle cx="430" cy="180" r="34" fill="#fff"/>
          <ellipse cx="240" cy="330" rx="44" ry="62" style="fill:var(--vurgu)"/><path d="M164 360h352v32H164z" style="fill:var(--vurgu)"/></g>
        <path d="M335 110h10v282h-10zM164 240h352v8H164z" fill="#fff"/>
        <g class="kanat sol"><rect x="128" y="72" width="212" height="386" style="fill:var(--perde)"/><path d="M160 72h12v386h-12zM206 72h12v386h-12zM252 72h12v386h-12zM298 72h12v386h-12z" fill="#E5604C"/></g>
        <g class="kanat sag"><rect x="340" y="72" width="212" height="386" style="fill:var(--perde)"/><path d="M370 72h12v386h-12zM416 72h12v386h-12zM462 72h12v386h-12zM508 72h12v386h-12z" fill="#E5604C"/></g>
        <rect x="84" y="58" width="512" height="14" rx="3" style="fill:var(--ana)"/>
        <rect x="94" y="64" width="30" height="140" rx="7" style="fill:var(--ana)"/><rect x="94" y="92" width="30" height="5" style="fill:var(--vurgu)"/><circle cx="109" cy="184" r="5" style="fill:var(--lamba)"/>
      </svg>`;

export const urunCizimi = {
  ampul: ad => `<svg viewBox="0 0 280 260" role="img" aria-label="${ad}"><path d="M140 130c-34 0-56 25-56 54 0 24 18 34 24 50h64c6-16 24-26 24-50 0-29-22-54-56-54z" style="fill:var(--lamba)"/><path d="M112 234h56v26h-56z" style="fill:var(--ana)"/></svg>`,
  perde: ad => `<svg viewBox="0 0 280 260" role="img" aria-label="${ad}"><rect x="112" y="20" width="56" height="240" rx="10" style="fill:var(--vurgu)"/><rect x="112" y="60" width="56" height="8" style="fill:var(--ana)"/><circle cx="140" cy="226" r="7" style="fill:var(--lamba)"/><path d="M60 20h160v14H60z" style="fill:var(--ana)"/></svg>`,
  termostat: ad => `<svg viewBox="0 0 280 260" role="img" aria-label="${ad}"><circle cx="140" cy="210" r="50" style="fill:var(--ana)"/><circle cx="140" cy="210" r="40" style="fill:var(--gunduz)"/><text x="140" y="221" text-anchor="middle" font-family="Mona Sans,sans-serif" font-size="31" font-weight="600" style="fill:var(--ana)">22°</text></svg>`,
  kilit: ad => `<svg viewBox="0 0 280 260" role="img" aria-label="${ad}"><rect x="92" y="70" width="80" height="190" rx="12" style="fill:var(--ana)"/><g style="fill:var(--gunduz)"><circle cx="114" cy="100" r="6"/><circle cx="132" cy="100" r="6"/><circle cx="150" cy="100" r="6"/><circle cx="114" cy="120" r="6"/><circle cx="132" cy="120" r="6"/><circle cx="150" cy="120" r="6"/><circle cx="114" cy="140" r="6"/><circle cx="132" cy="140" r="6"/><circle cx="150" cy="140" r="6"/></g><rect x="120" y="186" width="116" height="20" rx="10" style="fill:var(--vurgu)"/><circle cx="132" cy="236" r="6" style="fill:var(--lamba)"/></svg>`,
};

// Ev planı: araclar/gorsel.py bunu WebP görsele çevirir
export const plan = o => `<svg viewBox="0 0 660 460" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 12h636v436H12z" fill="#fff" style="stroke:var(--ana)" stroke-width="12"/>
    <g style="stroke:var(--ana)" stroke-width="8" fill="none"><path d="M290 12v120M290 200v248M12 250h180M250 250h40M290 270h130M480 270h168M480 270v178"/></g>
    <g style="stroke:var(--gunduz)" stroke-width="12"><path d="M80 12h130M390 12h170M12 310v80M648 90v100"/></g>
    <g style="fill:var(--soluk)"><rect x="50" y="60" width="110" height="130" rx="6"/><rect x="380" y="190" width="170" height="50" rx="6"/><rect x="420" y="90" width="90" height="50" rx="6"/><rect x="40" y="390" width="210" height="38"/><rect x="520" y="390" width="106" height="38" rx="6"/></g>
    <g font-family="Mona Sans,sans-serif" font-size="17" style="fill:var(--ana)"><text x="172" y="225">${o.yatak}</text><text x="560" y="50">${o.salon}</text><text x="90" y="350">${o.mutfak}</text><text x="340" y="420">${o.giris}</text><text x="535" y="350">${o.banyo}</text></g>
    <g style="fill:var(--lamba);stroke:var(--ana)" stroke-width="3"><circle cx="145" cy="35" r="12"/><circle cx="475" cy="35" r="12"/><circle cx="465" cy="165" r="12"/><circle cx="230" cy="130" r="12"/><circle cx="150" cy="310" r="12"/><circle cx="312" cy="240" r="12"/><circle cx="380" cy="426" r="0"/><circle cx="450" cy="425" r="12"/></g>
  </svg>`;
