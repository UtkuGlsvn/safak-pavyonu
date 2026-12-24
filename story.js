// GM'e özel macera. Tarayıcıya yalnızca GM oturumunda gönderilir.
export const INTRO = 'Ulus\'ta, Çankırı Caddesi\'nin haritalarda görünmeyen bir girintisinde Şafak Pavyonu var. Adı Şafak, ama içeride sabahı gören olmamış. Girmesi bedava. Duvardaki saat 03:33\'ü gösteriyor ve sizden önce gelenler de aynı saati görmüş.';

export const SECRET = [
  'Patron Nazmiye Hanım, efsanedeki Midas\'ın ta kendisi. Tarihçiler onu hep "kral" diye yazdı, o da düzeltmeye üşendi. Gordion\'dan Ulus\'a 2.700 yılda ancak taşınabildi. Fötrünü asla çıkarmaz, çünkü altında eşek kulakları var.',
  'Assolist Zerrin onun kızı. Midas ona sarıldı ve onu altına çevirdi. Yalnızca 03:33\'te, sahnede canlanabiliyor. Midas bu yüzden geceyi durdurdu.',
  'Durmuş gecenin yakıtı müşterilerin anıları. Hesap denen şey bu. Midas kötü olduğu için değil, vedalaşamadığı için canavar.',
  'Midas\'ı çözen üç şey var: sırrını söyleyen SAZ, altını yıkayan SU ve defterin İLK SATIRI. Bir tanesi yeter, üçü birden en iyi sonu açar.',
];

