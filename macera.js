// Otomatik GM'in macerası. Seçenek: [özellik, etiket, başarı, başarısızlık]
// {A} hamleyi yapan karakterin adıdır. `yok` alanındaki karakter gruptaysa o olay çekilmez.
export const BEATS = {
  salon: {
    pool: [
      { who: 'Şef Garson Şükrü', text: 'Şükrü hesabı masaya bırakıyor ve kalem uzatıyor. "İmza yeterli efendim. İsim gerekmez, zaten birazdan unutursunuz."', opts: [
        ['kafa', 'Hesabı satır satır oku', '{A} kuver ücretinin iki kez yazıldığını buluyor. Şükrü ağlamaklı oluyor: "Otuz yıldır bunu fark eden ilk müşterisiniz."', 'Satırlar okudukça çoğalıyor. En sonda "okuma bedeli" yazıyor.'],
        ['racon', 'Hesabı yan masaya gönder', 'Yan masadaki ölü adam hesabı alıp içini çekiyor. "Bizde misafirden alınmaz," diyor.', 'Yan masa hesabı geri yolluyor. Üstüne kendi hesabını da eklemiş.'],
        ['bilek', 'Kâğıdı yut', '{A} hesabı çiğneyip yutuyor. Tadı eski bir bayram sabahı gibi. Hukuken ortada belge kalmıyor.', 'Kâğıt boğazda takılıyor ve içeriden yüksek sesle toplamı okuyor.'] ] },
      { who: 'Fedai Tuncay', text: 'İki fedai kulis perdesinin önünü kapatıyor. Tuncay "Geçemezsiniz," diyor, Haydar da bir saniye sonra "...emezsiniz."', opts: [
        ['racon', 'Tuncay\'ın şiirini öv', 'Tuncay kızarıyor, ceketinden kırk sayfa çıkarıyor. Siz üçüncü kıtada kapıdan süzülüyorsunuz.', 'Tuncay şiirini okuyor. Şiir çok uzun ve {A} için yazılmış bir ağıt.'],
        ['bilek', 'Tuncay\'la Haydar\'ı tokuştur', 'Tok bir ses çıkıyor. İkisi de aynı anda "Pardon," deyip birbirinden özür dilemeye başlıyor.', 'Fedailer beton gibi. {A} ise değil.'],
        ['kafa', '"Haydar sizi çağırıyor" de', 'Tuncay, Haydar\'ı aramaya gidiyor. Haydar da Tuncay\'ı. Bu gece bir daha görünmüyorlar.', 'Haydar zaten arkanızdaymış. "...çağırmadım."'] ] },
      { who: null, text: 'Orkestra birden Misket\'e giriyor. Salondaki ölüler ayağa kalkıp halka oluyor ve sizi ortaya itiyorlar. Oynamayanın adı listeye yazılıyormuş.', opts: [
        ['bilek', 'Ortaya çık ve döktür', '{A} öyle bir oynuyor ki yerdeki halı bile tempo tutuyor. Ölüler yolu alkışla açıyor.', 'Diz çıtlıyor. Orkestra bu sesi beğenip şarkıya ekliyor.'],
        ['yurek', 'Halkadaki yaşlı kadının elini tut', 'Kadın gülümsüyor. "Oğlum da böyle sıkı tutardı," diyor ve kulağa kulisin yolunu fısıldıyor.', 'Kadının eli buz gibi ve bırakmıyor. Şarkı çok, çok uzun sürüyor.'],
        ['racon', 'Orkestradan başka şarkı iste', 'Klarnetçi göz kırpıyor. Ağır bir uzun hava başlıyor, bütün ölüler ağlamak için yerine oturuyor.', 'Orkestra aynı şarkıyı baştan alıyor. Daha hızlı.'] ] },
      { who: 'Zümrüt', yok: 'zumrut', text: 'Zümrüt masanıza oturuyor. Sesini alçaltıyor: "Bana içki ısmarlıyormuş gibi yapın. Patron izliyor. Size bir şey söyleyeceğim, ama önce sizin kim olduğunuzu bilmem lazım."', opts: [
        ['yurek', 'Ona dürüstçe derdini anlat', 'Zümrüt uzun uzun dinliyor. "Tamam," diyor, "siz gerçeksiniz. Assolistin aynasına bakın."', 'Anlattıkça ses kısılıyor. Zümrüt üzülerek kalkıyor, çünkü Patron kadehini kaldırdı.'],
        ['racon', 'Ona "Asıl sen nasılsın?" diye sor', 'Uzun bir sessizlik. "Bunu en son 1994\'te sordular," diyor. Bardağının altında bir anahtar bırakıyor.', 'Gözleri doluyor, rimeli hesabın üstüne damlıyor. Damlalar rakama dönüşüyor.'],
        ['kafa', 'Vişne suyuyla kadeh tokuştur, etrafı kolla', 'Numara tutuyor. Patron başını çeviriyor, Zümrüt de peçeteye kulisin planını çiziyor.', '{A} rolü abartıp masadan düşüyor. Bütün salon dönüp bakıyor.'] ] },
      { who: 'Gülseren Abla', yok: 'gulseren', text: 'Kasadaki Gülseren Abla gözlüğünün üstünden bakıyor. "On üç numara. Sizin hesap daha siz doğmadan açılmış. Bakın burada, 1961 diyor."', opts: [
        ['kafa', 'Defterdeki yazıya bak', 'Yazı kasiyerin değil, Patron\'un. Gülseren Abla başını sallıyor: "Ben de bunu birinin görmesini bekliyordum."', 'Rakamlar gözün içine kaçıyor. {A} bir süre her şeyi toplam olarak görüyor.'],
        ['racon', '"Abla bir güzellik yap" de', 'Abla iç geçiriyor, silgisini tükürükleyip bir satırı siliyor. "Annenize selam söyleyin."', '"Güzellik dediğin de ücretli evladım," diyor ve bir çizgi ekliyor.'],
        ['bilek', 'Takılan kasa çekmecesini aç', 'Çekmece fırlıyor. İçinde para yok, yüzlerce emzik var. Abla sessizce teşekkür ediyor.', 'Çekmece parmakların üstüne kapanıyor. Kasa "Ding!" diyor, keyifle.'] ] },
    ],
    key: { who: null, text: 'Çıkış kapısı bir kravatla bağlanmış. Düğüm o kadar eski ki üstünde sikke izleri var. Kapının ardından Ankara\'nın ayazı değil, bir kadının mırıldandığı şarkı geliyor.', opts: [
      ['kafa', 'Düğümü sabırla çöz', 'Düğüm çözülmüyor ama gevşiyor ve kapı kulise açılıyor. Dışarısı diye bir yer yok zaten.', 'Düğüm bir kat daha atılıyor. Bu sefer {A} da içinde.'],
      ['bilek', 'Kravatı kes', 'Büyük İskender usulü! Kapı ardına kadar açılıyor. İçeriden pudra kokusu geliyor.', 'Kravat bağırıyor. Bütün salon "Ayıp!" diyor.'],
      ['yurek', 'Şarkıya eşlik et', 'İçerideki ses duruyor, gülüyor ve kapıyı kendisi açıyor.', 'Ses susuyor. Uzun bir sessizlikten sonra şarkı en baştan başlıyor.'] ] },
  },
  kulis: {
    pool: [
      { who: 'Makyöz Perihan', text: 'Makyöz Perihan\'ın yüzü yok, kendininkini her gece rujla çiziyor. Bu gece gülümsemeyi yamuk çizmiş. "Gız, düzelt şunu, sahneye böyle çıkılmaz."', opts: [
        ['yurek', 'Eline fırçayı al, nazikçe düzelt', 'Perihan aynaya bakıyor. "Annem böyle gülerdi," diyor ve çizilmiş gözünden gerçek bir damla süzülüyor.', 'Fırça kayıyor. Perihan\'ın artık çok şaşkın bir yüzü ve çok uzun bir küfür listesi var.'],
        ['racon', '"Böyle daha havalı" de', 'Perihan omuz silkiyor. "Avangart yani." Bütün gece o yüzle geziyor, çok da yakışıyor.', '"Yalan söyleyenin yüzünü alırım," diyor. Şaka yaptığını umuyorsunuz.'],
        ['kafa', 'Eski afişteki yüzüne bakarak çiz', 'Afişteki kadın otuz yıl önceki Perihan. Çizgiler oturunca adını hatırlıyor: "Perihan değil, Pervin\'mişim."', 'Yanlış afişe bakmışsın. Perihan artık bir sirk ayısına benziyor.'] ] },
      { who: null, text: 'Kostüm askısı kendi kendine dönüyor. Payetli bir elbise öne çıkıp yolunuzu kesiyor. İçinde kimse yok, ama belli ki sahneye çıkmak istiyor.', opts: [
        ['bilek', 'Elbiseyle dans et', 'Bir vals, bir çiftetelli. Elbise reverans yapıp askısına dönüyor, cebinden bir şeker düşüyor.', 'Elbise yönetmeyi seviyor. {A} üç kez duvara tosluyor.'],
        ['racon', '"Bu gece sıra sizde değil, hanımefendi" de', 'Elbise kollarını kavuşturuyor, düşünüyor ve asilce geri çekiliyor.', 'Elbise tokat atıyor. Payetli tokat daha çok acıtıyor.'],
        ['yurek', 'Kime ait olduğunu sor', 'Yakasında bir etiket: "Son gecem için." Elbise kısa bir an sarılıyor, sonra sessizce yer açıyor.', 'Elbise sorunun cevabını gösteriyor. Görmemek daha iyiydi.'] ] },
      { who: 'Zerrin', text: 'Zerrin ruju bırakıp aynadan size bakıyor. "Bana komik bir şey anlatın," diyor. "Annem çok güldüğümü söylerdi. Nasıl bir şeydi, unuttum."', opts: [
        ['racon', 'En kötü fıkranı anlat', 'Fıkra berbat. Zerrin önce boş boş bakıyor, sonra burnundan bir ses çıkıyor ve kahkahaya dönüşüyor. Aynadaki altın yüz çatlıyor.', 'Fıkranın sonunu unutuyorsun. Zerrin de. İkiniz de öylece bakışıyorsunuz.'],
        ['yurek', 'Kendi en utanç verici anını anlat', '"Bunu bana niye anlattınız?" diye soruyor, gülerek ağlıyor. "Gülün diye." Altın yanağı bir an pembeleşiyor.', 'Anlatırken o anın kendisi de geliyor, kapıyı çalıp yanınıza oturuyor.'],
        ['bilek', 'Sandalyeden düşme numarası yap', 'Kusursuz bir düşüş. Zerrin alkışlıyor, "Bir daha!" diyor. Beş kez düşüyorsun.', 'Numara değilmiş. Gerçekten düştün.'] ] },
      { who: 'Sibel', yok: 'sibel', text: 'Sibel topuklusunu eline almış, dolabı kırmaya hazırlanıyor. "Kaçış planım bu," diyor. "On dokuz yıldır üzerinde çalışıyorum. Yardım eder misiniz, yoksa seyirci misiniz?"', opts: [
        ['bilek', 'Omuz omuza dolabı devirin', 'Dolap gürültüyle devriliyor. Arkasında gizli bir geçit var. Sibel: "On dokuz yıldır itiyormuşum, çekmek gerekiyormuş."', 'Dolap size doğru devriliyor. Sibel çekiliyor, {A} çekilemiyor.'],
        ['kafa', 'Planı gözden geçir', 'Planda tek hata var: Çıkış yanlış duvarda. Sibel seni alnından öpüyor ve geçidi beraber açıyorsunuz.', 'Planı düzeltiyorsun. Artık çok daha düzgün bir şekilde imkânsız.'],
        ['yurek', 'Onu biraz dinlenmeye ikna et', 'Sibel ilk kez oturuyor. "Belki de kaçmam değil, kapatmam lazım burayı," diyor. Sizinle aynı taraftaymış.', '"Dinlenince hatırlıyorum," diyor. Bir an sizin de neyi unuttuğunuz geliyor aklınıza.'] ] },
    ],
    key: { item: 'saz', who: 'Zerrin', text: 'Köşede Gordion kamışından yapılmış bir saz duruyor. Kimse dokunmadan titriyor ve fısıldıyor: "...kulakları..." Zerrin başını çeviriyor. "Onu alırsanız annem duyar. Ama belki de duymalı."', opts: [
      ['yurek', 'Saza kulak ver, sonra kucağına al', 'Saz, küçük bir hayvan gibi kucağa yerleşiyor. Artık sizinle gelmek istiyor.', 'Saz bütün fısıltıları aynı anda söylüyor. Kulaklar çınlıyor ve teller kıpırdamıyor.'],
      ['racon', 'Zerrin\'den izin iste', '"İlk kez biri izin istiyor," diyor Zerrin ve sazı kendi elleriyle veriyor.', 'Zerrin cevap verecekken sahne zili çalıyor. "Dört dakika," diyor yine, gözleri boş.'],
      ['bilek', 'Sazı kap, koş', '{A} sazı kapıp perdenin arkasına dalıyor. Arkadan bir tel sesi: "Oh be."', 'Saz göründüğünden 2.700 yıl daha ağır.'] ] },
  },
  vestiyer: {
    pool: [
      { who: 'Aç Palto', text: 'Bir palto askısından iniyor ve kollarını açıyor. "Üşümüşsün," diyor fermuar sesiyle. İçi çok karanlık, çok derin ve nedense çok sıcak.', opts: [
        ['bilek', 'Paltoyu ters yüz et', 'Astarı pembe ve çiçekli çıkıyor. Palto utançtan kıpkırmızı, askısına kaçıyor.', 'Palto bir kolu ilikliyor. Sonra öbürünü. İçeride biri "Hoş geldin," diyor.'],
        ['racon', '"Sağ ol, ben sıcaklarım" de', 'Palto boynunu büküyor. "Tamam," diyor, "ama atkı alın bari." Atkı normal bir atkı. Epey de güzel.', '"Hep böyle derler," diyor palto ve annen gibi fermuarını çenene kadar çekiyor.'],
        ['yurek', 'Paltoya sarıl', 'Kimse ona sarılmamış, hep o sarılmış. Fermuarı titriyor. Artık bir düşman değil, sulu göz bir palto.', 'Sarılma uzun sürüyor. Çıkınca bir şeyi içeride bıraktığını hissediyorsun.'] ] },
      { who: null, text: 'Askıdaki paltolardan biri senin çocukken giydiğin palto. Cebinden bir ses geliyor. Senin sesin, altı yaşında: "Büyüyünce ne oldun?"', opts: [
        ['yurek', 'Dürüstçe cevap ver', 'Uzun bir sessizlik. Sonra küçük ses: "Olsun. Bence havalı." Cebinden erimiş bir çikolata çıkıyor.', '"Hmm," diyor küçük ses. Sadece "Hmm." Bu, bütün geceden daha ağır.'],
        ['racon', '"Astronot!" diye yalan söyle', '"BİLİYORDUM!" diye bağırıyor küçük ses. Paltolar alkışlıyor. Yalan mı, artık sen de emin değilsin.', '"Ankara\'da roket yok ki," diyor. Altı yaşındaki hâlin çok zekiymiş.'],
        ['kafa', 'Paltonun numarasını not et', 'Numara 13. Bu vestiyer siz gelmeden önce hazırlanmış. Biri sizi seçmiş, bu da bir ipucu.', 'Numara her bakışta değişiyor. Sonunda telefon numarana dönüşüyor ve çalıyor.'] ] },
      { who: 'Berber İhsan', text: 'Dudakları dikili berber bir koltuk gösteriyor. Elinde ustura, gözlerinde rica var. Belli ki yüzyıllardır düzgün bir tıraş yapamamış.', opts: [
        ['yurek', 'Koltuğa otur, gözünü kapat', 'Hayatının en iyi tıraşı. Berber aynayı tutarken omzuna iki kez vuruyor. Bu berber dilinde "dostuz" demek.', 'Tıraş harika. Kulağının küçük bir parçası hariç.'],
        ['racon', 'Berber sohbeti aç: "Ee, işler nasıl?"', 'Mırıltılarla yarım saat konuşuyor. Tek kelime anlamıyorsun ama ikiniz de rahatlıyorsunuz.', 'Berber anlatamadıkça kızarıyor, kızardıkça usturayı sallıyor.'],
        ['kafa', 'Aynadaki yansımaları say', 'Aynada bir kişi fazla: fötr şapkalı biri, şapkasını düzeltiyor. Acele ediyor. Demek ki korkuyor.', 'Yansımalar da seni sayıyor. Eksik çıkıyorsun.'] ] },
      { who: 'Nergis', yok: 'nergis', text: 'Vestiyerci Nergis tezgâhın altından fısıldıyor: "Fişinizi kaybettiyseniz ağlamayın, ben de kendiminkini kaybettim. Üç yıl oldu. Ya da otuz." Arkasındaki raflar hafifçe hırlıyor.', opts: [
        ['yurek', 'Raflara onunla birlikte gir', 'El ele üç sıra ilerliyorsunuz. Nergis kendi sarı hırkasını buluyor ve sevinçten zıplıyor.', 'Raflar yer değiştiriyor. Çıkana kadar iki doğum günü kaçırmış gibisiniz.'],
        ['kafa', 'Fiş sistemini çöz', 'Fişler doğum tarihine göre dizilmiş. Nergis\'inki en altta. "Demek yaşıtmışız," diyor gülerek.', 'Sistem yok. Sistem olmadığını anlamak yarım saat sürüyor.'],
        ['racon', 'Hırlayan rafla pazarlık et', 'Raf bir düğme karşılığında susuyor. Nergis: "Ben üç yıldır rica ediyordum!"', 'Raf düğmeyi alıyor. Sonra gömleği.'] ] },
    ],
    key: { item: 'kulak', who: 'Berber İhsan', text: 'Berber İhsan dudağındaki ipliği gösteriyor. Ucu, en dipteki altın düğmeli küçük bir çocuk paltosuna bağlı. Bir sır taşıyor ve sır onu içeriden kemiriyor.', opts: [
      ['yurek', 'İpliği yavaşça sök', '"KULAKLARI!" diye haykırıyor berber. "Nazmiye Hanım\'ın KULAKLARI EŞEK KULAĞI! OH! OH BE!" Sonra çay istiyor.', 'İplik geriliyor, İhsan\'ın gözünden yaş geliyor. Elini itiyor: Böyle değil.'],
      ['kafa', 'Sırrı yazdır', 'Kâğıda bir fötr çiziyor. Altına iki uzun kulak. Sonra kâğıdı öpüp size veriyor.', 'Yazdığı her harf mürekkep olup kâğıttan kaçıyor.'],
      ['racon', '"Kimseye söylemem" diye söz ver', 'İhsan inanıyor ve ipi kendi çözüyor. Sır tek nefeste çıkıyor: Patron\'un kulakları eşek kulağı. "Ama siz söyleyin," diye ekliyor. "Lütfen."', 'İhsan başını iki yana sallıyor. Bu sözü daha önce de duymuş.'] ] },
  },
  hamam: {
    pool: [
      { who: 'Unutulanlar', text: 'Yüzleri silinmiş insanlar sıraya girmiş. En öndeki elini uzatıyor: "Affedersiniz, bana bir isim verebilir misiniz? Kullanılmış da olur."', opts: [
        ['yurek', 'Sevdiğin birinin adını ver', 'Adam ismi iki eliyle alıyor, göğsüne bastırıyor. Yüzünde belli belirsiz bir gülümseme beliriyor.', 'Verdiğin isim gidiyor. Bir an, o kişiye nasıl seslendiğini hatırlayamıyorsun.'],
        ['racon', 'Hepsine tek tek lakap tak', '"Sen Karizma Nuri, sen Çaycı Hüseyin..." Hamam otuz yıl sonra ilk kez gülüyor.', 'Lakaplardan ikisi aynı çıkıyor. Kavga, hiç yüzü olmayanlar arasında bile çirkin.'],
        ['kafa', 'Duvardaki listeden isimlerini bul', 'Kazınmış isimleri yüksek sesle okuyorsun. Her isimde biri doğruluyor: "Burada!"', 'Listenin sonunda kendi adını okuyorsun. Biri "Burada," diyor. Sen değilsin.'] ] },
      { who: 'Yüzsüz Tellak', text: 'Yüzsüz Tellak kesesini ıslatıyor. "Yat evladım," diyor şefkatle. "Kir değil bu, geçmiş. Bir kesede çıkar."', opts: [
        ['bilek', 'Keseyi elinden kap', 'Şimdi sen onu keseliyorsun. Altından utangaç, genç bir yüz çıkıyor. "Unutmuştum," diyor, "ben de müşteriydim."', 'Tellak seni göbek taşına yatırıyor. Cildin parlıyor, içinde bir şey sönüyor.'],
        ['racon', '"Önce çay içelim" de', 'Hiç kimse Tellak\'a çay teklif etmemiş. İçecek ağzı yok ama bardağı ısınmak için tutuyor.', '"Çay da geçmiştir," diyor Tellak ve bardağı da keseliyor.'],
        ['kafa', 'Sabunu yere düşür', 'Klasik ama işliyor. Tellak kayıp göbek taşının etrafında zarif bir tur atıyor ve buharda kayboluyor.', 'Sabuna basan sen oluyorsun.'] ] },
      { who: null, text: 'Buharın içinden bir çocuk sesi sayıyor: "Önüm arkam sağım solum..." Saklambaç oynuyor. Sesin geldiği yerde yalnızca su birikintisi ve ıslak, küçük ayak izleri var.', opts: [
        ['yurek', 'Oyuna katıl, saklan', 'Seni buluyor ve kıkırdıyor. "Sobe!" Islak küçük bir el elini sıkıyor, sonra buhar açılıyor.', 'Çok iyi saklanıyorsun. O kadar iyi ki bir süre arkadaşların da seni hatırlamıyor.'],
        ['kafa', 'Ayak izlerini takip et', 'İzler bir duvarda bitiyor. Duvarda çocuk yazısıyla: "Zerrin buradaydı, 6 yaşında."', 'İzler daire çiziyor. Üçüncü turda izlerin seninki olduğunu fark ediyorsun.'],
        ['racon', '"Çıktım çıktım, çorba içtim!" diye bağır', 'Oyunun kuralı bu! Kahkaha bütün hamamda yankılanıyor ve ağır kapı kendi kendine açılıyor.', 'Yankı aynı tekerlemeyi yetişkin bir sesle geri söylüyor.'] ] },
    ],
    key: { item: 'su', who: null, text: 'Köşedeki kurnada su altın rengi parlıyor. İçine düşen bir yüzük sıradan bir ot halkasına dönüşüyor. Bu su altını geri çeviriyor. Yalnız ortada tek bir kap yok.', opts: [
      ['kafa', 'Rakı kadehini kap olarak kullan', 'Pavyondan kalma bir kadeh! Suyu dolduruyorsun, tek damla dökülmüyor. Kadeh hafifçe anason kokuyor.', 'Kadeh altınmış. Suya değince ot olup dağılıyor.'],
      ['yurek', 'Avucunda taşı', 'Su avuçta kalmayı kabul ediyor. Bazı şeyler ancak elden bırakılmayınca taşınıyor.', 'Su parmakların arasından, eski bir yaz gibi akıp gidiyor.'],
      ['bilek', 'Kurnayı yerinden sök', '{A} kurnayı kucaklayıp söküyor! Unutulanlar tempo tutuyor: "Helal! Helal!"', 'Kurna yerinden oynamıyor. Bel oynuyor.'] ] },
  },
  dolmus: {
    pool: [
      { who: 'Neon Eşek', text: 'Neon tabeladan kopan eşek asfaltta kıvılcım saçarak dörtnala geliyor. "BUYRUN ABİ," diye anırıyor, "AİLE YERİMİZ VAR!"', opts: [
        ['bilek', 'Fişini çek', 'Kuyruğunun ucunda gerçekten bir fiş varmış! Eşek sönüyor ve "Ayıp ettin," diyerek kaldırıma oturuyor.', '220 volt. {A} bir süre "ŞAFAK PAVYONU" diye yanıp sönüyor.'],
        ['racon', '"Yer ayırttık, sonra geliriz" de', 'Eşek kulaklarını dikiyor. "Hangi isme?" "Nazmiye Hanım." Eşek selam verip yol açıyor.', '"Rezervasyon listesinde yoksunuz," diyor eşek ve tamponu ısırıyor.'],
        ['yurek', 'Burnunu okşa', 'Cızırtı mırıltıya dönüyor. Meğer tabelada kırk yıldır kimse onu sevmemiş. Dolmuşun yanında koşmaya başlıyor.', 'Sıcak. Çok sıcak. Ama değdi mi? Biraz.'] ] },
      { who: 'Şoförsüz Ses', text: 'Boş şoför koltuğundan bir ses homurdanıyor: "Ücretleri alalım. Bu hatta para geçmez, bir pişmanlık uzatın. Üstü kalırsa veririz."', opts: [
        ['yurek', 'Gerçek bir pişmanlığını söyle', 'Ses uzun süre susuyor. "Üstü var bunun," diyor ve sana küçük, ılık bir teselli uzatıyor.', 'Söyledikçe ağırlaşıyor. Dolmuş lastiğe kadar çöküyor.'],
        ['racon', '"Arkadan uzatıyorlar" de', 'Herkes birbirine bakıyor, kimse sormuyor. Dolmuş kalkıyor. Türkiye\'nin en eski büyüsü.', '"Arkada kimse yok," diyor ses. Arkaya bakıyorsunuz. Keşke bakmasaydınız.'],
        ['kafa', 'Öğrenci indirimi iste', 'Ses kimlik soruyor. {A} 1998 tarihli pasoyu gösteriyor. "Resim aynı sen," diyor ses, duygulanarak.', '"Hayat okulu sayılmaz," diyor ses ve tam kesiyor.'] ] },
      { who: null, text: 'Kırmızı ışık. Sinyali hiç değişmiyor. Kuğulu Park\'ın taş kuğuları kaldırımdan inip dolmuşun önünde duruyor ve tehditkâr biçimde tıslıyor.', opts: [
        ['kafa', 'Simidini paylaş', 'Taş kuğular taş taş simit yiyor. En büyüğü kanadıyla ışığı yeşile çeviriyor.', 'Simidin susamsız kısmını beğenmiyorlar. Dolmuşun farını beğeniyorlar.'],
        ['bilek', 'Kornaya abanıp gaza bas', 'Kuğular şaşkınlıktan uçuyor. Taştan yapıldıklarını unutmuşlardı, şimdi çok mutlular.', 'Kuğular da korna çalıyor. Daha yüksek.'],
        ['yurek', 'İnip yolu onlara ver', 'Yavruları varmış, arkadan geliyorlarmış. Hepsi geçince ışık utanıp yeşile dönüyor.', 'Kuğular geçiyor. Sonra bir daha. Dört yüz kuğu sayıyorsun.'] ] },
    ],
    key: { item: 'yolcu', who: 'Şoförsüz Ses', text: 'Tenha bir durakta yaşlı bir yolcu biniyor. Üstünde kral pelerini gibi eski bir battaniye var. "Ben onun babasıyım," diyor. "Gordios. O düğümü ben attım. Kızım vedalaşmayı benden öğrenemedi."', opts: [
      ['yurek', 'Yanına otur, dinle', 'Gordios sabaha kadar yetecek kadar anlatıyor. İnerken elini omzuna koyuyor: "Ona sabahtan korkmamasını söyleyin."', 'Dinlerken gözün dalıyor. Uyandığında koltuk boş, battaniye ılık.'],
      ['racon', '"Gel, kızına kendin söyle" de', '"Ben ancak bu dolmuşa binebilirim," diyor gülerek. "Ama sözümü taşıyın." Avucuna bir ip parçası bırakıyor.', '"Müsait bir yerde," diyor kırgın bir sesle ve iniyor. Hiç durak yokken.'],
      ['kafa', 'Düğümün sırrını sor', '"Sır yok," diyor. "Çözülmesin diye değil, birisi yardım istesin diye attım." Bunu aklınıza yazıyorsunuz.', 'Anlatıyor ama Frigce. Çok da güzel bir aksanla.'] ] },
  },
  tumulus: {
    pool: [
      { who: 'Nazmiye Hanım (Midas)', text: 'Nazmiye Hanım size çay uzatıyor. Bardak altın, çay altın, buhar bile altın tozu. "Buyrun," diyor. "İçmezseniz ayıp olur. İçerseniz... o da ayrı bir ayıp."', opts: [
        ['racon', '"Demi az olmuş" diye geri çevir', 'Nazmiye Hanım sarsılıyor. 2.700 yıldır kimse çayına laf etmemiş. Mahcup, kalkıp yeniden demliyor. Vakit kazanıyorsunuz.', '"Az mı?" diyor ve bardağı ağzına kadar dolduruyor.'],
        ['bilek', 'Bardağı "yanlışlıkla" devir', 'Çay masaya yayılıyor, birkaç satır siliniyor. Nazmiye Hanım telaşla bez ararken defter açıkta kalıyor.', 'Çay eline dökülüyor. Tırnakların artık on dört ayar.'],
        ['yurek', '"Kızınız çayı nasıl içerdi?" diye sor', 'Eli havada kalıyor. "Üç şekerli," diyor. "Çok şekerdi. Hep kızardım." Bardağı yavaşça bırakıyor.', '"Bana onu sormayın," diyor. Oda bir anda soğuyor.'] ] },
      { who: 'Nazmiye Hanım (Midas)', text: 'Nazmiye Hanım eldivenini parmak parmak çıkarıyor. "El sıkışalım," diyor. "Eskiden anlaşmalar böyle yapılırdı." Dokunduğu masa kenarı ağır ağır sararıyor.', opts: [
        ['kafa', '"Bayramda dirsek selamı moda" de', 'Nazmiye Hanım bir an düşünüyor ve dirseğini uzatıyor. Ceketli dirsek. Çok medeni bir selamlaşma.', 'Dirsek de yetiyormuş. {A} kolunda soğuk, parlak bir leke buluyor.'],
        ['yurek', 'Elini sık ve gözünün içine bak', 'Altın bileğe kadar geliyor, sonra duruyor. "Korkmadınız," diyor şaşkınlıkla ve elini ilk o çekiyor.', 'Altın hızlı yayılıyor. Çekmesi zor, acısı yok. Kötü olan da bu.'],
        ['bilek', 'Eldiveni geri tak', 'Yaşlı adamın eline eldivenini, bir çocuğa giydirir gibi geçiriyorsun. Ses çıkarmıyor.', 'Boğuşurken bir sandalye, bir dosya dolabı ve {A} biraz altın oluyor.'] ] },
      { who: 'Zerrin', text: 'Zerrin perdenin önünde duruyor, yarısı kımıldamıyor. Diğer yarısı fısıldıyor: "Ona kızmayın. Beni çok sevdi. Sadece... nasıl bırakılır, bilmiyor."', opts: [
        ['yurek', 'Altın elini tut', 'Metal, avucunda çok hafif ısınıyor. "Bunu unutmuştum," diyor. Nazmiye Hanım bakışını kaçırıyor.', 'Soğuk, elinden omzuna yürüyor. Zerrin üzülerek elini çekmeye çalışıyor ama o eli kımıldamıyor.'],
        ['racon', 'Annesine "Kızınıza kulak verin" de', '"Kulak" sözünü duyunca Nazmiye Hanım fötrüne sarılıyor. Zerrin yıllar sonra ilk kez kıkırdıyor.', '"Ben onu her gece dinliyorum," diyor Nazmiye Hanım. Sahi, dinliyor. Hep aynı şarkıyı.'],
        ['kafa', 'Şarkının son sözünü sor', '"Hiç bitmedi ki," diyor. "Hep dördüncü dakikada başa döner." Demek ki bitmesi gereken bir şarkı var.', 'Zerrin hatırlamaya çalışırken altın bir santim daha ilerliyor.'] ] },
    ],
    key: { item: 'satir', who: 'Nazmiye Hanım (Midas)', text: 'Dev hesap defteri açık duruyor. Bütün borçlar burada: sizinki, Şükrü\'nünki, herkesinki. İlk satır ise mürekkeple karalanmış. Nazmiye Hanım o sayfaya hiç bakmıyor.', opts: [
      ['kafa', 'Karalamayı ışığa tut', 'Floresan titriyor ve yazı beliriyor: "Borçlu: Midas. Borç: bir veda. Vade: sabah." Altında kızının asıl adı var.', 'Karalama kımıldıyor ve başka bir sayfaya kaçıyor.'],
      ['bilek', 'Defteri kap', '{A} defteri çekip alıyor. İlk satır: "Borçlu: Midas. Borç: bir veda." Nazmiye Hanım uzun süre sessiz kalıyor.', 'Defter {A} kadar ağır. Çünkü {A} de içinde yazılı.'],
      ['racon', '"Kendi borcunuzu okuyun" de', 'Nazmiye Hanım gözlüğünü takıyor, dudakları kıpırdıyor: "Borçlu... Midas. Borç... bir veda." Gözlüğü buğulanıyor.', '"Ben alacaklıyım," diyor. Sesi pek inanmıyor.'] ] },
    final: { who: 'Nazmiye Hanım (Midas)', text: 'Nazmiye Hanım kalemi size uzatıyor. "İmzalarsanız sabah olur," diyor. "Sabah olursa kızım susar." Duvardaki saat 03:33. Yelkovan titriyor. Herkes size bakıyor.', opts: [
      { stat: 'yurek', label: 'Zerrin\'i suyla yıka, sazı çal, ilk satırı oku', need: ['su', 'saz', 'satir'], bonus: 2, end: 'sabah', good: 'Su altına değiyor. Saz son kıtayı çalıyor. {A} ilk satırı okuyor ve Midas, 2.700 yıl sonra, fısıldıyor: "Güle güle, kızım."', bad: 'Sesler birbirine karışıyor. Midas elini kulaklarına kapatıyor: "Daha değil! Lütfen, daha değil!"' },
      { stat: 'racon', label: 'Sazı çal, sırrı bütün Ankara\'ya duyur', need: ['saz', 'kulak'], bonus: 1, end: 'ifsa', good: 'Saz haykırıyor: "MİDAS\'IN KULAKLARI EŞEK KULAĞI!" Fötr düşüyor. Kulaklar fırlıyor. Çıt yok. Sonra Zerrin gülmeye başlıyor.', bad: 'Saz tam söyleyecekken teli kopuyor. "Midas\'ın ku..." Salon merakla bekliyor. Kuzu mu? Kuşu mu?' },
      { stat: 'racon', label: 'Midas\'ı vedaya ikna et', need: [], perItem: true, end: 'kapi', good: 'Nazmiye Hanım uzun uzun kızına bakıyor. "Bu geceyi değil," diyor, "ama sizi bırakabilirim." Ve kapıyı kendi elleriyle açıyor.', bad: '"Hangi anne?" diye soruyor yeniden. Kimsenin cevabı yok.' },
      { stat: null, label: 'Borcu sen üstlen', need: [], end: 'patron' },
    ] },
  },
};

