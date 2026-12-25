import test from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';
import { TYPES, STATS } from '../public/types.js';
import { face, faceFor } from '../public/avatars.js';
import { nickname, stranger } from '../public/isimler.js';
import { SCENES } from '../story.js';
import { BEATS, LINES, PERSONAS } from '../macera.js';
import { NIGHT, NIGHT_CAST } from '../adisyon.js';

process.env.PORT = '0';
process.env.DATA_FILE = path.join(os.tmpdir(), `safak-pavyonu-${process.pid}.json`);
const { server, forTests } = await import('../server.js');
if (!server.listening) await new Promise((r) => server.once('listening', r));
const base = `http://127.0.0.1:${server.address().port}`;
test.after(() => { server.closeAllConnections(); server.close(); setTimeout(() => process.exit(), 50).unref(); });

const post = async (url, body, token) => {
  const r = await fetch(base + url, { method: 'POST', body: JSON.stringify(body), headers: token ? { authorization: `Bearer ${token}` } : {} });
  return { status: r.status, ...(await r.json()) };
};
async function state(token) {
  const ac = new AbortController();
  const r = await fetch(base + '/api/stream', { headers: { authorization: `Bearer ${token}` }, signal: ac.signal });
  let s = '';
  const dec = new TextDecoder();
  for await (const c of r.body) { s += dec.decode(c, { stream: true }); if (/(^|\n\n)data: .*\n\n/.test(s)) break; }
  ac.abort();
  return JSON.parse(s.split('\n\n').find((x) => x.startsWith('data: ')).slice(6));
}
const hero = { move: 'character', type: 'memur' };
async function table() {
  const gm = await post('/api/rooms', { name: 'GM' });
  const pl = await post('/api/join', { name: 'Oyuncu', code: gm.code.toLowerCase() });
  assert.equal((await post('/api/action', hero, pl.token)).status, 200);
  return { gm: gm.token, pl: pl.token, id: (await state(pl.token)).you.id };
}

test('iki farklı kişi aynı adı taşımaz, herkesin portresi ve sözü vardır', () => {
  // Unvanlar atılır, geriye kişinin adı kalır.
  const titles = /^(Şef Garson|Fedai|Berber|Makyöz|Müteahhit|Damat|Bağlamacı|Telve|Merhametli|Gaddar|Kaos|Ağlak) | (Hanım|Bey|Abla|Baba|Kaptan|Reis|Mehtap)$/g;
  const bare = (n) => n.replace(/ \(.*\)$/, '').replace(titles, '');
  const owner = new Map(), jobs = new Set();
  const claim = (name, who) => { const k = bare(name); assert.equal(owner.get(k) ?? who, who, `${k} adı iki kişide var`); owner.set(k, who); };
  for (const [id, t] of Object.entries(TYPES)) {
    claim(t.name, id);
    assert.ok(t.dert, `${id} dertsiz`);
    assert.ok(!jobs.has(t.job), `${t.job} mesleği iki kişide var`); jobs.add(t.job);
    assert.ok(face(id) && LINES[id].hi && LINES[id].chat.length, id);
    assert.equal(Object.keys(STATS).reduce((n, k) => n + t.stats[k], 0), 2, `${id} dengesiz`);
  }
  for (const g of PERSONAS) claim(g.name, g.key);
  for (const c of [...SCENES.flatMap((x) => x.cast), ...NIGHT_CAST]) { assert.ok(faceFor(c.name), c.name); claim(c.name, c.type ?? faceFor(c.name)); }
  const known = new Set([...SCENES.flatMap((x) => x.cast), ...NIGHT_CAST].map((c) => c.name));
  for (const b of [...Object.values(BEATS).flatMap((x) => [...x.pool, x.key, x.final]), ...NIGHT.pool]) if (b?.who) assert.ok(known.has(b.who), `${b.who} kadroda yok`);
  for (const n of ['Utku', 'Mert', 'Görkem', 'Alpay', 'Enes', 'Onur', 'Emirhan']) assert.ok(owner.has(n), n);
  assert.equal(owner.get('Nazmiye'), 'midas');
});

