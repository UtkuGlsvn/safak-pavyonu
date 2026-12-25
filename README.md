# Şafak Pavyonu

## Demo: https://safak-pavyonu.onrender.com/


Ulus'ta, saatin hep 03:33 olduğu bir pavyonda geçen, online masaüstü RYO. Tek başına (rastgele otomatik GM ve en fazla 3 yoldaş botla) ya da oda koduyla en fazla 8 kişi oynanır. GM'i bir insan da yönetebilir.

Otomatik GM'li masada iki hikâye var:

- **Adisyon:** Gerçekçi pavyon gecesi, yaklaşık 11 tur. Cüzdan, adisyon, ayıklık, itibar ve efkar takip edilir, d20 atılır.
- **03:33:** Karanlık masal, 6 sahne. Hesap anılarla ödenir, 2d6 atılır. Adisyon'da hesabı ödeyemeyen buraya geçebilir.

## Çalıştır

Node.js 20 veya üstü yeterli, kurulacak paket yok.

    npm start     # http://localhost:3333
    npm test

## Dosyalar

- `story.js`: sahneler, sırlar, ipuçları, olaylar (yalnızca GM'e gönderilir)
- `macera.js`: otomatik GM'in olayları, sonlar, GM huyları ve yoldaş replikleri
- `adisyon.js`: Adisyon gecesinin olayları, uydurma hesap satırları ve sonları
- `gece.js`: Adisyon gecesinin kuralları (başlangıç parası ve tur sayısı en üstte)
- `oto.js`: otomatik GM'in akışı ve botlar (yapay zekâ kullanmaz, hazır metinlerden rastgele seçer)
- `public/types.js`: özellikler ve karakterler (adları sabit)
- `public/avatars.js`: çizilmiş portreler
- `public/maps.js`: sahne haritaları
- `public/isimler.js`: rastgele isimler
- `public/ses.js`: sesli sohbet (WebRTC). Ses sunucudan geçmez; mikrofon için HTTPS ya da localhost gerekir
- `public/muzik.js`: tarayıcıda üretilen özgün müzik
- `public/yardim.js`: oyun içi yardım metinleri
- `baglar.js`: olayları birbirine bağlayan geçişler, hatırlananlar ve hangi olayın hangisinin devamı olduğu
- `en.js`, `public/en.js`: İngilizce sözlükler. Sır içeren hikâye metinleri yalnızca sunucudakinde durur
- `public/ceviri.js`, `public/dil.js`: çeviri motoru ve dil seçimi (herkes kendi ekranının dilini seçer)
- `GM-METNI.md`: aynı geceyi bir yapay zekâ sohbetinde oynatmak için metin (site kullanmaz)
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
| `TURN_URL`, `TURN_USER`, `TURN_PASS` | İsteğe bağlı. Doğrudan bağlanamayan oyuncuların sesini aktaran TURN sunucusu |
| `TRUST_PROXY` | Yalnızca ters vekil arkasında `1` yap; istek sınırları gerçek ziyaretçi adresini kullanır |

Masalar 14 gün, hiç oyuncu oturmamışsa 1 gün kullanılmayınca silinir.

## Lisans

[MIT](LICENSE). Kullanabilir, değiştirebilir ve dağıtabilirsin; lisans metnini koruman yeterli.
