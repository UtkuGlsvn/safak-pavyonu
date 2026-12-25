import { STATS, TYPES, MAX_BOTS } from './types.js';
import { face, faceFor, shortName, WHO } from './avatars.js';
import { MAPS, SPOTS } from './maps.js';
import { TALES, HELP, nextStep } from './yardim.js';
import { nickname, stranger } from './isimler.js';
import { music, toggle, mood, duck } from './muzik.js';
import * as ses from './ses.js';
import { lang, tr, switchLang } from './dil.js';

const root = document.getElementById('root');
const NS = 'http://www.w3.org/2000/svg';
const TIERS = { legend: 'Efsane!', full: 'Helal!', cost: 'Olur, ama...', fail: 'Eyvah.', shame: 'Rezalet!' };
/* ---------- küçük yardımcılar ---------- */
// Yazılar burada seçili dile çevrilir; oyuncuların yazdığı metin raw() ile olduğu gibi kalır.
const TEXT = new Set(['title', 'aria-label', 'placeholder']);
const raw = (text) => document.createTextNode(text);
function h(tag, props = {}, ...kids) {
  const [name, ...cls] = tag.split('.');
  const el = document.createElement(name || 'div');
  if (cls.length) el.className = cls.join(' ');
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'c') el.style.setProperty('--c', v);
    else if (k === 'value') el.value = v;
    else el.setAttribute(k, v === true ? '' : TEXT.has(k) ? tr(v) : v);
  }
  el.append(...kids.flat(9).filter((x) => x != null && x !== false).map(tr));
  return el;
}
function s(tag, props = {}, ...kids) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(props)) if (v != null) el.setAttribute(k, k === 'aria-label' ? tr(v) : v);
  el.append(...kids.filter(Boolean));
  return el;
}
function avatar(key, cls = '', mood) {
  const el = h(`span.av${cls}`, { 'aria-hidden': 'true' });
  el.innerHTML = `<svg viewBox="0 0 100 100">${face(key, mood) ?? ''}</svg>`;
  return el;
}
// İnce çizgili simgeler, 24x24.
const REPO = 'https://github.com/UtkuGlsvn/safak-pavyonu';
const ICONS = {
  kod: 'M8.500 7 3.500 12l5 5M15.500 7l5 5-5 5M13.500 4.500l-3 15',
  sahne: 'M4 5h16M5 5v14M19 5v14M5 5c0 6 3 9 6 10M19 5c0 6-3 9-6 10M3 19h18',
  defter: 'M6 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1zM5 17a2 2 0 0 1 2-2h12M9 8h6',
  kart: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM12 7.500a2.300 2.300 0 1 0 0 4.600 2.300 2.300 0 0 0 0-4.600M8 17c.5-2 2-3 4-3s3.500 1 4 3',
  fis: 'M6 3h12v18l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500L6 21zM9 8h6M9 12h6',
  kopya: 'M9 9h10v11H9zM5 15V4h10',
  tamam: 'M5 13l4 4L19 7',
  carpi: 'M6 6l12 12M18 6L6 18',
  harita: 'M9 4L3 6.500v13L9 17l6 3 6-2.500v-13L15 7 9 4zM9 4v13M15 7v13',
  buyut: 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7',
  kucult: 'M20 10h-6V4M14 10l7-7M4 14h6v6M10 14l-7 7',
  bilgi: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 7.600v.1',
  kapa: 'M14 6l-6 6 6 6M19 5v14',
  ac: 'M10 6l6 6-6 6M5 5v14',
  soru: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.3-1 .8-1 1.700M12 16.800v.1',
  zar: 'M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8.500 8.500v.1M15.500 8.500v.1M12 12v.1M8.500 15.500v.1M15.500 15.500v.1',
  mik: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7',
  nota: 'M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM19 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z',
  cik: 'M14 4H6v16h8M11 12h9M17 8.500l3.500 3.500-3.500 3.500',
};
const icon = (name) => { const el = h('span.icon', { 'aria-hidden': 'true' }); el.innerHTML = `<svg viewBox="0 0 24 24"><path d="${ICONS[name]}"/></svg>`; return el; };
// Müzik düğmesi: üst barda yalnızca simge, kapıda yazılı.
const soundText = () => tr(music.on ? 'Müziği kapat' : 'Müziği aç');
const soundBtn = (cls, text) => h(`button.sound${cls}${music.on ? '.on' : ''}`, { type: 'button', 'data-k': 'sound', title: soundText(), 'aria-label': soundText(), onclick: toggle }, icon('nota'), text && h('span', {}, soundText()));
music.change = (on) => {
  for (const b of document.querySelectorAll('.sound')) {
    b.classList.toggle('on', on); b.title = soundText(); b.setAttribute('aria-label', soundText());
    const t = b.querySelector('span:not(.icon)'); if (t) t.textContent = soundText();
  }
};
// Yanındaki kutuya rastgele bir isim yazar.
const nameDice = (input, make) => h('button.btn.quiet.dice', { type: 'button', title: 'Rastgele isim', 'aria-label': 'Rastgele isim', onclick: () => { input.value = make(input.value); } }, icon('zar'));
const sign = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
const pips = (n, max, cls = '') => h(`span.pips${cls}`, { role: 'img', 'aria-label': `${n} / ${max}` }, Array.from({ length: max }, (_, i) => h(i < n ? 'i.on' : 'i')));
const any = (a) => a[Math.floor(Math.random() * a.length)];

let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = tr(msg); t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 3200);
}
// Yalnızca verisi değişen paneli yeniden çizer; odağı ve kaydırmayı korur.
function paint(el, key, build) {
  key = JSON.stringify(key);
  if (el._key === key) return;
  el._key = key;
  const focus = el.contains(document.activeElement) ? document.activeElement.dataset.k : null;
  const top = el.scrollTop;
  el.replaceChildren(...[build()].flat(9).filter(Boolean));
  el.scrollTop = top;
  if (focus) el.querySelector(`[data-k="${CSS.escape(focus)}"]`)?.focus();
}

/* ---------- oturum ---------- */
const KEY = 'safak-pavyonu';
// Oyunun eski adıyla kaydedilmiş oturumları yeni ada taşır.
for (const box of ['localStorage', 'sessionStorage']) for (const end of ['', '-yardim']) {
  try { const s = window[box], old = s.getItem(`altin-kulak${end}`); if (old) { s.getItem(KEY + end) ?? s.setItem(KEY + end, old); s.removeItem(`altin-kulak${end}`); } } catch { /* depolama kapalı */ }
}
let session = null, state = null, ui = null, lastRoll = null, stream = null, credit = false;
const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const tabSaved = () => { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } };

async function post(url, body) {
  let r;
  try {
    r = await fetch(url, { method: 'POST', body: JSON.stringify(body), headers: { 'X-Dil': lang, ...(session && { Authorization: `Bearer ${session.token}` }) } });
  } catch { throw new Error('Bağlantı yok. İnternetini kontrol et.'); }
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || 'Bir şey ters gitti.');
  return data;
}
const act = (move, extra = {}) => post('/api/action', { move, ...extra }).then(() => true, (e) => { toast(e.message); return false; });

function enter(sess) {
  session = sess;
  sessionStorage.setItem(KEY, JSON.stringify(sess));
  localStorage.setItem(KEY, JSON.stringify(sess));
  history.replaceState(null, '', location.pathname);
  listen();
}
function leave(msg, forget) {
  ses.hangup(false);
  stream?.abort(); stream = null;
  sessionStorage.removeItem(KEY);
  if (forget && saved()?.token === session?.token) localStorage.removeItem(KEY);
  document.querySelector('.help')?.close();
  mood('adisyon');
  session = state = ui = lastRoll = null;
  door();
  if (msg) toast(msg);
}
async function listen() {
  const ac = stream = new AbortController();
  let lost = false;
  while (stream === ac) {
    try {
      const r = await fetch('/api/stream', { headers: { 'X-Dil': lang, Authorization: `Bearer ${session.token}` }, signal: ac.signal });
      if (r.status === 401) return leave('Bu masa artık yok ya da masadan kaldırıldın.', true);
      if (!r.ok) throw new Error();
      if (lost) { toast('Tekrar bağlandın.'); lost = false; }
      const reader = r.body.pipeThrough(new TextDecoderStream()).getReader();
      let buf = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += value;
        for (let i; (i = buf.indexOf('\n\n')) >= 0;) {
          const msg = buf.slice(0, i); buf = buf.slice(i + 2);
          if (msg.startsWith('event: kicked')) return leave('GM seni masadan kaldırdı.', true);
          if (msg.startsWith('event: hello')) ses.hello(msg.split('data: ')[1]);
          else if (msg.startsWith('event: signal')) ses.receive(JSON.parse(msg.split('\ndata: ')[1]));
          if (msg.startsWith('data: ')) { state = JSON.parse(msg.slice(6)); render(); }
        }
      }
    } catch (e) { if (ac.signal.aborted) return; }
    if (!lost && stream === ac) { toast('Bağlantı koptu, tekrar deneniyor...'); lost = true; }
    await new Promise((ok) => setTimeout(ok, 1500));
  }
}

