import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { randomBytes, randomInt } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { en, toEnglish } from './en.js';
import { STATS, TYPES, MAX_BOTS } from './public/types.js';
import { INTRO, SECRET, SCENES, EVENTS, BAD_MOVES } from './story.js';
import { makeAuto } from './oto.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT ?? 3333);
const DATA = process.env.DATA_FILE || path.join(ROOT, 'data', 'rooms.json');
const MAX_PLAYERS = 8, MAX_ROOMS = 500, MAX_LOG = 200, MAX_CLOCK = 8, MAX_CAN = 5;
const ROOM_TTL = 14 * 864e5, EMPTY_TTL = 864e5; // kimsenin oturmadığı masa bir günde silinir
const MAX_STREAMS = 5;                          // bir kişinin aynı anda açık sekmesi
const TRUST_PROXY = process.env.TRUST_PROXY === '1'; // yalnızca ters vekil arkasında aç
// Sesli sohbet: STUN adresi buldurur, TURN (isteğe bağlı) doğrudan bağlanamayanlara aktarır.
const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
if (process.env.TURN_URL) ICE.push({ urls: process.env.TURN_URL.split(',').map((u) => u.trim()), username: process.env.TURN_USER, credential: process.env.TURN_PASS });
const expired = (r) => Date.now() - r.touched > (r.players.length ? ROOM_TTL : EMPTY_TTL);

const rooms = new Map();     // kod -> oda
const sessions = new Map();  // jeton -> { code, id }
const streams = new Map();   // kod -> Set<{ res, id }>
const rates = new Map();     // anahtar -> { until, n }

class Bad extends Error { constructor(msg, status = 400) { super(msg); this.status = status; } }
const uid = () => randomBytes(6).toString('hex');
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const d = (sides) => randomInt(1, sides + 1);
const own = (o, k) => (typeof k === 'string' && Object.hasOwn(o, k) ? o[k] : undefined);

// Jetonu olan gerçek kişiler: botlar ve otomatik GM hariç.
const members = (room) => [room.gm, ...room.players].filter((m) => m.token);

/* ---------- kayıt ---------- */
// Eski kayıtlardaki adlar güncel adlara çevrilir.
const RENAMED = { 'Garson Şükrü': 'Şef Garson Şükrü', 'Badigart Tuncay': 'Fedai Tuncay', 'Fedai Diğer Tuncay': 'Fedai Haydar', 'Yarı Altın Zerrin': 'Zerrin', 'Mithat Bey (Midas)': 'Nazmiye Hanım (Midas)' };
function load() {
  let raw;
  try { raw = fs.readFileSync(DATA, 'utf8'); } catch { return; }
  for (const room of JSON.parse(raw)) {
    if (expired(room)) continue;
    for (const c of Object.values(room.casts).flat()) c.name = RENAMED[c.name] ?? c.name;
    rooms.set(room.code, room);
    for (const m of members(room)) sessions.set(m.token, { code: room.code, id: m.id });
  }
}
let timer;
function flush() {
  clearTimeout(timer); timer = null;
  fs.mkdirSync(path.dirname(DATA), { recursive: true });
  fs.writeFileSync(DATA + '.tmp', JSON.stringify([...rooms.values()]), { mode: 0o600 });
  fs.renameSync(DATA + '.tmp', DATA);
}
const save = () => { timer ??= setTimeout(flush, 800); };

function dropRoom(room) {
  for (const m of members(room)) sessions.delete(m.token);
  for (const s of streams.get(room.code) ?? []) s.res.end();
  streams.delete(room.code);
  rooms.delete(room.code);
}
setInterval(() => {
  for (const r of rooms.values()) if (expired(r)) dropRoom(r);
  for (const [k, r] of rates) if (Date.now() > r.until) rates.delete(k);
}, 600e3).unref();
function limit(key, max, ms, msg) {
  const now = Date.now(), r = rates.get(key);
  if (!r || now > r.until) rates.set(key, { until: now + ms, n: 1 });
  else need(++r.n <= max, msg, 429);
}
// Adres yalnızca bellekte, sınır süresi boyunca tutulur.
const ip = (req) => (TRUST_PROXY && req.headers['x-forwarded-for']?.split(',')[0].trim()) || req.socket.remoteAddress;

