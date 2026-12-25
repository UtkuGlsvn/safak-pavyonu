// Olayları birbirine bağlayan metinler ve hangi olayın hangisinin devamı olduğu.
// Çiftler [iyi, kötü] sırasındadır: önceki hamlenin sonucuna göre biri okunur.

/* ---------- Adisyon ---------- */
// Sayılar adisyon.js içindeki NIGHT.pool sırasıdır. Ana ip defterin kendisi, her gece iki de insan hikâyesi eklenir.
export const DEFTER = [[0, 2], [7, 11], [14]];
export const THREADS = [[1, 12], [3, 15], [4, 13], [5, 17], [6, 16], [8, 18], [9, 10]]; // [başı, sonu]

// Olay biter bitmez okunan geçiş.
export const AFTER = {
  perde: [
    "İyi bir masaya oturtuluyorsunuz. Kapıda söylenen laf salona sizden önce varmış, Şükrü çoktan yola çıkmış.",
    "Hoparlörün dibindeki masaya sıkışıyorsunuz. Şükrü sizi uzaktan tartıyor: Acemi, ama cüzdanlı.",
  ],
  0: [
    "Meyve tabağı meselesi salonda duyuluyor. Birkaç masa kendi ikramına şüpheyle bakmaya başlıyor.",
    "Tabak masada, bedeli defterde. Şükrü bir sonraki sayfayı şimdiden kıvırmış.",
  ],
  1: [
    "Zümrüt başka bir masaya geçiyor ama dönüp bir kez daha size bakıyor. İş icabı olmayan bir bakış.",
    "Zümrüt başka bir masaya geçiyor. Gülüşü aynı, omuzları biraz daha düşük.",
  ],
  2: [
    "Şişe meselesi kapandı. Şükrü bir süre size arkadan değil önden yaklaşıyor.",
    "Şişe gitti, tadı ve satırı kaldı. Şükrü mutfak kapısında birine parmaklarıyla rakam gösteriyor.",
  ],
  3: [
    "Nejat'ın sesi yan masadan gelmeye devam ediyor. Güldükçe saatine bakıyor, kaç olduğuna değil.",
    "Nejat'ın masasından kahkaha, sizinkinden boş tepsi yükseliyor. Onun gülüşünde de bir tuhaflık var.",
  ],
  4: [
    "Duran sahneye dönüyor. Bundan sonra çaldığı her parçada bir gözü sizin masada.",
    "Duran sahneye dönüyor ama şarkı masada kalıyor. Kimse birbirinin yüzüne bakmıyor.",
  ],
  5: [
    "Müzik ağırlaşıyor. Sibel pistten masanıza bir bakış atıp perdenin arkasına geçiyor, hafifçe topallayarak.",
    "Pist boşalıyor. Sibel perdenin arkasına geçerken topalladığını kimseye göstermemeye çalışıyor.",
  ],
  6: [
    "Damadın arkadaşları pistten dönüyor ve onu yerinde bulamayınca bir an ayılıyorlar.",
    "Damadın masasından bir \"Vazgeçti mi lan?\" sesi yükseliyor. Kimse cevap vermiyor.",
  ],
  7: [
    "Gülseren Abla kasaya dönüyor. Otuz yıl sonra ilk kez kalemini kulağının arkasına değil, masaya koymuş.",
    "Gülseren Abla kasaya dönüyor, yüzü kapalı bir defter gibi. Locanın perdesi hafifçe oynuyor.",
  ],
  8: [
    "Telefon susuyor. Masadakiler konuyu değiştirmek için fazla yüksek sesle başka şeylerden konuşuyor.",
    "Telefon susuyor, aklınız susmuyor. Kemanlar bunu fark edip bir perde yükseliyor.",
  ],
  9: [
    "Tuncay kapıdaki yerine dönüyor. Kâğıdı bu sefer iç cebine, kalbinin üstüne koyuyor.",
    "Tuncay kapıdaki yerine dönüyor, kâğıdı avucunda buruşmuş. Size bakmamaya özen gösteriyor.",
  ],
  10: [
    "Sandalyeler yerine oturuyor, müzik kaldığı yerden giriyor. Tuncay kapıya dönerken omzunuza hafifçe dokunuyor.",
    "Sandalyeler düzeltiliyor, bardaklar sayılıyor. Tuncay kapıya dönerken derin bir nefes alıyor.",
  ],
  11: [
    "Işıklar yeniden kısılıyor, herkes eski yaşına dönüyor. Ama defter bir kere ışık gördü.",
    "Işıklar yeniden kısılıyor. Amirler gidiyor, az önce gördükleriniz gitmiyor.",
  ],
  12: [
    "Zümrüt'ün topuk sesleri uzaklaşıyor. Masada bir süre kimse bardağına uzanmıyor.",
    "Zümrüt uzaklaşırken arkasına bakmıyor. Söylenmeyen laf masada kalıyor, tabakların arasında.",
  ],
  13: [
    "Salon eski gürültüsüne dönüyor ama biraz daha alçak sesle. Sanki herkesin evde bekleyen birisi aklına gelmiş.",
    "Duran gözünü silip sahneye dönüyor. İyi haber de bazen insanın elini ayağına dolaştırıyormuş.",
  ],
  14: [
    "Patron locasına çıkıyor. Salon nefesini bırakıyor ve şarkı kaldığı yerden devam ediyor.",
    "Patron locasına çıkıyor. Şükrü kalemini açıyor. Bu iyi bir ses değil.",
  ],
  15: [
    "Takım elbiseliler kalkıyor. Nejat'ın masasında ilk kez hiç kimse bağırmıyor ve bu daha iyi.",
    "Takım elbiseliler kalkıyor, saat onlarla gidiyor. Bilekteki yeşil iz kalıyor.",
  ],
  16: [
    "Derya kapıdan çıkarken tacı Emre'nin başına kendi takıyor. Salon ne olduğunu anlamadan alkışlıyor.",
    "Kapı çarpıyor. Plastik taç masanızın altına yuvarlanıyor ve orada kalıyor.",
  ],
  17: [
    "Sibel kalkarken masaya ağırlığını vermeden, sizin omzunuza dayanıyor. Hafifmiş.",
    "Sibel sahneye doğru yürüyor. Topalladığını artık bütün salon görüyor ve kimse ses çıkarmıyor.",
  ],
  18: [
    "Telefon cebe giriyor, ekranı kapalı. Kemanlar bile rahatlamış gibi.",
    "Telefon cebe giriyor ama hâlâ sıcak. Gece biraz daha uzuyor.",
  ],
  reis: [
    "Locadan dönüyorsunuz. Salon size yol veriyor, bunun ne kadar süreceğini kimse bilmiyor.",
    "Locadan dönüyorsunuz. Salon size yol veriyor, ama geçmiş olsun der gibi.",
  ],
  cokus: [
    "Yüzünüzü yıkayıp masaya dönüyorsunuz. İçinizde bir yer boşalmış, serin serin esiyor.",
    "Yüzünüzü yıkayıp masaya dönüyorsunuz. Herkes hiçbir şey görmemiş gibi yapıyor ve bunu kötü yapıyor.",
  ],
  sizma: [
    "Dünya yavaşça yerine oturuyor. Gece siz yokken de sürmüş, kaldığı yerden değil ama yakınından devam ediyorsunuz.",
    "Dünya yerine oturuyor, biraz yamuk. Siz uyurken olanları kimse tam anlatmıyor.",
  ],
};

