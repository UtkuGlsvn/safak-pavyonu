// Rastgele isimler. Oyuncu takma adları kimsenin gerçek adı değildir; sunucu sınırı 24 harf.
import { lang } from './dil.js';
const FIRST = ['Uykusuz', 'Hesapsız', 'Efkarlı', 'Kadife', 'Neon', 'Gececi', 'Dertli', 'Şanslı', 'Kayıp', 'Limonlu', 'Fiyakalı', 'Sessiz', 'Çakırkeyif', 'Meteliksiz', 'Simli', 'Kaçak', 'Romantik', 'Paslı', 'Veresiye', 'Ulus\'lu'];
const LAST = ['Leblebi', 'Mikrofon', 'Kravat', 'Şalgam', 'Dolmuş', 'Baykuş', 'Fıstık', 'Çakmak', 'Tombala', 'Darbuka', 'Terlik', 'Simit', 'Kedi', 'Duble', 'Papyon', 'Kestane', 'Tabure', 'Rimel', 'Zurna', 'Anahtar'];
const JOBS = ['Tombalacı', 'Çiçekçi', 'Taksici', 'Udi', 'Midyeci', 'Kameracı', 'Hakem', 'Komşu', 'Kemancı', 'Boyacı', 'Bozacı', 'Plakçı'];
const PEOPLE = ['Rüstem', 'Hikmet', 'Şaban', 'Necla', 'Fikret', 'Saadet', 'Bahri', 'Rıfat', 'Cemile', 'Muammer', 'Türkan', 'Zeki'];
const EN = {
  first: ['Sleepless', 'Tabless', 'Sorrowful', 'Velvet', 'Neon', 'Nocturnal', 'Moody', 'Lucky', 'Lost', 'Lemony', 'Dapper', 'Silent', 'Tipsy', 'Broke', 'Glittery', 'Runaway', 'Romantic', 'Rusty', 'Unpaid', 'Downtown'],
  last: ['Chickpea', 'Microphone', 'Necktie', 'Turnip', 'Minibus', 'Owl', 'Pistachio', 'Lighter', 'Bingo', 'Bongo', 'Slipper', 'Bagel', 'Cat', 'Double', 'Bow Tie', 'Chestnut', 'Barstool', 'Mascara', 'Clarinet', 'Key'],
  job: ['Bingo Seller', 'Florist', 'Cabbie', 'Lutenist', 'Mussel Seller', 'Cameraman', 'Referee', 'Neighbour', 'Fiddler', 'Painter', 'Barkeep', 'DJ'],
};
const [first, last, job] = lang === 'en' ? [EN.first, EN.last, EN.job] : [FIRST, LAST, JOBS];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
// Aynı ismi üst üste vermez.
const other = (make) => (last) => { let n; do n = make(); while (n === last); return n; };
export const nickname = other(() => `${pick(first)} ${pick(last)}`);
export const stranger = other(() => `${pick(job)} ${pick(PEOPLE)}`);
