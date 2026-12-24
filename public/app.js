import { STATS, TYPES, MAX_BOTS } from './types.js';
import { face, faceFor } from './avatars.js';
import { MAPS } from './maps.js';

const root = document.getElementById('root');
const NS = 'http://www.w3.org/2000/svg';
const TIERS = { legend: 'Efsane!', full: 'Helal!', cost: 'Olur, ama...', fail: 'Eyvah.', shame: 'Rezalet!' };
/* ---------- küçük yardımcılar ---------- */
function h(tag, props = {}, ...kids) {
  const [name, ...cls] = tag.split('.');
  const el = document.createElement(name || 'div');
  if (cls.length) el.className = cls.join(' ');
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'c') el.style.setProperty('--c', v);
    else if (k === 'value') el.value = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat(9).filter((x) => x != null && x !== false));
  return el;
}
function s(tag, props = {}, ...kids) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(props)) if (v != null) el.setAttribute(k, v);
  el.append(...kids.filter(Boolean));
  return el;
}
function avatar(key, cls = '', mood) {
  const el = h(`span.av${cls}`, { 'aria-hidden': 'true' });
  el.innerHTML = `<svg viewBox="0 0 100 100">${face(key, mood) ?? ''}</svg>`;
  return el;
}
const sign = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
const pips = (n, max, cls = '') => h(`span.pips${cls}`, { role: 'img', 'aria-label': `${n} / ${max}` }, Array.from({ length: max }, (_, i) => h(i < n ? 'i.on' : 'i')));
const any = (a) => a[Math.floor(Math.random() * a.length)];

let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('on');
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
const KEY = 'altin-kulak';
let session = null, state = null, ui = null, lastRoll = null, stream = null, credit = false;
const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const tabSaved = () => { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } };

