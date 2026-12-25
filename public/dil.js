// Tarayıcının dili. Herkes kendi ekranının dilini seçer; aynı masada iki dil birlikte oynanabilir.
import { translator } from './ceviri.js';
const KEY = 'safak-pavyonu-dil';
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
export const lang = read() === 'en' ? 'en' : 'tr';
export const tr = lang === 'en' ? translator((await import('./en.js')).default) : (s) => s;
// Çizim ve oturum kodu tek dille çalışır; değişince sayfa yenilenir, oturum yerinde durur.
export function switchLang() {
  try { localStorage.setItem(KEY, lang === 'en' ? 'tr' : 'en'); } catch { return; }
  location.reload();
}
if (typeof document !== 'undefined') {
  document.documentElement.lang = lang;
  if (lang === 'en') document.title = 'Şafak Pavyonu: an online tabletop RPG set in Ankara';
}
