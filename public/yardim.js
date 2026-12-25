// Oyun içi yardım metinleri. Sayılar gece.js, oto.js ve server.js kurallarıyla aynıdır.
// Hikâye seçerken "Devamını oku" ile açılan tanıtım.
export const TALES = [
  { key: 'adisyon', name: 'Adisyon', text: 'Gerçekçi bir gece. Cüzdanını, ayıklığını, itibarını ve efkarını kolla. Hesabı ödeyip çıkabilecek misin?', len: 'Kısa, yaklaşık 11 tur', sub: 'Gerçekçi, komik ve biraz hüzünlü bir pavyon gecesi', more: [
    ['Hikâye', ["Ulus'ta bir merdiven, bir kadife perde ve sizi içeri alıp almamayı düşünen bir fedai. İçeride müzik ağır, ışık pembe. Masaya gelen her şeyin güler yüzlü bir açıklaması, bir de defterde satırı var.",
      'Gece ilerledikçe yan masaların derdi sizin derdiniz oluyor. Başta ilgilendiğin kişi sonra geri geliyor ve ona nasıl davrandığını hatırlıyor.']],
    ['Ne yapacaksın?', ["Cüzdanını, ayıklığını, itibarını ve efkarını dengede tutarsın. Uydurma satırları yakalar, saat 03:33'te gelen hesabı ödemenin, indirmenin ya da ondan kaçmanın yolunu ararsın."]],
    ['Kimlerle karşılaşırsın?', ['Şef Garson Şükrü, şiir yazan fedai Tuncay, evlenmekten korkan damat Emre, saati fazla parlayan müteahhit Nejat ve locasından pek inmeyen Patron.']],
    ['Kime göre?', ['İlk kez oynayanlara ve kısa bir gece isteyenlere. Her gece başka kişiler öne çıkar, o yüzden tekrar oynanır.']]] },
  { key: '0333', name: '03:33', text: 'Karanlık masal. Saat durmuş, hesap anılarla ödeniyor ve patron şapkasını hiç çıkarmıyor.', len: 'Uzun, 6 sahne', sub: "Ankara'nın altında geçen karanlık bir masal", more: [
    ['Hikâye', ['On üç numaralı masada uyanıyorsunuz. Saat 03:33 ve ilerlemiyor. Hesapta para birimi yok, yalnızca anılarınız yazıyor. Dışarı çıkan kapılar da sokağa açılmıyor.',
      'Geceyi biri durdurmuş. Kimin ve neden yaptığını öğrenmek için kulisten vestiyere, eski bir hamamdan şehrin dışına kadar uzanan bir yola çıkıyorsunuz.']],
    ['Ne yapacaksın?', ['Altı sahnede ipucu ve eşya toplarsın. Son sahnede elindekiler hangi sonları seçebileceğini belirler. Canın biterse yere serilirsin, hesabın dolarsa bir anını bırakırsın.']],
    ['Kimlerle karşılaşırsın?', ['Aynadaki yansıması kıpırdamayan şarkıcı Zerrin, dudakları dikili bir berber, yüzleri silinmiş müşteriler ve şapkasını hiç çıkarmayan Patron.']],
    ['Kime göre?', ["Uzun bir hikâye, gizem ve ürperti sevenlere. Adisyon'da hesabı ödeyemezsen buraya da düşebilirsin."]]] },
];

