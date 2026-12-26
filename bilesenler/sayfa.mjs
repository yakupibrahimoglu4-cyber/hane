import { SITE, yol } from '../ayar.mjs';
import { ust } from './ust.mjs';
import { alt } from './alt.mjs';

// Her sayfanın dış çerçevesi: head etiketleri, header, main, footer
export function sayfaKur({ m, dil, sayfa, icerik, cagri, betik, metin, jsonld = [], surum, mod }) {
  const s = m[sayfa], tam = SITE + yol(sayfa, dil), gorsel = `${SITE}/gorsel/paylasim-${sayfa}-${dil}.jpg`;
  const json = v => JSON.stringify(v).replace(/</g, '\\u003c');
  const seo = sayfa === 'yok' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${tam}">
<link rel="alternate" hreflang="tr" href="${SITE + yol(sayfa, 'tr')}">
<link rel="alternate" hreflang="en" href="${SITE + yol(sayfa, 'en')}">
<link rel="alternate" hreflang="x-default" href="${SITE + yol(sayfa, 'tr')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Hane">
<meta property="og:locale" content="${dil === 'tr' ? 'tr_TR' : 'en_US'}">
<meta property="og:title" content="${s.title}">
<meta property="og:description" content="${s.description}">
<meta property="og:url" content="${tam}">
<meta property="og:image" content="${gorsel}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${s.h1}">
<meta name="twitter:card" content="summary_large_image">
${jsonld.map(v => `<script type="application/ld+json">${json({ '@context': 'https://schema.org', ...v })}</script>`).join('\n')}`;
  return `<!DOCTYPE html>
<html lang="${dil}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${s.title}</title>
<meta name="description" content="${s.description}">
<meta name="theme-color" content="#16243C">
${seo}
<link rel="icon" href="/ikon.svg" type="image/svg+xml">
<link rel="preload" href="/font/MonaSansWide-SemiBold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/font/MonaSans-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/stil.css?v=${surum}">
<script type="module" src="/betik/ortak.js"></script>
${betik ? `<script type="module" src="/betik/${betik}.js"></script>` : ''}
</head>
<body${mod ? ` data-mod="${mod}"` : ''}>
${sayfa === 'ana' ? `<script>/* Sahne, ziyaretçinin saatine göre açılır; ?mod=sabah|aksam|gece ile seçilebilir */
{const q=new URLSearchParams(location.search).get('mod'),s=new Date().getHours();document.body.dataset.mod=['sabah','aksam','gece'].includes(q)?q:s>5&&s<17?'sabah':s>16&&s<23?'aksam':'gece'}</script>` : ''}
<a class="atla" href="#icerik">${m.atla}</a>
${ust(m, dil, sayfa)}
<main id="icerik" tabindex="-1">
${icerik}
</main>
${alt(m, dil, cagri)}
<script type="application/json" id="metin">${json({ menu: m.menu, ...metin })}</script>
</body>
</html>
`;
}
