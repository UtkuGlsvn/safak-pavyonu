# Altın Kulak

Ulus'ta, saatin hep 03:33 olduğu bir pavyonda geçen, online masaüstü RYO. Tek başına (rastgele otomatik GM ve en fazla 3 yoldaş botla) ya da oda koduyla en fazla 8 kişi oynanır. GM'i bir insan da yönetebilir.

## Çalıştır

Node.js 20 veya üstü yeterli, kurulacak paket yok.

    npm start     # http://localhost:3333
    npm test

## Dosyalar

- `story.js`: sahneler, sırlar, ipuçları, olaylar (yalnızca GM'e gönderilir)
- `macera.js`: otomatik GM'in olayları, sonlar, GM huyları ve yoldaş replikleri
- `oto.js`: otomatik GM'in akışı ve botlar (yapay zekâ kullanmaz, hazır metinlerden rastgele seçer)
- `public/types.js`: özellikler ve karakterler (adları sabit)
- `public/avatars.js`: çizilmiş portreler
- `public/maps.js`: sahne haritaları
- `server.js`: odalar, zarlar, yetkiler, canlı güncelleme
- `public/app.js`, `public/style.css`: arayüz

Yeni sahne için `story.js` içindeki `SCENES` listesine kayıt, `public/maps.js` içine aynı `id` ile harita ekle.

## Yayına alma (Render)

1. Bu klasörü bir GitHub deposuna yükle.
2. Render'da New > Blueprint de ve depoyu seç. Ayarlar `render.yaml` dosyasından gelir.
3. Verilen `https://...onrender.com` adresini arkadaşlarına gönder.

**Ücretsiz plan:** 15 dakika kimse girmezse uyur, açılması yaklaşık bir dakika sürer. Uyuyunca, yeniden başlayınca ya da güncellenince bütün masalar silinir. Tek oturumluk oyuna uygundur.

**Kalıcı masalar:** `render.yaml` içindeki açıklamalı satırları aç. Ücretli plan ve disk gerekir.

Başka bir yerde barındırmak için `Dockerfile` hazır. Sürekli çalışan tek bir süreç gerekir; sunucusuz ortamlar ve birden fazla kopya uygun değildir.

| Değişken | Anlamı |
| --- | --- |
| `PORT` | Dinlenecek port (varsayılan 3333) |
| `DATA_FILE` | Masaların tutulduğu dosya |
| `TRUST_PROXY` | Yalnızca ters vekil arkasında `1` yap; istek sınırları gerçek ziyaretçi adresini kullanır |

Masalar 14 gün, hiç oyuncu oturmamışsa 1 gün kullanılmayınca silinir.