export const ITEMS = {
  saz: { name: 'Konuşan saz', text: 'Bir sırrı var, söylemeye can atıyor' },
  kulak: { name: 'Berberin sırrı', text: 'Patron\'un kulakları eşek kulağı' },
  su: { name: 'Paktolos suyu', text: 'Altını geri çevirir' },
  yolcu: { name: 'Gordios\'un sözü', text: '"Sabahtan korkmasın"' },
  satir: { name: 'Defterin ilk satırı', text: '"Borçlu: Midas. Borç: bir veda"' },
};

export const ENDINGS = {
  sabah: { title: 'Sabah', text: 'Zerrin son türküsünü bu kez sonuna kadar söylüyor. Işık perdeden içeri girdiğinde sahnede yalnızca bir çift küçük ayakkabı kalıyor. Nazmiye Hanım fötrünü çıkarıyor, kimse gülmüyor. Dışarıda Ankara ayazı, simitçi ve 03:34 var. Bütün anılar sahiplerine dönüyor.' },
  ifsa: { title: 'Eşek Kulaklı Patron', text: 'Önce Zerrin gülüyor, sonra ölüler, sonra fedailer, Haydar bir saniye geç. En son Nazmiye Hanım gülüyor ve kahkahası duvarları çatlatıyor. Pavyon kahkahayla çöküyor. Sokağa çıktığınızda enkazın üstünde altın bir heykel duruyor, gülümsüyor. Herkese birer anı geri dönüyor.' },
  kapi: { title: 'Açık Kapı', text: 'Kapı gerçekten sokağa açılıyor. Arkanızda şarkı yine baştan başlıyor. Nazmiye Hanım eşikte duruyor, elinde şapkası. "Belki yarın gece," diyor. Kaybettikleriniz içeride kaldı, ama siz dışarıdasınız. Bazen bu da yeter.' },
  patron: { title: 'Yeni Patron', text: 'Kalem elinizde ağırlaşıyor. Nazmiye Hanım kızının elini tutup kapıdan çıkıyor, bir daha dönüp bakmıyor. Fötr başınıza tam oturuyor. Kulaklarınız hafifçe kaşınıyor. Şükrü eğiliyor: "On üç numaraya yeni müşteri geldi efendim."' },
  basa: { title: 'Yine 03:33', text: 'Şafak bir an görünüyor, sonra gece onu geri yutuyor. Aynı anda uyanıyorsunuz. On üç numaralı masadasınız, önünüzde kimsenin söylemediği bir meyve tabağı var. Garson gülümsüyor: "Tekrar hoş geldiniz efendim."' },
  personel: { title: 'Yaka Kartı', text: 'Son anı da gidince içinizde hafif, ferah bir boşluk oluyor. Garson nazikçe yakanıza bir kart iliştiriyor. Üstündeki isim güzel bir isim. Sizin olmalı. Kapıdan yeni müşteriler giriyor ve siz, neden olduğunu bilmeden, onlara gülümsüyorsunuz.' },
};

