// Rastgele isimler. Oyuncu takma adları kimsenin gerçek adı değildir; sunucu sınırı 24 harf.
const FIRST = ['Uykusuz', 'Hesapsız', 'Efkarlı', 'Kadife', 'Neon', 'Gececi', 'Dertli', 'Şanslı', 'Kayıp', 'Limonlu', 'Fiyakalı', 'Sessiz', 'Çakırkeyif', 'Meteliksiz', 'Simli', 'Kaçak', 'Romantik', 'Paslı', 'Veresiye', 'Ulus\'lu'];
const LAST = ['Leblebi', 'Mikrofon', 'Kravat', 'Şalgam', 'Dolmuş', 'Baykuş', 'Fıstık', 'Çakmak', 'Tombala', 'Darbuka', 'Terlik', 'Simit', 'Kedi', 'Duble', 'Papyon', 'Kestane', 'Tabure', 'Rimel', 'Zurna', 'Anahtar'];
const JOBS = ['Tombalacı', 'Çiçekçi', 'Taksici', 'Udi', 'Midyeci', 'Kameracı', 'Hakem', 'Komşu', 'Kemancı', 'Boyacı', 'Bozacı', 'Plakçı'];
const PEOPLE = ['Rüstem', 'Hikmet', 'Şaban', 'Necla', 'Fikret', 'Saadet', 'Bahri', 'Rıfat', 'Cemile', 'Muammer', 'Türkan', 'Zeki'];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
// Aynı ismi üst üste vermez.
const other = (make) => (last) => { let n; do n = make(); while (n === last); return n; };
export const nickname = other(() => `${pick(FIRST)} ${pick(LAST)}`);
export const stranger = other(() => `${pick(JOBS)} ${pick(PEOPLE)}`);