/* ---------- oda ---------- */
function newCode() {
  const abc = 'ABCDEFGHJKLMNPRSTUVYZ23456789';
  let c;
  do c = Array.from({ length: 5 }, () => abc[randomInt(abc.length)]).join(''); while (rooms.has(c));
  return c;
}
const member = (name) => ({ id: uid(), token: randomBytes(24).toString('hex'), name });
const sceneOf = (room) => SCENES.find((s) => s.id === room.scene);

function log(room, entry) {
  room.log.push({ id: ++room.seq, ...entry });
  if (room.log.length > MAX_LOG) room.log.splice(0, room.log.length - MAX_LOG);
}
function placePlayer(room, p, i) {
  room.pos[p.id] = { x: 350 + (i % 4) * 104, y: 440 + Math.floor(i / 4) * 92 };
}
const holder = (room, type) => type && room.players.find((p) => p.char?.type === type);
function seat(room, p, type, memories) {
  Object.assign(p, { char: { type, name: TYPES[type].name }, can: MAX_CAN, hesap: 0, owed: 0, skillUsed: false, memories: memories.map((text) => ({ text, lost: false })) });
  placePlayer(room, p, room.players.indexOf(p));
  // Masaya oturan kişi artık sahnede yan karakter olarak durmaz.
  for (const k of Object.keys(room.casts)) room.casts[k] = room.casts[k].filter((c) => c.type !== type);
  log(room, { kind: 'join', text: `${p.char.name} masaya oturdu.`, sub: TYPES[type].job });
}
function addBot(room, type) {
  const b = { id: uid(), name: 'Yoldaş', bot: true };
  room.players.push(b);
  seat(room, b, type, TYPES[type].memories);
  return b;
}
function rollFor(room, p, statKey, credit, bonus = 0) {
  const mod = TYPES[p.char.type].stats[statKey] + bonus;
  const dice = credit ? [d(6), d(6), d(6)] : [d(6), d(6)];
  const drop = dice.length === 3 ? dice.indexOf(Math.min(...dice)) : -1;
  const kept = dice.filter((_, i) => i !== drop);
  const raw = kept[0] + kept[1], total = raw + mod;
  const tier = raw === 12 ? 'legend' : raw === 2 ? 'shame' : total >= 10 ? 'full' : total >= 7 ? 'cost' : 'fail';
  log(room, { kind: 'roll', who: p.char.name, type: p.char.type, stat: STATS[statKey].name, dice, drop, mod, total, tier, text: pick(FLAVOR[tier]) });
  if (credit) addHesap(room, p, 1);
  return { tier, total };
}
// Botlar borcunu ve düşmelerini kendileri halleder.
function settle(room) {
  for (const b of room.players.filter((p) => p.bot)) {
    if (b.can === 0) playerMoves.getup(room, b);
    while (b.owed > 0) playerMoves.forget(room, b, { index: pick(b.memories.map((m, i) => (m.lost ? -1 : i)).filter((i) => i >= 0)) });
  }
}
function enterScene(room, id, as) {
  room.scene = id;
  room.as = as ?? null; // aynı mekânda geçen başka bir hikâyenin başlığı
  const scene = sceneOf(room);
  room.casts[id] ??= scene.cast.filter((c) => !holder(room, c.type)).map((c) => ({ id: uid(), name: c.name, type: c.type, x: c.x, y: c.y, can: c.can, foe: !!c.foe, hidden: true }));
  room.players.forEach((p, i) => { placePlayer(room, p, i); p.skillUsed = false; });
  log(room, { kind: 'scene', text: (as ?? scene).title, sub: (as ?? scene).place });
}
function addHesap(room, p, n) {
  p.hesap += n;
  while (p.hesap >= 6) {
    p.hesap -= 6;
    const left = p.memories.filter((m) => !m.lost).length;
    if (p.owed < left) {
      p.owed++;
      log(room, { kind: 'bill', text: `${p.char.name} için hesap doldu. Bir anısını bırakması gerekiyor.` });
    }
  }
  p.hesap = Math.max(0, p.hesap);
}
function changeCan(room, p, n) {
  const before = p.can;
  p.can = clamp(p.can + n, 0, MAX_CAN);
  if (before > 0 && p.can === 0) log(room, { kind: 'bill', text: `${p.char.name} yere serildi. Pavyonda ölmek yasak, ama kalkmak ücretli.` });
}