test('oyuncu GM sırlarını ve gizli piyonları görmez', async () => {
  const t = await table();
  await post('/api/action', { move: 'event' }, t.gm);
  const p = await state(t.pl), g = await state(t.gm);
  assert.equal(p.book, undefined);
  assert.equal(p.cast.length, 0);
  assert.ok(g.cast.length > 0 && g.book.scene.secrets.length);
  assert.ok(g.log.some((l) => l.secret));
  assert.ok(!p.log.some((l) => l.secret));
  assert.ok(!JSON.stringify(p).includes(t.gm) && !JSON.stringify(g).includes(t.pl));
  await post('/api/action', { move: 'toggle', id: g.cast[0].id }, t.gm);
  const seen = (await state(t.pl)).cast;
  assert.equal(seen.length, 1);
  assert.equal(seen[0].can, undefined);
});

test('yetkisiz hamleler reddedilir', async () => {
  const t = await table();
  assert.equal((await post('/api/action', { move: 'scene', id: 'kulis' }, t.pl)).status, 403);
  assert.equal((await post('/api/action', { move: 'constructor' }, t.pl)).status, 403);
  assert.equal((await post('/api/action', { move: 'read' }, 'uydurma')).status, 401);
  const npc = (await state(t.gm)).cast[0].id;
  assert.equal((await post('/api/action', { move: 'move', id: npc, x: 1, y: 1 }, t.pl)).status, 403);
  assert.equal((await post('/api/join', { name: 'x', code: 'YOK' })).status, 404);
});

test('hesap 6 olunca anı istenir, bırakılınca zar yeniden atılır', async () => {
  const t = await table();
  for (let i = 0; i < 6; i++) assert.equal((await post('/api/action', { move: 'roll', stat: 'kafa', credit: true }, t.pl)).status, 200);
  let me = (await state(t.pl)).players[0];
  assert.deepEqual([me.hesap, me.owed], [0, 1]);
  assert.equal((await post('/api/action', { move: 'roll', stat: 'kafa' }, t.pl)).status, 400);
  await post('/api/action', { move: 'forget', index: 1 }, t.pl);
  assert.equal((await post('/api/action', { move: 'roll', stat: 'kafa' }, t.pl)).status, 200);
  me = (await state(t.pl)).players[0];
  assert.equal(me.memories[1].lost, true);
  await post('/api/action', { move: 'recall', id: t.id, index: 1 }, t.gm);
  assert.equal((await state(t.pl)).players[0].memories[1].lost, false);
});

test('zar toplamı ve sonucu kurala uyar', async () => {
  const t = await table();
  for (let i = 0; i < 30; i++) await post('/api/action', { move: 'roll', stat: 'bilek' }, t.pl);
  for (const r of (await state(t.pl)).log.filter((l) => l.kind === 'roll')) {
    const raw = r.dice[0] + r.dice[1];
    assert.equal(r.total, raw - 1);
    const want = raw === 12 ? 'legend' : raw === 2 ? 'shame' : r.total >= 10 ? 'full' : r.total >= 7 ? 'cost' : 'fail';
    assert.equal(r.tier, want);
  }
});

test('yere serilen kalkınca hesaba 3 yazılır', async () => {
  const t = await table();
  for (let i = 0; i < 5; i++) await post('/api/action', { move: 'adjust', id: t.id, field: 'can', delta: -1 }, t.gm);
  assert.equal((await post('/api/action', { move: 'roll', stat: 'kafa' }, t.pl)).status, 400);
  await post('/api/action', { move: 'getup' }, t.pl);
  const me = (await state(t.pl)).players[0];
  assert.deepEqual([me.can, me.hesap], [3, 3]);
});

test('aynı karakter iki kişiye verilmez, bottan devralınır', async () => {
  const t = await table();
  const code = (await state(t.gm)).code;
  const two = await post('/api/join', { name: 'İkinci', code });
  assert.equal((await post('/api/action', hero, two.token)).status, 400);
  assert.equal((await post('/api/action', { move: 'addbot', type: 'zumrut' }, t.gm)).status, 200);
  assert.ok(!(await state(t.gm)).cast.some((c) => c.name === 'Zümrüt'));
  assert.equal((await post('/api/action', { ...hero, type: 'zumrut' }, two.token)).status, 200);
  const all = (await state(t.pl)).players.filter((p) => p.char.type === 'zumrut');
  assert.equal(all.length, 1);
  assert.ok(!all[0].bot);
});