// Bedelli başarıların küçük faturaları.
export const COSTS = [
  { text: 'Garson bunu da bir yere yazdı.', hesap: 1 },
  { text: 'Masaya sormadan bir meyve tabağı daha geldi. Ücretli.', hesap: 1 },
  { text: 'Orkestra bunu "istek parça" saydı.', hesap: 1 },
  { text: 'Acısı sonradan çıktı.', can: -1 },
  { text: 'Bir yerlere çarptın. Neyse ki kimse görmedi. Herkes gördü.', can: -1 },
  { text: 'Epey vakit kaybettiniz.', clock: 1 },
  { text: 'Yalnız ayakkabının teki orada kaldı. Neyse, sekersin.' },
  { text: 'Saçına altın bir tutam karıştı. Yakıştı aslında.' },
];

export const OWN = {
  good: ['Kimsenin beklemediği bu hamle tutuyor. Pavyon bile bir an duraklıyor, sonra yol veriyor.', 'Duvarlar "Bunu hiç düşünmemiştik," diye mırıldanıyor. İşe yarıyor.', 'Tuhaf, riskli, tam {A} işi. Ve oluyor!'],
  bad: ['Fikir güzeldi. Uygulama... konuşmayalım.', 'Pavyon planı anlıyor, saygı duyuyor ve bozuyor.', 'Kâğıt üstünde mükemmeldi. Kâğıdı da palto yedi.'],
};

