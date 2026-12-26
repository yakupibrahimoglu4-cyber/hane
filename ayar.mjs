// Site ayarları: canlı adres ve sayfa yolları tek yerde
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE = (process.env.SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:4180')).replace(/\/$/, '');

export const yollar = {
  ana: { tr: '/', en: '/en/' },
  urun: { tr: '/perde-motoru/', en: '/en/curtain-motor/' },
  iletisim: { tr: '/iletisim/', en: '/en/contact/' },
  yok: { tr: '/404.html', en: '/en/404.html' },
};
export const yol = (sayfa, dil) => yollar[sayfa][dil];