/* ---------- kapı ---------- */
const garland = () => h('div.garland', { 'aria-hidden': 'true' }, Array.from({ length: 24 }, (_, i) => h('i', { style: `--i:${i}` })));
function door() {
  const back = saved();
  const code = decodeURIComponent(location.hash.slice(1)).slice(0, 5).toUpperCase();
  const go = async (url, needCode) => {
    if (!name.reportValidity()) return;
    if (needCode && !codeIn.value.trim()) { codeIn.focus(); return toast('Masa kodunu yaz.'); }
    form.classList.add('busy');
    try { enter(await post(url, { name: name.value, code: codeIn.value })); } catch (err) { toast(err.message); form.classList.remove('busy'); }
  };
  const name = h('input', { required: true, maxlength: 24, autocomplete: 'nickname', placeholder: 'Sana ne diyelim?', 'aria-label': 'Adın' });
  const codeIn = h('input.kod', { maxlength: 5, value: code, autocomplete: 'off', autocapitalize: 'characters', placeholder: 'KOD', 'aria-label': 'Masa kodu' });
  const solo = h('button.btn.big', { type: 'button', onclick: () => go('/api/solo') }, 'Tek başına oyna');
  const form = h('form.ticket', { onsubmit: (e) => { e.preventDefault(); go(codeIn.value.trim() ? '/api/join' : '/api/solo', !!codeIn.value.trim()); } },
    back && h('button.btn.mint', { type: 'button', onclick: () => enter(back) }, `${back.code} masasına dön`),
    h('div.field', {}, 'Adın', h('div.row', {}, name, nameDice(name, nickname))),
    !code && [solo, h('p.hint', {}, 'Rastgele bir GM ve yanına alacağın yoldaşlarla. İstersen arkadaşın da kodla katılır.')],
    h('div.field', {}, 'Davet kodun mu var?', h('div.row', {}, codeIn, h(code ? 'button.btn' : 'button.btn.quiet', {}, 'Masaya otur'))),
    code ? h('button.link', { type: 'button', onclick: () => go('/api/solo') }, 'Tek başına oyna') : null,
    h('button.link', { type: 'button', onclick: () => go('/api/rooms') }, 'GM ben olacağım, masa aç'));
  const neon = h('div.sign');
  neon.innerHTML = `<svg viewBox="0 0 560 352" role="img" aria-label="Şafak Pavyonu">
    <path class="tube g" d="M66 124h260M138 124a58 58 0 0 1 116 0M196 40V14M137 65 118 46M255 65l19-19M112 100 88 90M280 100l24-10"/>
    <text x="0" y="268">Şa<tspan class="bad">f</tspan>ak</text><text class="sub" x="6" y="346">PAVYONU · ULUS · 03:33</text></svg>`;
  const person = ([id, t]) => h('li', { c: t.color }, avatar(id, '.big'), h('h3', {}, t.name), h('b', {}, t.job), h('p', {}, t.pitch));
  const all = Object.entries(TYPES);
  root.replaceChildren(h('div.door', {}, garland(),
    h('div.front', {},
      h('div', {}, neon, h('p.lead', {}, 'Ankara\'da bir pavyon var, girmesi bedava. Saat hep 03:33 ve hesap anılarla ödeniyor. Hatırladığın her şeyi kaybetmeden sabahı getir.'), h('div.bar', {}, soundBtn('.btn.quiet.small', true), langBtn('.btn.quiet.small'))),
      form),
    h('div.crowd', { 'aria-hidden': 'true' }, all.map(([id], i) => avatar(id, i % 2 ? '.up' : '')))),
    h('div.about', {}, h('div', {},
      h('h2', {}, 'İki farklı gece'),
      h('ul.nights', {}, h('li', {}, avatar('sukru', '.big'), h('div', {}, h('h3', {}, 'Adisyon'), h('p', {}, 'Gerçekçi pavyon gecesi. İkram sandığın her şey hesaba yazılır. İçtikçe cesaretin artar, adisyonu okuyamaz olursun.'))),
        h('li', {}, avatar('zerrin', '.big'), h('div', {}, h('h3', {}, '03:33'), h('p', {}, 'Karanlık masal. Hesabı ödeyemeyenler 13 numaralı masaya alınır ve orada para geçmez.')))),
      h('h2', {}, 'Nasıl oynanır?'),
      h('ul.rules', {},
        h('li', {}, h('h3', {}, 'Ne yapacağını seç, zarı at'), h('p', {}, 'Zarın üstüne karakterinin özelliği eklenir. Sonuç helal, "olur ama..." ya da eyvah olur.')),
        h('li', {}, h('h3', {}, 'Sıkışırsan risk al'), h('p', {}, 'Bir zar fazla atar, kötüsünü saymazsın. Bedeli Adisyon\'da ayıklığın, 03:33\'te hesabın olur.')),
        h('li', {}, h('h3', {}, 'Sabahı getir'), h('p', {}, 'Bir gecede paran, öbüründe anıların tükenir. İkisinde de mesele, içeri girdiğin gibi çıkabilmek.'))),
      h('h2', {}, 'Masaya oturanlar'), h('ul.crew.five', {}, all.filter(([, t]) => !t.house).map(person)),
      h('h2', {}, 'Pavyonun kadınları'), h('p.under', {}, 'Bu geceyi ayakta tutanlar. Onlarla oynayabilir ya da birini yoldaş alabilirsin.'),
      h('ul.crew.four', {}, all.filter(([, t]) => t.house).map(person)))), footer());
}

/* ---------- karakter ---------- */
function create() {
  const holder = (id) => state.players.find((p) => p.char?.type === id && !p.bot);
  let type = Object.keys(TYPES).find((id) => !holder(id)), busy = false, all = false;
  const total = Object.keys(TYPES).length;
  const more = h('button.btn.quiet.more', { type: 'button', onclick: () => { all = !all; trim(); } });
  const cards = h('div.pick', { id: 'karakterler' }), sheet = h('div.sheet');
  // Kapalıyken geniş ekranda bir, dar ekranda iki sıra görünür; seçili karakter hep listede kalır.
  const trim = () => {
    const cols = getComputedStyle(cards).gridTemplateColumns.split(' ').length, room = cols * (cols < 6 ? 2 : 1), at = Object.keys(TYPES).indexOf(type);
    [...cards.children].forEach((b, i) => b.classList.toggle('gone', !all && i !== at && i >= (at < room ? room : room - 1)));
    more.textContent = tr(all ? 'Daha az göster' : `Hepsini gör (${total})`);
    more.setAttribute('aria-expanded', String(all));
  };
  const drawCards = () => {
    const focus = cards.contains(document.activeElement);
    cards.replaceChildren(...Object.entries(TYPES).map(([id, x]) => h('button', { c: x.color, 'aria-pressed': String(id === type), disabled: !!holder(id), onclick: () => { type = id; drawCards(); drawSheet(); } },
      avatar(id), h('span', {}, x.name), h('small', {}, holder(id) ? `${holder(id).name} aldı` : x.job))));
    trim();
    if (focus) cards.querySelector('[aria-pressed=true]').focus();
  };
  const drawSheet = () => {
    const t = TYPES[type];
    sheet.style.setProperty('--c', t.color);
    sheet.replaceChildren(avatar(type, '.huge'),
      h('div', {}, h('h2', {}, t.name), h('p.pitch', {}, t.pitch),
        h('div.mods', {}, Object.entries(STATS).map(([k, x]) => h('span', {}, h('b', {}, sign(t.stats[k])), x.name))),
        h('p', {}, h('b', {}, 'Derdi: '), t.dert), h('p', {}, h('b', {}, `${tr(t.skill.name)}: `), t.skill.text), h('p', {}, h('b', {}, 'Cebinde: '), t.item)),
      h('div', {}, h('h3', {}, 'Kaybetmek istemediğin üç anı'), h('ul.mems', {}, t.memories.map((m) => h('li', {}, m))),
        h('button.btn.big', { onclick: async (e) => {
          if (busy) return; busy = true; e.target.disabled = true;
          if (!await act('character', { type })) { busy = false; e.target.disabled = false; }
        } }, `${t.name} olarak gir`)));
  };
  drawCards(); drawSheet();
  root.replaceChildren(h('div.create', {}, h('h1', {}, 'Bu gece kim oluyorsun?'), h('p', {}, state.intro), cards, more, sheet), footer());
  more.setAttribute('aria-controls', 'karakterler');
  trim();
  let wide = 0;
  new ResizeObserver(([e]) => { if (e.contentRect.width !== wide) { wide = e.contentRect.width; trim(); } }).observe(cards);
  scrollTo(0, 0);
  create.sync = () => { if (holder(type) && !busy) { type = Object.keys(TYPES).find((id) => !holder(id)); drawSheet(); } drawCards(); };
}

// Düğmede öbür dilin adı yazar.
const langBtn = (cls) => h(`button${cls}`, { type: 'button', 'data-k': 'lang', lang: lang === 'en' ? 'tr' : 'en', onclick: switchLang }, lang === 'en' ? 'Türkçe' : 'English');
const footer = () => h('footer.alt', {}, h('a', { href: REPO, target: '_blank', rel: 'noopener', 'aria-label': 'utkuglsvn, projenin kodu, yeni sekmede açılır' }, 'utkuglsvn', h('span', { 'aria-hidden': 'true' }, '→'), icon('kod'), 'kod'), langBtn('.link'));