// Hikâyenin devamı geldiğinde hatırlanan şey: her seçenek için [iyi, kötü].
export const RECALL = {
  0: [
    ["Şükrü \"ikram\" kelimesini yazmaya yanaşmadığından beri defteri sizden uzak tutuyor. Demek içinde görülecek bir şey var.",
      "Defterdeki \"ikram (ücretli)\" satırı hâlâ duruyor ve üstüne arkadaş edinmiş."],
    ["Meyveyi geri yolladığınızdan beri Şükrü size yazacak yeni bir şey arıyor. Belli ki başka satırlara sıkıştırmış.",
      "Geri yolladığınız meyve defterden geri gitmemiş. Kuğu hâlâ orada, rakam olarak."],
    ["Karpuzu afiyetle yediğinizden beri Şükrü size \"bizim masa\" diyor. Bizim masanın satırları epey uzamış.",
      "Plastik kuğunun kürdanı bile ayrı yazılmıştı. O günden, yani iki saat önceden beri deftere güveniniz yok."],
  ],
  1: [
    ["Bardağın iki bin, ona kalanın yüz elli olduğunu biliyorsunuz. O da bildiğinizi biliyor.",
      "Ona fiyat sorduğunuzda sizi memur sanmıştı. Bütün gece size mesafeli durdu, ta ki şimdiye kadar."],
    ["Kardeşinin mezuniyet fotoğrafını size göstermişti. Bu gece o telefona sizden başka kimse bakmadı.",
      "Sizin masada dört bardak boyunca dinlenmişti. Pahalıya gelmişti ama ayakları hâlâ size dua ediyor."],
    ["\"Herkes kendi derdini öder\" lafınız kulis duvarına rujla yazılmış bile.",
      "O sert lafınız ikinizin de aklında. Gelip gelmemek arasında epey durmuş, belli."],
  ],
  2: [
    ["Çay şişesini yakaladığınız duyulmuş. Pavyonun içinden biri artık sizin tarafınızı tutuyor.",
      "Kokladığınız şişe hesaba tam fiyat yazılmıştı. Üstünde iki etiket vardı, defterde de iki satırı var."],
    ["Mutfakta omlet yediğinizden beri personel size biraz kendinden biri gibi davranıyor.",
      "Kırılan şişenin parasını hâlâ kimse doğru düzgün söylemedi. Söylememeleri iyiye işaret değil."],
    ["\"Doldur bakalım\" dediğiniz şişe masanın adını büyüttü. Adisyonu da.",
      "O ilk kadehteki öksürük hâlâ taklit ediliyor. Şükrü de sizi acemi sanıp rahat rahat yazıyor."],
  ],
  3: [
    ["Nejat, iki katını yolladığınız tepsiden beri sizi bütün salona \"kardeşlerim\" diye tanıtıyor.",
      "Nejat'la tepsi yarışı ikinizi de bitirdi. Farkı şu: Siz bunu biliyorsunuz."],
    ["Size \"Yarın icra geliyor\" demişti. Yarını beklememişler.",
      "Saatine fazla baktığınızda gerilmişti. Şimdi o saate bakan başkaları var."],
    ["Masanızda size kızını anlatmıştı. Kadehini hâlâ sizin masada bırakmış.",
      "Bir ara masanızdan hiç kalkmamış, siparişlerini size yazdırmıştı. Şimdi sebebi anlaşılıyor."],
  ],
  4: [
    ["Duran, \"o\" şarkıyı adını söylemeden anlayan adam. Bu sefer dinleme sırası sizde.",
      "Yanlış şarkıyı çaldığı için bütün gece size mahcup mahcup bakmıştı. Şimdi bambaşka bir sebepten bakıyor."],
    ["Sazın sapına dizdiğiniz paralar hâlâ tellerin arasında. Onları nereye sakladığı şimdi belli oluyor.",
      "Beş liralık bahşişinizin üstüne bütün gece şarkı söylendi. Duran o beşliği yine de ayrı bir cebe koymuştu."],
    ["Size kızının dershanesini anlatmıştı. Ayda iki yüz masa. Bu gece de o iki yüzden biriydi.",
      "Hikâyesinin on bir kıtasını da dinlemiştiniz. On ikincisi şimdi yazılıyor."],
  ],
  5: [
    ["Pistte size \"Dizini koru,\" demişti. Kendi dizini korumadığı şimdi anlaşılıyor.",
      "Pistte beliniz çıtlayınca en çok o gülmüştü. Şimdi çıtlayan onun bileği ve gülmüyor."],
    ["Ağır alkışınıza verdiği selam bütün gece konuşuldu. Şimdi selam vermeden, doğrudan oturuyor.",
      "Tempoyu kaçıran alkışınızı unutmamış. \"Siz alkışlamayın da ne yaparsanız yapın,\" diye başlıyor söze."],
    ["Halayda elini tutan sizdiniz. O on dakikada ayağının ağrımadığını söylüyor.",
      "Halay kapıdan çıkıp gidince pisti tek başına toplamak ona kalmıştı. Bilek o ara dönmüş."],
  ],
  6: [
    ["Emre'ye \"Birlikte korkulur,\" demiştiniz. Eve gidip bunu aynen söylemiş.",
      "Emre'ye cevap verirken sesiniz çatlamıştı. O da eve gidip sizi anlatmış, ağlayarak."],
    ["Emre'yi omuzlarda taşıtan uzun hava, birinin telefonundan canlı yayına çıkmış. Evden de izlenmiş.",
      "Kayınpeder adayının alkışlamadığı o uzun hava eve kendisinden önce varmış."],
    ["Hesabını yarıya indirdiğiniz için Emre nişanlısına taksiyle, çiçekle gidebilmiş.",
      "Emre'nin çerezi hâlâ sizin adisyonda. Karşılığında o da sizin adınızı evde anmış."],
  ],
  7: [
    ["Avize satırını sildirdiğiniz locaya kadar gitmiş. Birisi yıllar sonra ilk kez satırları gerçekten okumuş.",
      "Okuduğunuz için para yazılan satır hâlâ duruyor. Yukarıdan biri bunu komik bulmuş."],
    ["Kasada bir fiş eksik çıkmış. Gülseren Abla susuyor, siz de susuyorsunuz, ama eksiği fark eden biri var.",
      "Gülseren Abla'nın masanızda oturduğu iki dakika locadan görülmüş."],
    ["\"Bu ne biçim hesap!\" diye bağırdığınızdan beri salon sizi izliyor. Artık yukarısı da izliyor.",
      "Ablayı ele verdiğiniz o an unutulmadı. Kasadan size bakmıyor. Başka biri bakıyor."],
  ],
  8: [
    ["Şükrü telefonu çekmeceden kendi getiriyor, iki eliyle. \"Bu sefer açmadım abi,\" diyor. \"Büyüdüm.\"",
      "Şükrü'nün açıp beklettiği o arama, saatlerdir hattaymış. Kemanları da dinlemiş."],
    ["Kapattığınız hikâyenin altında \"görüldü\" yazıyormuş. Karşı taraf bunu fark etmiş.",
      "Gece ikide bıraktığınız o kalp, yerine ulaşmış."],
    ["Yan masa ters çevrili telefonunuzu bütün gece kolladı. Şimdi onu size nöbet teslim eder gibi uzatıyorlar.",
      "Tuncay telefonda \"ağlıyor\" demişti. Bu bilgi karşı tarafta bir şeyleri değiştirmiş."],
  ],
  9: [
    ["Şiirini dinlediğiniz Tuncay yavaşça arkanıza geçiyor. Bu gece kapıda değil, sizin tarafınızda duruyor.",
      "Tuncay'ın gözleri altı sayfalık şiirden beri kırmızı. Şimdi bakan herkes bunu öfke sanıyor."],
    ["Dizesini düzelttiğiniz Tuncay size başıyla bir işaret veriyor: Sen konuş, ben tamamlarım.",
      "Tuncay imlasını düzelttiğinizi unutmamış. Bu sefer araya girmekte hiç acele etmiyor."],
    ["Tuncay'ın şiirini görmemiştiniz. O da şimdi bir şey görmüyor, ama doğru tarafta durarak.",
      "\"Görmeye değmez yani\" diye alınan Tuncay, bu kavgayı görmeye değer bulmuyor."],
  ],
  11: [
    ["Denetimin ışığında üç satır silinmişti. O satırları yazdıran kişi, kimin okuduğunu merak etmiş.",
      "Denetim ışığında adisyonu değil kendinizi görmüştünüz. Locadan bakan biri de o yüz ifadesini tanımış."],
    ["Amirle samimi konuştuğunuz görülmüş. Yukarıda kim olduğunuzu soruyorlar.",
      "Kimliğiniz iki kez kontrol edilince adınız locada da okunmuş."],
    ["Işıkta birine ceketinizi verdiğiniz görülmüş. Bu salonda pek görülen bir şey değil.",
      "Giden ceketinizi bütün salon gördü. Ceketi bulan yok, ama sizi merak eden biri var."],
  ],
};
export const RECALL_IDEA = [
  "O beklenmedik hamleniz hâlâ konuşuluyor. Bu sefer herkes size iyi gözle bakıyor.",
  "O beklenmedik hamleniz hâlâ konuşuluyor. Keşke konuşulmasa.",
];