function view(room, id) {
  const gm = room.gm.id === id;
  const online = new Set([...(streams.get(room.code) ?? [])].map((s) => s.id));
  const scene = sceneOf(room);
  return {
    code: room.code, you: { id, gm }, clock: room.clock, maxClock: MAX_CLOCK, intro: INTRO,
    gmName: room.gm.name, gmOnline: !!room.auto || online.has(room.gm.id),
    auto: room.auto && auto.view(room),
    scene: { id: scene.id, title: (room.as ?? scene).title, place: (room.as ?? scene).place },
    players: room.players.map(({ token, ...p }) => ({ ...p, online: !!p.bot || online.has(p.id) })),
    pos: room.pos,
    cast: room.casts[room.scene].filter((c) => gm || !c.hidden).map((c) => (gm ? c : { ...c, can: undefined })),
    clues: room.clues,
    log: room.log.filter((l) => gm || !l.secret),
    voice: [...(streams.get(room.code) ?? [])].filter((s) => s.voice).map((s) => ({ sid: s.sid, id: s.id, name: members(room).find((m) => m.id === s.id)?.name, muted: s.voice.muted })),
    ...(gm && { book: { secret: SECRET, moves: BAD_MOVES, scenes: SCENES.map(({ id, title }) => ({ id, title })), scene } }),
  };
}
function broadcast(room) {
  room.touched = Date.now();
  for (const s of streams.get(room.code) ?? []) {
    const v = view(room, s.id);
    s.res.write(`data: ${JSON.stringify(s.en ? toEnglish(v) : v)}\n\n`);
  }
  save();
}

/* ---------- hamleler ---------- */
const FLAVOR = {
  legend: ['Orkestra senin için durdu.', 'Bu gece adına içki söylenecek.', 'Gordion\'a kadar duyuldu.'],
  full: ['Helal olsun.', 'Masa sana döndü.', 'Pavyon bunu beklemiyordu.', 'Tertemiz iş.'],
  cost: ['Oldu, ama servis dahil değil.', 'Olur, ama bir şey eksildi.', 'Garson bunu bir yere yazdı.', 'Oldu gibi. Gibi kısmı önemli.'],
  fail: ['Neon bir an için senin adını yazdı.', 'Duvarlar kıkırdadı.', 'Söz artık GM\'de.', 'Paltolardan biri iç çekti.'],
  shame: ['Ölüler bile başını çevirdi.', 'Bunu kimse görmedi diyelim. Herkes gördü.', 'Saat utancından tıkladı.'],
};
const pick = (a) => a[randomInt(a.length)];

const need = (ok, msg, status) => { if (!ok) throw new Bad(msg, status); };
const target = (room, id) => { const p = room.players.find((x) => x.id === id); need(p?.char, 'Oyuncu bulunamadı.'); return p; };
const castOf = (room, id) => { const c = room.casts[room.scene].find((x) => x.id === id); need(c, 'Bu kişi sahnede değil.'); return c; };

