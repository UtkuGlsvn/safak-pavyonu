// "Adisyon" gecesinin kuralları: cüzdan, adisyon, ayıklık, itibar, efkar ve yirmi yüzlü zar.
import { TYPES, STATS } from './public/types.js';
import { NIGHT, NIGHT_CAST, NIGHT_ENDS, PADDING, BASICS, FX_NAMES } from './adisyon.js';
import { OWN, LINES } from './macera.js';
import { DEFTER, THREADS, AFTER, RECALL, RECALL_IDEA, LATER, ARA_GECE } from './baglar.js';

const clamp = (n) => Math.max(0, Math.min(100, n));
const tl = (n) => `${Math.round(n).toLocaleString('tr-TR')} TL`;
const TURNS = 11, START = 22000, SHOT = 12;

// Yazılan fikri okuyan bir GM yok, sonuç zardan gelir. Bu yüzden yalnızca okuyacak başka bir oyuncu varken açılır.
export const canImprovise = (room) => room.players.filter((p) => p.char && !p.bot).length > 1;

export function makeNight({ log, enterScene, need, clean, pick, chance, d, shuffle, persona, bots, has, say, react, uid }) {
  const total = (s) => s.bill.reduce((a, x) => a + x.tl, 0);
  const live = (s) => (s.at === 'final' ? NIGHT.final : typeof s.at === 'number' ? NIGHT.pool[s.at] : NIGHT[s.at]);
  const fits = (room) => (i) => !NIGHT.pool[i].yok || !has(room, NIGHT.pool[i].yok);
  // Bu olay hangi olayın devamı? Defter ipinde bir önceki halka, diğerlerinde ipin başı.
  const before = (s, at) => { const i = DEFTER.findIndex((x) => x.includes(at)); return i > 0 ? DEFTER[i - 1].find((x) => s.iz?.[x]) : THREADS.find((t) => t[1] === at)?.[0]; };
  // İçtikçe cesaret artar, kafa bulanır; itibar lafın ağırlığını değiştirir.
  function mood(s, stat) {
    const wild = s.ay <= 30 ? 3 : s.ay <= 60 ? 2 : 0, fog = s.ay <= 30 ? -5 : s.ay <= 60 ? -2 : 0;
    const edge = s.edge ?? 0; // önceki seçimin bu olaya etkisi
    if (stat === 'yurek' || stat === 'bilek') return wild + edge;
    if (stat === 'kafa') return fog + edge;
    return edge + (s.it >= 70 ? 2 : s.it <= 30 ? -2 : 0) + (s.ay <= 30 ? -2 : 0);
  }
  const mod = (s, p, stat) => TYPES[p.char.type].stats[stat] * 2 + mood(s, stat);
  function add(s, name, amount, fake) { s.bill.push({ name, tl: amount, fake: !!fake }); }
  function pad(s) { const [n, v] = pick(PADDING); add(s, n, v, true); }
  // Sarhoşken adisyonu tam okuyamazsın.
  const seen = (s, n) => (s.at === 'final' || s.ay > 60 ? tl(n) : s.ay > 30 ? `${Math.max(1, Math.round(n / 5000)) * 5}.000 TL gibi` : 'Rakamlar kaçışıyor');

  function start(room) {
    const s = room.auto;
    Object.assign(s, { phase: 'play', cep: START, ay: 100, it: 40, ef: 20, bill: [], turn: 0, tired: null, checked: -9, slept: 0, reis: false, result: null, iz: {}, last: null, past: null });
    enterScene(room, 'salon', { title: 'Adisyon', place: 'Şafak Pavyonu, gerçek bir gece' });
    room.casts.salon = NIGHT_CAST.filter((c) => !c.type || !has(room, c.type)).map((c) => ({ hidden: false, can: 5, foe: false, ...c, id: uid() }));
    add(s, 'Masa açılışı', 1800);
    // Dört ip birbirine örülür: defter ve üç insan. Hiçbir olay başlangıcı görülmeden sonuçlanmaz.
    const [a, b, c] = DEFTER.map((x) => pick(x.filter(fits(room))));
    const [x, y, z] = shuffle(THREADS.filter((t) => t.every(fits(room))));
    s.queue = ['perde', a, x[0], y[0], b, x[1], z[0], y[1], z[1], c, 'final'];
    open(room, s.queue.shift());
  }
  const fill = (room, text, p) => text.replaceAll('{A}', p.char.name).replaceAll('{D}', () => TYPES[p.char.type].dert).replaceAll('{M}', () => pick(p.memories).text);
  function open(room, at) {
    const s = room.auto;
    s.at = at; s.used = []; s.n++; s.result = null; s.aside = null; s.turn++; s.ara = ARA_GECE[at] ?? null;
    if (at === 'reis') { s.reis = true; for (const c of room.casts.salon) c.hidden = false; }
    s.link = s.last ? AFTER[s.last.at]?.[s.last.good ? 0 : 1] : null;
    const from = s.iz?.[before(s, at)];
    s.recall = from ? (RECALL[from.at][from.i] ?? RECALL_IDEA)[from.good ? 0 : 1] : null;
    s.edge = from ? (from.good ? 2 : -2) : 0;
    const lead = pick(room.players.filter((p) => p.char && !p.bot));
    s.text = fill(room, live(s).text, lead);
    if (at !== 'final' && at !== 'perde') {
      const [n, v] = pick(BASICS); add(s, n, v);
      if (chance(0.35 + (100 - s.ay) / 200 + persona(room).harm / 2)) { pad(s); if (s.ay > 60 && chance(0.4)) s.aside = `Adisyona sessizce bir satır eklendi: ${s.bill.at(-1).name}.`; }
    }
    if (at === 'final') s.aside = `Şükrü boğazını temizleyip okuyor: ${s.bill.length} kalem, toplam ${tl(total(s))}. Cüzdanda ${tl(s.cep)} var.`;
    for (const text of [s.link, s.recall, s.text]) if (text) log(room, { kind: 'story', text });
  }
  function finish(room, key) {
    const s = room.auto;
    s.phase = 'end'; s.end = key; s.result = null;
    s.sum = [['Adisyon', tl(total(s))], ['Uydurma satır', `${s.bill.filter((x) => x.fake).length} adet`], ['Cüzdanda kalan', tl(Math.max(0, s.cep))], ['Ayıklık', `%${s.ay}`], ['İtibar', String(s.it)], ['Efkar', String(s.ef)]];
    // Pavyondan biri zaten masadaysa, bitişte onun yerine Perihan geçer.
    s.endText = NIGHT_ENDS[key].text;
    if (has(room, 'zumrut')) s.endText = s.endText.replace("Zümrüt'ün", "Perihan'ın");
    if (has(room, 'sibel')) s.endText = s.endText.replace('Sibel', 'Perihan');
    s.later = Object.values(s.iz ?? {}).filter((x) => LATER[x.at]).map((x) => LATER[x.at][x.good ? 0 : 1]);
    log(room, { kind: 'scene', text: NIGHT_ENDS[key].title, sub: 'Gecenin sonu' });
    log(room, { kind: 'story', text: s.endText });
    const b = pick(bots(room));
    if (b) say(room, b, pick(LINES[b.char.type][['helal', 'simit', 'kacti'].includes(key) ? 'win' : 'lose']), 2500);
  }
  function apply(s, fx, label) {
    const out = [], drunk = s.ay <= 30;
    const meter = (k, name, v) => { const was = s[k]; s[k] = clamp(was + v); const diff = s[k] - was; if (diff) out.push(`${name} ${diff > 0 ? '+' : '−'}${Math.abs(diff)}`); };
    if (fx.tl > 0) { add(s, label, fx.tl); out.push(drunk ? 'Adisyon kabardı' : `Adisyon +${tl(fx.tl)}`); }
    if (fx.tl < 0) { const cut = Math.min(-fx.tl, total(s)); if (cut) { add(s, 'Düzeltme', -cut); out.push(`Adisyon −${tl(cut)}`); } }
    if (fx.cep) { const v = Math.min(s.cep, fx.cep); s.cep -= v; if (v) out.push(`Cüzdan −${tl(v)}`); }
    if (fx.ay) meter('ay', 'Ayıklık', fx.ay);
    if (fx.it) meter('it', 'İtibar', fx.it);
    // Efkar kolay birikir, zor dağılır; içtikçe daha da çabuk.
    if (fx.ef) meter('ef', 'Efkar', Math.round(fx.ef * (fx.ef < -35 ? 1 : fx.ef < 0 ? 0.6 : s.ay <= 60 ? 2.2 : 1.8)));
    return out;
  }
  function roll(room, p, stat, shot, dc = 0) {
    const s = room.auto, m = mod(s, p, stat) - dc;
    const dice = shot ? [d(20), d(20)] : [d(20)];
    const drop = shot ? dice.indexOf(Math.min(...dice)) : -1, raw = Math.max(...dice), sum = raw + m;
    const tier = raw === 20 ? 'legend' : raw === 1 ? 'shame' : sum >= 15 ? 'full' : sum >= 10 ? 'cost' : 'fail';
    log(room, { kind: 'roll', d20: true, who: p.char.name, type: p.char.type, stat: STATS[stat].name, dice, drop, mod: m, total: sum, tier, text: pick({ legend: ['Orkestra senin için durdu.'], full: ['Tertemiz.', 'Masa döndü.'], cost: ['Oldu, ama biri bunu yazdı.', 'Olur gibi oldu.'], fail: ['Neon bir an göz kırptı.', 'Olmadı be abi.'], shame: ['Yan masa videoya çekti.'] }[tier]) });
    return tier;
  }

  function choose(room, me, a, actor) {
    const s = room.auto, beat = live(s), p = persona(room);
    let o, name;
    if (a.i === -1) {
      const idea = clean(a.text, 160);
      need(canImprovise(room) && !beat.forced && s.at !== 'final', 'Bu anda kendi fikrine yer yok.');
      need(idea && Object.hasOwn(STATS, a.stat ?? ''), 'Fikrini yaz ve bir özellik seç.');
      o = { stat: a.stat, good: pick(OWN.good), gf: { it: 8, ef: -6 }, bad: pick(OWN.bad), bf: { it: -7, tl: 1500 } }; name = idea;
    } else {
      const raw = beat.opts[a.i];
      need(Number.isInteger(a.i) && raw && !s.used.includes(a.i), 'Bu seçenek artık yok.');
      if (s.at === 'final') { need(!missing(s, raw), 'Bunu şu an yapamazsın.'); o = raw; } else o = { stat: raw[0], label: raw[1], good: raw[2], gf: raw[3], bad: raw[4], bf: raw[5] };
      name = o.label;
    }
    log(room, { kind: 'say', who: actor.char.name, type: actor.char.type, text: name, act: true, raw: a.i === -1 });
    s.tired = actor.bot ? actor.id : null;
    if (o.id === 'onuc') return finish(room, 'onuc');
    if (o.id === 'ode') { s.cep -= total(s); return finish(room, s.cep < 1500 ? 'simit' : s.it >= 80 ? 'helal' : 'odedi'); }
    const at = room.casts.salon.find((c) => c.name === beat.who);
    if (at) room.pos[actor.id] = { x: Math.max(60, at.x - 78), y: Math.min(560, at.y + 30) };

    const shot = !!a.credit && s.ay > 0; // sızmış olana duble yok
    const fx = shot ? apply(s, { ay: -SHOT, tl: 900 }, 'Cesaret dublesi') : [];
    const tier = roll(room, actor, o.stat, shot, o.id === 'kac' ? 3 : 0);
    const good = tier !== 'fail' && tier !== 'shame';
    let text, end, retry = false;
    if (s.at === 'final') {
      retry = !good || o.id !== 'kac';
      if (o.id === 'kac') { text = good ? NIGHT.final.kacGood : NIGHT.final.kacBad; if (good) end = 'kacti'; else fx.push(...apply(s, { cep: 2000, it: -15 }, '')); }
      if (o.id === 'pazarlik') { text = good ? o.good : o.bad; fx.push(...apply(s, good ? { tl: -Math.round(total(s) * (tier === 'cost' ? 0.2 : 0.35)) } : { it: -8 }, '')); }
      if (o.id === 'itiraz') {
        text = good ? o.good : o.bad;
        if (good) { const n = s.bill.filter((x) => x.fake), cut = n.reduce((q, x) => q + x.tl, 0); s.bill = s.bill.filter((x) => !x.fake); fx.push(`${n.length} uydurma satır silindi`, `Adisyon −${tl(cut)}`); } else { pad(s); fx.push(...apply(s, { it: -6 }, ''), `Yeni satır: ${s.bill.at(-1).name}`); }
      }
      s.used.push(a.i);
    } else {
      text = good ? o.good : o.bad;
      const f = { ...(good ? o.gf : o.bf) };
      if (tier === 'legend') f.it = (f.it ?? 0) + 8;
      if (tier === 'shame') { f.it = (f.it ?? 0) - 8; }
      fx.push(...apply(s, f, FX_NAMES[beat.who] ?? 'Muhtelif'));
      if (tier === 'cost') { pad(s); if (s.ay > 30) fx.push(`Bir satır daha: ${s.bill.at(-1).name}`); }
      if (!good && chance(p.heal)) fx.push(...apply(s, { ef: -10 }, '').map((x) => `${p.name} kıyamadı: ${x}`));
    }
    if (s.at !== 'final') { s.last = { at: s.at, good }; (s.iz ??= {})[s.at] = { at: s.at, i: a.i, good }; }
    const line = pick(p[good ? 'good' : 'bad']);
    s.result = { kind: 'roll', tier, text: fill(room, text, actor), fx, who: actor.char.name, type: actor.char.type, quip: line, retry, end };
    s.past = { text: s.text, who: beat.who, by: actor.char.name, act: { text: name, raw: a.i === -1 }, tier, result: s.result.text };
    log(room, { kind: 'story', text: s.result.text });
    react(room, actor, good);
  }
  function missing(s, o) {
    if (o.id === 'ode' && s.cep < total(s)) return `${tl(total(s) - s.cep)} eksik`;
    if (o.id === 'onuc' && s.cep >= total(s)) return 'Paran yetiyor, ayıp olur';
    if (o.id === 'itiraz' && !s.bill.some((x) => x.fake)) return 'Uydurma satır kalmadı';
    return null;
  }
  // Tur harcamadan adisyonu gözden geçir.
  function check(room, me, a, actor) {
    const s = room.auto;
    need(s.at !== 'final' && !live(s).forced, 'Şimdi sırası değil.');
    need(s.turn - s.checked >= 3, 'Daha yeni baktın. Şükrü alınıyor.');
    s.checked = s.turn;
    const good = !['fail', 'shame'].includes(roll(room, actor, 'kafa', false)), fake = s.bill.filter((x) => x.fake).slice(0, 2);
    let text, fx = [];
    if (good && fake.length) {
      s.bill = s.bill.filter((x) => !fake.includes(x));
      text = `${actor.char.name} parmağını satırın üstüne koyuyor. "Şükrü, bu ne?" Şükrü öksürüyor, kalemini tükürüklüyor ve siliyor.`;
      fx = fake.map((x) => `Silindi: ${x.name}, ${tl(x.tl)}`);
    } else if (good) text = 'Şaşırtıcı biçimde her satır gerçek. Pahalı ama gerçek.';
    else { text = 'Adisyonu ters tuttuğunu yan masa fark ediyor.'; fx = apply(s, { it: -5 }, ''); }
    s.result = { kind: 'roll', tier: good ? 'full' : 'fail', text, fx, who: actor.char.name, type: actor.char.type, retry: true, check: true };
    log(room, { kind: 'story', text });
  }
  function next(room) {
    const s = room.auto, r = s.result;
    if (r.end) return finish(room, r.end);
    if (s.it <= 0) return finish(room, 'kovuldu');
    if (r.retry) { s.result = null; s.ara = null; if (s.at === 'final') s.link = null; s.aside = s.at === 'final' ? `Son durum: adisyon ${tl(total(s))}, cüzdanda ${tl(s.cep)}.` : null; s.n++; return; }
    if (s.at !== 'final') { s.ay = clamp(s.ay - 5); s.ef = clamp(s.ef + 3); }
    if (s.ay <= 0) { if (s.slept++) return finish(room, 'sizdi'); for (let i = 0; i < 3; i++) pad(s); return open(room, 'sizma'); }
    if (s.ef >= 100) return open(room, 'cokus');
    if (s.it >= 70 && !s.reis && s.queue.length > 1) return open(room, 'reis');
    open(room, s.queue.shift());
  }
  function view(room) {
    const s = room.auto, sum = total(s);
    // Hesap masaya geldiğinde saat hep 03:33'tür.
    const mins = s.at === 'final' ? 27 * 60 + 33 : Math.min(27 * 60 + 27, 23 * 60 + 10 + s.turn * 19);
    const v = { story: 'adisyon', tired: s.tired, step: TURNS - s.queue.length, steps: TURNS, saat: `${String(Math.floor(mins / 60) % 24).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`,
      table: { cep: tl(Math.max(0, s.cep)), sum: seen(s, sum), ay: s.ay, it: s.it, ef: s.ef, bill: s.bill.map((x) => ({ name: x.name, tl: s.at === 'final' || s.ay > 30 ? tl(x.tl) : '???' })) } };
    if (s.phase === 'end') return { ...v, end: { key: s.end, ...NIGHT_ENDS[s.end], text: s.endText, sum: s.sum, later: s.later } };
    if (s.result) { const { end, ...r } = s.result; return { ...v, result: r }; }
    const b = live(s);
    return { ...v, past: s.past, ara: s.ara, beat: { text: s.text, link: s.link, recall: s.recall, edge: s.edge, who: b.who, aside: s.aside, own: canImprovise(room) && !b.forced && s.at !== 'final', forced: !!b.forced, check: !b.forced && s.at !== 'final' && s.turn - s.checked >= 3,
      opts: b.opts.map((o, i) => { const [stat, label] = Array.isArray(o) ? o : [o.stat, o.label]; const m = Array.isArray(o) ? null : missing(s, o); return { i, stat, label, used: s.used.includes(i), missing: m ? [m] : [], bonus: stat ? mood(s, stat) - (o.id === 'kac' ? 3 : 0) : 0 }; }), moods: Object.fromEntries(Object.keys(STATS).map((k) => [k, mood(s, k)])) } };
  }
  return { start, choose, next, check, view };
}