/* ---------- yardım ---------- */
const HELP_SEEN = `${KEY}-yardim`;
function help() {
  if (!state || document.querySelector('.help[open]')) return;
  document.querySelector('.help')?.remove();
  const keys = state.auto ? (isNight() ? ['adisyon', '0333'] : ['0333', 'adisyon']) : [state.you.gm ? 'gm' : 'oyuncu'];
  const rich = (t) => tr(t).split('**').map((x, i) => (i % 2 ? h('b', {}, x) : x));
  const body = h('div.help-body'), tabs = h('div.help-tabs', { role: 'group', 'aria-label': 'Hangi gece' });
  const show = (key) => {
    for (const b of tabs.children) b.setAttribute('aria-pressed', String(b.dataset.key === key));
    body.replaceChildren(...HELP[key][1].map(([title, items]) => h('section', {}, h('h3', {}, title), items.length > 1 ? h('ul', {}, items.map((x) => h('li', {}, rich(x)))) : h('p', {}, rich(items[0])))));
    body.scrollTop = 0;
  };
  if (keys.length > 1) tabs.append(...keys.map((k) => h('button', { type: 'button', 'data-key': k, onclick: () => show(k) }, HELP[k][0])));
  const d = h('dialog.help', { 'aria-labelledby': 'yardim-baslik', onclose: () => d.remove(), onclick: (e) => { if (e.target === d) d.close(); } },
    h('div.help-in', {}, h('h2', { id: 'yardim-baslik' }, 'Nasıl oynanır?'),
      h('div.now', {}, h('b', {}, 'Şimdi ne yapmalısın?'), h('p', {}, nextStep(state))),
      keys.length > 1 && tabs, body,
      h('div.help-end', {}, h('button.btn', { type: 'button', autofocus: true, onclick: () => d.close() }, 'Anladım'))));
  show(keys[0]);
  document.body.append(d);
  d.showModal();
  try { localStorage.setItem(HELP_SEEN, '1'); } catch { /* depolama kapalıysa her seferinde açılır */ }
}
// Hikâye tanıtımı: okuyan buradan da seçebilir.
function aboutTale(t) {
  document.querySelector('.help')?.remove();
  const chosen = state.auto.story === t.key;
  const d = h('dialog.help', { 'aria-labelledby': 'masal-baslik', onclose: () => { d.remove(); ui?.tale?.querySelector(`[data-k=d${t.key}]`)?.focus(); }, onclick: (e) => { if (e.target === d) d.close(); } },
    h('div.help-in', {}, h('div', {}, h('h2', { id: 'masal-baslik' }, t.name), h('p.alt-baslik', {}, t.sub)),
      h('div.help-body', {}, t.more.map(([title, ps]) => h('section', {}, h('h3', {}, title), ps.map((x) => h('p', {}, x))))),
      h('div.help-end', {}, h('button.btn', { type: 'button', autofocus: true, disabled: chosen, onclick: () => { d.close(); act('story', { key: t.key }); } }, chosen ? 'Seçili hikâye' : 'Bu hikâyeyi seç'),
        h('button.btn.quiet', { type: 'button', onclick: () => d.close() }, 'Kapat'))));
  document.body.append(d); d.showModal();
}
const helpSeen = () => { try { return !!localStorage.getItem(HELP_SEEN); } catch { return false; } };

/* ---------- masa ---------- */
// "Adisyon" hikâyesi kendi göstergelerini kullanır: cüzdan, ayıklık, itibar, efkar.
const isNight = () => state.auto?.story === 'adisyon';
function build() {
  const gm = state.you.gm;
  const u = { gm, top: h('header.top'), left: h('aside.left'), strip: h('div.strip', { role: 'status', 'aria-label': 'Durum' }), voice: h('div.voice', { role: 'group', 'aria-label': 'Sesli sohbet' }), slip: h('div'), info: h('div.info', { role: 'tooltip' }), badge: h('em.badge'), log: h('ol'), tokens: new Map() };
  u.tale = !gm && state.auto ? h('div.tale', { 'aria-live': 'polite' }) : null;
  u.bg = s('g'); u.layer = s('g');
  const clip = s('clipPath', { id: 'yuz' }, s('circle', { cx: 50, cy: 50, r: 50 })), frame = s('clipPath', { id: 'cerceve' }, s('rect', { width: 1000, height: 640, rx: 34 }));
  u.bg.setAttribute('clip-path', 'url(#cerceve)');
  u.svg = s('svg', { viewBox: '0 0 1000 640', role: 'group', 'aria-label': 'Sahne haritası' }, s('defs', {}, clip, frame), u.bg, u.layer);
  u.zoom = u.tale && h('button.zoom', { type: 'button', onclick: () => zoomMap() });
  u.fold = u.tale && h('button.fold-map', { type: 'button', onclick: () => foldMap(!shut.has('harita')) });
  u.stage = h('div.stage', { onkeydown: (e) => { if (e.key === 'Escape' && !u.pin) zoomMap(false, u); } }, u.svg, u.zoom, u.fold, u.info);
  if (u.zoom) { zoomMap(false, u); foldMap(shut.has('harita'), u); }
  watchMap(u);
  u.scroll = h('div.log', { tabindex: '0', 'aria-label': 'Oyun günlüğü' }, h('h2', {}, `MASA ${state.code}`), u.log);
  const text = h('input', { name: 'text', maxlength: 600, autocomplete: 'off', placeholder: gm ? 'Anlat ya da konuş' : 'Bir şey söyle', 'aria-label': 'Mesaj' });
  u.as = gm && h('select', { 'aria-label': 'Kim konuşuyor' });
  u.secret = gm && h('input', { type: 'checkbox' });
  const form = h('form.say-form', { onsubmit: async (e) => {
    e.preventDefault();
    const v = text.value.trim(); if (!v) return;
    text.value = '';
    if (!await act('say', { text: v, as: u.as?.value || '' }) && !text.value) text.value = v;
  } },
    u.as, h('div.line', {}, text, h('button.btn', {}, 'Yolla')),
    h('div.dicebar', {}, [4, 6, 8, 10, 12, 20, 100].map((n) => h('button', { type: 'button', 'aria-label': `${n} yüzlü zar at`, onclick: () => act('dice', { sides: n, secret: !!u.secret?.checked }) }, `d${n}`))),
    gm && h('label.check', {}, u.secret, 'Bu zarları yalnızca ben göreyim'));
  u.tabs = h('nav.tabs', { 'aria-label': 'Bölümler' }, [['mid', 'Sahne', 'sahne'], ['left', gm ? 'GM defteri' : 'Kartım', gm ? 'defter' : 'kart'], ['right', 'Adisyon', 'fis']].map(([id, name, ic]) => h('button', { 'aria-pressed': String(id === 'mid'), onclick: (e) => {
    u.el.dataset.tab = id;
    for (const b of u.tabs.querySelectorAll('[aria-pressed]')) b.setAttribute('aria-pressed', String(b === e.currentTarget));
    if (id === 'right') u.scroll.scrollTop = 1e9;
  } }, icon(ic), h('span', {}, name), id === 'right' && u.badge)), h('button', { onclick: help, 'aria-haspopup': 'dialog' }, icon('soru'), h('span', {}, 'Yardım')));
  u.el = h(state.auto ? 'div.table.auto' : 'div.table', { 'data-tab': 'mid' }, u.top, u.left, h('section.mid', { 'aria-label': 'Sahne' }, u.stage, u.strip, u.voice, u.tale), h('section.right', { 'aria-label': 'Adisyon ve oyun günlüğü' }, u.slip, u.scroll, form), u.tabs, footer());
  u.open = new Set(['anlat']);
  root.replaceChildren(u.el);
  return u;
}

function render() {
  const me = state.players.find((p) => p.id === state.you.id);
  if (!state.you.gm && !me.char) { if (ui !== 'create') { ui = 'create'; create(); } else create.sync(); return; }
  const fresh = !ui || ui === 'create';
  if (fresh) ui = build();
  mood(isNight() ? 'adisyon' : '0333');
  drawTop(); drawMap(); drawStrip(); drawVoice(); drawSlip(); drawLog();
  if (state.you.gm) drawBook(); else drawCard(me);
  if (ui.tale) drawTale(me);
  drawThrow();
  if (fresh && !helpSeen()) help(); // ilk oturuşta bir kez kendiliğinden açılır
}