// Her gece biri rastgele gelir. harm: ek hasar olasılığı, clock: gecikme olasılığı, event: olay olasılığı.
export const PERSONAS = [
  { key: 'mualla', name: 'Merhametli Mualla', desc: 'Kıyamaz. Düşeni kaldırır, eline börek verir.', harm: 0, clock: 0.3, event: 0.25, heal: 0.35,
    hi: 'Hoş geldiniz yavrum. Korkulu yerleri yumuşatarak anlatırım, söz.', good: ['Aferin benim kuzuma!', 'Gördün mü, istedin mi oluyor.', 'Maşallah, tahtaya vurun.'], bad: ['Olsun evladım, çorba içeriz geçer.', 'Zar bozuk, sen değil.', 'Ay kıyamam, bir daha at diyeceğim ama kural kural.'] },
  { key: 'nihat', name: 'Gaddar Nihat', desc: 'Acımaz. Zarı masaya değil kalbe atar.', harm: 0.4, clock: 0.5, event: 0.2, heal: 0,
    hi: 'Karakterlerinize bağlanmayın. Ben bağlanmadım.', good: ['Şanslısınız. Bu sefer.', 'Hm. Not aldım.', 'Rahatlamayın.'], bad: ['Mükemmel.', 'Bunu bekliyordum. Dört gözle.', 'Zar yalan söylemez. Ben bazen söylerim.'] },
  { key: 'kadir', name: 'Kaos Kadir', desc: 'Hazırlık yapmadı. Hiçbir şeyi bilmiyor, o da sizinle öğreniyor.', harm: 0.15, clock: 0.35, event: 0.6, heal: 0.1,
    hi: 'Notlarımı kedim yedi. Harika bir gece olacak!', good: ['NE? Oldu mu? OLDU!', 'Bunu planlamıştım. Hayır, planlamadım.', 'Şimdi buraya bir ejderha... yok, tamam, devam.'], bad: ['Bence bu daha komik oldu!', 'Durun, bir tabloya bakacağım. Tablo da yanıyor.', 'Eyvah! Neyse, yeni sahne fikri geldi.'] },
  { key: 'orhan', name: 'Ağlak Orhan', desc: 'Her sahnede ağlar. En çok komik olanlarda.', harm: 0.1, clock: 0.4, event: 0.3, heal: 0.2,
    hi: 'Baştan söyleyeyim, sonunda ağlayacağız. Ben başladım bile.', good: ['Çok... çok güzeldi. Bir dakika. Mendil.', 'Siz birbirinize ne güzel bakıyorsunuz öyle.', 'Bunu torunlarıma anlatacağım.'], bad: ['Hayat da böyle değil mi zaten?', 'Bakamıyorum. Bakıyorum. Bakamıyorum.', 'Bu sahneyi yazarken de ağlamıştım.'] },
];

