// Ürünlerin fiyatı ve görünümü. Adları ve açıklamaları icerik/ klasöründe, dile göre durur.
export const urunler = {
  'perde-motoru': { fiyat: 2890, gorunum: 'genis acik', sayfa: 'urun' },
  ampul: { fiyat: 449, gorunum: 'koyu' },
  termostat: { fiyat: 3450 },
  'masa-lambasi': { fiyat: 1690, gorunum: 'koyu' },
  'kapi-kilidi': { fiyat: 5490 },
  merkez: { fiyat: 1990, gorunum: 'genis acik' },
  priz: { fiyat: 549 },
  'duvar-anahtari': { fiyat: 690, gorunum: 'acik' },
  'led-serit': { fiyat: 890, gorunum: 'koyu' },
  'hareket-sensoru': { fiyat: 790 },
  zil: { fiyat: 2790, gorunum: 'genis mavi' },
  'duman-dedektoru': { fiyat: 990, gorunum: 'genis acik' },
};
export const setler = {
  isik: { parcalar: ['ampul', 'ampul', 'ampul', 'duvar-anahtari'], fiyat: 1790 },
  uyku: { parcalar: ['perde-motoru', 'masa-lambasi', 'merkez'], fiyat: 5790 },
  guven: { parcalar: ['kapi-kilidi', 'zil', 'duman-dedektoru'], fiyat: 7990 },
};
// Evin odaları ve her odadaki eşyayı çalıştıran ürün: [ürün, durum sözcükleri]
export const odalar = {
  yatak: { tavan: ['ampul', 'yanar'], ikinci: ['masa-lambasi', 'yanar'], perde: ['perde-motoru', 'acilir'] },
  calisma: { tavan: ['ampul', 'yanar'], ikinci: ['masa-lambasi', 'yanar'], ekran: ['priz', 'calisir'], perde: ['perde-motoru', 'acilir'] },
  salon: { tavan: ['ampul', 'yanar'], ekran: ['priz', 'calisir'], ikinci: ['priz', 'yanar'], perde: ['perde-motoru', 'acilir'] },
  mutfak: { tavan: ['ampul', 'yanar'], ikinci: ['led-serit', 'yanar'], musluk: ['hareket-sensoru', 'akar'], ketil: ['priz', 'kaynar'] },
  giris: { tavan: ['ampul', 'yanar'], kapi: ['kapi-kilidi', 'kilitlenir'], ikinci: ['led-serit', 'yanar'] },
};
export const para = (n, dil) => n.toLocaleString(dil === 'tr' ? 'tr-TR' : 'en-GB') + ' TL';