async function invite(e) {
  const b = e.currentTarget, link = `${location.origin}/#${state.code}`;
  try { await navigator.clipboard.writeText(link); } catch { return void prompt(tr('Davet bağlantısı:'), link); }
  clearTimeout(b._t); b.classList.add('done');
  toast('Davet bağlantısı kopyalandı.');
  b._t = setTimeout(() => b.classList.remove('done'), 1800);
}
function drawTop() {
  const saat = state.auto?.saat, n = state.clock, max = state.maxClock;
  paint(ui.top, [state.scene, n, state.gmOnline, saat, isNight()], () => [
    h('span.logo', {}, 'Şafak Pavyonu'),
    h('div.grow', {}, h('h1', {}, state.scene.title), h('small', {}, h('span', {}, state.scene.place), !state.gmOnline && ' GM şu an bağlı değil')),
    isNight() ? saat && h('div.saat', { 'aria-label': `Saat ${saat}` }, h('i', {}, 'Saat '), saat)
      : h('div.dawn', { role: 'img', 'aria-label': `Şafak sayacı ${n} / ${max}. Dolunca gece başa sarar.`, title: 'Dolunca gece başa sarar' }, h('b', {}, 'Şafak ', h('em', {}, `${n}/${max}`)), h('span', {}, Array.from({ length: max }, (_, i) => h(i < n ? 'i.on' : 'i')))),
    h('button.invite', { 'data-k': 'invite', onclick: invite, title: 'Davet bağlantısını kopyala', 'aria-label': `Davet et, masa kodu ${state.code}` },
      h('span.a', {}, h('small', {}, 'Davet et'), h('b', {}, state.code), icon('kopya')), h('span.z', {}, icon('tamam'), 'Kopyalandı!')),
    soundBtn('.ghost'),
    h('button.ghost.ask', { 'data-k': 'help', title: 'Nasıl oynanır?', 'aria-label': 'Nasıl oynanır?', 'aria-haspopup': 'dialog', onclick: help }, icon('soru')),
    h('button.ghost', { 'data-k': 'leave', title: 'Masadan çık', 'aria-label': 'Masadan çık', onclick: () => leave('Masan duruyor. Kapıdan geri dönebilirsin.') }, icon('cik')),
  ]);
}

/* ---- harita: ad etiketleri ve bilgi kartı ---- */
const pen = document.createElement('canvas').getContext('2d');
// Etiketin genişliği yazıya göre ayarlanır.
function pill(g) {
  pen.font = '800 17px Nunito, sans-serif';
  const w = pen.measureText(g._short).width + 20, box = g.querySelector('.name rect');
  box.setAttribute('x', -w / 2); box.setAttribute('width', w);
}
document.fonts?.ready.then(() => { if (ui?.tokens) for (const g of ui.tokens.values()) pill(g); });
function watchMap(u) {
  // Harita küçülünce adlar okunur kalsın, çok küçülünce yalnızca seninki görünsün.
  new ResizeObserver(() => {
    const r = u.stage.getBoundingClientRect(), k = Math.min(r.width / 1000, r.height / 640);
    if (!k) return;
    u.svg.style.setProperty('--k', Math.min(2, Math.max(1, 11.5 / (17 * k))).toFixed(2));
    u.svg.classList.toggle('mini', k < 0.33);
    u.stage.style.setProperty('--yari', `${500 * k}px`);
  }).observe(u.stage);
  const spot = (e) => e.target.closest?.('.tok,.spot');
  u.svg.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse' && !u.pin) showInfo(spot(e)); });
  u.svg.addEventListener('pointerleave', () => { if (!u.pin) showInfo(null); });
  u.svg.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) showInfo(spot(e)); });
  u.svg.addEventListener('focusout', () => { u.pin = null; showInfo(null); });
  // Küçük haritada her dokunuş büyütür. Büyükken kişiler bilgi açar, boş yer küçültür.
  u.svg.addEventListener('click', (e) => {
    const g = spot(e); if (g?._drag) return;
    if (u.zoom && !u.big) return zoomMap(true);
    if (!g && u.big && !u.pin) return zoomMap(false);
    if (!g?.classList.contains('mine')) pinInfo(g);
  });
  u.svg.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') pinInfo(null);
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pinInfo(spot(e)); }
  });
}
function zoomMap(on = !ui.big, u = ui) {
  if (!u.zoom) return;
  u.big = on; u.stage.classList.toggle('buyuk', on);
  const t = on ? 'Haritayı küçült' : 'Haritayı büyüt';
  u.zoom.title = tr(t); u.zoom.setAttribute('aria-label', tr(t)); u.zoom.setAttribute('aria-expanded', String(on));
  u.zoom.replaceChildren(icon(on ? 'kucult' : 'buyut'));
  if (u === ui) { u.pin = null; showInfo(null); }
}
// Harita kapanınca yerinde ince bir "Haritayı aç" düğmesi kalır.
function foldMap(on, u = ui) {
  setShut('harita', on);
  if (on) zoomMap(false, u);
  u.stage.classList.toggle('kapali', on);
  u.fold.replaceChildren(icon(on ? 'harita' : 'carpi'), ...(on ? [h('span', {}, 'Haritayı aç')] : []));
  if (on) { u.fold.removeAttribute('aria-label'); u.fold.title = ''; } else { u.fold.title = tr('Haritayı kapat'); u.fold.setAttribute('aria-label', tr('Haritayı kapat')); }
}
function pinInfo(g) { ui.pin = g && ui.pin !== g ? g : null; showInfo(ui.pin); }
function infoOf(g) {
  if (g.dataset.spot) {
    const [name, role, text] = SPOTS[g.dataset.spot];
    const crew = state.players.filter((p) => p.char).map((p) => p.char.name);
    return { name, role, text, more: g.dataset.spot === 'masa' && (crew.length ? `Masada: ${crew.map(tr).join(', ')}` : 'Henüz kimse oturmadı.') };
  }
  const t = g._t, type = TYPES[t.face], who = WHO[t.face];
  const npc = ui.gm && state.cast.find((c) => c.id === t.id), notes = npc && state.book.scene.cast.find((c) => c.name === t.name);
  return { face: t.face, name: t.name, role: type?.job ?? who?.[1], text: type?.pitch ?? who?.[2], voice: notes?.voice,
    more: npc && `Can ${npc.can}${npc.hidden ? ', oyunculardan gizli' : ''}` };
}
function showInfo(g) {
  const el = ui.info;
  if (!g || g._drag) { el.classList.remove('on'); ui.shown = null; return; }
  if (ui.shown !== g) {
    ui.shown = g;
    const d = infoOf(g);
    el.replaceChildren(...[d.face && face(d.face) && avatar(d.face), h('div', {}, h('b', {}, d.name), d.role && h('small', {}, d.role), d.text && h('p', {}, d.text), d.voice && h('p.voice', {}, `Sesi: ${d.voice}`), d.more && h('p.more', {}, d.more))].filter(Boolean));
  }
  const a = g.getBoundingClientRect(), b = ui.stage.getBoundingClientRect(), w = el.offsetWidth, hh = el.offsetHeight;
  const right = a.right - b.left + 8, left = a.left - b.left - w - 8, side = right + w <= b.width || left >= 0;
  const x = right + w <= b.width ? right : left >= 0 ? left : Math.max(0, Math.min(b.width - w, a.left - b.left + a.width / 2 - w / 2));
  const y = side ? a.top - b.top + a.height / 2 - hh / 2 : a.bottom - b.top + 6;
  el.style.translate = `${x}px ${Math.max(0, side ? Math.min(Math.max(b.height, hh) - hh, y) : y)}px`;
  el.classList.add('on');
}

