import { SITE, yol } from '../ayar.mjs';

export default function (m, dil) {
  const s = m.iletisim;
  const icerik = `<div class="bant"><div class="kap iki iletisim">
  <div>
    <h1>${s.h1}</h1>
    <p class="ozet">${s.giris}</p>
    <dl class="bilgi">
      <div><dt>${s.telefon}</dt><dd><a href="tel:+902120000000">0212 000 00 00</a></dd></div>
      <div><dt>${s.eposta}</dt><dd><a href="mailto:merhaba@hane.example">merhaba@hane.example</a></dd></div>
      <div><dt>${s.showroom}</dt><dd>${s.adres}</dd></div>
      <div><dt>${s.saat}</dt><dd>${s.saatler}</dd></div>
    </dl>
    <img class="kapi-foto" src="/gorsel/oda/giris1_sabah.webp" width="1280" height="720" alt="${s.fotoAlt}" loading="lazy">
  </div>
  <form novalidate>
    <div class="tamam" role="status" tabindex="-1" hidden></div>
    <div><label for="ad">${s.adSoyad}</label><input class="alan" id="ad" name="ad" autocomplete="name" required aria-describedby="h-ad"><p class="hata" id="h-ad"></p></div>
    <div class="cift">
      <div><label for="eposta">${s.eposta}</label><input class="alan" id="eposta" name="eposta" type="email" autocomplete="email" required aria-describedby="h-eposta"><p class="hata" id="h-eposta"></p></div>
      <div><label for="tip">${s.evTipi}</label><select class="alan" id="tip" name="tip">${s.tipler.map(t => `<option>${t}</option>`).join('')}</select></div>
    </div>
    <fieldset><legend>${s.neler}</legend><div class="secenek">
      ${s.secenekler.map(t => `<label class="sec"><input type="checkbox" name="neler" value="${t}">${t}</label>`).join('\n      ')}
    </div></fieldset>
    <div><label for="plan">${s.plan}</label><div class="alan dosya"><span id="dosya-adi">${s.dosyaSec}</span><input id="plan" name="plan" type="file" accept="image/*,.pdf" aria-describedby="dosya-adi"></div></div>
    <div><label for="not">${s.not}</label><textarea class="alan" id="not" name="not" required aria-describedby="h-not" placeholder="${s.notIpucu}"></textarea><p class="hata" id="h-not"></p></div>
    <p class="ipucu">${s.uyari}</p>
    <div><button class="dugme" type="submit">${s.gonder}</button></div>
  </form>
</div></div>`;
  return {
    icerik, betik: 'iletisim', metin: { hata: s.hata, tamam: s.tamam, dosyaSec: s.dosyaSec, istek: s.istek, urunler: Object.fromEntries(Object.entries(m.ana.raf.urunler).map(([k, u]) => [k, u.ad])) },
    jsonld: [{ '@type': 'ContactPage', name: s.h1, description: s.description, url: SITE + yol('iletisim', dil), inLanguage: dil }],
  };
}
