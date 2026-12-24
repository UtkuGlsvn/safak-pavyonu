import { STATS, TYPES } from './types.js';
import { MAPS } from './maps.js';

const root = document.getElementById('root');
const NS = 'http://www.w3.org/2000/svg';
const TIERS = { legend: 'Efsane!', full: 'Helal!', cost: 'Olur, ama...', fail: 'Eyvah.', shame: 'Rezalet!' };
const ICONS = {
  kabadayi: 'M5 11V8a2 2 0 0 1 4 0V7a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v1a2 2 0 0 1 3 2v4a6 6 0 0 1-6 6h-3a7 7 0 0 1-7-7v-1a2 2 0 0 1 2-2h6',
  dolmuscu: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM3 11l7 1M21 11l-7 1M12 14v7',
  memur: 'M9 13c1-3-1-4-1-6a4 4 0 0 1 8 0c0 2-2 3-1 6M5 13h14v4H5zM5 21h14',
  assolist: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4M8 21h8',
  falci: 'M4 10h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 11h2a2 2 0 0 1 0 5h-2M8 3c-1 2 1 2 0 4M12 3c-1 2 1 2 0 4',
  klavyeci: 'M20 3l-8 8M18 2l4 4M12 11c-2-2-6-1-8 3-2 3-1 7 2 7 5 1 9-4 8-8zM8 16l2 1',
};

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
const icon = (type) => s('svg', { viewBox: '0 0 24 24', class: 'ico', 'aria-hidden': 'true' }, s('path', { d: ICONS[type] }));
const badge = (type, small) => h(small ? 'span.badge.lil' : 'span.badge', { c: TYPES[type].color }, icon(type));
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
function door() {
  const back = saved();
  const code = decodeURIComponent(location.hash.slice(1)).slice(0, 5).toUpperCase();
  const submit = (url, read) => async (e) => {
    e.preventDefault();
    const b = e.target.querySelector('button'); b.disabled = true;
    try { enter(await post(url, read(new FormData(e.target)))); } catch (err) { toast(err.message); b.disabled = false; }
  };
  const neon = h('div.sign');
  neon.innerHTML = `<svg viewBox="0 0 560 330" role="img" aria-label="Altın Kulak Pavyonu">
    <g transform="translate(206 150) rotate(-30)"><path class="tube g" d="M0 0C-40-34-46-104-10-152C26-110 38-44 22 0M-8-116C6-84 9-52 7-24"/></g><g transform="translate(290 150) rotate(30) scale(-1 1)"><path class="tube g" d="M0 0C-40-34-46-104-10-152C26-110 38-44 22 0M-8-116C6-84 9-52 7-24M-29-128L-10-152L8-130"/></g>
    <path class="tube g" d="M160 158h176M200 158c0-46 96-46 96 0"/>
    <text x="0" y="262">Altın <tspan class="bad">K</tspan>ulak</text><text class="sub" x="6" y="312">PAVYON · ULUS · 03:33</text></svg>`;
  root.replaceChildren(h('div.door', {},
    h('div.front', {},
      h('div', {}, neon,
        h('p.lead', {}, 'Ankara\'da bir pavyon var, girmesi bedava. Saat hep 03:33, assolist hep aynı şarkıda ve hesap parayla ödenmiyor. Arkadaşlarını topla, hatırladığın her şeyi kaybetmeden sabahı getir.')),
      h('div.paper', {},
        h('h2', {}, 'ADİSYON'), h('hr.rule'),
        back && [h('button.btn', { onclick: () => enter(back) }, `${back.code} masasına dön`), h('hr.rule')],
        h('form', { onsubmit: submit('/api/join', (f) => ({ name: f.get('name'), code: f.get('code') })) },
          h('label.field', {}, 'Adın', h('input', { name: 'name', required: true, maxlength: 24, autocomplete: 'nickname' })),
          h('label.field', { style: 'margin-top:10px' }, 'Masa kodu', h('input', { name: 'code', required: true, maxlength: 5, value: code, autocomplete: 'off', autocapitalize: 'characters', style: 'text-transform:uppercase;letter-spacing:.2em' })),
          h('button.btn', {}, 'Masaya otur')),
        h('hr.rule'),
        h('form', { onsubmit: submit('/api/rooms', (f) => ({ name: f.get('name') })) },
          h('label.field', {}, 'Oyunu sen mi yöneteceksin?', h('input', { name: 'name', required: true, maxlength: 24, placeholder: 'GM adın' })),
          h('button.btn.quiet', {}, 'Yeni masa aç')))),
    h('div.about', {}, h('div', {},
      h('h2', {}, 'Racon şu'),
      h('div.rules', {},
        h('div', {}, h('h3', {}, 'Ne yaptığını anlat, zarı at'), h('p', {}, 'İki zar artı özelliğin. 10 ve üstü: helal. 7 ile 9 arası: olur, ama bir bedeli var. 6 ve altı: eyvah, söz GM\'de.')),
        h('div', {}, h('h3', {}, 'Sıkışırsan hesaba yaz'), h('p', {}, 'Bir zar fazla atarsın, en kötüsü sayılmaz. Karşılığında hesabın kabarır.')),
        h('div', {}, h('h3', {}, 'Hesap dolunca bir anı gider'), h('p', {}, 'Altı çizgi, bir anı eder. Üç anını da kaybedersen garson sana bir yaka kartı uzatır.'))),
      h('h2', {}, 'Bu gece kim oluyorsun?'),
      h('ul.crew', {}, Object.entries(TYPES).map(([id, t]) => h('li', {}, badge(id), h('div', {}, h('h3', {}, t.name), h('p', {}, t.pitch)))))))));
}