function drawMap() {
  if (ui.scene !== state.scene.id) { ui.pin = null; showInfo(null); ui.scene = state.scene.id; ui.bg.innerHTML = MAPS[state.scene.id]().replace(/>([^<>]+)<\/text>/g, (_, x) => `>${tr(x)}</text>`).replace(/aria-label="([^"]+)"/g, (_, x) => `aria-label="${tr(x)}"`); }
  const list = [
    ...state.cast.map((c) => ({ ...c, face: c.type ?? faceFor(c.name), mine: ui.gm, ring: c.foe ? '#ff5470' : '#fff3dc', color: c.foe ? '#c9423f' : '#d9c7a2' })),
    ...state.players.filter((p) => p.char && state.pos[p.id]).map((p) => ({ id: p.id, name: p.char.name, face: p.char.type, ...state.pos[p.id], ring: p.id === state.you.id ? '#ffd45e' : '#8ff0d6', color: TYPES[p.char.type].color, mine: ui.gm || p.id === state.you.id, down: p.can === 0 })),
  ];
  const seen = new Set();
  for (const t of list) {
    seen.add(t.id);
    let g = ui.tokens.get(t.id);
    if (!g) {
      g = s('g', { tabindex: 0, role: 'button', 'aria-label': t.name }, s('circle', { class: 'ring', r: 37, 'stroke-width': 5 }));
      g._short = tr(shortName(t.face, t.name));
      if (face(t.face)) g.append(s('g', { class: 'face', 'clip-path': 'url(#yuz)', transform: 'translate(-34 -34) scale(.68)' }));
      else { const x = s('text', { y: 9, class: 'in' }); x.textContent = t.name[0]; g.append(x); }
      const n = s('text', { y: 18 }); n.textContent = g._short;
      g.append(s('g', { class: 'name' }, s('rect', { height: 25, rx: 12.5 }), n)); pill(g);
      ui.layer.append(g); ui.tokens.set(t.id, g);
      if (t.mine) drag(g, t.id);
    }
    g._t = t;
    g.setAttribute('class', `tok${t.mine ? ' mine' : ''}${t.id === state.you.id ? ' me' : ''}${t.hidden || t.down ? ' hid' : ''}${g._drag ? ' drag' : ''}${ses.voice.talks(t.id) ? ' talk' : ''}`);
    const c = g.querySelector('circle'), f = g.querySelector('.face');
    if (f && g._down !== !!t.down) { g._down = !!t.down; f.innerHTML = face(t.face, t.down ? 'down' : ''); }
    c.setAttribute('fill', t.color); c.setAttribute('stroke', t.ring);
    if (t.hidden) c.setAttribute('stroke-dasharray', '9 7'); else c.removeAttribute('stroke-dasharray');
    if (!g._drag) g.style.transform = `translate(${t.x}px,${t.y}px)`;
  }
  // Kendi karakterin hep en üstte durur, yanındakiler adını kapatmaz.
  const own = ui.tokens.get(state.you.id);
  if (own && own !== ui.layer.lastChild && !own.contains(document.activeElement) && ![...ui.tokens.values()].some((g) => g._drag)) ui.layer.append(own);
  for (const [id, g] of ui.tokens) if (!seen.has(id)) { if (ui.shown === g) { ui.pin = null; showInfo(null); } g.remove(); ui.tokens.delete(id); }
}
function drag(g, id) {
  const at = (e) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ui.svg.getScreenCTM().inverse());
    return { x: Math.min(970, Math.max(30, p.x)), y: Math.min(610, Math.max(30, p.y)) };
  };
  const show = (p) => { g.style.transform = `translate(${p.x}px,${p.y}px)`; };
  // Kısa dokunuş bilgi kartını açar, sürükleme piyonu taşır.
  let from = null;
  g.addEventListener('pointerdown', (e) => { if (e.button) return; from = [e.clientX, e.clientY]; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', (e) => {
    if (from && !g._drag && Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 5) { g._drag = true; g.classList.add('drag'); ui.pin = null; showInfo(null); }
    if (g._drag) show(at(e));
  });
  const end = async (e, ok) => {
    if (!from) return;
    from = null;
    if (!g._drag) { if (ok && (!ui.zoom || ui.big)) pinInfo(g); return; }
    const p = at(e);
    if (ok) await act('move', { id, ...p });
    g._drag = false; if (ui?.tokens) drawMap();
  };
  g.addEventListener('pointerup', (e) => end(e, true));
  g.addEventListener('pointercancel', (e) => end(e, false));
}

// Haritanın altındaki ince şerit: boş masada bekleme yazısı, oyunda göstergeler.
function drawStrip() {
  const a = state.auto, T = a?.table;
  paint(ui.strip, [state.players, a?.phase, T, isNight(), state.scene.title], () => {
    if (!state.players.length) return h('p.idle', {}, h('i.dot'), 'Masa henüz boş — Oyuncular bekleniyor...');
    const faces = h('div.crewline', {}, state.players.filter((p) => p.char).map((p) => h(p.online ? 'span' : 'span.off', { title: `${tr(p.char.name)}${p.bot ? tr(', yoldaş') : `, ${p.name}`}` }, avatar(p.char.type, '.lil', p.can === 0 ? 'down' : ''))));
    if (T) {
      const gauge = (name, v, cls) => h('span.gauge', { role: 'img', 'aria-label': `${name} ${v} / 100` }, h('b', {}, name), h('i', {}, h(`em${cls}`, { style: `width:${v}%` })), h('strong', {}, String(v)));
      return [faces, h('div.stats', {}, h('span', {}, 'Cüzdan ', h('strong', {}, T.cep)), h('span', {}, 'Adisyon ', h('strong', {}, T.sum)),
        gauge('Ayıklık', T.ay, T.ay <= 30 ? '.bad' : '.ay'), gauge('İtibar', T.it, T.it <= 30 ? '.bad' : '.it'), gauge('Efkar', T.ef, T.ef >= 70 ? '.bad' : '.ef'))];
    }
    if (isNight()) return [faces, h('p.idle', {}, 'Gece başlamadı. Hikâyeni ve yoldaşlarını seç.')];
    return h('ul.party', {}, state.players.map((p) => h(p.online ? 'li' : 'li.off', {}, p.char && avatar(p.char.type, '.lil', p.can === 0 ? 'down' : ''), h('div', {},
      h('b', {}, p.char ? shortName(p.char.type, p.char.name) : raw(p.name)),
      p.char ? h('small', {}, `Can ${p.can}/5, Hesap ${p.hesap}/6${p.online ? '' : ', çevrimdışı'}`) : h('small', {}, 'Karakterini seçiyor')))));
  });
}
/* ---- sesli sohbet ---- */
ses.setup({ send: post, notify: toast,
  change: () => { duck(ses.voice.on); if (ui?.voice) drawVoice(); },
  onTalk: () => {
    if (!ui?.tokens) return;
    for (const [id, g] of ui.tokens) g.classList.toggle('talk', ses.voice.talks(id));
    for (const el of ui.voice.querySelectorAll('[data-id]')) el.classList.toggle('talk', ses.voice.talks(el.dataset.id));
  } });
function drawVoice() {
  ses.sync(state.voice);
  const v = ses.voice, people = state.players.filter((p) => !p.bot).length + (state.auto ? 0 : 1);
  // Tek başına oynarken yer kaplamasın; masaya biri daha gelince görünür.
  ui.voice.hidden = people < 2 && !!state.auto && !v.on;
  const micText = v.listener ? 'Yalnızca dinliyorsun' : v.muted ? 'Mikrofonu aç' : 'Mikrofonu kapat';
  const list = state.voice.map((x) => ({ ...x, st: v.on && x.id !== state.you.id ? v.status(x.sid) : 'connected' }));
  paint(ui.voice, [list, v.on, v.muted, v.listener, v.busy, state.players.map((p) => p.char?.type)], () => [
    v.on ? [h(v.muted ? 'button.btn.quiet.small.mic.off' : 'button.btn.mint.small.mic', { 'data-k': 'mic', title: micText, 'aria-label': micText, disabled: v.listener, onclick: ses.mute }, icon('mik'), h('span', {}, micText)),
      h('button.btn.quiet.small', { 'data-k': 'hang', 'aria-label': 'Sesten ayrıl', onclick: () => ses.hangup() }, 'Ayrıl')]
      : h('button.btn.quiet.small.mic', { 'data-k': 'join', disabled: v.busy, onclick: () => ses.join(state.you.id) }, icon('mik'), v.busy ? 'Bağlanıyor...' : 'Sese katıl'),
    list.length ? h('ul', {}, list.map((x) => {
      const c = state.players.find((p) => p.id === x.id)?.char;
      const note = x.st === 'failed' ? 'bağlanamadı' : x.st !== 'connected' ? 'bağlanıyor' : x.muted ? 'sessiz' : '';
      return h(`li${x.muted ? '.muted' : ''}${v.talks(x.id) ? '.talk' : ''}`, { 'data-id': x.id }, c && avatar(c.type, '.lil'), h('span', {}, x.id === state.you.id ? 'Sen' : raw(x.name)), note && h('small', {}, note));
    })) : h('small', {}, 'Seste kimse yok'),
  ]);
}
// Adisyon fişi günlüğün üstünde durur; toplamı sekmedeki rozette de yazar.
function drawSlip() {
  const T = state.auto?.table, bill = T?.bill;
  const lines = state.players.reduce((n, p) => n + (p.hesap ?? 0), 0);
  ui.badge.textContent = isNight() ? (T ? (/\d/.test(T.sum) ? `${/gibi|about/.test(T.sum) ? '~' : ''}${T.sum.match(/[\d.,]+/)[0]} ₺` : '??? ₺') : '0 ₺') : tr(`${lines} çizgi`);
  paint(ui.slip, [T], () => bill && h('section.slip', {}, h('h3', {}, 'Adisyon'), bill.length > 5 && h('p', {}, `Öncesinde ${bill.length - 5} satır var`), h('ul', {}, bill.slice(-5).map((x) => h('li', {}, h('span', {}, x.name), h('b', {}, x.tl)))), h('p.sum', {}, 'Toplam ', h('b', {}, T.sum))));
}

