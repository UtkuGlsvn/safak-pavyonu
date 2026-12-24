// Sunucu ve tarayıcı bu dosyayı ortak kullanır.
export const STATS = {
  bilek: { name: 'Bilek', hint: 'Vur, kır, koş, kapıya omuz at' },
  racon: { name: 'Racon', hint: 'Konuş, kandır, korkut, gönül al' },
  kafa: { name: 'Kafa', hint: 'Fark et, hatırla, hesapla, evrak uydur' },
  yurek: { name: 'Yürek', hint: 'Dayan, korkma, ağla ama kaçma' },
};

export const TYPES = {
  kabadayi: {
    name: 'Emekli Kabadayı', color: '#e0533d',
    pitch: 'Bir zamanlar Ulus onu tanırdı. Şimdi dizleri onu tanımıyor.',
    stats: { bilek: 2, racon: 1, kafa: -1, yurek: 0 },
    skill: { name: 'Ceketi Omza At', text: 'Bir kavga, tek yumruk atılmadan durur. Herkes sana bakar, bu iyi bir şey olmayabilir.' },
    item: 'Hiç açılmamış bir sustalı (paslı, gerçekten açılmıyor)',
    names: ['Dikimevli Rıza', 'Sessiz Kenan', 'Çift Yelek Hamdi'],
    memories: ['Babamın elimi ilk ve son tutuşu', 'Hiç atmadığım o yumruk', 'Hastane koridorunda beklediğim sabah'],
  },
  dolmuscu: {
    name: 'Gece Dolmuşçusu', color: '#3fa7a0',
    pitch: 'Ankara\'nın her sokağını bilir. Bu sokağı bilmiyor.',
    stats: { bilek: 1, racon: 0, kafa: -1, yurek: 2 },
    skill: { name: 'Arkaya Doğru İlerleyelim', text: 'Bütün grup, ne kadar imkânsız görünürse görünsün, tek hamlede dar bir yerden geçer.' },
    item: 'Üstü verilmemiş 7 lira 50 kuruş',
    names: ['Hüseyingazili Cemal', 'Son Sefer Songül', 'Sol Şerit Nuri'],
    memories: ['Kızımın ön koltukta uyuyakalması', 'Kar yağarken Atakule\'ye ilk çıkışım', 'İnmek istemeyen o yaşlı yolcu'],
  },
  memur: {
    name: 'Üçüncü Derece Memur', color: '#8f9be8',
    pitch: 'Ölümden korkmaz. Eksik evraktan korkar.',
    stats: { bilek: -1, racon: 0, kafa: 2, yurek: 1 },
    skill: { name: 'Bugün Git Yarın Gel', text: 'Doğaüstü bir varlık bile usule takılır. Bir düşmanı eksik evrak nedeniyle bir tur bekletirsin.' },
    item: '"Aslı Gibidir" kaşesi (vurduğu şey biraz gerçek olur)',
    names: ['Şube Müdürü Nermin', 'Evrak Kayıt Turgut', 'Vekâleten Selma'],
    memories: ['İlk maaşımla aldığım palto', 'Annemin beslenme çantama koyduğu not', 'Emekli olunca gideceğim deniz'],
  },
  assolist: {
    name: 'Eski Assolist', color: '#ff6f91',
    pitch: 'Afişi indi, sesi inmedi. Kirpiğinin teki yok.',
    stats: { bilek: -1, racon: 2, kafa: 0, yurek: 1 },
    skill: { name: 'Bu Şarkı Size Gelsin', text: 'Bir dinleyici, senin yanında bir gerçeği itiraf eder. Ağlayarak.' },
    item: 'Kablosu olmayan ama yine de çalışan bir mikrofon',
    names: ['Ayla Mehtap', 'Yıldırım Seven', 'Nur Kadife'],
    memories: ['İlk alkışım', 'Hiç okuyamadığım o türkü', 'Kuliste bana gülümseyen kişi'],
  },
  falci: {
    name: 'Fincan Falcısı', color: '#b98ae0',
    pitch: 'Uydurduğunu sanıyordu. Bu gece hepsi tutuyor.',
    stats: { bilek: 0, racon: 1, kafa: 2, yurek: -1 },
    skill: { name: 'Üç Vakte Kadar', text: 'GM\'e bir soru sor. Dürüst ama fincan telvesi kadar bulanık bir cevap alırsın.' },
    item: 'Hep aynı yüzü gösteren çatlak bir fincan',
    names: ['Telve Müzeyyen', 'Hamamönülü Sabri', 'Üç Vakit Gülser'],
    memories: ['Anneannemin sesi', 'Doğru çıkmasını istemediğim o fal', 'Bir yaz akşamı balkondaki karpuz'],
  },
  klavyeci: {
    name: 'Elektro Bağlamacı', color: '#e8b13d',
    pitch: 'Dokuz yıldır aynı riffi çalıyor. Riff bu gece ona cevap verdi.',
    stats: { bilek: 0, racon: 1, kafa: -1, yurek: 2 },
    skill: { name: 'Misket Patlat', text: 'Odadaki herkes, insan olsun olmasın, oynamak zorunda kalır. Sen de dahil.' },
    item: 'Alt teli kendi kendine titreyen bir elektro bağlama',
    names: ['Teller Yanar Volkan', 'Mamaklı Ferdi', 'Distorşın Dilek'],
    memories: ['Dedemin bana ilk bağlamayı verişi', 'Grubun dağıldığı gece', 'Düğünde göz göze geldiğim biri'],
  },
};