test('hikâye bağlı: devam olayı başlangıcından sonra gelir, önceki hamleyi hatırlar', async () => {
  const { DEFTER, THREADS, ROUTE, RECALL, ARA_GECE, ARA_MASAL } = await import('../baglar.js');
  for (let g = 0; g < 300; g++) {
    const { room, me } = forTests.openSolo('Tek'), s = () => room.auto;
    const go = (a) => forTests.act(room, me, false, a), view = () => forTests.view(room, me.id).auto;
    go({ move: 'character', type: 'falci' });
    go({ move: 'bots', types: [[], ['zumrut'], ['sibel', 'gulseren']][g % 3] });
    go({ move: 'start' });
    const q = [...s().queue];
    assert.equal(q.length, 10);
    for (const [a, b] of THREADS) assert.equal(q.includes(b), q.includes(a) && q.indexOf(a) < q.indexOf(b) );
    assert.deepEqual([q[0], q[3], q[8]].map((x, i) => DEFTER[i].includes(x)), [true, true, true]);
    let first = true;
    while (s().phase === 'play' && s().at !== 'final') {
      const v = view();
      if (v.result) { go({ move: 'next', n: v.n }); continue; }
      assert.equal(!!v.beat.link, !first); assert.equal(!!v.past, !first); first = false;
      const from = typeof s().at === 'number' && (THREADS.find((t) => t[1] === s().at) ?? (DEFTER.findIndex((x) => x.includes(s().at)) > 0));
      assert.equal(!!v.beat.recall, !!from);
      assert.equal(v.ara ?? undefined, ARA_GECE[s().at]);
      if (from) assert.ok(Object.values(RECALL).flat(2).includes(v.beat.recall));
      go({ move: 'choose', n: v.n, i: g % 3, by: me.id });
    }
    forTests.rooms.delete(room.code);
  }
  const { room, me } = forTests.openSolo('Tek'), go = (a) => forTests.act(room, me, false, a);
  go({ move: 'character', type: 'falci' }); go({ move: 'story', key: '0333' }); go({ move: 'start' });
  assert.deepEqual(room.auto.route, ROUTE);
  const v = forTests.view(room, me.id).auto;
  assert.ok(v.goal && v.result.link);
  assert.deepEqual(v.ara, ARA_MASAL.salon);
  forTests.rooms.delete(room.code);
});

test('kendi fikrin tek başına kapalı, ikinci oyuncu oturunca açık', () => {
  for (const key of ['adisyon', '0333']) {
    const { room, me } = forTests.openSolo('Tek');
    const go = (a) => forTests.act(room, me, false, a), view = () => forTests.view(room, me.id).auto;
    go({ move: 'character', type: 'falci' });
    go({ move: 'bots', types: ['zumrut'] });
    go({ move: 'story', key });
    go({ move: 'start' });
    if (view().result) go({ move: 'next', n: view().n });
    const idea = () => go({ move: 'choose', n: view().n, i: -1, text: 'fikrim', stat: 'kafa', by: me.id });
    assert.equal(view().beat.own, false);
    assert.throws(idea, /kendi fikrine yer yok/);
    room.players.push({ ...structuredClone(me), id: 'ikinci', token: 'ikinci', char: { ...me.char, type: 'memur', name: 'Nermin Hanım' } });
    assert.equal(view().beat.own, true);
    idea();
    assert.ok(view().result);
    forTests.rooms.delete(room.code);
  }
});