function line(l) {
  const text = l.raw ? raw(l.text) : l.text, who = l.type || l.face || l.npc ? tr(l.who) : l.who;
  const tag = (cls, ...kids) => h(`li.${cls}`, {}, ...kids);
  switch (l.kind) {
    case 'scene': return tag('scene', h('b', {}, l.text), l.sub);
    case 'story': return tag('story', text);
    case 'say': { const f = l.type ?? l.face ?? faceFor(l.who); return tag(l.act ? 'say.act' : 'say', face(f) ? avatar(f, '.lil') : null, h('div', {}, h('b', {}, raw(who)), h('span', {}, text))); }
    case 'join': return tag('join', l.text, l.sub && ` (${l.sub})`);
    case 'roll': return tag('roll', h('span', {}, h('b', {}, raw(who)), ` ${l.stat}`), h('strong', { class: `t-${l.tier}` }, String(l.total)),
      h('span', {}, `${l.dice.map((v, i) => (i === l.drop ? `(${v})` : v)).join(' + ')} ${l.mod < 0 ? '−' : '+'} ${Math.abs(l.mod)}`),
      h('span', { style: 'grid-column:1/-1' }, h('span.tier', { class: `tier t-${l.tier}` }, `${tr(TIERS[l.tier])} `), l.text));
    case 'dice': return tag('dice', h('b', {}, raw(l.who)), ` d${l.sides} attı: `, h('b', {}, String(l.total)), l.secret && ' (gizli)');
    case 'skill': return tag('skill', h('b', {}, `${who}, ${l.title}! `), l.text);
    case 'clue': return tag('clue', h('b', {}, `İpucu: ${l.title}. `), l.text);
    case 'event': return tag('event', l.text, l.secret && h('div', {}, h('button.btn.small', { style: 'margin-top:8px', onclick: () => act('share', { id: l.id }) }, 'Oyunculara göster')));
    case 'forget': return tag('forget', `${l.who} unuttu: `, h('q', {}, l.text));
    case 'recall': return l.note ? tag('recall', `${tr(l.who)} ${l.note}`) : tag('recall', `${l.who} hatırladı: `, h('q', {}, l.text));
    default: return tag('bill', l.text);
  }
}
function drawLog() {
  const box = ui.scroll, near = box.scrollHeight - box.scrollTop - box.clientHeight < 90;
  const have = new Map([...ui.log.children].map((el) => [Number(el.dataset.id), el]));
  const ids = new Set(state.log.map((l) => l.id));
  for (const [id, el] of have) if (!ids.has(id)) el.remove();
  let fresh = false;
  for (const l of state.log) if (!have.has(l.id)) { const el = line(l); el.dataset.id = l.id; ui.log.append(el); fresh = true; }
  if (fresh && near) box.scrollTop = box.scrollHeight;
}

// Kart: bölümler tek tek, geniş ekranda panelin tamamı kapanır. Tercih tarayıcıda kalır.
const FOLDS = `${KEY}-kart`;
const shut = new Set((() => { try { return JSON.parse(localStorage.getItem(FOLDS)); } catch { return null; } })() ?? ['dert', 'ani', 'cep']);
const setShut = (id, on) => { if (shut.has(id) === on) return; if (on) shut.add(id); else shut.delete(id); try { localStorage.setItem(FOLDS, JSON.stringify([...shut])); } catch { /* özel pencere */ } };
const slimCard = () => ui.left.parentElement.classList.toggle('slim', shut.has('kart') && !ui.gm);
function drawCard(me) {
  slimCard();
  const part = (id, title, ...kids) => h('details', { open: !shut.has(id), ontoggle: (e) => setShut(id, !e.target.open) }, h('summary', { 'data-k': `f${id}` }, title), h('div', {}, kids));
  const slide = (on) => { setShut('kart', on); slimCard(); ui.left.querySelector(on ? '.kart-ac' : '.shrink').focus(); };
  const t = TYPES[me.char.type];
  const stuck = me.can === 0 || me.owed > 0;
  const { online, ...mine } = me;
  const night = isNight();
  paint(ui.left, [mine, state.clues, credit, night, state.auto?.phase], () => [
    h('button.kart-ac', { type: 'button', 'data-k': 'grow', title: 'Kartını aç', 'aria-label': 'Kartını aç', onclick: () => slide(false) }, icon('ac'), avatar(me.char.type, '', me.can === 0 ? 'down' : ''), !night && h('span', {}, pips(me.can, 5, '.tiny'), pips(me.hesap, 6, '.tiny.h'))),
    h('button.shrink', { type: 'button', 'data-k': 'shrink', title: 'Kartı küçült', 'aria-label': 'Kartı küçült', onclick: () => slide(true) }, icon('kapa')),
    h('div.who', { c: t.color }, avatar(me.char.type, '.big', me.can === 0 ? 'down' : ''), h('div', {}, h('h2', {}, me.char.name), h('small', {}, t.job))),
    !state.auto && me.owed > 0 && h('div.debt', { role: 'alert' }, h('h3', {}, 'Hesap doldu'), 'Hangi anını bırakıyorsun?', me.memories.map((m, i) => !m.lost && h('button', { onclick: () => act('forget', { index: i }) }, m.text))),
    !state.auto && me.can === 0 && h('div.debt', { role: 'alert' }, h('h3', {}, 'Yere serildin'), h('button', { onclick: () => act('getup') }, 'Kalk (3 Can, hesaba 3 yazılır)')),
    !night && h('section', {}, h('div.meter', {}, h('b', {}, 'Can'), pips(me.can, 5), h('b', {}, 'Hesap'), pips(me.hesap, 6, '.h'))),
    state.auto ? part('ozellik', 'Özelliklerin', h('div.mods', {}, Object.entries(STATS).map(([k, x]) => h('span', {}, h('b', {}, sign(t.stats[k] * (night ? 2 : 1))), x.name)))) : h('section', {}, h('h3', {}, 'Zar at'),
      h('label.check.credit', {}, h('input', { type: 'checkbox', checked: credit, 'data-k': 'credit', onchange: (e) => { credit = e.target.checked; } }), 'Hesaba yaz: üç zar at, en düşüğü sayma'), creditInfo(false),
      h('div.rolls', {}, Object.entries(STATS).map(([k, x]) => h('button', { disabled: stuck, 'data-k': k, onclick: async () => {
        const c = credit; credit = false;
        ui.left.querySelector('[data-k=credit]').checked = false;
        await act('roll', { stat: k, credit: c });
      } }, h('b', {}, x.name), h('em', {}, sign(t.stats[k])), h('small', {}, x.hint))))),
    part('yetenek', t.skill.name, h('p', {}, t.skill.text), state.auto && h('p.hint', {}, night ? 'Gecede bir kez. Efkarı 15 azaltır, itibarı 5 artırır.' : 'Hesabından bir çizgi siler. Hesabın boşsa 1 Can verir.'),
      h('button.btn.quiet.small', { style: 'margin-top:8px', disabled: me.skillUsed || (night && state.auto.phase !== 'play'), 'data-k': 'skill', onclick: () => act('skill') }, me.skillUsed ? (night ? 'Bu gece kullandın' : 'Bu sahnede kullandın') : 'Yeteneği kullan')),
    part('dert', 'Derdin', h('p', {}, t.dert)),
    part('ani', 'Anıların', night && h('p.hint', {}, 'Efkar basınca aklına bunlar gelir.'), h('ul.mems', {}, me.memories.map((m) => h(m.lost ? 'li.lost' : 'li', {}, m.text)))),
    part('cep', 'Cebindeki', h('p', {}, t.item)),
    !state.auto && state.clues.length > 0 && h('section', {}, h('h3', {}, 'Bulduğunuz ipuçları'), h('ul.mems', {}, state.clues.map((c) => h('li', {}, h('span', {}, h('b', {}, `${c.title}. `), c.text))))),
  ]);
}