async function post(url, body) {
  let r;
  try {
    r = await fetch(url, { method: 'POST', body: JSON.stringify(body), headers: session ? { Authorization: `Bearer ${session.token}` } : {} });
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
  stream?.abort(); stream = null;
  sessionStorage.removeItem(KEY);
  if (forget && saved()?.token === session?.token) localStorage.removeItem(KEY);
  session = state = ui = lastRoll = null;
  door();
  if (msg) toast(msg);
}
async function listen() {
  const ac = stream = new AbortController();
  let lost = false;
  while (stream === ac) {
    try {
      const r = await fetch('/api/stream', { headers: { Authorization: `Bearer ${session.token}` }, signal: ac.signal });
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
  const name = h('input', { required: true, maxlength: 24, autocomplete: 'nickname', placeholder: 'Sana ne diyelim?' });
  const codeIn = h('input.kod', { maxlength: 5, value: code, autocomplete: 'off', autocapitalize: 'characters', placeholder: 'KOD', 'aria-label': 'Masa kodu' });
  const solo = h('button.btn.big', { type: 'button', onclick: () => go('/api/solo') }, 'Tek başına oyna');
  const form = h('form.ticket', { onsubmit: (e) => { e.preventDefault(); go(codeIn.value.trim() ? '/api/join' : '/api/solo', !!codeIn.value.trim()); } },
    back && h('button.btn.mint', { type: 'button', onclick: () => enter(back) }, `${back.code} masasına dön`),
    h('label.field', {}, 'Adın', name),
    !code && [solo, h('p.hint', {}, 'Rastgele bir GM ve yanına alacağın yoldaşlarla. İstersen arkadaşın da kodla katılır.')],
    h('div.field', {}, 'Davet kodun mu var?', h('div.row', {}, codeIn, h(code ? 'button.btn' : 'button.btn.quiet', {}, 'Masaya otur'))),
    code ? h('button.link', { type: 'button', onclick: () => go('/api/solo') }, 'Tek başına oyna') : null,
    h('button.link', { type: 'button', onclick: () => go('/api/rooms') }, 'GM ben olacağım, masa aç'));
  const neon = h('div.sign');
  const ear = '<path class="tube g" d="M0 0C-40-34-46-104-10-152C26-110 38-44 22 0M-8-116C6-84 9-52 7-24"/>';
  neon.innerHTML = `<svg viewBox="0 0 560 330" role="img" aria-label="Altın Kulak Pavyonu">
    <g transform="translate(206 150) rotate(-30)">${ear}</g><g transform="translate(290 150) rotate(30) scale(-1 1)">${ear}</g>
    <path class="tube g" d="M160 158h176M200 158c0-46 96-46 96 0"/>
    <text x="0" y="262">Altın <tspan class="bad">K</tspan>ulak</text><text class="sub" x="6" y="312">PAVYON · ULUS · 03:33</text></svg>`;
  const person = ([id, t]) => h('li', { c: t.color }, avatar(id, '.big'), h('h3', {}, t.name), h('b', {}, t.job), h('p', {}, t.pitch));
  const all = Object.entries(TYPES);
  root.replaceChildren(h('div.door', {}, garland(),
    h('div.front', {},
      h('div', {}, neon, h('p.lead', {}, 'Ankara\'da bir pavyon var, girmesi bedava. Saat hep 03:33 ve hesap anılarla ödeniyor. Hatırladığın her şeyi kaybetmeden sabahı getir.')),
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
      h('h2', {}, 'Masaya oturanlar'), h('ul.crew', {}, all.filter(([, t]) => !t.house).map(person)),
      h('h2', {}, 'Pavyonun kadınları'), h('p.under', {}, 'Buranın gerçek sahipleri. Onlarla oynayabilir ya da birini yoldaş alabilirsin.'),
      h('ul.crew.four', {}, all.filter(([, t]) => t.house).map(person)))));
}

/* ---------- karakter ---------- */
function create() {
  const holder = (id) => state.players.find((p) => p.char?.type === id && !p.bot);
  let type = Object.keys(TYPES).find((id) => !holder(id)), busy = false;
  const cards = h('div.pick'), sheet = h('div.sheet');
  const drawCards = () => {
    const focus = cards.contains(document.activeElement);
    cards.replaceChildren(...Object.entries(TYPES).map(([id, x]) => h('button', { c: x.color, 'aria-pressed': String(id === type), disabled: !!holder(id), onclick: () => { type = id; drawCards(); drawSheet(); } },
      avatar(id), h('span', {}, x.name), h('small', {}, holder(id) ? `${holder(id).name} aldı` : x.job))));
    if (focus) cards.querySelector('[aria-pressed=true]').focus();
  };
  const drawSheet = () => {
    const t = TYPES[type];
    const mems = t.memories.map((m, i) => h('input', { maxlength: 90, value: m, 'aria-label': `${i + 1}. anı` }));
    sheet.style.setProperty('--c', t.color);
    sheet.replaceChildren(avatar(type, '.huge'),
      h('div', {}, h('h2', {}, t.name), h('p.pitch', {}, t.pitch),
        h('div.mods', {}, Object.entries(STATS).map(([k, x]) => h('span', {}, h('b', {}, sign(t.stats[k])), x.name))),
        h('p', {}, h('b', {}, `${t.skill.name}: `), t.skill.text), h('p', {}, h('b', {}, 'Cebinde: '), t.item)),
      h('div', {}, h('div.field', {}, 'Kaybetmek istemediğin üç anı', mems),
        h('button.btn.big', { onclick: async (e) => {
          if (busy) return; busy = true; e.target.disabled = true;
          if (!await act('character', { type, memories: mems.map((m) => m.value) })) { busy = false; e.target.disabled = false; }
        } }, `${t.name} olarak gir`)));
  };
  drawCards(); drawSheet();
  root.replaceChildren(h('div.create', {}, h('h1', {}, 'Bu gece kim oluyorsun?'), h('p', {}, state.intro), cards, sheet));
  scrollTo(0, 0);
  create.sync = () => { if (holder(type) && !busy) { type = Object.keys(TYPES).find((id) => !holder(id)); drawSheet(); } drawCards(); };
}

/* ---------- masa ---------- */
// "Adisyon" hikâyesi kendi göstergelerini kullanır: cüzdan, ayıklık, itibar, efkar.
const isNight = () => state.auto?.story === 'adisyon';
function build() {
  const gm = state.you.gm;
  const u = { gm, top: h('header.top'), left: h('aside.left'), party: h('ul.party'), log: h('ol'), tokens: new Map() };
  u.tale = !gm && state.auto ? h('div.tale', { 'aria-live': 'polite' }) : null;
  u.bg = s('g'); u.layer = s('g');
  const clip = s('clipPath', { id: 'yuz' }, s('circle', { cx: 50, cy: 50, r: 50 })), frame = s('clipPath', { id: 'cerceve' }, s('rect', { width: 1000, height: 640, rx: 34 }));
  u.bg.setAttribute('clip-path', 'url(#cerceve)');
  u.svg = s('svg', { viewBox: '0 0 1000 640', role: 'group', 'aria-label': 'Sahne haritası' }, s('defs', {}, clip, frame), u.bg, u.layer);
  u.stage = h('div.stage', {}, u.svg);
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
  u.tabs = h('nav.tabs', { 'aria-label': 'Bölümler' }, [['mid', 'Sahne'], ['left', gm ? 'GM defteri' : 'Kartım'], ['right', 'Günlük']].map(([id, name]) => h('button', { 'aria-pressed': String(id === 'mid'), onclick: (e) => {
    u.el.dataset.tab = id;
    for (const b of u.tabs.children) b.setAttribute('aria-pressed', String(b === e.currentTarget));
    if (id === 'right') u.scroll.scrollTop = 1e9;
  } }, name)));
  u.el = h(state.auto ? 'div.table.auto' : 'div.table', { 'data-tab': 'mid' }, u.top, u.left, h('section.mid', { 'aria-label': 'Sahne' }, u.stage, u.tale, u.party), h('section.right', { 'aria-label': 'Günlük' }, u.scroll, form), u.tabs);
  u.open = new Set(['anlat']);
  root.replaceChildren(u.el);
  return u;
}

function render() {
  const me = state.players.find((p) => p.id === state.you.id);
  if (!state.you.gm && !me.char) { if (ui !== 'create') { ui = 'create'; create(); } else create.sync(); return; }
  if (!ui || ui === 'create') ui = build();
  drawTop(); drawMap(); drawParty(); drawLog();
  if (state.you.gm) drawBook(); else drawCard(me);
  if (ui.tale) drawTale(me);
  drawThrow();
}

async function invite() {
  const link = `${location.origin}/#${state.code}`;
  try { await navigator.clipboard.writeText(link); toast('Davet bağlantısı kopyalandı.'); } catch { prompt('Davet bağlantısı:', link); }
}
function drawTop() {
  const saat = state.auto?.saat;
  paint(ui.top, [state.scene, state.clock, state.gmOnline, saat, isNight()], () => [
    h('span.logo', {}, 'Altın Kulak'),
    h('div.grow', {}, h('h1', {}, state.scene.title), h('small', {}, `${state.scene.place}${state.gmOnline ? '' : ' (GM şu an bağlı değil)'}`)),
    isNight() ? saat && h('div.saat', { 'aria-label': `Saat ${saat}` }, h('i', {}, 'Saat '), saat) : h('div.dawn', { role: 'img', 'aria-label': `Şafak Sayacı ${state.clock} / ${state.maxClock}`, title: 'Dolunca gece başa sarar' }, h('b', {}, 'Şafak'), h('span', {}, Array.from({ length: state.maxClock }, (_, i) => h(i < state.clock ? 'i.on' : 'i')))),
    h('button.btn.quiet.small', { 'data-k': 'invite', onclick: invite, title: 'Davet bağlantısını kopyala' }, 'Davet et ', h('span.code', {}, state.code)),
    h('button.btn.quiet.small', { 'data-k': 'leave', onclick: () => leave('Masan duruyor. Kapıdan geri dönebilirsin.') }, 'Çık'),
  ]);
}

function drawMap() {
  if (ui.scene !== state.scene.id) { ui.scene = state.scene.id; ui.bg.innerHTML = MAPS[state.scene.id](); }
  const list = [
    ...state.cast.map((c) => ({ ...c, face: c.type ?? faceFor(c.name), mine: ui.gm, ring: c.foe ? '#ff5470' : '#fff3dc', color: c.foe ? '#c9423f' : '#d9c7a2' })),
    ...state.players.filter((p) => p.char && state.pos[p.id]).map((p) => ({ id: p.id, name: p.char.name, face: p.char.type, ...state.pos[p.id], ring: p.id === state.you.id ? '#ffd45e' : '#8ff0d6', color: TYPES[p.char.type].color, mine: ui.gm || p.id === state.you.id, down: p.can === 0 })),
  ];
  const seen = new Set();
  for (const t of list) {
    seen.add(t.id);
    let g = ui.tokens.get(t.id);
    if (!g) {
      const label = t.name.length > 16 ? t.name.slice(0, 15) + '…' : t.name;
      g = s('g', {}, s('title'), s('circle', { r: 37, 'stroke-width': 5 }));
      g.firstChild.textContent = t.name;
      if (face(t.face)) g.append(s('g', { class: 'face', 'clip-path': 'url(#yuz)', transform: 'translate(-34 -34) scale(.68)' }));
      else { const x = s('text', { y: 9, class: 'in' }); x.textContent = t.name[0]; g.append(x); }
      const n = s('text', { y: 57 }); n.textContent = label; g.append(n);
      ui.layer.append(g); ui.tokens.set(t.id, g);
      if (t.mine) drag(g, t.id);
    }
    g.setAttribute('class', `tok${t.mine ? ' mine' : ''}${t.hidden || t.down ? ' hid' : ''}${g._drag ? ' drag' : ''}`);
    const c = g.querySelector('circle'), f = g.querySelector('.face');
    if (f && g._down !== !!t.down) { g._down = !!t.down; f.innerHTML = face(t.face, t.down ? 'down' : ''); }
    c.setAttribute('fill', t.color); c.setAttribute('stroke', t.ring);
    if (t.hidden) c.setAttribute('stroke-dasharray', '9 7'); else c.removeAttribute('stroke-dasharray');
    if (!g._drag) g.style.transform = `translate(${t.x}px,${t.y}px)`;
  }
  for (const [id, g] of ui.tokens) if (!seen.has(id)) { g.remove(); ui.tokens.delete(id); }
}
function drag(g, id) {
  const at = (e) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ui.svg.getScreenCTM().inverse());
    return { x: Math.min(970, Math.max(30, p.x)), y: Math.min(610, Math.max(30, p.y)) };
  };
  const show = (p) => { g.style.transform = `translate(${p.x}px,${p.y}px)`; };
  g.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); ui.layer.append(g); g.setPointerCapture(e.pointerId); g._drag = true; g.classList.add('drag'); });
  g.addEventListener('pointermove', (e) => { if (g._drag) show(at(e)); });
  const end = async (e, ok) => {
    if (!g._drag) return;
    const p = at(e);
    if (ok) await act('move', { id, ...p });
    g._drag = false; if (ui?.tokens) drawMap();
  };
  g.addEventListener('pointerup', (e) => end(e, true));
  g.addEventListener('pointercancel', (e) => end(e, false));
}

