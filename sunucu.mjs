// Yerel önizleme: node sunucu.mjs, sonra http://localhost:4180
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
await import('./kur.mjs');
const tur = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const kok = join(import.meta.dirname, 'dist');
createServer((istek, yanit) => {
  let yolu = normalize(decodeURIComponent(istek.url.split('?')[0])).replaceAll('\\', '/');
  let dosya = join(kok, yolu);
  if (!dosya.startsWith(kok)) dosya = '';
  if (dosya && existsSync(dosya) && statSync(dosya).isDirectory()) dosya = join(dosya, 'index.html');
  if (!dosya || !existsSync(dosya)) { yanit.statusCode = 404; dosya = join(kok, yolu.startsWith('/en/') ? 'en/404.html' : '404.html'); }
  yanit.setHeader('content-type', (tur[extname(dosya)] || 'application/octet-stream') + '; charset=utf-8');
  yanit.setHeader('cache-control', 'no-store');
  yanit.end(readFileSync(dosya));
}).listen(4180, '127.0.0.1', () => console.log('http://localhost:4180'));