export const HELP = {
  adisyon: ['Adisyon', [
    ['Amaç', ['Cebinde 22.000 TL var ve gece 11 tur sürüyor. Sonunda hesap geliyor; mesele kapıdan çıkabilmek.']],
    ['Bir tur nasıl geçer?', [
      'Anlatılanı oku, "Kim yapsın?" kısmından kendini ya da bir yoldaşını seç.',
      'Bir seçeneğe bas. Yanındaki sayı zara eklenir, büyük olan iyidir.',
      'Yoldaşlar art arda iki tur oynayamaz.',
      'Masada başka oyuncu varsa "Benim başka bir fikrim var" ile kendi hamleni de yazabilirsin. Sonucu yine zar belirler.']],
    ['Zar (d20)', ['**15 ve üstü:** Oldu.', '**10 ile 14 arası:** Oldu ama hesaba bir satır daha eklenir.', '**9 ve altı:** Olmadı, bedeli var.', '**Zarda 20 ya da 1:** Efsane ya da rezalet, toplama bakılmaz.']],
    ['Göstergeler', [
      '**Ayıklık:** Her tur biraz düşer. 60\'tan sonra cesaretin artar ama kafan bulanır, adisyonu net okuyamazsın. Biterse sızarsın.',
      '**İtibar:** 70 ve üstünde lafın daha çok geçer. Sıfıra inerse kapı dışarı edilirsin.',
      '**Geçmişten +2 / −2:** Daha önce ilgilendiğin biri geri gelirse, o zamanki sonuç bu olayın zarlarını etkiler.',
      '**Efkar:** Gece boyunca birikir. 100 olursa derdin masaya oturur.']],
    ['İpuçları', [
      '"Adisyonu kontrol et" tur harcamaz ve uydurma satırları sildirebilir. Üç turda bir bakabilirsin.',
      'Cesaret dublesi iki zar attırır, iyisi sayılır. Bedeli 12 ayıklık ve 900 TL.',
      'Karakterinin yeteneği gecede bir kez işler. Kart bölümünde durur.']]]],
  '0333': ['03:33', [
    ['Amaç', ['Saat durmuş. 6 sahneyi geçip sabahı getirmeye çalışıyorsun. Burada hesap parayla değil, anılarla ödenir.']],
    ['Bir hamle nasıl yapılır?', [
      'Anlatılanı oku, hamleyi kimin yapacağını seç ve bir seçeneğe bas.',
      'Yanındaki sayı zara eklenir. Yoldaşlar art arda iki hamle yapamaz.',
      'Bazı sahnelerde eşya bulursun. Son sahnede işine yararlar.']],
    ['Zar (2d6)', ['**10 ve üstü:** Oldu.', '**7 ile 9 arası:** Oldu ama bir bedeli var.', '**6 ve altı:** Olmadı, can gider.', '**Çift altı ya da çift bir:** Efsane ya da rezalet.']],
    ['Neyi kollamalısın?', [
      '**Can:** 5 ile başlarsın. Biterse yere serilirsin; kalkarsan hesabına 3 çizgi yazılır.',
      '**Hesap:** 6 çizgi olunca bir anını bırakırsın. Bütün anıların giderse pavyonda kalırsın.',
      '**Şafak:** 8 noktanın hepsi yanarsa gece başa sarar.']],
    ['İpucu', ['"Hesaba yaz" üç zar attırır, en düşüğü sayılmaz. Bedeli hesabında bir çizgi.']]]],
  gm: ['GM masası', [
    ['Masayı kur', [
      'Üstteki kod rozetine bas, bağlantı kopyalanır. Arkadaşlarına yolla.',
      'Konuşarak oynamak için haritanın altından "Sese katıl"a basın.',
      'Kişi eksikse GM defterinde "Oyuncular" altından yoldaş ekle.']],
    ['Sahneyi yönet', [
      '"Sahneyi anlat" altındaki metni günlüğe yaz, sonra "Ne yapıyorsunuz?" diye sor.',
      'Kesik çizgili karakterler gizlidir, oyuncular göremez. "Sahnedekiler" altından göster.',
      'Karakterleri haritada sürükle. Mesaj kutusunun üstünden onların ağzından konuş.',
      'Tıkandıysanız "Rastgele olay çek" ya da bir ipucu ver.']],
    ['Zar iste', [
      'Sonuç belirsizse zar iste: Bilek, Racon, Kafa ya da Yürek. Oyuncu kendi kartından atar.',
      '**10 ve üstü** oldu, **7 ile 9 arası** bedelli oldu, **6 ve altı** olmadı.',
      'Bedeli sen yazarsın: "Oyuncular" altından Can ve Hesap, "Sahneyi anlat" altından Şafak.']]]],
  oyuncu: ['Nasıl oynanır?', [
    ['Bir tur nasıl geçer?', [
      'GM anlatır, sen ne yaptığını mesaj kutusuna yazarsın.',
      'GM zar isterse kartından o özelliğe bas: Bilek, Racon, Kafa ya da Yürek.',
      'Haritada kendi karakterini sürükleyebilirsin. Konuşmak için altındaki "Sese katıl"a bas.']],
    ['Zar (2d6)', ['**10 ve üstü:** Oldu.', '**7 ile 9 arası:** Oldu ama bir bedeli var.', '**6 ve altı:** Olmadı.', '**Çift altı ya da çift bir:** Efsane ya da rezalet.']],
    ['Neyi kollamalısın?', [
      '**Can:** 5 ile başlarsın. Biterse yere serilirsin.',
      '**Hesap:** 6 çizgi olunca bir anını bırakırsın.',
      '**Şafak:** 8 noktanın hepsi yanarsa gece başa sarar.']],
    ['İpucu', ['Zarı "hesaba yazarsan" üç zar atılır, en düşüğü sayılmaz. Bedeli bir çizgi.']]]],
};