const playerMoves = {
  character(room, me, a) {
    need(!me.char, 'Karakterin zaten hazır.');
    need(own(TYPES, a.type), 'Bir karakter seç.');
    const other = holder(room, a.type);
    need(!other || other.bot, 'Bu karakteri az önce biri aldı. Başka birini seç.');
    if (other) { room.players.splice(room.players.indexOf(other), 1); delete room.pos[other.id]; }
    seat(room, me, a.type, TYPES[a.type].memories); // anılar karaktere aittir, istemciden alınmaz
  },
  roll(room, me, a) {
    need(me.char, 'Önce karakterini seç.');
    need(!room.auto, 'Zarı GM\'in sorusuna cevap vererek at.');
    need(own(STATS, a.stat), 'Geçersiz zar.');
    need(me.can > 0, 'Yerdesin. Önce kalkman gerek.');
    need(!me.owed, 'Önce bir anını bırakman gerek.');
    rollFor(room, me, a.stat, !!a.credit);
  },
  skill(room, me) {
    need(me.char, 'Önce karakterini seç.');
    need(!me.skillUsed, 'Bunu bu sahnede kullandın.');
    me.skillUsed = true;
    const s = TYPES[me.char.type].skill;
    log(room, { kind: 'skill', who: me.char.name, type: me.char.type, title: s.name, text: s.text });
    // GM'siz oyunda yeteneğin somut bir karşılığı olur.
    if (room.auto?.story === 'adisyon' && room.auto.phase === 'play') {
      room.auto.ef = Math.max(0, room.auto.ef - 15); room.auto.it = Math.min(100, room.auto.it + 5);
      log(room, { kind: 'recall', who: me.char.name, note: 'masayı toparladı. Efkar 15 azaldı, itibar 5 arttı.' });
    } else if (room.auto) {
      if (me.hesap > 0) { me.hesap--; log(room, { kind: 'recall', who: me.char.name, note: 'bir nefes aldı. Hesabından bir çizgi silindi.' }); }
      else if (me.can > 0 && me.can < MAX_CAN) { me.can++; log(room, { kind: 'recall', who: me.char.name, note: 'toparlandı. 1 Can kazandı.' }); }
    }
  },
  forget(room, me, a) {
    need(me.owed > 0, 'Şu an bir borcun yok.');
    const m = me.memories[a.index];
    need(m && !m.lost, 'Bu anı zaten gitmiş.');
    m.lost = true; me.owed--;
    log(room, { kind: 'forget', who: me.char.name, text: m.text });
    if (me.memories.every((x) => x.lost)) log(room, { kind: 'bill', text: `${me.char.name} artık neden geldiğini hatırlamıyor. Garson ona bir yaka kartı uzatıyor.` });
  },
  getup(room, me) {
    need(me.char && me.can === 0, 'Zaten ayaktasın.');
    me.can = 3;
    log(room, { kind: 'bill', text: `${me.char.name} ayağa kalktı. Hesaba 3 yazıldı.` });
    addHesap(room, me, 3);
  },
};