export const SCENES = [
  {
    id: 'salon', title: 'On Üç Numara', place: 'Pavyonun salonu', tone: 'Komik başla, bir şey yanlış olsun',
    read: 'Aynı anda uyanıyorsunuz. On üç numaralı masadasınız, önünüzde kimsenin söylemediği bir meyve tabağı var. Karpuz dilimleri pavyonun ışığında nabız gibi atıyor. Yan masada bir adam alkışlıyor, ama elleri birbirine değmiyor. Garson eğilip katlanmış bir kâğıt bırakıyor. Hesapta para birimi yok. Sadece şu yazıyor: "Üç güzel gün, bir çocukluk, servis dahil."',
    secrets: [
      'Garson Şükrü 1987\'den beri burada. Adını yaka kartından okuyor.',
      'Ön kapı bir kravatla bağlı: Gordion düğümü. Çözülmez. Kesilirse kapı açılır ama yine salona çıkar.',
      'Meyve tabağını yiyen 1 Can kazanır, Hesabına 1 yazılır. Kimse uyarmasın, garson sonra söylesin.',
    ],
    tests: [
      ['Racon', 'Hesaba itiraz et', 'Şükrü fısıldar: "Defterin aslı aşağıda." Bedelli olursa Patron itirazı duyar.'],
      ['Kafa', 'Müşterileri incele', 'Hiçbirinin gölgesi yok ve hepsi aynı şarkıya ağlıyor.'],
      ['Bilek', 'Fedaileri geç', 'Perde arkasındaki kulise ulaşırlar. Bedelli olursa bir ceket yırtılır ve ceket bağırır.'],
    ],
    clues: [
      { id: 'saat', title: 'Duran saat', text: 'Saatin camı içeriden çizilmiş: "BIRAK SABAH OLSUN. Z."' },
      { id: 'hesap', title: 'Hesabın arkası', text: 'Kâğıdın arkasında eski bir yazı: "Asıl borçlu ilk satırdadır."' },
    ],
    cast: [
      { name: 'Şef Garson Şükrü', x: 610, y: 340, can: 3, voice: 'Aşırı kibar. Her cümlesini "efendim" ile bitirir, neden olduğunu bilmez.' },
      { name: 'Fedai Tuncay', x: 850, y: 300, can: 4, foe: true, voice: 'İki kelimelik cümleler. Gizlice şiir yazıyor.' },
      { name: 'Fedai Haydar', x: 850, y: 420, can: 4, foe: true, voice: 'Tuncay\'ın söylediğini bir saniye geç tekrarlar.' },
      { name: 'Zümrüt', type: 'zumrut', x: 400, y: 200, can: 4, voice: 'Alçak sesle, "canım" diyerek konuşur. Herkesin sırrını bilir, kendi adını kimse sormaz.' },
      { name: 'Gülseren Abla', type: 'gulseren', x: 190, y: 330, can: 4, voice: 'Her şeyi kâr zarar diliyle anlatır. Patron\'dan korkmayan tek kişi.' },
      { name: 'Sibel', type: 'sibel', x: 620, y: 95, can: 4, voice: 'Kahkahayla başlar, kaçış planıyla bitirir.' },
    ],
  },
  {
    id: 'kulis', title: 'Zerrin\'in Aynası', place: 'Kulis', tone: 'Hüzün, altında ürperti',
    read: 'Kuliste pudra, sigara ve çok eski toprak kokuyor. Aynanın çevresinde otuz üç ampul var, biri yanmıyor. Zerrin sırtı size dönük oturuyor ve ruj sürüyor. Aynadaki yansıması ise kıpırdamıyor; altından yapılmış, gözleri açık. "Sahneye dört dakika var," diyor. "Hep dört dakika var. Siz bu gece mi geldiniz, yoksa ben sizi unuttum mu?"',
    secrets: [
      'Zerrin her şeyi biliyor. Annesini seviyor, ama artık sabahı görmek istiyor.',
      'Ona şefkat gösterene kendi adını soruyor. Asıl adını unutmuş. Bu ad defterin ilk satırında yazıyor.',
      'Ona dokunan eldivensiz biri Yürek atar. Eyvah olursa bir parmağı altın olur: güzel, değerli ve hissiz.',
    ],
    tests: [
      ['Yürek', 'Zerrin\'in şarkısını sonuna kadar dinle', 'Midas\'ın ona sarıldığı anı görürler. Bedelli olursa Hesap 1 artar.'],
      ['Racon', 'Ona gerçeği sor', '"Annem şapkasını hiç çıkarmaz. Berbere sorun." der.'],
      ['Kafa', 'Aynayı kurcala', 'Yanmayan ampulün arkasında vestiyer anahtarı vardır.'],
    ],
    clues: [
      { id: 'zerrin', title: 'Altın yansıma', text: 'Zerrin yalnızca 03:33\'te insan. Saat ilerlerse şarkısı biter.' },
      { id: 'saz', title: 'Kendi çalan saz', text: 'Kulisteki sazın gövdesi Gordion kamışından yapılmış. Tele dokununca biri fısıldıyor: "...kulakları..."' },
    ],
    cast: [
      { name: 'Zerrin', x: 500, y: 250, can: 6, voice: 'Yavaş, şakacı, yorgun. Komik bir şey söyler, sonra gülmediğini fark edersiniz.' },
      { name: 'Makyöz Perihan', x: 290, y: 390, can: 2, voice: 'Herkese "gız" der. Yüzü yok, kendininkini her gece çiziyor.' },
    ],
  },
  {
    id: 'vestiyer', title: 'Askıdaki Hayatlar', place: 'Vestiyer', tone: 'Absürt, sonra yürek burkan',
    read: 'Vestiyer dışarıdan bir dolap kadar, içeriden ise Kızılay kadar geniş. Paltolar uçsuz bucaksız sıralarla asılı ve hepsi nefes alıyor. Birinin cebinden çocuk kahkahası geliyor, ötekinin yakasında deniz kokusu var. Tezgâhın arkasında iki büklüm bir berber oturuyor, dudakları dikiş ipliğiyle kapalı. Önündeki tabelada şunlar yazıyor: "Kaybolan anılardan müessesemiz sorumludur. Bilerek yaptık."',
    secrets: [
      'Her palto bir anı. Oyuncular kaybettikleri anıyı burada bulabilir, ama karşılığında yerine bir şey asmaları gerekir.',
      'Berber İhsan, Midas\'ın sırrını kuyuya fısıldayan berber. İpliği çözülürse sırrı bağırmadan duramaz.',
      'Yanlış palto giyen, sahne sonuna kadar başka birinin en utanç verici anısıyla yaşar. Oyuncu bunu kendisi uydursun.',
    ],
    tests: [
      ['Kafa', 'Doğru paltoyu bul', 'Bir kayıp anı geri gelir. Bedelli olursa cebinde başkasının anısı da vardır.'],
      ['Yürek', 'Berberin dudaklarını çöz', 'Sırrı fısıldar. Bedelli olursa fısıltıyı bütün paltolar tekrarlar.'],
      ['Bilek', 'Aç Palto\'dan kurtul', 'Kollarını iliklerler. Eyvah olursa palto birini giyer.'],
    ],
    clues: [
      { id: 'kulak', title: 'Berberin sırrı', text: 'Nazmiye Hanım\'ın şapkasının altında eşek kulakları var. Saz bunu bütün salona söylerse büyüsü çatlar.' },
      { id: 'palto', title: 'Çok küçük bir palto', text: 'En dipte, altın düğmeli bir çocuk paltosu asılı. Etiketi: "Kızım. Satılık değil."' },
    ],
    cast: [
      { name: 'Berber İhsan', x: 500, y: 520, can: 2, voice: 'Dudakları kapalı, mırıltı ve el hareketi. Çözülünce hiç susmaz.' },
      { name: 'Nergis', type: 'nergis', x: 330, y: 445, can: 3, voice: 'Heyecanlı ve şefkatli. Paltolara isim takmış, onlarla konuşur.' },
      { name: 'Aç Palto', x: 720, y: 240, can: 5, foe: true, voice: 'Fermuar sesiyle konuşur. Yalnızca "Üşümüşsün" der.' },
    ],
  },
  {
    id: 'hamam', title: 'Unutulanlar Hamamı', place: 'Bodrum, Roma hamamının altı', tone: 'Düpedüz korku',
    read: 'Merdiven bitmiyor. Önce fayans betona dönüyor, sonra beton Roma taşına. Aşağıda buhar var ama sıcak yok. Göbek taşının çevresinde onlarca insan oturuyor, yüzleri kullanılmış sabun gibi silinmiş. Hepsi aynı anda başını çeviriyor. En öndeki, çok nazik bir sesle soruyor: "Affedersiniz... ben kimdim, siz biliyor musunuz?"',
    secrets: [
      'Unutulanlar üç anısını da kaybetmiş müşteriler. Saldırmıyorlar, yalvarıyorlar. Korkunç olan bu.',
      'Onlara bir isim veren, uydurma bile olsa, dostluklarını kazanır.',
      'Kurnadaki su Paktolos\'un suyu. Altını çözer. Dolduracak kap yok, oyuncular yaratıcı olsun. Rakı kadehi olur.',
    ],
    tests: [
      ['Yürek', 'Unutulanların arasından geç', 'Dokunmadan geçerler. Bedelli olursa biri senin adını alır ve gün boyu o ad onda kalır.'],
      ['Racon', 'Onlara isim ver', 'Finalde yardıma gelirler. Verilen isimleri mutlaka not et.'],
      ['Bilek', 'Tellak\'ı durdur', 'Kese düşer. Eyvah olursa 2 Can gider ama cilt pürüzsüz olur.'],
    ],
    clues: [
      { id: 'su', title: 'Paktolos suyu', text: 'Suya düşen altın yüzük, elinizde sıradan bir ot halkasına dönüşüyor. Bu su altını geri çeviriyor.' },
      { id: 'liste', title: 'Duvardaki isimler', text: 'Yüzlerce isim kazınmış. Son sırada sizinkiler var, henüz yarım.' },
    ],
    cast: [
      { name: 'Yüzsüz Tellak', x: 500, y: 180, can: 7, foe: true, voice: 'Şefkatli bir fısıltı: "Kir değil bu evladım, geçmiş."' },
      { name: 'Unutulanlar', x: 300, y: 390, can: 6, voice: 'Koro hâlinde, çok kibar. Sıra beklerler.' },
    ],
  },
  {
    id: 'dolmus', title: 'Son Dolmuş', place: 'Ulus ile hiçbir yer arası', tone: 'Çılgın kovalamaca',
    read: 'Arka kapı sokağa açılıyor. Kar yağıyor, ama yukarı doğru. Köşede motoru çalışan bir dolmuş bekliyor, tabelasında "ULUS – GORDİON – ÇOCUKLUĞUN" yazıyor. Şoför koltuğu boş, yine de bir ses hırlıyor: "Bir kişi daha alırsak kalkıyoruz." Arkanızda pavyonun neonu direğinden sökülüyor, iki uzun kulağını dikiyor ve asfaltta dörtnala koşmaya başlıyor.',
    secrets: [
      'Dolmuş yalnızca herkes ücret olarak bir pişmanlığını söylerse kalkar. Oyuncular rol yapsın, kısa ve gerçek olsun.',
      'Her kırmızı ışıkta oyunculardan birinin geçmişinden bir yolcu biner.',
      '"Müsait bir yerde" diyen iner ve kendini salonda, on üç numarada bulur.',
    ],
    tests: [
      ['Yürek', 'Dolmuşu sür', 'Kuğulu\'nun taş kuğuları yol verir. Bedelli olursa kuğulardan biri biner.'],
      ['Bilek', 'Neon Eşek\'i savuştur', 'Bir harfi düşer: artık ŞAFA PAVYONU. Üç harf düşerse söner.'],
      ['Racon', 'Hayalet yolcuyu ikna et', 'Kestirme yolu gösterir ve oyuncuya söyleyemediği bir şeyi söyler.'],
    ],
    clues: [
      { id: 'tabela', title: 'Güzergâh', text: 'Son durak, Gordion\'daki büyük tümülüsün içinde. Yanına kalemle yazılmış: "Muhasebe".' },
      { id: 'yolcu', title: 'Yolcunun fısıltısı', text: '"O da vedalaşamadı. Onu yenmeyin, sabaha ikna edin."' },
    ],
    cast: [
      { name: 'Neon Eşek', x: 170, y: 330, can: 8, foe: true, voice: 'Cızırtı, anırma ve ara sıra "Buyrun abi, aile yerimiz var."' },
      { name: 'Şoförsüz Ses', x: 690, y: 290, can: 3, voice: 'Her şeye söylenir. En çok da Eskişehir yoluna.' },
    ],
  },
  {
    id: 'tumulus', title: 'Son Hesap', place: 'Muhasebe, tümülüsün kalbi', tone: 'Trajedi. Şakayı yavaşça bırak',
    read: 'Mezar odası bir muhasebe bürosu. Ahşap kütüklerin arasında çelik dolaplar, floresan bir lamba ve 2.700 yıllık bir çay lekesi var. Nazmiye Hanım masanın arkasında oturuyor. Eldivenli elleri kocaman bir defterin üstünde. Arkasında sahne perdesi, perdenin önünde yarısı altın olmuş Zerrin duruyor. Duvardaki pirinç levhada "Kral Midas" yazıyor, ama "Kral" kelimesinin üstü çizilip yanına "Hanım" eklenmiş. "Hesabı kapatmaya geldiniz," diyor. "Kapatırsanız sabah olur. Sabah olursa kızım susar. Şimdi söyleyin bakalım... hangi anne bunu imzalar?"',
    secrets: [
      'Defterin ilk satırı: "Borçlu: Midas. Borç: bir veda." Kızının asıl adı da orada. Adı oyuncular koysun.',
      'SON 1, SABAH: Su, saz ve ilk satır bir arada. Zerrin çözülür, son türküsünü insan olarak söyler ve gün ışığında gider. Bütün anılar sahiplerine döner.',
      'SON 2, İFŞA: Saz sırrı haykırır. Herkes güler, Midas da ilk kez güler. Pavyon çöker, Zerrin altın kalır.',
      'SON 3, YENİ PATRON: Bir oyuncu borcu devralır. Fötr başına tam oturur. Kulakları kaşınmaya başlar.',
      'SON 4, 03:33: Şafak Sayacı dolar. On üç numaralı masada uyanırsınız. Garson: "Tekrar hoş geldiniz efendim."',
    ],
    tests: [
      ['Racon', 'Midas\'ı vedaya ikna et', 'Bir oyuncu kendi kaybından söz ederse zarı bir kademe iyi say.'],
      ['Bilek', 'Defteri kap', 'İlk satırı okurlar. Eyvah olursa Midas eldivenini çıkarır.'],
      ['Yürek', 'Altın dokunuşa dayan', '2 Can gider ama yürek atmaya devam eder. Eyvah olursa bir kol altındır.'],
    ],
    clues: [
      { id: 'ilk', title: 'Defterin ilk satırı', text: '"Borçlu: Midas. Borç: bir veda. Vade: sabah."' },
    ],
    cast: [
      { name: 'Nazmiye Hanım (Midas)', x: 500, y: 215, can: 12, foe: true, voice: 'Hiç bağırmaz. Çay ikram eder. "Kızım" derken sesi çatlar.' },
      { name: 'Zerrin', x: 640, y: 150, can: 6, voice: 'Yarım cümleler kurar, diğer yarısı metal sesi.' },
    ],
  },
];