// Yoldaşların sözleri. Yapay zekâ değil, huyuna göre seçilen hazır replikler.
export const LINES = {
  kabadayi: { hi: 'Dizim tutarsa arkanızdayım.', win: ['Eskiden bunu iki parmakla yapardık. Neyse, güzel.', 'Helal aslanım.'], lose: ['Olur öyle. Kalk, üstünü silkele.', 'Dizim biliyordu zaten.'], chat: ['Ben susarım, bakışım konuşur.', 'Ulus eskiden böyle değildi. Daha kötüydü.', 'Gerekirse ceketi omza atarım. Gerekmesin.'] },
  dolmuscu: { hi: 'Atlayın, yol uzun. Kapıya yaslanmayın.', win: ['Tam gaz! Pardon, tam isabet!', 'İşte bu, yeşil dalga!'], lose: ['Yanlış şerit, dönüyoruz.', 'Bir tekerlek patladı, üç tane daha var.'], chat: ['Navigasyon "geri dönün" diyor, ben "asla" diyorum.', 'Bozuk para var mı? Uğur getirsin.', 'Arkadakiler duydu mu? Uzatın lafı.'] },
  memur: { hi: 'Üç nüsha hâlinde geldim.', win: ['Usulüne uygun. Onaylıyorum.', 'Kaşeliyorum bunu.'], lose: ['Evrak eksikti, belliydi.', 'Tutanak tutuyorum. Üzülerek.'], chat: ['Bu hayaletin çalışma izni var mı?', 'Dilekçeyle çözülmeyecek lanet görmedim.', 'Mesai bitti ama vicdan bitmedi.'] },
  assolist: { hi: 'Işığı bana çevirin, gerisi kolay.', win: ['Alkış! Kendime de, sana da.', 'İşte sahne diye buna derim.'], lose: ['Kirpiğim düştü, moralim düşmedi.', 'Şov devam eder canım.'], chat: ['Bu akustikle ağlanır da şarkı söylenmez.', 'Afişte adım üstteydi. Bilin istedim.', 'Bir kadeh su, limonlu, dramatik.'] },
  falci: { hi: 'Geleceğinizi gördüm. Neyse, siz oturun.', win: ['Fincanda çıkmıştı bu.', 'Üç vakit demiştim, bir vakitte oldu.'], lose: ['Bunu da görmüştüm. Söyleyemedim.', 'Telve dibe çöktü canım.'], chat: ['Bir yol görüyorum. Dolmuş yolu.', 'İçiniz kabarmış. Karpuzdandır.', 'Dikkat edin, birinin şapkası çok şey saklıyor.'] },
  klavyeci: { hi: 'Akort yaptım. Yani denedim.', win: ['Buna riff yazarım!', 'Tellerim diken diken oldu!'], lose: ['Yanlış nota yoktur abi, caz vardır.', 'Tel koptu, ruh kopmasın.'], chat: ['Sessizlik de bir ritimdir. Kötü bir ritim.', 'Şu saz bana baktı. Yemin ederim.', 'Misket çalayım mı? Çalmayayım mı? Çalıyorum.'] },
  utku: { hi: 'Bende çalışıyordu. Hadi bakalım.', win: ['İlk denemede çalıştı. Bu beni korkutuyor.', 'Dokunmayın, çalışıyor!'], lose: ['Bu bir hata değil, özellik.', 'Geri alıyorum. Geri alınmıyor.'], chat: ['Şu saati kapatıp açsak mı?', 'Cuma akşamı buraya gelmek de cuma akşamı canlıya çıkmak gibi.', 'Bu mekânın bir test ortamı yok mu?'] },
  mert: { hi: 'Piyasa bu gece bizden yana. Bence.', win: ['Tavan yaptık!', 'Demiştim, dipten girdik.'], lose: ['Panik yok, bu bir düzeltme.', 'Uzun vadede kârdayız. Çok uzun vadede.'], chat: ['Babam ararsa buradayım demeyin.', 'Karpuz tabağına yatırım yapılır mı? Buradaki fiyatla yapılır.', 'Eskiden bu masada para saçardım. Şimdi yerdekilere bakıyorum.'] },
  gorkem: { hi: 'İç mekân, gece, pavyon. Biz gireriz.', win: ['İşte bunu yazarım!', 'Kimse inanmaz ama jeneriğe koyarım.'], lose: ['Bu sahne kesilir zaten.', 'Dramatik yapı için gerekliydi.'], chat: ['Bir peçete daha alabilir miyim? İkinci perde bitmedi.', 'Yapımcı aradı. Para yokmuş ama yeni iş varmış.', 'Annem sorarsa paramı aldım.'] },
  alpay: { hi: 'Binin, bu sefer ücret benden. Yani patrondan.', win: ['Tek seferde indirdik!', 'Yol açık, bas gitsin!'], lose: ['Stop ettik. Bir iteleyin.', 'Bu dolmuş benimken böyle yapmazdı.'], chat: ['Şu şarkıyı bir daha çalsalar... Yok, çalmasınlar.', 'Herkes evine gidince sokak çok uzun oluyor.', 'Assolist bana "Dolmuşçu Bey" derdi. Yine de derdi.'] },
  enes: { hi: 'Burada görevli olarak bulunuyorum. Dört yıldır.', win: ['Kayıtlara geçti!', 'Kurallara uygun bir mucize.'], lose: ['Bunu rapora yazmayacağım.', 'Ceza kesmem gerekirdi. Kesmedim.'], chat: ['Bu ikramın fişi var mı? Merakımdan soruyorum.', 'Raporu yarın veririm. Yarın dedim, hangi yarın demedim.', 'Evde ses yok. Burada en azından bas var.'] },
  onur: { hi: 'Selamünaleyküm! Leblebi getirdim, herkese yeter.', win: ['Hesaplamıştım! Neyi hesapladığımı unuttum ama!', 'Oldu mu? Ben mi yaptım? Anneme söyleyeyim!'], lose: ['Projeyi ters tutmuşum.', 'Teoride olmuştu bu.'], chat: ['Garson bey ikram dedi, ne iyi insan!', 'Düğüne hepiniz davetlisiniz. Gelin gelince tarihi söylerim.', 'Çorum\'da olsa bu masaya leblebi bedava gelirdi.'] },
  emirhan: { hi: 'Hoş geldiniz, ne alır... Pardon, ben de geliyorum.', win: ['Derlendi! Yani oldu!', 'Bunu özgeçmişime yazıyorum.'], lose: ['Tepsiyi düşürmedim, o da bir şey.', 'Olumsuz dönüş aldık. Alışkınım.'], chat: ['Junior arıyorlar, beş yıl deneyim istiyorlar. Garsonlukta beş gün yetti.', 'Annem ararsa toplantıdayım.', 'Adisyonu ben yazsaydım hatasız olurdu. O yüzden bana yazdırmıyorlar.'] },
  zumrut: { hi: 'Anlat canım, dinliyorum. Ama yürürken anlat.', win: ['Sende iş varmış canım.', 'Ben sana inanmıştım zaten.'], lose: ['Üzülme, daha kötülerini masamda ağırladım.', 'Gel, yaslan şöyle.'], chat: ['Herkes derdini anlatır, kimse adımı sormaz.', 'Vişne suyu alır mısın? Şarap de, bozma.', 'Patron güldüğünde değil, sustuğunda kork.'] },
  gulseren: { hi: 'Hesabı ben tutarım, siz canınızı tutun.', win: ['Artı hanesine yazdım.', 'Bak bu kâr işte.'], lose: ['Zarar yazdım ama kalemi bastırmadım.', 'Amortismandan düşeriz evladım.'], chat: ['Otuz yıldır kasadayım, bir gün denk gelmedi.', 'Kimse bana veresiye hayat vermedi.', 'Üşüdüysen şal var. Leoparlı ama sıcak.'] },
  sibel: { hi: 'Topuklularım hazır. İkisi de.', win: ['Oley! Zilleri takıyorum!', 'İşte bu, kıvırdık!'], lose: ['Düştüysek figürdü o.', 'Hadi kalk, müzik bitmedi.'], chat: ['Kapı kilitliyse sorun kapının.', 'Yirmi yıldır dans ediyorum, bir kere de ben oturayım.', 'Şu perdeyi devirsem mi?'] },
  nergis: { hi: 'Paltonuzu alayım mı? Yok, siz tutun, burada tehlikeli.', win: ['Yaşasın! Fişini saklıyorum bu anın!', 'Biliyordum, biliyordum!'], lose: ['Ağlamayın, ben başlarsam durmam.', 'Bu da askıya asılır, geçer.'], chat: ['Bazı paltolar geceleri şarkı söylüyor. Sopranosu gri olan.', 'Kaybettiğiniz bir şey varsa bana söyleyin. Belki asılıdır.', 'Sabahı görürsek simit benden.'] },
};
export const ADVICE = {
  bilek: ['Bence fazla düşünme, giriş.', 'Bu iş bilek ister.'], racon: ['Tatlı dille çözülür bu.', 'Konuşan kazanır burada.'],
  kafa: ['Dur, bir bakalım. Bir numara var bunda.', 'Akıl akıldan üstündür, aklını kullan.'], yurek: ['Yüreğinle yap bunu.', 'Korkma, dürüst ol.'],
};