const gmMoves = {
  addbot(room, _, a) {
    need(own(TYPES, a.type) && !holder(room, a.type), 'Bu karakter masada.');
    need(room.players.filter((p) => p.bot).length < MAX_BOTS, `En fazla ${MAX_BOTS} yoldaş olabilir.`);
    auto.say(room, addBot(room, a.type), auto.lines[a.type].hi, 700);
  },
  botroll(room, _, a) {
    const b = target(room, a.id);
    need(b.bot && own(STATS, a.stat), 'Bu yalnızca yoldaşlar için.');
    rollFor(room, b, a.stat, false);
    settle(room);
  },
  scene(room, _, a) { need(SCENES.some((s) => s.id === a.id), 'Sahne bulunamadı.'); enterScene(room, a.id); },
  read(room) { log(room, { kind: 'story', text: sceneOf(room).read }); },
  clue(room, _, a) {
    const c = sceneOf(room).clues.find((x) => x.id === a.id);
    need(c && !room.clues.some((x) => x.id === c.id), 'Bu ipucu zaten açık.');
    room.clues.push(c);
    log(room, { kind: 'clue', title: c.title, text: c.text });
  },
  event(room) {
    if (!room.deck?.length) room.deck = EVENTS.map((_, i) => i);
    const [i] = room.deck.splice(randomInt(room.deck.length), 1);
    log(room, { kind: 'event', secret: true, text: EVENTS[i] });
  },
  share(room, _, a) {
    const e = room.log.find((l) => l.id === a.id && l.kind === 'event' && l.secret);
    need(e, 'Olay bulunamadı.');
    e.shared = true;
    room.log.splice(room.log.indexOf(e), 1);
    log(room, { kind: 'event', text: e.text });
  },
  clock(room, _, a) {
    const n = clamp(room.clock + Math.sign(a.delta || 0), 0, MAX_CLOCK);
    if (n === room.clock) return;
    room.clock = n;
    if (n === MAX_CLOCK) log(room, { kind: 'bill', text: 'Şafak Sayacı doldu. Saat yine 03:33. Gece başa sarıyor.' });
  },
  adjust(room, _, a) {
    const p = target(room, a.id), n = Math.sign(a.delta || 0);
    if (a.field === 'can') changeCan(room, p, n);
    else if (a.field === 'hesap') addHesap(room, p, n);
    else throw new Bad('Geçersiz alan.');
    settle(room);
  },
  recall(room, _, a) {
    const p = target(room, a.id), m = p.memories[a.index];
    need(m?.lost, 'Bu anı kaybolmamış.');
    m.lost = false;
    log(room, { kind: 'recall', who: p.char.name, text: m.text });
  },
  spawn(room, _, a) {
    const name = clean(a.name, 32), list = room.casts[room.scene];
    need(name, 'Bir ad yaz.');
    need(list.length < 24, 'Sahne doldu.');
    const same = (n) => n?.toLocaleLowerCase('tr') === name.toLocaleLowerCase('tr');
    need(!list.some((c) => same(c.name)) && !room.players.some((p) => same(p.char?.name)), 'Bu adda biri zaten var. Başka bir ad ver.');
    list.push({ id: uid(), name, x: 500, y: 300, can: 4, foe: !!a.foe, hidden: true });
  },
  toggle(room, _, a) { const c = castOf(room, a.id); c.hidden = !c.hidden; },
  hurt(room, _, a) { const c = castOf(room, a.id); c.can = clamp(c.can + Math.sign(a.delta || 0), 0, 30); },
  remove(room, _, a) { const c = castOf(room, a.id), l = room.casts[room.scene]; l.splice(l.indexOf(c), 1); },
  kick(room, _, a) {
    const i = room.players.findIndex((p) => p.id === a.id);
    need(i >= 0, 'Oyuncu bulunamadı.');
    const [p] = room.players.splice(i, 1);
    delete room.pos[p.id];
    sessions.delete(p.token);
    for (const s of [...(streams.get(room.code) ?? [])]) if (s.id === p.id) { s.res.write('event: kicked\ndata: 1\n\n'); s.res.end(); }
    log(room, { kind: 'join', text: `${p.char?.name ?? p.name} masadan kalktı.` });
  },
};

const commonMoves = {
  say(room, me, a, gm) {
    const text = clean(a.text, 600);
    need(text, 'Boş mesaj gönderilemez.');
    if (gm) {
      const as = clean(a.as, 32);
      log(room, as ? { kind: 'say', who: as, npc: true, text, raw: true } : { kind: 'story', text, raw: true });
    } else log(room, { kind: 'say', who: me.char?.name ?? me.name, type: me.char?.type, text, raw: true });
    if (!gm) auto.reply(room, me, text);
  },
  dice(room, me, a, gm) {
    const sides = [4, 6, 8, 10, 12, 20, 100].includes(a.sides) ? a.sides : 20;
    const v = d(sides);
    log(room, { kind: 'dice', who: gm ? 'GM' : me.char?.name ?? me.name, sides, total: v, secret: gm && !!a.secret });
  },
  move(room, me, a, gm) {
    const x = Number(a.x), y = Number(a.y);
    need(Number.isFinite(x) && Number.isFinite(y), 'Geçersiz konum.');
    const at = { x: Math.round(clamp(x, 30, 970)), y: Math.round(clamp(y, 30, 610)) };
    if (own(room.pos, a.id)) {
      need(gm || a.id === me.id, 'Bu piyon senin değil.', 403);
      room.pos[a.id] = at;
    } else {
      need(gm, 'Bu piyon senin değil.', 403);
      Object.assign(castOf(room, a.id), at);
    }
  },
};