export const EVENTS = [
  'Işıklar söner. Geri geldiğinde masada bir kişi fazla var ve herkes onu tanıdığını sanıyor.',
  'Garson, cenaze ciddiyetiyle anons yapar: "On üç numaranın arabası çekiliyor." Kimsenin arabası yok.',
  'Bir oyuncunun telefonu çalar. Arayan kendisidir ve sadece şunu der: "Meyve tabağını yeme." Geç kalmıştır.',
  'Orkestra Misket\'e girer. Ölüler çok iyi oynuyor.',
  'Tavandan altın tozu yağar. Değdiği yer bir an için hiçbir şey hissetmez.',
  'Yan masa size bir şişe gönderir. Notta "Geçen seferki için kusura bakmayın" yazar.',
  'Bir palto kapıdan içeri yürür, sahibini arar ve yanlış kişiye sarılır.',
  'Fedai Tuncay şiirini okumak ister. Şiir korkutucu derecede iyidir ve sizin ölümünüzü anlatır.',
  'Duvardaki Ankara fotoğrafında bir pencerenin ışığı yanar. İçerideki, el sallayan sizsiniz.',
  'Tuvaletten bir kedi çıkar. Van kedisi değil, Ankara kedisi olduğunu özellikle belirtir.',
  'Saat bir an için 03:34 olur. Pavyondaki herkes nefesini tutar. Sonra geri döner.',
  'Zerrin şarkının ortasında susar ve oyunculardan birine annesinin söylediği ninniyi mırıldanır.',
];

export const BAD_MOVES = ['Hesaba 1 yaz', '1 ya da 2 Can al', 'Bir eşyayı kaybettir', 'Grubu ayır', 'Şafak Sayacı\'nı ilerlet', 'İstediğini ver, ama yanlış kişiye'];