test('otomatik GM yüzlerce geceyi takılmadan bitirir', () => {
  const ends = {}, gms = new Set();
  for (let g = 0; g < 1500; g++) {
    const { room, me } = forTests.openSolo('Tek');
    const go = (a) => forTests.act(room, me, false, a);
    go({ move: 'character', type: 'falci' });
    go({ move: 'bots', types: [[], ['zumrut'], ['sibel', 'nergis', 'gulseren']][g % 3] });
    go({ move: 'story', key: '0333' });
    go({ move: 'start' });
    let steps = 0;
    while (room.auto.phase === 'play') {
      assert.ok(++steps < 400, 'oyun takıldı');
      const v = forTests.view(room, me.id).auto;
      assert.ok(!/"(good|bad|end|need)":/.test(JSON.stringify(v)), 'sonuç metni sızdı');
      if (v.result) { go({ move: 'next', n: v.n }); continue; }
      if (me.owed) { go({ move: 'forget', index: me.memories.findIndex((m) => !m.lost) }); continue; }
      if (me.can === 0) { go({ move: 'getup' }); continue; }
      const open = v.beat.opts.filter((o) => !o.used && !o.missing?.length);
      const bot = room.players.find((p) => p.bot && p.id !== v.tired);
      const by = bot && steps % 2 ? bot.id : me.id;
      if (v.beat.own && steps % 7 === 0) go({ move: 'choose', n: v.n, i: -1, text: 'fikrim', stat: 'kafa', by });
      else go({ move: 'choose', n: v.n, i: open[steps % open.length].i, by, credit: steps % 5 === 0 });
    }
    ends[room.auto.end] = (ends[room.auto.end] ?? 0) + 1;
    gms.add(room.auto.gm);
    go({ move: 'again' });
    assert.equal(room.auto.phase, 'lobby');
    forTests.rooms.delete(room.code);
  }
  console.log(ends);
  assert.equal(gms.size, 4);
  for (const k of ['sabah', 'ifsa', 'kapi', 'patron', 'basa']) assert.ok(ends[k], `${k} sonuna hiç ulaşılmadı`);
});

test('Adisyon gecesi takılmaz, bütün sonlara ulaşılır, sarhoşken hesap gizlenir', () => {
  const tally = {}, turns = [];
  // Üç oyuncu tipi: rastgele, iyi olduğu işi seçen, sürekli duble atan.
  for (let g = 0; g < 1800; g++) {
    const style = g % 3;
    const { room, me } = forTests.openSolo('Tek');
    const go = (a) => forTests.act(room, me, false, a);
    const types = ['memur', 'kabadayi', 'assolist', 'klavyeci'];
    go({ move: 'character', type: types[g % 4] });
    go({ move: 'bots', types: g % 2 ? ['zumrut', 'sibel'] : [] });
    go({ move: 'start' });
    let steps = 0;
    while (room.auto.phase === 'play') {
      assert.ok(++steps < 200, 'gece takıldı');
      const full = forTests.view(room, me.id), v = full.auto;
      assert.ok(!/"(good|bad|gf|bf|fake|end)":/.test(JSON.stringify(v)), 'sır sızdı');
      if (room.auto.ay <= 30 && v.beat && room.auto.at !== 'final') assert.ok(!/\d/.test(v.table.sum));
      if (v.result) { go({ move: 'next', n: v.n }); continue; }
      if (v.beat.check && style === 1) { go({ move: 'check', n: v.n }); continue; }
      const open = v.beat.opts.filter((o) => !o.used && !o.missing.length);
      const stats = TYPES[me.char.type].stats;
      const best = [...open].sort((x, y) => (stats[y.stat] ?? 9) - (stats[x.stat] ?? 9))[0];
      go({ move: 'choose', n: v.n, i: (style === 1 ? best : open[Math.floor(Math.random() * open.length)]).i, credit: style === 2 });
    }
    turns.push(room.auto.turn);
    const row = (tally[['rastgele', 'akıllı', 'sarhoş'][style]] ??= {});
    row[room.auto.end] = (row[room.auto.end] ?? 0) + 1;
    if (room.auto.end === 'onuc') { go({ move: 'on13' }); assert.equal(forTests.view(room, me.id).auto.story, '0333'); assert.equal(room.auto.phase, 'play'); }
    forTests.rooms.delete(room.code);
  }
  console.log(JSON.stringify(tally), 'tur', Math.min(...turns), Math.max(...turns));
  const seen = new Set(Object.values(tally).flatMap(Object.keys));
  for (const k of ['helal', 'odedi', 'simit', 'kacti', 'kovuldu', 'sizdi', 'onuc']) assert.ok(seen.has(k), `${k} sonuna ulaşılamadı`);
});