const auto = makeAuto({
  log, addHesap, changeCan, enterScene, addBot, rollFor, settle, need, clean, broadcast, d, uid, maxClock: MAX_CLOCK,
  pick: (a) => (a.length ? pick(a) : undefined), chance: (p) => Math.random() < p, isOpen: (room) => rooms.get(room.code) === room,
});
function newRoom(gm) {
  need(rooms.size < MAX_ROOMS, 'Pavyon dolu, biraz sonra dene.', 503);
  const room = { code: newCode(), gm, players: [], scene: '', casts: {}, pos: {}, clues: [], clock: 0, log: [], seq: 0, touched: Date.now() };
  rooms.set(room.code, room);
  return room;
}
function sit(room, name) {
  const p = member(name);
  room.players.push(p);
  sessions.set(p.token, { code: room.code, id: p.id });
  return p;
}
function act(room, me, gm, a) {
  const move = own(commonMoves, a.move) ?? own(gm ? gmMoves : playerMoves, a.move) ?? (room.auto && !gm ? own(auto.moves, a.move) : undefined);
  need(move, 'Bu hamleyi yapamazsın.', 403);
  move(room, me, a, gm);
}
function openSolo(name) {
  const room = newRoom({ id: uid(), name: '' });
  auto.lobby(room);
  enterScene(room, SCENES[0].id);
  return { room, me: sit(room, name) };
}
export const forTests = { openSolo, act, view, rooms };