// O anki duruma bakıp sıradaki adımı söyler.
export function nextStep(state) {
  const me = state.players.find((p) => p.id === state.you.id), a = state.auto, T = a?.table;
  if (state.you.gm) return state.players.length ? 'GM defterinden "Sahneyi anlat"ı aç, metni günlüğe yaz ve oyunculara ne yaptıklarını sor.' : 'Masa boş. Üstteki kod rozetine basıp bağlantıyı arkadaşlarına yolla ya da GM defterinden yoldaş ekle.';
  if (a?.phase === 'lobby') return 'Bir hikâye seç, istersen yanına yoldaş al ve "Geceyi başlat"a bas. İlk oyunun için Adisyon daha kısa.';
  if (a?.phase === 'end') return 'Gece bitti. "Yeni gece, yeni GM" ile baştan oynayabilirsin.';
  if (a?.result) return 'Sonucu oku ve düğmeye basıp devam et.';
  if (!T && me?.owed > 0) return 'Hesabın doldu. Devam etmek için bırakacağın anıyı seç.';
  if (!T && me?.can === 0) return 'Yere serildin. "Kalk" düğmesine bas; hesabına 3 çizgi yazılır.';
  if (!a) return state.gmOnline ? 'Günlükten GM\'in son anlattığını oku, sonra ne yaptığını mesaj kutusuna yaz.' : 'GM şu an bağlı değil. Dönmesini bekle.';
  if (T && a.beat?.forced) return 'Bu andan kaçış yok. Seçeneklerden sayısı en yüksek olanı denemek iyi fikir.';
  if (T && !a.beat?.own) return 'Hesap geldi. Paran yetiyorsa öde. Yetmiyorsa önce itiraz ya da pazarlıkla hesabı düşürmeyi dene.';
  if (T?.it <= 30) return 'İtibarın düşük, sıfırlanırsa kovulursun. Sayısı yüksek, güvenli seçeneklere yönel.';
  if (T?.ef >= 70) return 'Efkarın yüksek. 100 olmadan içini hafifletecek bir seçenek ara.';
  if (T?.ay <= 30) return 'Epey sarhoşsun. Kafa isteyen işlerden ve dubleden uzak dur, Yürek ve Bilek daha iyi çalışır.';
  if (a.beat?.check) return 'Bir seçeneğe bas. Şüphelendiysen önce "Adisyonu kontrol et"; tur harcamaz.';
  return 'Hamleyi kimin yapacağını seç, sonra yanındaki sayısı yüksek bir seçeneğe bas.';
}