test('arayüzün kullandığı her dosya sunulur', async () => {
  const app = await (await fetch(base + '/app.js')).text();
  const files = [...app.matchAll(/from '\.(\/[\w-]+\.js)'/g)].map((m) => m[1]);
  assert.ok(files.includes('/yardim.js'));
  for (const f of files) assert.equal((await fetch(base + f)).status, 200, f);
});

test('rastgele isimler sınıra sığar, üst üste aynı gelmez', () => {
  let a = '', b = '';
  for (let i = 0; i < 3000; i++) {
    const x = nickname(a), y = stranger(b);
    assert.ok(x !== a && x.length <= 24, x);
    assert.ok(y !== b && y.length <= 32, y);
    a = x; b = y;
  }
});

test('anılar karakterle gelir, oyuncu değiştiremez', async () => {
  const gm = await post('/api/rooms', { name: 'gm' });
  const pl = await post('/api/join', { name: 'pl', code: gm.code });
  assert.equal((await post('/api/action', { ...hero, memories: ['x', 'y', 'z'] }, pl.token)).status, 200);
  assert.deepEqual((await state(pl.token)).players[0].memories.map((m) => m.text), TYPES[hero.type].memories);
});

test('sesli sohbet: sinyal yalnızca aynı masada, seste olanlar arasında gider', async () => {
  const gm = await post('/api/rooms', { name: 'gm' }), pl = await post('/api/join', { name: 'pl', code: gm.code }), far = await post('/api/rooms', { name: 'uzak' });
  const open = async (token) => {
    const ac = new AbortController(), o = { got: '', ac };
    const r = await fetch(base + '/api/stream', { headers: { authorization: `Bearer ${token}` }, signal: ac.signal });
    (async () => { const dec = new TextDecoder(); for await (const c of r.body) o.got += dec.decode(c, { stream: true }); })().catch(() => {});
    while (!o.got.includes('event: hello')) await new Promise((ok) => setTimeout(ok, 5));
    o.sid = o.got.match(/event: hello\ndata: (\w+)/)[1];
    return o;
  };
  const a = await open(gm.token), b = await open(pl.token), c = await open(far.token);
  const sig = (from, to, token) => post('/api/signal', { from, to, data: 'merhaba' }, token).then((r) => r.status);
  assert.equal(await sig(a.sid, b.sid, gm.token), 409, 'sese katılmadan gitmez');
  for (const [s, t] of [[a, gm], [b, pl], [c, far]]) assert.equal((await post('/api/voice', { sid: s.sid, on: true }, t.token)).status, 200);
  assert.equal((await state(gm.token)).voice.length, 2);
  assert.equal(await sig(a.sid, b.sid, gm.token), 200);
  assert.equal(await sig(a.sid, c.sid, gm.token), 409, 'başka masaya gitmez');
  assert.equal(await sig(b.sid, a.sid, gm.token), 409, 'başkasının adına gitmez');
  await new Promise((ok) => setTimeout(ok, 50));
  assert.ok(b.got.includes('event: signal') && !c.got.includes('event: signal'));
  b.ac.abort();
  await new Promise((ok) => setTimeout(ok, 50));
  assert.equal((await state(gm.token)).voice.length, 1, 'bağlantısı kopan sesten düşer');
  a.ac.abort(); c.ac.abort();
});

test('İngilizce: hikâye metinlerinin hepsi çevrili, oyuncunun yazdığı olduğu gibi kalır', async () => {
  const { DICT, toEnglish } = await import('../en.js');
  const missing = [], walk = (v) => {
    if (typeof v === 'string') { if (/\s/.test(v) && !(v in DICT)) missing.push(v); } else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  for (const f of ['story', 'adisyon', 'macera', 'baglar', 'public/types']) walk({ ...(await import(`../${f}.js`)) });
  assert.deepEqual(missing, []);
  const v = toEnglish({ log: [{ who: 'Can', text: 'Tertemiz.', raw: true }, { who: 'Can', text: 'Tertemiz.' }] });
  assert.deepEqual(v.log.map((l) => l.text), ['Tertemiz.', 'Clean.']);
});

test('sağlık kontrolü çalışır, masa açma sınırlanır', async () => {
  assert.equal((await fetch(base + '/healthz')).status, 200);
  let last;
  for (let i = 0; i < 11; i++) last = await post('/api/rooms', { name: 'x' });
  assert.equal(last.status, 429);
});