function drawParty() {
  paint(ui.party, [state.players, isNight()], () => {
    if (!state.players.length) return h('li', {}, h('div', {}, h('b', {}, 'Masa henüz boş'), h('small', {}, `Kodu paylaş: ${state.code}`)));
    return state.players.map((p) => h(p.online ? 'li' : 'li.off', { c: p.char && TYPES[p.char.type].color }, p.char && avatar(p.char.type, '', p.can === 0 ? 'down' : ''), h('div', {},
      h('b', {}, p.char?.name ?? p.name),
      p.char ? [h('small', {}, p.bot ? 'Yoldaş' : `${p.name}${p.online ? '' : ', çevrimdışı'}`), !isNight() && [pips(p.can, 5, '.tiny'), pips(p.hesap, 6, '.h.tiny')]] : h('small', {}, 'Karakterini seçiyor'))));
  });
}

function line(l) {
  const tag = (cls, ...kids) => h(`li.${cls}`, {}, ...kids);
  switch (l.kind) {
    case 'scene': return tag('scene', h('b', {}, l.text), l.sub);
    case 'story': return tag('story', l.text);
    case 'say': { const f = l.type ?? l.face ?? faceFor(l.who); return tag(l.act ? 'say.act' : 'say', face(f) ? avatar(f, '.lil') : null, h('div', {}, h('b', {}, l.who), h('span', {}, l.text))); }
    case 'join': return tag('join', l.text, l.sub && ` (${l.sub})`);
    case 'roll': return tag('roll', h('span', {}, h('b', {}, l.who), ` ${l.stat}`), h('strong', { class: `t-${l.tier}` }, String(l.total)),
      h('span', {}, `${l.dice.map((v, i) => (i === l.drop ? `(${v})` : v)).join(' + ')} ${l.mod < 0 ? '−' : '+'} ${Math.abs(l.mod)}`),
      h('span', { style: 'grid-column:1/-1' }, h('span.tier', { class: `tier t-${l.tier}` }, `${TIERS[l.tier]} `), l.text));
    case 'dice': return tag('dice', h('b', {}, l.who), ` d${l.sides} attı: `, h('b', {}, String(l.total)), l.secret && ' (gizli)');
    case 'skill': return tag('skill', h('b', {}, `${l.who}, ${l.title}! `), l.text);
    case 'clue': return tag('clue', h('b', {}, `İpucu: ${l.title}. `), l.text);
    case 'event': return tag('event', l.text, l.secret && h('div', {}, h('button.btn.small', { style: 'margin-top:8px', onclick: () => act('share', { id: l.id }) }, 'Oyunculara göster')));
    case 'forget': return tag('forget', `${l.who} unuttu: `, h('q', {}, l.text));
    case 'recall': return l.note ? tag('recall', `${l.who} ${l.note}`) : tag('recall', `${l.who} hatırladı: `, h('q', {}, l.text));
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

function drawCard(me) {
  const t = TYPES[me.char.type];
  const stuck = me.can === 0 || me.owed > 0;
  const { online, ...mine } = me;
  const night = isNight(), bill = state.auto?.table?.bill;
  paint(ui.left, [mine, state.clues, credit, night, bill, state.auto?.phase], () => [
    h('div.who', { c: t.color }, avatar(me.char.type, '.big', me.can === 0 ? 'down' : ''), h('div', {}, h('h2', {}, me.char.name), h('small', {}, t.job))),
    !state.auto && me.owed > 0 && h('div.debt', { role: 'alert' }, h('h3', {}, 'Hesap doldu'), 'Hangi anını bırakıyorsun?', me.memories.map((m, i) => !m.lost && h('button', { onclick: () => act('forget', { index: i }) }, m.text))),
    !state.auto && me.can === 0 && h('div.debt', { role: 'alert' }, h('h3', {}, 'Yere serildin'), h('button', { onclick: () => act('getup') }, 'Kalk (3 Can, hesaba 3 yazılır)')),
    !night && h('section', {}, h('div.meter', {}, h('b', {}, 'Can'), pips(me.can, 5), h('b', {}, 'Hesap'), pips(me.hesap, 6, '.h'))),
    state.auto ? h('section', {}, h('h3', {}, 'Özelliklerin'), h('div.mods', {}, Object.entries(STATS).map(([k, x]) => h('span', {}, h('b', {}, sign(t.stats[k] * (night ? 2 : 1))), x.name)))) : h('section', {}, h('h3', {}, 'Zar at'),
      h('label.check.credit', {}, h('input', { type: 'checkbox', checked: credit, 'data-k': 'credit', onchange: (e) => { credit = e.target.checked; } }), 'Hesaba yaz: üç zar at, en düşüğü sayma'),
      h('div.rolls', {}, Object.entries(STATS).map(([k, x]) => h('button', { disabled: stuck, 'data-k': k, onclick: async () => {
        const c = credit; credit = false;
        ui.left.querySelector('[data-k=credit]').checked = false;
        await act('roll', { stat: k, credit: c });
      } }, h('b', {}, x.name), h('em', {}, sign(t.stats[k])), h('small', {}, x.hint))))),
    bill && h('section.slip', {}, h('h3', {}, 'Adisyon'), h('ul', {}, bill.slice(-9).map((x) => h('li', {}, h('span', {}, x.name), h('b', {}, x.tl)))), bill.length > 9 && h('p', {}, `ve öncesinde ${bill.length - 9} satır`), h('p.sum', {}, 'Toplam ', h('b', {}, state.auto.table.sum))),
    h('section', {}, h('h3', {}, t.skill.name), h('p', {}, t.skill.text), state.auto && h('p.hint', {}, night ? 'Gecede bir kez. Efkarı 15 azaltır, itibarı 5 artırır.' : 'Hesabından bir çizgi siler. Hesabın boşsa 1 Can verir.'),
      h('button.btn.quiet.small', { style: 'margin-top:8px', disabled: me.skillUsed || (night && state.auto.phase !== 'play'), 'data-k': 'skill', onclick: () => act('skill') }, me.skillUsed ? (night ? 'Bu gece kullandın' : 'Bu sahnede kullandın') : 'Yeteneği kullan')),
    h('section', {}, h('h3', {}, 'Anıların'), night && h('p.hint', {}, 'Efkar basınca aklına bunlar gelir.'), h('ul.mems', {}, me.memories.map((m) => h(m.lost ? 'li.lost' : 'li', {}, m.text)))),
    h('section', {}, h('h3', {}, 'Cebindeki'), h('p', {}, t.item)),
    !state.auto && state.clues.length > 0 && h('section', {}, h('h3', {}, 'Bulduğunuz ipuçları'), h('ul.mems', {}, state.clues.map((c) => h('li', {}, h('span', {}, h('b', {}, `${c.title}. `), c.text))))),
  ]);
}

function drawBook() {
  const b = state.book, sc = b.scene;
  paint(ui.as, [state.scene.id, state.cast.map((c) => c.name)], () => [h('option', { value: '' }, 'Anlatıcı olarak'), [...new Set(state.cast.map((c) => c.name))].map((n) => h('option', { value: n }, `${n} olarak`))]);
  const step = (label, value, minus, plus) => h('span.step', {}, `${label} `, h('button', { 'aria-label': `${label} azalt`, 'data-k': `${minus.k}-`, onclick: minus.f }, '−'), h('b', {}, String(value)), h('button', { 'aria-label': `${label} artır`, 'data-k': `${minus.k}+`, onclick: plus }, '+'));
  const stepper = (label, value, k, f) => step(label, value, { k, f: () => f(-1) }, () => f(1));
  const fold = (id, title, ...kids) => h('details', { open: ui.open.has(id), ontoggle: (e) => { if (e.target.open) ui.open.add(id); else ui.open.delete(id); } }, h('summary', { 'data-k': id }, title), h('div', {}, kids));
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
        h('label.field', {}, 'Yeni biri', h('input', { name: 'name', maxlength: 32, required: true, 'data-k': 'spawn' })),
        h('div.bar', {}, h('label.check', {}, h('input', { type: 'checkbox', name: 'foe' }), 'Düşman'), h('button.btn.quiet.small', {}, 'Gizli olarak ekle')))),
    fold('oyuncu', 'Oyuncular', people.length ? people.map((p) => h('div.npc', {}, h('b', {}, p.char?.name ?? p.name), h('p', {}, p.char ? `${TYPES[p.char.type].job}, ${p.name}` : 'Karakterini seçiyor'),
      p.bot && h('div.bar', {}, Object.entries(STATS).map(([k, x]) => h('button.btn.quiet.small', { 'data-k': `r${p.id}${k}`, onclick: () => act('botroll', { id: p.id, stat: k }) }, `${x.name} ${sign(TYPES[p.char.type].stats[k])}`))),
      p.char && h('div.bar', {}, stepper('Can', p.can, `c${p.id}`, (d) => act('adjust', { id: p.id, field: 'can', delta: d })), stepper('Hesap', p.hesap, `b${p.id}`, (d) => act('adjust', { id: p.id, field: 'hesap', delta: d }))),
      p.char && h('ul.mems', {}, p.memories.map((m, i) => h(m.lost ? 'li.lost' : 'li', {}, m.text, m.lost && h('button.btn.quiet.small', { onclick: () => act('recall', { id: p.id, index: i }) }, 'Geri ver')))),
      h('div.bar', {}, h('button.btn.quiet.small', { onclick: () => { if (confirm(`${p.char?.name ?? p.name} masadan kaldırılsın mı? Karakteri silinir.`)) act('kick', { id: p.id }); } }, 'Masadan kaldır')))) : h('p', {}, 'Henüz kimse oturmadı.'),
      people.filter((p) => p.bot).length < MAX_BOTS && [h('p', { style: 'margin-top:12px' }, h('b', {}, 'Yoldaş ekle (bot)')), h('div.bar', {}, Object.keys(TYPES).filter((id) => !people.some((p) => p.char?.type === id)).map((id) => h('button.face', { title: TYPES[id].name, 'aria-label': `${TYPES[id].name} yoldaş olsun`, onclick: () => act('addbot', { type: id }) }, avatar(id))))]),
    fold('sahne', 'Sahne değiştir', h('div.scenes', {}, b.scenes.map((x, i) => h('button', { 'aria-current': String(x.id === sc.id), 'data-k': `s${x.id}`, onclick: () => x.id !== sc.id && act('scene', { id: x.id }) }, `${i + 1}. ${x.title}`)))),
    fold('gercek', 'Gecenin gerçeği', h('ul.dots', {}, b.secret.map((x) => h('li', {}, x)))),
  ]);
}