// Gece bitince: o insanlara sonra ne oldu.
export const LATER = {
  10: [
    "Tuncay'ın şiiri bir dergide çıkıyor. Yazar adı yerine \"Kapıdaki\" yazmış.",
    "Tuncay şiiri yırtıyor. Ertesi gece aynı şiiri baştan, daha iyi yazıyor.",
  ],
  12: [
    "Zümrüt ertesi hafta kardeşine bir mektup yazıyor, imza yerine asıl adını atıyor.",
    "Zümrüt ertesi gece yine o masada, yine aynı soruyu soruyor: \"Bir şey ısmarlar mısın canım?\"",
  ],
  13: [
    "Altı yıl sonra bir acil serviste genç bir doktor, hastasına türkü mırıldanıyor. Soyadı Duran'ınki.",
    "Duran kızının ilk dersine yetişemiyor, çünkü o gece de çalıyor. Ama kız sazın sesini telefondan dinliyor.",
  ],
  14: [
    "O geceden sonra defterde \"avize altı\" diye bir satır bir daha görülmüyor. Şükrü yerine yenisini arıyor.",
    "Ertesi sabah defterde yeni bir kalem var: \"Patronla göz göze gelme.\"",
  ],
  15: [
    "Nejat saatini satmıyor, kızına veriyor. Kız ne işe yarar diye sormuyor, takıyor.",
    "Nejat'ın masası ertesi gece başka bir müteahhide veriliyor. Saatinin yeşil izi örtüde kalmış.",
  ],
  16: [
    "Üç ay sonra bir düğün davetiyesi geliyor. Zarfın üstünde yalnızca \"13 numaralı masaya\" yazıyor.",
    "Düğün olmuş. Fotoğraflarda herkes gülüyor, damat biraz uzağa bakıyor.",
  ],
  17: [
    "Sibel ertesi ay kursunu açıyor. Kapısında bir not: \"Dizini koruyan öğrenir.\"",
    "Sibel ertesi gece yine pistte. Bileğinde sim renginde bir sargı var, kimse fark etmiyor.",
  ],
  18: [
    "Ertesi sabah o numarayı silmiyorsunuz, yalnızca adını düzeltiyorsunuz: Soyadıyla.",
    "Ertesi sabah telefonda dört yeni mesaj var. Hepsini siz atmışsınız.",
  ],
};

