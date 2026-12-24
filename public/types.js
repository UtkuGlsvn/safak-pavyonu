// Sunucu ve tarayıcı bu dosyayı ortak kullanır.
export const STATS = {
  bilek: { name: 'Bilek', hint: 'Vur, kır, koş, kapıya omuz at' },
  racon: { name: 'Racon', hint: 'Konuş, kandır, korkut, gönül al' },
  kafa: { name: 'Kafa', hint: 'Fark et, hatırla, hesapla, evrak uydur' },
  yurek: { name: 'Yürek', hint: 'Dayan, korkma, ağla ama kaçma' },
};

export const TYPES = {
  kabadayi: {
    name: 'Rıza Baba', job: 'Emekli Kabadayı', color: '#e0533d',
    pitch: 'Bir zamanlar Ulus onu tanırdı. Şimdi dizleri onu tanımıyor.',
    stats: { bilek: 2, racon: 1, kafa: -1, yurek: 0 },
    skill: { name: 'Ceketi Omza At', text: 'Bir kavga, tek yumruk atılmadan durur. Herkes sana bakar, bu iyi bir şey olmayabilir.' },
    item: 'Hiç açılmamış bir sustalı (paslı, gerçekten açılmıyor)',
    memories: ['Babamın elimi ilk ve son tutuşu', 'Hiç atmadığım o yumruk', 'Hastane koridorunda beklediğim sabah'],
  },
  dolmuscu: {
    name: 'Songül Kaptan', job: 'Gece Dolmuşçusu', color: '#3fa7a0',
    pitch: 'Ankara\'nın her sokağını bilir. Bu sokağı bilmiyor.',
    stats: { bilek: 1, racon: 0, kafa: -1, yurek: 2 },
    skill: { name: 'Arkaya Doğru İlerleyelim', text: 'Bütün grup, ne kadar imkânsız görünürse görünsün, tek hamlede dar bir yerden geçer.' },
    item: 'Üstü verilmemiş 7 lira 50 kuruş',
    memories: ['Kızımın ön koltukta uyuyakalması', 'Kar yağarken Atakule\'ye ilk çıkışım', 'İnmek istemeyen o yaşlı yolcu'],
  },
  memur: {
    name: 'Nermin Hanım', job: 'Üçüncü Derece Memur', color: '#8f9be8',
    pitch: 'Ölümden korkmaz. Eksik evraktan korkar.',
    stats: { bilek: -1, racon: 0, kafa: 2, yurek: 1 },
    skill: { name: 'Bugün Git Yarın Gel', text: 'Doğaüstü bir varlık bile usule takılır. Bir düşmanı eksik evrak nedeniyle bir tur bekletirsin.' },
    item: '"Aslı Gibidir" kaşesi (vurduğu şey biraz gerçek olur)',
    memories: ['İlk maaşımla aldığım palto', 'Annemin beslenme çantama koyduğu not', 'Emekli olunca gideceğim deniz'],
  },
  assolist: {
    name: 'Ayla Mehtap', job: 'Eski Assolist', color: '#ff6f91',
    pitch: 'Afişi indi, sesi inmedi. Kirpiğinin teki yok.',
    stats: { bilek: -1, racon: 2, kafa: 0, yurek: 1 },
    skill: { name: 'Bu Şarkı Size Gelsin', text: 'Bir dinleyici, senin yanında bir gerçeği itiraf eder. Ağlayarak.' },
    item: 'Kablosu olmayan ama yine de çalışan bir mikrofon',
    memories: ['İlk alkışım', 'Hiç okuyamadığım o türkü', 'Kuliste bana gülümseyen kişi'],
  },
  falci: {
    name: 'Telve Müzeyyen', job: 'Fincan Falcısı', color: '#b98ae0',
    pitch: 'Uydurduğunu sanıyordu. Bu gece hepsi tutuyor.',
    stats: { bilek: 0, racon: 1, kafa: 2, yurek: -1 },
    skill: { name: 'Üç Vakte Kadar', text: 'GM\'e bir soru sor. Dürüst ama fincan telvesi kadar bulanık bir cevap alırsın.' },
    item: 'Hep aynı yüzü gösteren çatlak bir fincan',
    memories: ['Anneannemin sesi', 'Doğru çıkmasını istemediğim o fal', 'Bir yaz akşamı balkondaki karpuz'],
  },
  klavyeci: {
    name: 'Volkan', job: 'Elektro Bağlamacı', color: '#e8b13d',
    pitch: 'Dokuz yıldır aynı riffi çalıyor. Riff bu gece ona cevap verdi.',
    stats: { bilek: 0, racon: 1, kafa: -1, yurek: 2 },
    skill: { name: 'Misket Patlat', text: 'Odadaki herkes, insan olsun olmasın, oynamak zorunda kalır. Sen de dahil.' },
    item: 'Alt teli kendi kendine titreyen bir elektro bağlama',
    memories: ['Dedemin bana ilk bağlamayı verişi', 'Grubun dağıldığı gece', 'Düğünde göz göze geldiğim biri'],
  },
  zumrut: {
    name: 'Zümrüt', job: 'Konsomatris', house: true, color: '#3fb57f',
    pitch: 'Herkesin derdini dinler. Kendi derdini bir tek vestiyer bilir.',
    stats: { bilek: 0, racon: 2, kafa: 1, yurek: -1 },
    skill: { name: 'Anlat Canım', text: 'Masana oturan herkes, düşman da olsa, sana aslında ne istediğini söyler.' },
    item: 'Hiç bitmeyen bir bardak vişne suyu (müşteri onu şarap sanıyor)',
    memories: ['Kardeşimin mezuniyetinde ağladığım an', 'Asıl adımı söyleyen son kişi', 'Mogan\'da ayaklarımı suya soktuğum gün'],
  },
  gulseren: {
    name: 'Gülseren Abla', job: 'Kasanın Sahibi', house: true, color: '#f08a4b',
    pitch: 'Otuz yıldır hesabı o tutuyor. Patron bile ondan veresiye ister.',
    stats: { bilek: 1, racon: 0, kafa: 2, yurek: -1 },
    skill: { name: 'Bu Hesap Yanlış', text: 'Kalemi kulağının arkasından alırsın. Masadan birinin hesabından bir çizgi silinir.' },
    item: 'Hem hesap makinesi hem kapı tokmağı olarak iş gören bir kasa çekmecesi',
    memories: ['Oğlumu üniversiteye uğurladığım peron', 'Kendi paramla aldığım ilk koltuk takımı', 'Rahmetlinin kötü fıkraları'],
  },
  sibel: {
    name: 'Sibel', job: 'Dansöz', house: true, color: '#ff7eb6',
    pitch: 'Yirmi yıldır dans ediyor. Topuklusuyla iki fedai, bir kapı devirdi.',
    stats: { bilek: 2, racon: 0, kafa: -1, yurek: 1 },
    skill: { name: 'Zilleri Tak', text: 'Zil sesi bütün gözleri sana çevirir. O sırada arkadaşların ne yaparsa yapsın kimse görmez.' },
    item: 'Sağ teki daha ağır olan bir çift topuklu ayakkabı',
    memories: ['Mutfakta babaannemle göbek attığım bayram', 'İlk kez kendim için dans ettiğim gece', 'Sahnede ayağım kayınca herkesin gülmesi, benim de gülmem'],
  },
  nergis: {
    name: 'Nergis', job: 'Vestiyerci', house: true, color: '#f4cf4e',
    pitch: 'Her paltonun kime ait olduğunu bilir. Paltolar da onu tanır.',
    stats: { bilek: -1, racon: 1, kafa: 0, yurek: 2 },
    skill: { name: 'Numaranız Lütfen', text: 'Kaybolmuş bir şeyi numarasıyla çağırırsın. Gelir. Bazen yanında başka şeyler de gelir.' },
    item: 'Üzerinde numara yazmayan bir vestiyer fişi',
    memories: ['Gece dersinden çıkıp simit yediğimiz banka', 'Annemin bana ördüğü sarı hırka', 'Hiç göndermediğim o mektup'],
  },
};

export const MAX_BOTS = 3;