function drawBook() {
  const b = state.book, sc = b.scene;
  paint(ui.as, [state.scene.id, state.cast.map((c) => c.name)], () => [h('option', { value: '' }, 'Anlatıcı olarak'), [...new Set(state.cast.map((c) => c.name))].map((n) => h('option', { value: n }, `${n} olarak`))]);
  const step = (label, value, minus, plus) => h('span.step', {}, `${label} `, h('button', { 'aria-label': `${label} azalt`, 'data-k': `${minus.k}-`, onclick: minus.f }, '−'), h('b', {}, String(value)), h('button', { 'aria-label': `${label} artır`, 'data-k': `${minus.k}+`, onclick: plus }, '+'));
  const stepper = (label, value, k, f) => step(label, value, { k, f: () => f(-1) }, () => f(1));
  const fold = (id, title, ...kids) => h('details', { open: ui.open.has(id), ontoggle: (e) => { if (e.target.open) ui.open.add(id); else ui.open.delete(id); } }, h('summary', { 'data-k': id }, title), h('div', {}, kids));
  const newbie = h('input', { name: 'name', maxlength: 32, required: true, 'data-k': 'spawn', 'aria-label': 'Yeni birinin adı' });
  const people = state.players.map(({ online, ...p }) => p);
  ui.left.classList.add('book');
  paint(ui.left, [state.scene.id, state.clues, state.clock, state.cast.map(({ x, y, ...c }) => c), people], () => [
    fold('anlat', 'Sahneyi anlat',
      h('p.tone', {}, sc.tone), h('p', {}, sc.read),
      h('div.bar', {}, h('button.btn.small', { 'data-k': 'read', onclick: () => act('read') }, 'Günlüğe yaz'), h('button.btn.quiet.small', { 'data-k': 'event', onclick: () => act('event') }, 'Rastgele olay çek')),
      h('div.bar', {}, stepper('Şafak', state.clock, 'clock', (d) => act('clock', { delta: d })))),
    fold('sir', 'Bu sahnenin sırları', h('ul.dots', {}, sc.secrets.map((x) => h('li', {}, x)))),
    fold('zar', 'Olası zarlar',
      h('ul.dots', {}, sc.tests.map(([st, t, r]) => h('li', {}, h('b', {}, `${st}: ${t}. `), r))),
      h('p', { style: 'margin-top:10px' }, h('b.tone', {}, 'Eyvah gelirse: '), b.moves.join('; ') + '.')),
    fold('ipucu', 'İpuçları', sc.clues.map((c) => h('div.npc', {}, h('b', {}, c.title), h('p', {}, c.text),
      state.clues.some((x) => x.id === c.id) ? h('small', {}, 'Oyuncular biliyor') : h('button.btn.quiet.small', { style: 'margin-top:6px', 'data-k': c.id, onclick: () => act('clue', { id: c.id }) }, 'Oyunculara ver')))),
    fold('kisi', 'Sahnedekiler',
      state.cast.map((c) => h('div.npc', {}, h('b', {}, c.name), h('p', {}, sc.cast.find((x) => x.name === c.name)?.voice),
        h('div.bar', {}, h('button.btn.quiet.small', { 'data-k': `t${c.id}`, onclick: () => act('toggle', { id: c.id }) }, c.hidden ? 'Göster' : 'Gizle'),
          stepper('Can', c.can, `h${c.id}`, (d) => act('hurt', { id: c.id, delta: d })),
          h('button.btn.quiet.small', { 'aria-label': `${c.name} sahneden çıkar`, onclick: () => act('remove', { id: c.id }) }, 'Çıkar')))),
      h('form', { style: 'margin-top:12px', onsubmit: (e) => { e.preventDefault(); const f = new FormData(e.target); act('spawn', { name: f.get('name'), foe: f.has('foe') }); } },
        h('div.field', {}, 'Yeni biri', h('div.row', {}, newbie, nameDice(newbie, stranger))),
        h('div.bar', {}, h('label.check', {}, h('input', { type: 'checkbox', name: 'foe' }), 'Düşman'), h('button.btn.quiet.small', {}, 'Gizli olarak ekle')))),
    fold('oyuncu', 'Oyuncular', people.length ? people.map((p) => h('div.npc', {}, h('b', {}, p.char?.name ?? raw(p.name)), h('p', {}, p.char ? raw(`${tr(TYPES[p.char.type].job)}, ${p.name}`) : 'Karakterini seçiyor'),
      p.bot && h('div.bar', {}, Object.entries(STATS).map(([k, x]) => h('button.btn.quiet.small', { 'data-k': `r${p.id}${k}`, onclick: () => act('botroll', { id: p.id, stat: k }) }, `${tr(x.name)} ${sign(TYPES[p.char.type].stats[k])}`))),
      p.char && h('div.bar', {}, stepper('Can', p.can, `c${p.id}`, (d) => act('adjust', { id: p.id, field: 'can', delta: d })), stepper('Hesap', p.hesap, `b${p.id}`, (d) => act('adjust', { id: p.id, field: 'hesap', delta: d }))),
      p.char && h('p.hint', {}, `Derdi: ${TYPES[p.char.type].dert}`),
      p.char && h('ul.mems', {}, p.memories.map((m, i) => h(m.lost ? 'li.lost' : 'li', {}, m.text, m.lost && h('button.btn.quiet.small', { onclick: () => act('recall', { id: p.id, index: i }) }, 'Geri ver')))),
      h('div.bar', {}, h('button.btn.quiet.small', { onclick: () => { if (confirm(tr(`${p.char?.name ?? p.name} masadan kaldırılsın mı? Karakteri silinir.`))) act('kick', { id: p.id }); } }, 'Masadan kaldır')))) : h('p', {}, 'Henüz kimse oturmadı.'),
      people.filter((p) => p.bot).length < MAX_BOTS && [h('p', { style: 'margin-top:12px' }, h('b', {}, 'Yoldaş ekle (bot)')), h('div.bar', {}, Object.keys(TYPES).filter((id) => !people.some((p) => p.char?.type === id)).map((id) => h('button.face', { title: TYPES[id].name, 'aria-label': `${TYPES[id].name} yoldaş olsun`, onclick: () => act('addbot', { type: id }) }, avatar(id))))]),
    fold('sahne', 'Sahne değiştir', h('div.scenes', {}, b.scenes.map((x, i) => h('button', { 'aria-current': String(x.id === sc.id), 'data-k': `s${x.id}`, onclick: () => x.id !== sc.id && act('scene', { id: x.id }) }, `${i + 1}. ${x.title}`)))),
    fold('gercek', 'Gecenin gerçeği', h('ul.dots', {}, b.secret.map((x) => h('li', {}, x)))),
  ]);
}

/* ---------- otomatik GM ---------- */
// "Hesaba yaz" ve "Cesaret dublesi" ne yapar?
const creditInfo = (shot) => h('details.nedir', {}, h('summary', { 'data-k': 'info', title: 'Bu ne işe yarıyor?', 'aria-label': 'Bu ne işe yarıyor?' }, icon('bilgi')),
  h('div', {}, (shot ? ['Duble içersen yirmi yüzlü zarı iki kez atarsın ve büyük olanı sayılır. Sayısı düşük ya da kaçırmak istemediğin bir seçenekte işe yarar.', 'Bedeli 12 ayıklık ve adisyona 900 TL. Hamle tutmasa da ödersin. İşaret yalnızca bu hamle için geçerlidir.']
    : ['Normalde iki zar atılıp toplanır. Bunu işaretlersen üç zar atarsın ve en düşüğü sayılmaz, yani iyi sonuç ihtimalin artar. Örnek: 2, 4 ve 5 gelirse 2 silinir, 9 kalır.', 'Bedeli hesabına bir çizgi. Hesabın 6 çizgi olunca bir anını bırakırsın. İşaret yalnızca bu hamle için geçerlidir.']).map((x) => h('p', {}, x))));