/* ---------- karakter ---------- */
function create() {
  let type = 'kabadayi', busy = false;
  const cards = h('div.pick'), sheet = h('div.sheet');
  const draw = () => {
    const t = TYPES[type];
    cards.replaceChildren(...Object.entries(TYPES).map(([id, x]) => h('button', { c: x.color, 'aria-pressed': String(id === type), 'data-k': id, onclick: () => { type = id; draw(); cards.querySelector(`[data-k=${id}]`).focus(); } }, badge(id), x.name)));
    const name = h('input', { maxlength: 32, value: any(t.names), 'aria-label': 'Karakterinin adı' });
    const mems = t.memories.map((m, i) => h('input', { maxlength: 90, value: m, 'aria-label': `${i + 1}. anı`, style: 'margin-top:6px' }));
    sheet.replaceChildren(
      h('div', {}, h('p.pitch', {}, t.pitch),
        h('div.mods', {}, Object.entries(STATS).map(([k, x]) => h('span', {}, h('b', {}, sign(t.stats[k])), x.name))),
        h('div.facts', {}, h('p', {}, h('b', {}, `${t.skill.name}: `), t.skill.text), h('p', {}, h('b', {}, 'Cebinde: '), t.item))),
      h('div', {},
        h('div.field', {}, 'Karakterinin adı', h('div.row', {}, name, h('button.btn.quiet', { onclick: () => { name.value = any(t.names.filter((n) => n !== name.value)); } }, 'Değiştir'))),
        h('div.field', {}, 'Kaybetmek istemediğin üç anı', mems),
        h('button.btn', { style: 'margin-top:16px;width:100%', onclick: async (e) => {
          if (busy) return; busy = true; e.target.disabled = true;
          if (!await act('character', { type, name: name.value, memories: mems.map((m) => m.value) })) { busy = false; e.target.disabled = false; }
        } }, 'İçeri gir')));
  };
  draw();
  root.replaceChildren(h('div.create', {}, h('h1', {}, 'Kapıdaki adam adını soruyor'), h('p', {}, state.intro), cards, sheet));
  scrollTo(0, 0);
}

