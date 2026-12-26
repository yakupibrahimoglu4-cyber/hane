# Hane

Akıllı ev ürünleri satan ve eve özel sistem tasarlayan kurgusal bir marka için Türkçe ve İngilizce tanıtım sitesi. Web Tasarımının Temelleri dersinin final projesidir; Hane gerçek bir şirket değildir.

Ana fikir: ev, günün saatine göre değişir. Sayfa ziyaretçinin saatine uygun modda açılır; Sabah, Akşam ve Gece düğmeleri ışığı, perdeyi, ısıyı ve kapıyı birlikte değiştirir.

**Canlı site:** https://hane-tau.vercel.app

## Kurulum

Node.js 20.11 veya üstü yeterlidir, paket kurulmaz.

```
node sunucu.mjs
```

Site http://localhost:4180 adresinde açılır. Yalnızca kurmak için `node kur.mjs` çalıştırın; çıktı `dist/` klasörüne yazılır.

## Teknolojiler

HTML, CSS ve JavaScript. Hazır tema veya çerçeve yoktur; sayfaları Node.js ile yazılmış küçük bir oluşturucu (`kur.mjs`) birleştirir.

## Klasörler

| Yer | İçinde |
|---|---|
| `stil/1-degiskenler.css` | Renk, yazı, boşluk ve köşe değerleri |
| `stil/` | Buton, menü, form ve sayfa stilleri |
| `bilesenler/` | Header, footer, buton, kart ve çizimler |
| `sayfalar/` | Ana sayfa, ürün, iletişim ve 404 |
| `icerik/` | Türkçe ve İngilizce metinler; eksik çeviri varsa kurulum durur |
| `betik/` | Menü, mod, perde ve form davranışları |
| `acik/` | Fontlar ve görseller |

Belirli bir modu açmak için adrese `?mod=sabah`, `?mod=aksam` veya `?mod=gece` eklenir.

## Kaynaklar

- Yazı tipi: Mona Sans, SIL Open Font License (`acik/font/OFL.txt`)
- Çizimler SVG olarak bu proje için hazırlandı; ev planı WebP'ye çevrildi
- Kod ve metinlerin hazırlanmasında Claude Code kullanıldı