/* ---------- otomatik GM ---------- */
const pickUi = { by: null, credit: false, own: false };
function drawTale(me) {
  const a = state.auto;
  const crew = state.players.filter((p) => p.char && (p.id === me.id || p.bot));
  if (!crew.some((p) => p.id === pickUi.by && p.id !== a.tired && p.can > 0)) pickUi.by = me.id;
  const again = () => { ui.tale._key = null; drawTale(me); };
  const slim = state.players.map((p) => [p.id, p.can, p.owed, p.bot, p.char?.type, p.memories]);
  paint(ui.tale, [a, slim, pickUi], () => {
    const talk = (key, name, ...kids) => h('div.talk', {}, avatar(key), h('div', {}, name && h('b.name', {}, name), kids));
    const T = a.table, gauge = (name, v, cls) => h('span.gauge', { role: 'img', 'aria-label': `${name} ${v} / 100` }, h('b', {}, name), h('i', {}, h(`em${cls}`, { style: `width:${v}%` })), String(v));
    const gauges = T && a.phase === 'play' && h('div.gauges', {}, h('span', {}, 'Cüzdan ', h('b', {}, T.cep)), h('span', {}, 'Adisyon ', h('b', {}, T.sum)), gauge('Ayıklık', T.ay, T.ay <= 30 ? '.bad' : '.ay'), gauge('İtibar', T.it, T.it <= 30 ? '.bad' : '.it'), gauge('Efkar', T.ef, T.ef >= 70 ? '.bad' : '.ef'));
    const head = a.phase === 'play' && h('div.trail', {}, h('span', { role: 'img', 'aria-label': `Sahne ${a.step} / ${a.steps}` }, Array.from({ length: a.steps }, (_, i) => h(i < a.step - 1 ? 'i.done' : i === a.step - 1 ? 'i.now' : 'i'))),
      a.items?.map((x) => h('span.item', { title: x.text }, x.name)), gauges);

    if (a.phase === 'lobby') {
      const bots = crew.filter((p) => p.bot).map((p) => p.char.type);
      const free = Object.keys(TYPES).filter((id) => !state.players.some((p) => !p.bot && p.char?.type === id));
      const random = () => act('bots', { types: [...free].sort(() => Math.random() - 0.5).slice(0, 2) });
      const tales = [['adisyon', 'Adisyon', 'Gerçekçi bir gece. Cüzdanını, ayıklığını, itibarını ve efkarını kolla. Hesabı ödeyip çıkabilecek misin?', 'Kısa, yaklaşık 9 tur'], ['0333', '03:33', 'Karanlık masal. Saat durmuş, hesap anılarla ödeniyor ve patron şapkasını hiç çıkarmıyor.', 'Uzun, 6 sahne']];
      return [talk(a.gm.key, `Bu gecenin GM'i: ${a.gm.name}`, h('p', {}, a.hi), h('p.hint', {}, a.gm.desc)),
        h('div.tales', { role: 'group', 'aria-label': 'Hikâye' }, tales.map(([key, name, text, len]) => h('button', { 'aria-pressed': String(a.story === key), 'data-k': `h${key}`, onclick: () => act('story', { key }) }, h('b', {}, name), h('span', {}, text), h('small', {}, len)))),
        h('div', {}, h('h3', {}, `Yanına kimi alıyorsun? (en fazla ${MAX_BOTS})`),
          h('div.faces', {}, free.map((id) => { const on = bots.includes(id); return h('button.face', { 'aria-pressed': String(on), 'data-k': `y${id}`, disabled: !on && bots.length >= MAX_BOTS, onclick: () => act('bots', { types: on ? bots.filter((x) => x !== id) : [...bots, id] }) }, avatar(id), h('small', {}, TYPES[id].name)); }))),
        h('div.bar', {}, h('button.btn.big', { 'data-k': 'start', onclick: () => act('start') }, 'Geceyi başlat'), h('button.btn.quiet', { 'data-k': 'rnd', onclick: random }, 'Rastgele yoldaş'))];
    }
    if (a.phase === 'end') {
      return [talk(a.gm.key, a.gm.name, h('h2.fin', {}, a.end.title), h('p.big', {}, a.end.text)),
        a.end.sum ? h('dl.sum', {}, a.end.sum.map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))) : h('ul.keep', {}, state.players.filter((p) => p.char).map((p) => h('li', {}, avatar(p.char.type), h('div', {}, h('b', {}, p.char.name), p.memories.map((m) => h(m.lost ? 'p.lost' : 'p', {}, m.text)))))),
        h('div.bar', {}, a.end.key === 'onuc' && h('button.btn.big', { onclick: () => act('on13') }, '13 numaraya otur'), h(a.end.key === 'onuc' ? 'button.btn.quiet' : 'button.btn.big', { onclick: () => act('again') }, 'Yeni gece, yeni GM'))];
    }
    if (a.result) {
      const r = a.result;
      return [head, h(r.tier ? 'div.outcome.wait' : 'div.outcome', {},
        r.tier ? talk(r.type, null, h(`b.tier.t-${r.tier}`, {}, TIERS[r.tier]), h('p.big', {}, r.text), r.fx.length > 0 && h('div.fx', {}, r.fx.map((x) => h('span', {}, x))))
          : talk(a.gm.key, a.gm.name, h('p.big', {}, r.text)),
        r.quip && h('p.quip', {}, avatar(a.gm.key, '.lil'), r.quip),
        h('div.bar', {}, h('button.btn.big', { 'data-k': 'next', onclick: () => act('next', { n: a.n }) }, r.retry ? (['fail', 'shame'].includes(r.tier) && !r.check ? 'Bir daha dene' : 'Masaya dön') : 'Devam et')))];
    }
    if (!T && me.owed > 0) return [head, h('div.debt', { role: 'alert' }, h('h3', {}, 'Hesap doldu. Hangi anını bırakıyorsun?'), me.memories.map((m, i) => !m.lost && h('button', { onclick: () => act('forget', { index: i }) }, m.text)))];
    if (!T && me.can === 0) return [head, h('div.debt', { role: 'alert' }, h('h3', {}, 'Yere serildin. Pavyonda ölmek yasak.'), h('button', { onclick: () => act('getup') }, 'Kalk (3 Can, hesaba 3 yazılır)'))];
    const b = a.beat, actor = crew.find((p) => p.id === pickUi.by), raw = TYPES[actor.char.type].stats, stats = T ? Object.fromEntries(Object.keys(STATS).map((k) => [k, raw[k] * 2])) : raw;
    const choose = (extra) => { const c = pickUi.credit; Object.assign(pickUi, { credit: false, own: false }); act('choose', { n: a.n, by: actor.id, credit: c, ...extra }); };
    const idea = h('input', { maxlength: 160, 'data-k': 'idea', 'aria-label': 'Kendi fikrin', placeholder: 'Ne yapmak istiyorsun?' });
    return [head,
      b.aside && h('p.aside', {}, b.aside),
      talk(faceFor(b.who) ?? a.gm.key, b.who ?? a.gm.name, h('p.big', {}, b.text)),
      crew.length > 1 && h('div.actor', { role: 'group', 'aria-label': 'Hamleyi kim yapsın' }, h('b', {}, 'Kim yapsın?'), crew.map((p) => h('button.face', { 'aria-pressed': String(p === actor), disabled: p.id === a.tired || p.can === 0, 'data-k': `k${p.id}`, title: p.id === a.tired ? 'Az önce oynadı, dinleniyor' : p.char.name, onclick: () => { pickUi.by = p.id; again(); } }, avatar(p.char.type), h('small', {}, p.id === me.id ? 'Sen' : p.char.name.split(' ')[0])))),
      h('div.opts', {}, b.opts.map((o) => h('button.opt', { disabled: o.used || o.missing?.length > 0, 'data-k': `o${o.i}`, onclick: () => choose({ i: o.i }) },
        h('span', {}, o.label), h('small', {}, o.used ? 'Denendi, olmadı' : o.missing?.length ? (T ? o.missing[0] : `Eksik: ${o.missing.join(', ')}`) : o.stat ? `${STATS[o.stat].name} ${sign(stats[o.stat] + (o.bonus ?? 0))}` : 'Zar yok, geri dönüş de yok'))),
        b.own && !pickUi.own && h('button.opt.mine', { 'data-k': 'own', onclick: () => { pickUi.own = true; again(); ui.tale.querySelector('[data-k=idea]').focus(); } }, h('span', {}, 'Benim başka bir fikrim var'), h('small', {}, 'Kendin yaz'))),
      b.own && pickUi.own && h('div.own', {}, idea, h('div.bar', {}, Object.entries(STATS).map(([k, x]) => h('button.btn.quiet.small', { onclick: () => (idea.value.trim() ? choose({ i: -1, text: idea.value, stat: k }) : (idea.focus(), toast('Önce fikrini yaz.'))) }, `${x.name} ${sign(stats[k] + (b.moods?.[k] ?? 0))}`)))),
      !(T && T.ay === 0) && h('label.check', {}, h('input', { type: 'checkbox', checked: pickUi.credit, 'data-k': 'cr', onchange: (e) => { pickUi.credit = e.target.checked; } }), T ? 'Cesaret dublesi iç: iki zar at, iyisi sayılsın (Ayıklık −12)' : 'Hesaba yaz: üç zar at, en düşüğü sayma'),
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
  if (ui.el.dataset.tab !== 'mid' && matchMedia('(max-width:1080px)').matches) toast(`${r.who}: ${r.total}. ${TIERS[r.tier]}`);
  ui.stage.querySelector('.throw')?.remove();
  const el = h('div.throw', { 'aria-hidden': 'true' },
    h('div.set', {}, r.dice.map((v, i) => r.d20 ? h(i === r.drop ? 'div.d20.drop' : 'div.d20', {}, String(v)) : h(i === r.drop ? 'div.die.drop' : 'div.die', {}, Array.from({ length: 9 }, (_, n) => (FACES[v].includes(n) ? h('i') : h('span')))))),
    h(r.tier === 'fail' || r.tier === 'shame' ? 'div.after.bad' : 'div.after', {}, h('b', {}, `${r.total}, ${TIERS[r.tier]}`), h('span', {}, `${r.who} (${r.stat}). ${r.text}`)));
  ui.stage.append(el);
  setTimeout(() => el.remove(), state.auto ? 2000 : 3000);
}

// Bazı barındırıcılar yeni istek gelmeyince sunucuyu uyutur; masa açıkken uyanık tut.
setInterval(() => { if (session) fetch('/healthz').catch(() => {}); }, 240000);

/* ---------- başla ---------- */
const mine = tabSaved();
if (mine && !location.hash) { session = mine; listen(); } else door();