/* ---------- HTTP ---------- */
const FILES = {
  '/': ['index.html', 'text/html'], '/style.css': ['style.css', 'text/css'],
  '/app.js': ['app.js', 'text/javascript'], '/maps.js': ['maps.js', 'text/javascript'], '/yardim.js': ['yardim.js', 'text/javascript'], '/isimler.js': ['isimler.js', 'text/javascript'], '/ceviri.js': ['ceviri.js', 'text/javascript'], '/dil.js': ['dil.js', 'text/javascript'], '/en.js': ['en.js', 'text/javascript'], '/ses.js': ['ses.js', 'text/javascript'], '/muzik.js': ['muzik.js', 'text/javascript'],
  '/types.js': ['types.js', 'text/javascript'], '/avatars.js': ['avatars.js', 'text/javascript'],
};
const HEAD = {
  'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'",
};
const json = (res, status, body) => { res.writeHead(status, { ...HEAD, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(body)); };

async function body(req, max = 8000) {
  let s = '';
  req.setEncoding('utf8');
  for await (const c of req) { s += c; if (s.length > max) throw new Bad('Mesaj çok uzun.', 413); }
  let v;
  try { v = JSON.parse(s); } catch { throw new Bad('Geçersiz istek.'); }
  need(v && typeof v === 'object', 'Geçersiz istek.');
  return v;
}
function auth(req) {
  const token = (req.headers.authorization ?? '').replace(/^Bearer /, '');
  const s = sessions.get(token);
  need(s, 'Oturum bulunamadı.', 401);
  const room = rooms.get(s.code);
  const gm = room.gm.id === s.id;
  return { token, room, gm, me: gm ? room.gm : room.players.find((p) => p.id === s.id) };
}

async function handle(req, res) {
  const url = new URL(req.url, 'http://x');
  if (req.method === 'GET' && Object.hasOwn(FILES, url.pathname)) {
    const [f, type] = FILES[url.pathname];
    res.writeHead(200, { ...HEAD, 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': 'no-cache' });
    return res.end(fs.readFileSync(path.join(ROOT, 'public', f)));
  }
  if (req.method === 'GET' && url.pathname === '/healthz') return json(res, 200, { ok: true });
  if (req.method === 'GET' && url.pathname === '/api/stream') {
    const { room, me } = auth(req);
    need([...(streams.get(room.code) ?? [])].filter((x) => x.id === me.id).length < MAX_STREAMS, 'Çok fazla sekme açık.', 429);
    res.writeHead(200, { ...HEAD, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', 'X-Accel-Buffering': 'no' });
    const s = { res, id: me.id, sid: uid(), en: req.headers['x-dil'] === 'en' };
    res.write(`event: hello\ndata: ${s.sid}\n\n`);
    if (!streams.has(room.code)) streams.set(room.code, new Set());
    streams.get(room.code).add(s);
    const beat = setInterval(() => res.write(': tık\n\n'), 20000);
    res.on('close', () => {
      clearInterval(beat);
      streams.get(room.code)?.delete(s);
      if (rooms.has(room.code)) broadcast(room);
    });
    return broadcast(room);
  }
  if (req.method !== 'POST') throw new Bad('Bulunamadı.', 404);

  if (url.pathname === '/api/rooms' || url.pathname === '/api/solo') {
    limit(`oda ${ip(req)}`, 10, 3600e3, 'Bir saatte çok fazla masa açtın. Biraz sonra dene.');
    const name = clean((await body(req)).name, 24);
    need(name, 'Adını yaz.');
    let room, token;
    if (url.pathname === '/api/solo') {
      const solo = openSolo(name);
      room = solo.room; token = solo.me.token;
    } else {
      room = newRoom(member(name));
      token = room.gm.token;
      sessions.set(token, { code: room.code, id: room.gm.id });
      enterScene(room, SCENES[0].id);
    }
    save();
    return json(res, 201, { code: room.code, token });
  }
  if (url.pathname === '/api/join') {
    limit(`giriş ${ip(req)}`, 30, 600e3, 'Çok fazla deneme yaptın. On dakika sonra tekrar dene.');
    const a = await body(req);
    const name = clean(a.name, 24), room = rooms.get(clean(a.code, 8).toUpperCase());
    need(name, 'Adını yaz.');
    need(room, 'Bu kodla açık bir masa yok. Kodu GM\'den tekrar iste.', 404);
    need(room.players.filter((p) => !p.bot).length < MAX_PLAYERS, 'Bu masada boş sandalye kalmadı.', 409);
    const p = sit(room, name);
    broadcast(room);
    return json(res, 201, { code: room.code, token: p.token });
  }
  if (url.pathname === '/api/voice') {
    const { token, room, me } = auth(req);
    limit(`ses ${token}`, 30, 10e3, 'Mikrofonu biraz dinlendir.');
    const a = await body(req);
    if (a.check) return json(res, 200, { ice: ICE });
    const all = [...(streams.get(room.code) ?? [])], s = all.find((x) => x.sid === a.sid && x.id === me.id);
    need(s, 'Bağlantın yenilendi, sese yeniden katıl.', 409);
    // Bir kişi aynı anda tek sekmeden konuşur.
    if (a.on) for (const x of all) if (x.id === me.id && x !== s) x.voice = null;
    s.voice = a.on ? { muted: !!a.muted } : null;
    broadcast(room);
    return json(res, 200, { ice: ICE });
  }
  if (url.pathname === '/api/signal') {
    const { token, room, me } = auth(req);
    limit(`sinyal ${token}`, 400, 10e3, 'Ses bağlantısı çok hızlı deniyor.');
    const a = await body(req, 24000);
    const all = [...(streams.get(room.code) ?? [])].filter((x) => x.voice);
    const from = all.find((x) => x.sid === a.from && x.id === me.id), to = all.find((x) => x.sid === a.to);
    need(from && to && typeof a.data === 'string', 'Bu kişi seste değil.', 409);
    to.res.write(`event: signal\ndata: ${JSON.stringify({ from: from.sid, data: a.data })}\n\n`);
    return json(res, 200, { ok: true });
  }
  if (url.pathname === '/api/action') {
    const { token, room, me, gm } = auth(req);
    limit(token, 40, 5000, 'Biraz yavaş, orkestra yetişemiyor.');
    const a = await body(req);
    act(room, me, gm, a);
    broadcast(room);
    return json(res, 200, { ok: true });
  }
  throw new Bad('Bulunamadı.', 404);
}

load();
export const server = http.createServer((req, res) => {
  handle(req, res).catch((e) => {
    if (!(e instanceof Bad)) console.error(e);
    if (res.headersSent) return res.end();
    const error = e instanceof Bad ? e.message : 'Pavyonda bir şey kırıldı. Tekrar dene.';
    json(res, e.status ?? 500, { error: req.headers['x-dil'] === 'en' ? en(error) : error });
  });
});
server.listen(PORT, () => console.log(`Şafak Pavyonu açık: http://localhost:${server.address().port}`));
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { flush(); process.exit(0); });