/* ---------- 03:33 ---------- */
// Sıra sabittir: her sahne bir sonrakinin sebebini verir.
export const ROUTE = ['salon', 'kulis', 'vestiyer', 'hamam', 'dolmus', 'tumulus'];
export const GOALS = {
  salon: "Saatin neden durduğunu öğren, salondan çık",
  kulis: "Şarkıyı söyleyeni bul, fısıldayan sazı al",
  vestiyer: "Berberden Patron'un sırrını öğren",
  hamam: "Altını geri çeviren suyu bul",
  dolmus: "Zerrin'in ardından Gordion'a var",
  tumulus: "Midas'ı kızına veda etmeye razı et",
};
// Gecenin girişi: [baştan, Adisyon'da hesabı ödeyemeyip gelenler]
export const OPENING = [
  "Bu gece sabah olmuyor, çünkü biri onu durdurmuş. Çıkmak istiyorsanız bunu kimin, neden yaptığını bulmanız lazım.",
  "Hesabı ödeyemediniz ve Şükrü sizi arka masaya aldı. Salon aynı salon, ama müzik tersten çalıyor ve kimse saate bakmıyor. Çıkmak için geceyi kimin, neden durdurduğunu bulmanız lazım.",
];
// Sahneye girerken: [önceki sahnenin kilit anı başarıldı, başarılamadı]
export const CROSSING = {
  kulis: [
    "Kapı sokağa değil kulise açıldı. Deminden beri duyduğunuz şarkı artık çok yakından geliyor. Geceyi durduran her neyse, bu sesle bir ilgisi var.",
    "Düğüm sizi bırakmadı, siz de kapının altından sürünerek geçtiniz. Sokak yok, kulis var. O şarkı da burada, bir aynanın karşısından geliyor.",
  ],
  vestiyer: [
    "Saz artık sizinle ve her adımda aynı yarım cümleyi fısıldıyor: \"...kulakları...\" Zerrin arkanızdan sesleniyor: \"Gerisini berber bilir. Vestiyerde. Annem şapkasını bir tek onun yanında çıkardı.\"",
    "Saz sizinle gelmedi ama fısıltısı kulağınızda kaldı: \"...kulakları...\" Zerrin aynadan sesleniyor: \"Gerisini berber bilir. Vestiyerde. Annem şapkasını bir tek onun yanında çıkardı.\"",
  ],
  hamam: [
    "Sır döküldükçe gerisi de geldi: Nazmiye Hanım aslında Midas. Kızı Zerrin'e bir kez sarılmış, kız altına dönmüş. Geceyi de onu kaybetmemek için durdurmuş. Berber tezgâhın altındaki kapağı açıyor: Altını çözen su aşağıda.",
    "Berber sırrı söyleyemedi ama bir resim çizdi: fötrlü bir kadın, altın bir kız, durmuş bir saat. Demek geceyi Patron, kızı Zerrin için durdurmuş. Sonra tezgâhın altındaki kapağı gösterdi: Altını çözen su aşağıda.",
  ],
  dolmus: [
    "Su artık sizde. Zerrin'e koşacakken yukarıdaki şarkı kesiliyor. Unutulanlar aynı anda konuşuyor: \"Onu Gordion'a götürdü. Hesap odasına. Defteri orada kapatır.\" Bir merdiven sizi arka sokağa çıkarıyor.",
    "Suyu taşıyamadınız, elleriniz boş ve ıslak. O sırada yukarıdaki şarkı kesiliyor. Unutulanlar aynı anda konuşuyor: \"Onu Gordion'a götürdü. Hesap odasına.\" Bir merdiven sizi arka sokağa çıkarıyor.",
  ],
  tumulus: [
    "Dolmuş son durakta duruyor. Gordios'un sözü aklınızda, bir baba kızına ne diyecekse o. Önünüzde bir tepe, tepenin içinde ışığı yanan bir oda var. Zerrin orada.",
    "Dolmuş son durakta duruyor. Yaşlı yolcu gitmiş, ama bir şey açık: Bu ailede kimse veda etmeyi bilmiyor. Önünüzde bir tepe, içinde ışığı yanan bir oda var. Zerrin orada.",
  ],
};
// Son karar anı: eldeki eşya çok, az, neredeyse hiç.
export const GATHERED = [
  "Yolda topladığınız her şey elinizde ağırlaşıyor. Bu geceyi bitirmek için gerekenler, sanki baştan beri size verilmiş.",
  "Elinizde yolda bulduklarınızın bir kısmı var. Yetmeyebilir. Yine de Midas onlara bakarken gözünü kaçırıyor.",
  "Elleriniz neredeyse boş. Geriye yalnızca bu gece gördükleriniz ve söyleyebilecekleriniz kalıyor.",
];
// macera.js içindeki pool sırasıyla. after: hemen sonraki geçiş, later: gecenin sonunda.
export const LINKS = {
  salon: [
    { after: [
        "Hesabı şimdilik atlattınız. Şükrü arkasını dönerken \"Asıl defter aşağıda efendim,\" diye mırıldanıyor.",
        "Hesap duruyor, hem de büyüyerek. Şükrü eğiliyor: \"Asıl defter aşağıda efendim. Ben yalnızca tercümanım.\"",
    ],
      later: [
      "Şükrü ilk kez kendi adını yaka kartına bakmadan söylüyor.",
      "Şükrü hesabınızı hâlâ saklıyor, \"belki dönerler\" diye.",
    ] },
    { after: [
        "Fedailer yoldan çekildi. Perdenin arkasında uzun bir koridor ve sonunda bağlı bir kapı görünüyor.",
        "Fedailer yerinden oynamadı. Ama itiş kakış sırasında perdenin ardını gördünüz: Koridorun sonunda bağlı bir kapı var.",
    ],
      later: [
      "Haydar bir gün Tuncay'dan önce konuşuyor. İkisi de buna çok şaşırıyor.",
      "Tuncay'la Haydar hâlâ kapıda. Artık o kapıdan kimin geçtiğini soruyorlar.",
    ] },
    { after: [
        "Müzik diniyor, ölüler yerlerine çekiliyor. Ortalık sessizleşince uzaktan başka bir şarkı duyuluyor, bir kadın sesi.",
        "Halka sizi bırakıyor, nefes nefesesiniz. Kulağınızdaki uğultunun altında başka bir şarkı var, bir kadın sesi.",
    ],
      later: [
      "Halkadaki yaşlı kadın oğlunun adını hatırlıyor ve onu çağırıyor.",
      "Misket hâlâ çalıyor bir yerlerde. Dizinizden bunu anlıyorsunuz.",
    ] },
    { after: [
        "Zümrüt kalkarken gözüyle perdenin arkasını gösteriyor. \"Assolistin adı Zerrin,\" diye fısıldıyor. \"Benden duymadınız.\"",
        "Zümrüt sözünü bitiremeden kalkıyor. Yalnızca bir isim bırakabiliyor: \"Zerrin.\"",
    ],
      later: [
      "Zümrüt sabah ışığında yürüyor. Biri ona \"Nasılsın?\" diye soruyor, o da anlatıyor.",
      "Zümrüt'ün rimeli hesabın üstünde kurumuş. Şekli bir kapıya benziyor.",
    ] },
    { after: [
        "Gülseren Abla defteri kapatırken alçak sesle ekliyor: \"Bu yazı Patron'un. Saat durduğundan beri kimseye göstermiyor.\"",
        "Gülseren Abla defteri kapatıyor. \"Bana değil Patron'a sorun,\" diyor. \"Saati de o durdurdu, hesabı da.\"",
    ],
      later: [
      "Gülseren Abla kasayı ilk kez denk kapatıyor ve anahtarı içinde bırakıp çıkıyor.",
      "Gülseren Abla'nın defterinde sizin satırın yanına küçük bir soru işareti konmuş.",
    ] },
  ],
  kulis: [
    { after: [
        "Perihan fırçayı kaldırırken aynayı gösteriyor: \"Zerrin'in yansıması kımıldamaz. Annesi ona sarıldığından beri.\"",
        "Perihan söylenerek uzaklaşıyor. Arkasında kalan aynada Zerrin'in yansıması hiç kımıldamıyor.",
    ],
      later: [
      "Perihan sabah aynaya baktığında yüzü yerinde. Rujla üstünden bir kez geçiyor, alışkanlıktan.",
      "Perihan o tuhaf yüzle fotoğraf çektiriyor. Altına sizin adınızı yazıyor, tehdit olarak.",
    ] },
    { after: [
        "Askılar duruyor. Elbisenin açtığı boşlukta Zerrin'in masası görünüyor, dört dakikalık zili çalmak üzere.",
        "Payetler hâlâ üstünüzde. Elbise homurdanarak çekilince Zerrin'in masası ortaya çıkıyor. O, bütün bunları izlemiş.",
    ],
      later: [
      "Payetli elbise bir vitrinde duruyor. Geceleri kimse yokken bir tur dönüyor.",
      "Payetlerden biri hâlâ cebinizden çıkıyor, her ceketin cebinden.",
    ] },
    { after: [
        "Zerrin gülüşünü eliyle tutuyor, kaçmasın diye. \"Annem bunu duysa,\" diyor, \"belki sabaha izin verirdi.\"",
        "Zerrin rujuna dönüyor. \"Olsun,\" diyor. \"Annem de unuttu. Bu yüzden sabahı istemiyor.\"",
    ],
      later: [
      "Zerrin'in kahkahası Ulus'ta bir ara sokakta hâlâ duyuluyor. Çocuklar taklit ediyor.",
      "Zerrin o yarım fıkranın sonunu merak ediyor. Bir gün hatırlarsanız söyleyin.",
    ] },
    { after: [
        "Sibel açılan duvardan size göz kırpıyor. \"Ben burayı tutarım,\" diyor. \"Siz Zerrin'e bakın. Her şey onun için durdu.\"",
        "Dolap hâlâ ayakta, siz pek değil. Sibel topuklusunu giyiyor: \"Siz Zerrin'e bakın. Her şey onun için durdu.\"",
    ],
      later: [
      "Sibel kaçış planını çerçeveletiyor. Altına \"Çekiniz\" yazmış.",
      "Sibel dolabı yirminci yılında da itiyor. Ama artık bir gülüşü var.",
    ] },
  ],
  vestiyer: [
    { after: [
        "Palto kenara çekilince arkasındaki uzun sıra görünüyor. Bütün paltolar aynı yöne, dipteki berbere bakıyor.",
        "Paltodan çıktığınızda başka bir sıradasınız. İleride, tezgâhın arkasında berber iki büklüm oturuyor.",
    ],
      later: [
      "Aç Palto bir ikinci el dükkânında. Onu deneyen herkes nedense biraz ağlıyor.",
      "Aç Palto hâlâ aç. Ama atkısını size vermiş, soğuk günlerde bunu anlıyorsunuz.",
    ] },
    { after: [
        "Küçük palto yan askıyı dürtüyor: En dipte altın düğmeli bir çocuk paltosu daha var. O da büyüyememiş.",
        "Küçük ses susuyor. Sessizlikte en dipteki altın düğmeli çocuk paltosunu fark ediyorsunuz. O da büyüyememiş.",
    ],
      later: [
      "Altı yaşındaki sesiniz bazen hâlâ soruyor: \"Ne oldun?\" Artık cevabı seviyorsunuz.",
      "Altı yaşındaki sesiniz size bir çikolata borçlu olduğunuzu hatırlatıyor.",
    ] },
    { after: [
        "Berber usturasını siliyor ve dudağındaki ipliğe dokunuyor. Artık size güveniyor, söylemek istediği bir şey var.",
        "Berber özür diler gibi eğiliyor, sonra dudağındaki ipliğe dokunuyor. Derdi tıraş değilmiş, başından beri bunu anlatmaya çalışıyormuş.",
    ],
      later: [
      "Berber İhsan'ın dükkânında artık herkes konuşuyor, en çok da İhsan.",
      "Kulağınızdaki küçük çentik, iyi bir hikâyenin başlangıcı oluyor.",
    ] },
    { after: [
        "Nergis en dipteki koltuğu işaret ediyor: \"Berber İhsan. Üç yıldır bana bir şey anlatmaya çalışıyor. Siz sorun, ben ağlarım.\"",
        "Raflar sizi en dibe tükürüyor. Nergis yetişiyor: \"İyi ki kayboldunuz, berberin yeri burası!\"",
    ],
      later: [
      "Nergis sarı hırkasıyla simitçinin önünde duruyor. Parası da var, sabahı da.",
      "Nergis fişini hâlâ arıyor. Ama artık aradığı şeyin adını biliyor.",
    ] },
  ],
  hamam: [
    { after: [
        "Kalabalık yarılıyor ve size yol açıyor. Biri kurnayı gösteriyor: \"Zerrin de oradan geçti. O bizi hiç unutmadı.\"",
        "Kalabalık geri çekiliyor ama gözleri, yani gözlerinin yeri, üstünüzde. Buharın ardında bir şey altın gibi parlıyor.",
    ],
      later: [
      "Unutulanlardan biri kapınızı çalıyor. Adını söylüyor, sizin verdiğinizi, ve teşekkür edip gidiyor.",
      "Bazen kalabalıkta biri size \"Burada!\" diye sesleniyor. Dönüp bakıyorsunuz, kimse yok.",
    ] },
    { after: [
        "Tellak buharın içinden köşedeki kurnayı gösteriyor. \"Kir çıkarmaz o su,\" diyor, \"altın çıkarır. Patron bu yüzden yasakladı.\"",
        "Tellak elini kurnada yıkarken parmağındaki altın yüzük otlaşıyor. Fark ettiğinizi görünce önüne geçiyor, ama geç.",
    ],
      later: [
      "Tellak emekli oluyor. Yüzü genç, elleri yaşlı, çayı şekersiz.",
      "Cildiniz hâlâ pürüzsüz. Neyi unuttuğunuzu ise hatırlamıyorsunuz.",
    ] },
    { after: [
        "Çocuk sesi uzaklaşırken bir şey daha söylüyor: \"Suyu bul, sonra beni.\" Zerrin'in sesi bu, altı yaşında.",
        "Çocuk sesi kesiliyor. Islak ayak izleri köşedeki kurnaya kadar gidip bitiyor. İzler küçük, kenarları altın rengi.",
    ],
      later: [
      "Bir yerlerde altı yaşında bir ses \"Sobe!\" diyor. Bu kez saklanan siz değilsiniz.",
      "Saklambaç bitmemiş olabilir. Bazen arkanızda ıslak ayak sesleri duyuyorsunuz.",
    ] },
  ],
  dolmus: [
    { after: [
        "Neon Eşek artık arkanızda değil. Tabelanın ışığı sönünce yolun geri kalanı görünüyor: Gordion, 94 kilometre.",
        "Neon Eşek geride kalıyor ama ışığı aynada. Patron artık yola çıktığınızı biliyor.",
    ],
      later: [
      "Neon Eşek gündüzleri uyuyor. Uyurken yalnızca bir harfi yanıyor.",
      "Tampondaki diş izini kimseye açıklayamıyorsunuz.",
    ] },
    { after: [
        "Dolmuş hızlanıyor. Ses, direksiyonun üstünden homurdanıyor: \"O kız da bir gece bindi. Babaannesinin köyünü sordu. İnmeye cesaret edemedi.\"",
        "Dolmuş ağır aksak ilerliyor. Ses homurdanıyor: \"O kız da bir gece bindi. Onun pişmanlığı daha hafifti, annesininki tekerleği patlattı.\"",
    ],
      later: [
      "Son dolmuş artık sabah da çalışıyor. Şoförü yine yok, ama \"Günaydın\" diyor.",
      "Dolmuşa bir pişmanlık borçlu kaldınız. Her binişte bunu nazikçe hatırlatıyor.",
    ] },
    { after: [
        "Işık yeşil, yol açık. Şehir arkada küçülüyor, önünüzde yalnızca bozkır ve tek bir durak var.",
        "Sonunda kırmızıda geçiyorsunuz. Şehir arkada küçülüyor, önünüzde yalnızca bozkır ve tek bir durak var.",
    ],
      later: [
      "Kuğulu Park'ta bir sabah taş kuğular yerinde yok. Kimse şikâyetçi olmuyor.",
      "Kuğulu Park'ın önünden geçerken taş kuğulardan biri size hâlâ korna çalıyor.",
    ] },
  ],
  tumulus: [
    { after: [
        "Çay faslı bitti. Nazmiye Hanım'ın eli bir an titredi ve bütün gözler masadaki deftere kaydı.",
        "Bardak masada, buharı hâlâ altın. Nazmiye Hanım gülümsüyor ama elini defterin üstünden çekmiyor.",
    ],
      later: [
      "Nazmiye Hanım'ın masasında iki bardak duruyor artık. Birinde üç şeker var.",
      "Altın tırnaklarınız uzadıkça normale dönüyor. Kestiklerinizi sakladınız.",
    ] },
    { after: [
        "Eldiven yerinde. Nazmiye Hanım kendi eline sanki ilk kez görüyormuş gibi bakıyor: Kızına en son bu elle dokunmuş.",
        "Dokunduğu her şey sarı. Nazmiye Hanım elini saklıyor, çünkü kızına en son bu elle dokunmuş.",
    ],
      later: [
      "Midas'ın eldivenleri bir müzede. Etiketinde \"Boyutu: bir çocuk eli tutacak kadar\" yazıyor.",
      "Kolunuzdaki altın leke yağmurda sızlıyor. Ne zaman biri veda etmese, orası.",
    ] },
    { after: [
        "Zerrin'in canlı eli annesinin defterini gösteriyor. \"Orada yazıyor,\" diyor. \"O sayfaya hiç bakmıyor.\"",
        "Altın biraz daha ilerliyor. Zerrin son kez kımıldayan gözüyle annesinin defterine bakıyor.",
    ],
      later: [
      "Avucunuzda bazen hafif bir sıcaklık oluyor. Metal gibi değil, el gibi.",
      "O şarkının dördüncü dakikasını geçince hâlâ nefesinizi tutuyorsunuz.",
    ] },
  ],
};

