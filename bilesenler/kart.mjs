import { urunCizimi } from './cizim.mjs';
import { yol } from '../ayar.mjs';

// Ürün kartı: detay sayfası olan ürünün adı bağlantı olur
export const kart = (u, dil) => `<article class="urun">${urunCizimi[u.cizim](u.ad)}
  <div><h3>${u.sayfa ? `<a href="${yol(u.sayfa, dil)}">${u.ad}</a>` : u.ad}</h3><p>${u.aciklama}</p><p class="olcu">${u.olcu}</p></div></article>`;