let pastOpen = false;
// Sayfa yenilenince aynı ara sahne baştan oynamasın.
const ARA = `${KEY}-ara`;
let araLast = (() => { try { return sessionStorage.getItem(ARA); } catch { return null; } })();
function araSeen(n, mark) {
  const id = `${state.code}:${n}`;
  if (mark) { araLast = id; try { sessionStorage.setItem(ARA, id); } catch { /* özel pencere */ } }
  return araLast === id;
}
const pickUi = { by: null, credit: false, own: false };
function drawTale(me) {
  const a = state.auto;
  const crew = state.players.filter((p) => p.char && (p.id === me.id || p.bot));
  if (!crew.some((p) => p.id === pickUi.by && p.id !== a.tired && p.can > 0)) pickUi.by = me.id;
  const again = () => { ui.tale._key = null; drawTale(me); };
  const slim = state.players.map((p) => [p.id, p.can, p.owed, p.bot, p.char?.type, p.memories]);
  paint(ui.tale, [a, slim, pickUi], () => {
    const talk = (key, name, ...kids) => h('div.talk', {}, avatar(key), h('div', {}, name && h('b.name', {}, name), kids));
    const T = a.table;
    const head = a.phase === 'play' && h('div.trail', {}, h('span', { role: 'img', 'aria-label': `Sahne ${a.step} / ${a.steps}` }, Array.from({ length: a.steps }, (_, i) => h(i < a.step - 1 ? 'i.done' : i === a.step - 1 ? 'i.now' : 'i'))),
      a.goal && h('span.goal', {}, h('b', {}, 'Amaç:'), ' ', a.goal), a.items?.map((x) => h('span.item', { title: x.text }, x.name)),
      a.past && a.beat && h('details.past', { open: pastOpen, ontoggle: (e) => { pastOpen = e.target.open; } }, h('summary', { 'data-k': 'past' }, h('b', {}, 'Önceki olay')),
        h('div', {}, h('p', {}, a.past.text), h('p', {}, h('b', {}, `${tr(a.past.by)}: `), a.past.act.raw ? raw(a.past.act.text) : a.past.act.text), h('p', {}, h(`b.t-${a.past.tier}`, {}, `${tr(TIERS[a.past.tier])} `), a.past.result))));

    // Ara sahne: bir kez, satır satır belirir. Okuyan "Devam et" ile olaya geçer.
    if (a.ara && a.phase === 'play' && !araSeen(a.n)) {
      return [head, h('div.ara', { 'data-step': a.step }, a.ara.map((x, i) => h('p', { style: `--i:${i}` }, x)),
        h('button.btn', { 'data-k': 'ara', onclick: () => { araSeen(a.n, true); again(); ui.tale.scrollTop = 0; ui.tale.querySelector('.opt,[data-k=next]')?.focus({ preventScroll: true }); } }, 'Devam et'))];
    }

    if (a.phase === 'lobby') {
      const bots = crew.filter((p) => p.bot).map((p) => p.char.type);
      const free = Object.keys(TYPES).filter((id) => !state.players.some((p) => !p.bot && p.char?.type === id));
      const random = () => act('bots', { types: [...free].sort(() => Math.random() - 0.5).slice(0, 2) });
      return [talk(a.gm.key, `Bu gecenin GM'i: ${a.gm.name}`, h('p', {}, a.hi), h('p.hint', {}, a.gm.desc)),
        h('div.tales', { role: 'group', 'aria-label': 'Hikâye' }, TALES.map((t) => h(a.story === t.key ? 'div.masal.on' : 'div.masal', {},
          h('button.sec', { 'aria-pressed': String(a.story === t.key), 'data-k': `h${t.key}`, onclick: () => act('story', { key: t.key }) }, h('b', {}, t.name), h('span', {}, t.text), h('small', {}, t.len)),
          h('button.dahasi', { type: 'button', 'data-k': `d${t.key}`, 'aria-haspopup': 'dialog', 'aria-label': `${tr(t.name)}: ${tr('Devamını oku')}`, onclick: () => aboutTale(t) }, 'Devamını oku')))),
        h('div', {}, h('h3', {}, `Yanına kimi alıyorsun? (en fazla ${MAX_BOTS})`),
          h('div.faces', {}, free.map((id) => { const on = bots.includes(id); return h('button.face', { 'aria-pressed': String(on), 'data-k': `y${id}`, disabled: !on && bots.length >= MAX_BOTS, onclick: () => act('bots', { types: on ? bots.filter((x) => x !== id) : [...bots, id] }) }, avatar(id), h('small', {}, TYPES[id].name)); }))),
        h('div.bar.stick', {}, h('button.btn.big', { 'data-k': 'start', onclick: () => act('start') }, 'Geceyi başlat'), h('button.btn.quiet', { 'data-k': 'rnd', onclick: random }, 'Rastgele yoldaş'))];
    }
    if (a.phase === 'end') {
      return [talk(a.gm.key, a.gm.name, h('h2.fin', {}, a.end.title), h('p.big', {}, a.end.text)),
        a.end.later?.length > 0 && h('div.later', {}, h('h3', {}, 'Sonra ne oldu?'), a.end.later.map((x) => h('p', {}, x))),
        a.end.sum ? h('dl.sum', {}, a.end.sum.map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))) : h('ul.keep', {}, state.players.filter((p) => p.char).map((p) => h('li', {}, avatar(p.char.type), h('div', {}, h('b', {}, p.char.name), p.memories.map((m) => h(m.lost ? 'p.lost' : 'p', {}, m.text)))))),
        h('div.bar.stick', {}, a.end.key === 'onuc' && h('button.btn.big', { onclick: () => act('on13') }, '13 numaraya otur'), h(a.end.key === 'onuc' ? 'button.btn.quiet' : 'button.btn.big', { onclick: () => act('again') }, 'Yeni gece, yeni GM'))];
    }
    if (a.result) {
      const r = a.result;
      return [head, h(r.tier ? 'div.outcome.wait' : 'div.outcome', {},
        r.tier ? talk(r.type, null, h(`b.tier.t-${r.tier}`, {}, TIERS[r.tier]), h('p.big', {}, r.text), r.fx.length > 0 && h('div.fx', {}, r.fx.map((x) => h('span', {}, x))))
          : talk(a.gm.key, a.gm.name, r.link && h('p.bridge', {}, r.link), h('p.big', {}, r.text)),
        r.quip && h('p.quip', {}, avatar(a.gm.key, '.lil'), r.quip),
        h('div.bar', {}, h('button.btn.big', { 'data-k': 'next', onclick: () => act('next', { n: a.n }) }, r.retry ? (['fail', 'shame'].includes(r.tier) && !r.check ? 'Bir daha dene' : 'Masaya dön') : 'Devam et')))];
    }
    if (!T && me.owed > 0) return [head, h('div.debt', { role: 'alert' }, h('h3', {}, 'Hesap doldu. Hangi anını bırakıyorsun?'), me.memories.map((m, i) => !m.lost && h('button', { onclick: () => act('forget', { index: i }) }, m.text)))];
    if (!T && me.can === 0) return [head, h('div.debt', { role: 'alert' }, h('h3', {}, 'Yere serildin. Pavyonda ölmek yasak.'), h('button', { onclick: () => act('getup') }, 'Kalk (3 Can, hesaba 3 yazılır)'))];
    const b = a.beat, actor = crew.find((p) => p.id === pickUi.by), own = TYPES[actor.char.type].stats, stats = T ? Object.fromEntries(Object.keys(STATS).map((k) => [k, own[k] * 2])) : own;
    const choose = (extra) => { const c = pickUi.credit; Object.assign(pickUi, { credit: false, own: false }); act('choose', { n: a.n, by: actor.id, credit: c, ...extra }); };
    const idea = h('input', { maxlength: 160, 'data-k': 'idea', 'aria-label': 'Kendi fikrin', placeholder: 'Ne yapmak istiyorsun?' });
    return [head,
      b.aside && h('p.aside', {}, b.aside),
      talk(faceFor(b.who) ?? a.gm.key, b.who ?? a.gm.name, b.link && h('p.bridge', {}, b.link), h('p.big', {}, b.text)),
      b.recall && h(b.edge > 0 ? 'p.gecmis' : 'p.gecmis.eksi', {}, h('b', {}, `${tr('Geçmişten')} ${sign(b.edge)}`), ' ', b.recall),
      crew.length > 1 && h('div.actor', { role: 'group', 'aria-label': 'Hamleyi kim yapsın' }, h('b', {}, 'Kim yapsın?'), crew.map((p) => h('button.face', { 'aria-pressed': String(p === actor), disabled: p.id === a.tired || p.can === 0, 'data-k': `k${p.id}`, title: p.id === a.tired ? 'Az önce oynadı, dinleniyor' : p.char.name, onclick: () => { pickUi.by = p.id; again(); } }, avatar(p.char.type), h('small', {}, p.id === me.id ? 'Sen' : tr(shortName(p.char.type, p.char.name)).split(' ')[0])))),
      h('div.opts', {}, b.opts.map((o) => h('button.opt', { disabled: o.used || o.missing?.length > 0, 'data-k': `o${o.i}`, onclick: () => choose({ i: o.i }) },
        h('span', {}, o.label), h(o.stat && !o.used && !o.missing?.length ? 'small.zarli' : 'small', {}, o.stat && !o.used && !o.missing?.length && icon('zar'), o.used ? 'Denendi, olmadı' : o.missing?.length ? (T ? o.missing[0] : `Eksik: ${o.missing.join(', ')}`) : o.stat ? `${tr(STATS[o.stat].name)} ${sign(stats[o.stat] + (o.bonus ?? 0))}` : 'Zar yok, geri dönüş de yok'))),
        b.own && !pickUi.own && h('button.opt.mine', { 'data-k': 'own', onclick: () => { pickUi.own = true; again(); ui.tale.querySelector('[data-k=idea]').focus(); } }, h('span', {}, 'Benim başka bir fikrim var'), h('small', {}, 'Kendin yaz'))),
      b.own && pickUi.own && h('div.own', {}, idea, h('div.bar', {}, Object.entries(STATS).map(([k, x]) => h('button.btn.quiet.small', { onclick: () => (idea.value.trim() ? choose({ i: -1, text: idea.value, stat: k }) : (idea.focus(), toast('Önce fikrini yaz.'))) }, `${tr(x.name)} ${sign(stats[k] + (b.moods?.[k] ?? 0))}`)))),
      !(T && T.ay === 0) && h('div.risk', {}, h('label.check', {}, h('input', { type: 'checkbox', checked: pickUi.credit, 'data-k': 'cr', onchange: (e) => { pickUi.credit = e.target.checked; } }), T ? 'Cesaret dublesi iç: iki zar at, iyisi sayılsın (Ayıklık −12)' : 'Hesaba yaz: üç zar at, en düşüğü sayma'), creditInfo(!!T)),
      b.check && h('div', {}, h('button.btn.quiet.small', { 'data-k': 'chk', onclick: () => act('check', { n: a.n }) }, 'Adisyonu kontrol et')),
    ];
  });
}

const FACES = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
function drawThrow() {
  const r = state.log.findLast((l) => l.kind === 'roll');
  const first = lastRoll === null;
  if (first) { lastRoll = r?.id ?? 0; return; }
  if (!r || r.id <= lastRoll) return;
  lastRoll = r.id;
  if (ui.el.dataset.tab !== 'mid' && matchMedia('(max-width:1080px)').matches) toast(`${tr(r.who)}: ${r.total}. ${tr(TIERS[r.tier])}`);
  ui.stage.parentElement.querySelector('.throw')?.remove();
  const el = h('div.throw', { 'aria-hidden': 'true' },
    h('div.set', {}, r.dice.map((v, i) => r.d20 ? h(i === r.drop ? 'div.d20.drop' : 'div.d20', {}, String(v)) : h(i === r.drop ? 'div.die.drop' : 'div.die', {}, Array.from({ length: 9 }, (_, n) => (FACES[v].includes(n) ? h('i') : h('span')))))),
    h(r.tier === 'fail' || r.tier === 'shame' ? 'div.after.bad' : 'div.after', {}, h('b', {}, `${r.total}, ${tr(TIERS[r.tier])}`), h('span', {}, `${tr(r.who)} (${r.stat}). ${r.text}`)));
  (ui.stage.classList.contains('kapali') ? ui.stage.parentElement : ui.stage).append(el);
  setTimeout(() => el.remove(), state.auto ? 2000 : 3000);
}

// Bazı barındırıcılar yeni istek gelmeyince sunucuyu uyutur; masa açıkken uyanık tut.
setInterval(() => { if (session) fetch('/healthz').catch(() => {}); }, 240000);

/* ---------- başla ---------- */
const mine = tabSaved();
if (mine && !location.hash) { session = mine; listen(); } else door();