/* ---------- masa ---------- */
function build() {
  const gm = state.you.gm;
  const u = { gm, top: h('header.top'), left: h('aside.left'), party: h('ul.party'), log: h('ol'), tokens: new Map() };
  u.bg = s('g'); u.layer = s('g');
  u.svg = s('svg', { viewBox: '0 0 1000 640', role: 'group', 'aria-label': 'Sahne haritası' }, u.bg, u.layer);
  u.stage = h('div.stage', {}, u.svg);
  u.scroll = h('div.log', { tabindex: '0', 'aria-label': 'Adisyon, oyun günlüğü' }, h('h2', {}, `MASA ${state.code}`), u.log);
  const text = h('input', { name: 'text', maxlength: 600, autocomplete: 'off', placeholder: gm ? 'Anlat ya da konuş' : 'Ne diyorsun, ne yapıyorsun?', 'aria-label': 'Mesaj' });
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
  u.tabs = h('nav.tabs', { 'aria-label': 'Bölümler' }, [['mid', 'Sahne'], ['left', gm ? 'GM defteri' : 'Kartım'], ['right', 'Adisyon']].map(([id, name]) => h('button', { 'aria-pressed': String(id === 'mid'), onclick: (e) => {
    u.el.dataset.tab = id;
    for (const b of u.tabs.children) b.setAttribute('aria-pressed', String(b === e.currentTarget));
    if (id === 'right') u.scroll.scrollTop = 1e9;
  } }, name)));
  u.el = h('div.table', { 'data-tab': 'mid' }, u.top, u.left, h('section.mid', { 'aria-label': 'Sahne' }, u.stage, u.party), h('section.right', { 'aria-label': 'Adisyon' }, u.scroll, form), u.tabs);
  u.open = new Set(['anlat']);
  root.replaceChildren(u.el);
  return u;
}

function render() {
  const me = state.players.find((p) => p.id === state.you.id);
  if (!state.you.gm && !me.char) { if (ui !== 'create') { ui = 'create'; create(); } return; }
  if (!ui || ui === 'create') ui = build();
  drawTop(); drawMap(); drawParty(); drawLog();
  if (state.you.gm) drawBook(); else drawCard(me);
  drawThrow();
}

async function invite() {
  const link = `${location.origin}/#${state.code}`;
  try { await navigator.clipboard.writeText(link); toast('Davet bağlantısı kopyalandı.'); } catch { prompt('Davet bağlantısı:', link); }
}
function drawTop() {
  paint(ui.top, [state.scene, state.clock, state.gmOnline], () => [
    h('span.logo', {}, 'Altın Kulak'),
    h('div.grow', {}, h('h1', {}, state.scene.title), h('small', {}, `${state.scene.place}${state.gmOnline ? '' : ' (GM şu an bağlı değil)'}`)),
    h('div.dawn', { role: 'img', 'aria-label': `Şafak Sayacı ${state.clock} / ${state.maxClock}`, title: 'Dolunca gece başa sarar' }, h('b', {}, 'Şafak'), h('span', {}, Array.from({ length: state.maxClock }, (_, i) => h(i < state.clock ? 'i.on' : 'i')))),
    h('button.btn.quiet.small', { 'data-k': 'invite', onclick: invite, title: 'Davet bağlantısını kopyala' }, 'Davet et ', h('span.code', {}, state.code)),
    h('button.btn.quiet.small', { 'data-k': 'leave', onclick: () => leave('Masan duruyor. Kapıdan geri dönebilirsin.') }, 'Çık'),
  ]);
}

