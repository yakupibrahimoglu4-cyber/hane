# Hane

Akıllı ev ürünleri satan ve eve özel sistem tasarlayan kurgusal bir marka için Türkçe ve İngilizce tanıtım sitesi. Web Tasarımının Temelleri dersinin final projesidir; Hane gerçek bir şirket değildir.

Ana fikir: ev, günün saatine göre değişir. Sayfa ziyaretçinin saatine uygun modda açılır; Sabah, Akşam ve Gece düğmeleri bütün evi birlikte değiştirir. Ziyaretçi bir oda seçip içine girebilir; ışığı, perdeyi, televizyonu, musluğu, kapıyı ve ısıyı eşyanın üstüne basarak ya da panelden kontrol eder.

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
| `stil/` | Buton, menü, form, ev ve sayfa stilleri |
| `veri.mjs` | Ürün fiyatları, setler ve odalardaki cihazlar |
| `bilesenler/` | Header, footer, buton, kart, 3D ev ve çizimler |
| `sayfalar/` | Ana sayfa, ürün, iletişim ve 404 |
| `icerik/` | Türkçe ve İngilizce metinler; eksik çeviri varsa kurulum durur |
| `betik/` | Menü, ev, ürün seçimi, perde ve form davranışları |
| `acik/` | Fontlar ve görseller |

Belirli bir modu açmak için adrese `?mod=sabah`, `?mod=aksam` veya `?mod=gece` eklenir.

## Kaynaklar

- Yazı tipi: Mona Sans, SIL Open Font License (`acik/font/OFL.txt`)
- 3D ev, odalar ve ürün görselleri bu proje için modellendi: sahne kodla (GLSL) yazıldı, ışığı hesaplanarak görsele çevrildi. Hazır model, stok fotoğraf veya yapay zekâ görsel üreticisi kullanılmadı
- Işıklar ayrı katmanlardır; tarayıcı yanan lambaların katmanlarını toplayarak gösterir
- Kodun, 3D sahnenin ve metinlerin hazırlanmasında Claude Code kullanıldı