/* ---------- ara sahneler ---------- */
// Olaydan önce satır satır beliren kısa metinler. Önceki hamle nasıl biterse bitsin doğru kalmalı.
export const ARA_GECE = {
  7: [
    "Gece ilerledikçe defterin sayfaları daha sık çevriliyor.",
    "Kasada bir kadın aynı satırı üçüncü kez okuyor. Otuz yıldır okuduğu yazı bu.",
    "Kalemini bırakıyor. Fişlerini topluyor. Sizin masaya doğru yürüyor.",
  ],
  10: [
    "Tuncay kapıda. Cebinde bir kâğıt, dilinin ucunda bir mısra.",
    "Salonun öbür ucunda birinin sesi yükseliyor, sonra birininki daha.",
    "Bu işi yıllardır elleriyle yapıyor. Bu gece ilk kez başka bir yol düşünüyor.",
  ],
  11: [
    "Şükrü bu sefer defteri göğsüne bastırarak geçiyor.",
    "Kapıda Tuncay birine fazla resmî bir selam veriyor.",
    "Orkestra bir an birbirine bakıyor. Sonra ışıklar.",
  ],
  12: [
    "Zümrüt masa masa dolaşıyor. Her masada aynı gülüş, aynı cümle.",
    "Bir ara aynanın önünde duruyor. Kimse bakmazken gülmüyor.",
    "Sonra topuklularını çıkarıyor ve sizin masaya bakıyor.",
  ],
  13: [
    "Duran iki parça arasında telefonuna bakıyor. Bir daha. Bir daha.",
    "Tellerin arasındaki yüzlükler dershane parası. Bunu yalnızca Şükrü biliyor.",
    "Bu gece sonuçlar açıklanıyor.",
  ],
  14: [
    "Üst kattaki locanın perdesi bütün gece kapalıydı.",
    "Şimdi aralık. Bir eldiven, bir fötr, bir an ışık.",
    "Merdivende ağır adımlar var. Defterde yazan her satır onun önünden geçmiş.",
  ],
  15: [
    "Nejat'ın masası hâlâ en gürültülü masa. Ama tepsiler artık ona gelmiyor.",
    "Bileğindeki yeşil iz biraz daha büyümüş. Saatini gömleğinin altına itiyor.",
    "Kapıdan iki takım elbiseli giriyor. Eğlenmeye gelmiş gibi durmuyorlar.",
  ],
  16: [
    "Plastik taç masada unutulmuş. Damat ortada yok.",
    "Kapının önünde biri telefonda uzun uzun susuyor.",
    "Yarım saat sonra bir taksi yanaşıyor. İçinden pijamalı bir kadın iniyor.",
  ],
  17: [
    "Sahnede ziller, perdenin arkasında bir kova buz.",
    "Sibel alkış bitene kadar gülümsüyor. Perde kapanınca duvara tutunuyor.",
    "Programda bir numara daha var. Çıplak ayak sesi masanıza yaklaşıyor.",
  ],
  18: [
    "Telefon ters duruyor. Masada kimse ona bakmıyor, herkes görüyor.",
    "Bir şarkı bitiyor, bir şarkı başlıyor. İkisi de aynı kişiyi anlatıyor.",
    "Masa titriyor. Bu sefer bardaklardan değil.",
  ],
  perde: [
    "Ulus, gece yarısına az var. Kaldırım ıslak, son dolmuşlar boş dönüyor.",
    "Bir merdivenin başında pembe bir neon: Şafak Pavyonu. Harflerden biri hep geç yanıyor.",
    "Cebinizde bir gecelik para var. İçeride bunu şimdiden sezen biri de var.",
  ],
  final: [
    "Bir masa, bir gece, bir sürü yüz. Kimi sizi güldürdü, kimi size yazdı.",
    "Bardaklar toplanıyor. Sandalyeler birer birer ters dönüyor.",
    "Geriye tek bir ses kalıyor: Deri kaplı bir defterin kapağı.",
  ],
};
export const ARA_MASAL = {
  salon: [
    "Dört nal bir şey geçti. Neon mu, rüya mı, kestiremediniz.",
    "Ankara'nın altında başka bir Ankara, onun altında bir krallık var.",
    "Duvardaki saat 03:33'ü gösteriyor. Bir dakika sonra da. Bir saat sonra da.",
  ],
  kulis: [
    "Kapının öbür yanında alkış kesiliyor. Hiç başlamamış gibi.",
    "Koridor boyunca eski afişler: hep aynı yüz, hep aynı gece, hep başka bir yıl.",
    "Bir ses ısınıyor. Şarkının sonunu hiç söylemiyor.",
  ],
  vestiyer: [
    "Şarkının içinde bir kelime saklıydı: kulakları.",
    "Bir kral sırrını bir çukura söylemiş, demişti eskiler. Çukurdan sazlar bitmiş.",
    "Bu pavyonda sırlar toprağa değil, vestiyere bırakılıyor.",
  ],
  hamam: [
    "Bir anne kızına sarılmış. Yalnızca bir kez.",
    "O günden beri ellerinde eldiven var, duvarda durmuş bir saat.",
    "Aşağıdan su sesi geliyor. Unutmanın sesi buna benziyor.",
  ],
  dolmus: [
    "Yukarıda bir sandalye devriliyor. Bir topuk sesi, sonra hiç.",
    "Zerrin'in aynasında yalnızca ruj izi kalmış.",
    "Gordion yolu uzun. Altın ise her dakika biraz daha yayılıyor.",
  ],
  tumulus: [
    "Şehrin ışıkları arkada kaldı. Önde yalnızca bir tepe var.",
    "Tepeyi bir oğul babası için yaptırmış. Veda edemediği için bu kadar büyük.",
    "Şimdi aynı kişi içeride, aynı hatayı bir daha yapıyor.",
  ],
  final: [
    "Bir masada uyandınız. Bir şarkı duydunuz. Dikili dudaklardan bir sır öğrendiniz.",
    "Silinmiş yüzlerin arasından geçip şehrin dışına, zamanın başına geldiniz.",
    "Hepsi bunun içindi: Bir annenin elinden kalemi almak.",
  ],
};