function drawMap() {
  if (ui.scene !== state.scene.id) { ui.scene = state.scene.id; ui.bg.innerHTML = MAPS[state.scene.id](); }
  const list = [
    ...state.cast.map((c) => ({ ...c, mine: ui.gm, color: c.foe ? '#c9423f' : '#d9c7a2' })),
    ...state.players.filter((p) => p.char && state.pos[p.id]).map((p) => ({ id: p.id, name: p.char.name, type: p.char.type, ...state.pos[p.id], color: TYPES[p.char.type].color, mine: ui.gm || p.id === state.you.id, down: p.can === 0 })),
  ];
  const seen = new Set();
  for (const t of list) {
    seen.add(t.id);
    let g = ui.tokens.get(t.id);
    if (!g) {
      const label = t.name.length > 16 ? t.name.slice(0, 15) + '…' : t.name;
      g = s('g', {}, s('title'), s('circle', { r: 27, 'stroke-width': 5 }));
      g.firstChild.textContent = t.name;
      if (t.type) g.append(s('path', { class: 'ico', d: ICONS[t.type], stroke: '#210b17', transform: 'translate(-17 -17) scale(1.42)' }));
      else { const x = s('text', { y: 7, class: 'in' }); x.textContent = t.name[0]; g.append(x); }
      const n = s('text', { y: 46 }); n.textContent = label; g.append(n);
      ui.layer.append(g); ui.tokens.set(t.id, g);
      if (t.mine) drag(g, t.id);
    }
    g.setAttribute('class', `tok${t.mine ? ' mine' : ''}${t.hidden || t.down ? ' hid' : ''}${g._drag ? ' drag' : ''}`);
    const c = g.querySelector('circle');
    c.setAttribute('fill', t.color); c.setAttribute('stroke', t.foe ? '#5c0f1c' : '#f6e9cf');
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
  paint(ui.party, state.players, () => {
    if (!state.players.length) return h('li', {}, h('div', {}, h('b', {}, 'Masa henüz boş'), h('small', {}, `Kodu paylaş: ${state.code}`)));
    return state.players.map((p) => h(p.online ? 'li' : 'li.off', {}, p.char && badge(p.char.type, true), h('div', {},
      h('b', {}, p.char?.name ?? p.name),
      p.char ? [h('small', {}, `${p.name}${p.online ? '' : ', çevrimdışı'}`), pips(p.can, 5, '.tiny'), pips(p.hesap, 6, '.h.tiny')] : h('small', {}, 'Karakterini seçiyor'))));
  });
}

function line(l) {
  const tag = (cls, ...kids) => h(`li.${cls}`, {}, ...kids);
  switch (l.kind) {
    case 'scene': return tag('scene', h('b', {}, l.text), l.sub);
    case 'story': return tag('story', l.text);
    case 'say': return tag('say', h('b', {}, `${l.who}: `), l.text);
    case 'join': return tag('join', l.text, l.sub && ` (${l.sub})`);
    case 'roll': return tag('roll', h('span', {}, h('b', {}, l.who), ` ${l.stat}`), h('strong', { class: `t-${l.tier}` }, String(l.total)),
      h('span', {}, `${l.dice.map((v, i) => (i === l.drop ? `(${v})` : v)).join(' + ')} ${l.mod < 0 ? '−' : '+'} ${Math.abs(l.mod)}`),
      h('span', { style: 'grid-column:1/-1' }, h('span.tier', { class: `tier t-${l.tier}` }, `${TIERS[l.tier]} `), l.text));
    case 'dice': return tag('dice', h('b', {}, l.who), ` d${l.sides} attı: `, h('b', {}, String(l.total)), l.secret && ' (gizli)');
    case 'skill': return tag('skill', h('b', {}, `${l.who}, ${l.title}! `), l.text);
    case 'clue': return tag('clue', h('b', {}, `İpucu: ${l.title}. `), l.text);
    case 'event': return tag('event', l.text, l.secret && h('div', {}, h('button.btn.small', { style: 'margin-top:8px', onclick: () => act('share', { id: l.id }) }, 'Oyunculara göster')));
    case 'forget': return tag('forget', `${l.who} unuttu: `, h('q', {}, l.text));
    case 'recall': return tag('recall', `${l.who} hatırladı: `, h('q', {}, l.text));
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
  paint(ui.left, [mine, state.clues, credit], () => [
    h('div.who', {}, badge(me.char.type), h('div', {}, h('h2', {}, me.char.name), h('small', {}, t.name))),
    me.owed > 0 && h('div.debt', { role: 'alert' }, h('h3', {}, 'Hesap doldu'), 'Hangi anını bırakıyorsun?', me.memories.map((m, i) => !m.lost && h('button', { onclick: () => act('forget', { index: i }) }, m.text))),
    me.can === 0 && h('div.debt', { role: 'alert' }, h('h3', {}, 'Yere serildin'), h('button', { onclick: () => act('getup') }, 'Kalk (3 Can, hesaba 3 yazılır)')),
    h('section', {}, h('div.meter', {}, h('b', {}, 'Can'), pips(me.can, 5), h('b', {}, 'Hesap'), pips(me.hesap, 6, '.h'))),
    h('section', {}, h('h3', {}, 'Zar at'),
      h('label.check.credit', {}, h('input', { type: 'checkbox', checked: credit, 'data-k': 'credit', onchange: (e) => { credit = e.target.checked; } }), 'Hesaba yaz: üç zar at, en düşüğü sayma'),
      h('div.rolls', {}, Object.entries(STATS).map(([k, x]) => h('button', { disabled: stuck, 'data-k': k, onclick: async () => {
        const c = credit; credit = false;
        ui.left.querySelector('[data-k=credit]').checked = false;
        await act('roll', { stat: k, credit: c });
      } }, h('b', {}, x.name), h('em', {}, sign(t.stats[k])), h('small', {}, x.hint))))),
    h('section', {}, h('h3', {}, t.skill.name), h('p', {}, t.skill.text),
      h('button.btn.quiet.small', { style: 'margin-top:8px', disabled: me.skillUsed, 'data-k': 'skill', onclick: () => act('skill') }, me.skillUsed ? 'Bu sahnede kullandın' : 'Kullan')),
    h('section', {}, h('h3', {}, 'Anıların'), h('ul.mems', {}, me.memories.map((m) => h(m.lost ? 'li.lost' : 'li', {}, m.text)))),
    h('section', {}, h('h3', {}, 'Cebindeki'), h('p', {}, t.item)),
    state.clues.length > 0 && h('section', {}, h('h3', {}, 'Bulduğunuz ipuçları'), h('ul.mems', {}, state.clues.map((c) => h('li', {}, h('span', {}, h('b', {}, `${c.title}. `), c.text))))),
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
      h('div.bar', {}, h('button.btn.small', { 'data-k': 'read', onclick: () => act('read') }, 'Adisyona yaz'), h('button.btn.quiet.small', { 'data-k': 'event', onclick: () => act('event') }, 'Rastgele olay çek')),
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
    fold('oyuncu', 'Oyuncular', people.length ? people.map((p) => h('div.npc', {}, h('b', {}, p.char?.name ?? p.name), h('p', {}, p.char ? `${TYPES[p.char.type].name}, ${p.name}` : 'Karakterini seçiyor'),
      p.char && h('div.bar', {}, stepper('Can', p.can, `c${p.id}`, (d) => act('adjust', { id: p.id, field: 'can', delta: d })), stepper('Hesap', p.hesap, `b${p.id}`, (d) => act('adjust', { id: p.id, field: 'hesap', delta: d }))),
      p.char && h('ul.mems', {}, p.memories.map((m, i) => h(m.lost ? 'li.lost' : 'li', {}, m.text, m.lost && h('button.btn.quiet.small', { onclick: () => act('recall', { id: p.id, index: i }) }, 'Geri ver')))),
      h('div.bar', {}, h('button.btn.quiet.small', { onclick: () => { if (confirm(`${p.char?.name ?? p.name} masadan kaldırılsın mı? Karakteri silinir.`)) act('kick', { id: p.id }); } }, 'Masadan kaldır')))) : h('p', {}, 'Henüz kimse oturmadı.')),
    fold('sahne', 'Sahne değiştir', h('div.scenes', {}, b.scenes.map((x, i) => h('button', { 'aria-current': String(x.id === sc.id), 'data-k': `s${x.id}`, onclick: () => x.id !== sc.id && act('scene', { id: x.id }) }, `${i + 1}. ${x.title}`)))),
    fold('gercek', 'Gecenin gerçeği', h('ul.dots', {}, b.secret.map((x) => h('li', {}, x)))),
  ]);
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
    h('div.set', {}, r.dice.map((v, i) => h(i === r.drop ? 'div.die.drop' : 'div.die', {}, Array.from({ length: 9 }, (_, n) => (FACES[v].includes(n) ? h('i') : h('span')))))),
    h(r.tier === 'fail' || r.tier === 'shame' ? 'div.after.bad' : 'div.after', {}, h('b', {}, `${r.total}, ${TIERS[r.tier]}`), h('span', {}, `${r.who} (${r.stat}). ${r.text}`)));
  ui.stage.append(el);
  setTimeout(() => el.remove(), 3000);
}

// Bazı barındırıcılar yeni istek gelmeyince sunucuyu uyutur; masa açıkken uyanık tut.
setInterval(() => { if (session) fetch('/healthz').catch(() => {}); }, 240000);

/* ---------- başla ---------- */
const mine = tabSaved();
if (mine && !location.hash) { session = mine; listen(); } else door();
