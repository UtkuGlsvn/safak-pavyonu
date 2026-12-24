import test from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';

process.env.PORT = '0';
process.env.DATA_FILE = path.join(os.tmpdir(), `altin-kulak-${process.pid}.json`);
const { server } = await import('../server.js');
if (!server.listening) await new Promise((r) => server.once('listening', r));
const base = `http://localhost:${server.address().port}`;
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
  for await (const c of r.body) { s += dec.decode(c, { stream: true }); if (s.includes('\n\n')) break; }
  ac.abort();
  return JSON.parse(s.split('\n\n')[0].slice(6));
}
const hero = { move: 'character', type: 'memur', name: 'Nermin', memories: ['a', 'b', 'c'] };
async function table() {
  const gm = await post('/api/rooms', { name: 'GM' });
  const pl = await post('/api/join', { name: 'Oyuncu', code: gm.code.toLowerCase() });
  assert.equal((await post('/api/action', hero, pl.token)).status, 200);
  return { gm: gm.token, pl: pl.token, id: (await state(pl.token)).you.id };
}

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

test('sağlık kontrolü çalışır, masa açma sınırlanır', async () => {
  assert.equal((await fetch(base + '/healthz')).status, 200);
  let last;
  for (let i = 0; i < 11; i++) last = await post('/api/rooms', { name: 'x' });
  assert.equal(last.status, 429);
});
