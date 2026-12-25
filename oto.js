// Otomatik GM: rastgele huylu bir anlatıcı, rastgele olay sırası ve yoldaş botlar.
import { TYPES, STATS, MAX_BOTS } from './public/types.js';
import { SCENES, EVENTS } from './story.js';
import { BEATS, ITEMS, ENDINGS, COSTS, OWN, PERSONAS, LINES, ADVICE } from './macera.js';
import { ROUTE, GOALS, OPENING, CROSSING, GATHERED, LINKS, ARA_MASAL } from './baglar.js';
import { makeNight, canImprovise } from './gece.js';

export function makeAuto({ log, addHesap, changeCan, enterScene, addBot, rollFor, settle, need, clean, pick, chance, broadcast, isOpen, maxClock, d, uid }) {
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const persona = (room) => PERSONAS.find((p) => p.key === room.auto.gm);
  const bots = (room) => room.players.filter((p) => p.bot);
  const humans = (room) => room.players.filter((p) => !p.bot && p.char);
  const has = (room, type) => room.players.some((p) => p.char?.type === type);

  function lobby(room) {
    const p = pick(PERSONAS.filter((x) => x.key !== room.auto?.gm));
    room.auto = { phase: 'lobby', gm: p.key, n: 0, story: room.auto?.story ?? 'adisyon' };
    room.gm.name = p.name;
  }

  /* ----- yoldaş sohbeti ----- */
  function say(room, bot, text, delay = 1200) {
    setTimeout(() => {
      if (!isOpen(room) || !room.players.includes(bot)) return;
      log(room, { kind: 'say', who: bot.char.name, type: bot.char.type, text });
      broadcast(room);
    }, delay).unref();
  }
  function react(room, actor, good) {
    const b = pick(bots(room).filter((x) => x !== actor));
    if (b && chance(0.55)) say(room, b, pick(LINES[b.char.type][good ? 'win' : 'lose']), 2600);
  }
  function reply(room, me, text) {
    const list = bots(room);
    if (!list.length) return;
    const low = text.toLocaleLowerCase('tr');
    const named = list.filter((b) => b.char.name.toLocaleLowerCase('tr').split(' ').some((w) => w.length > 3 && low.includes(w)));
    const b = pick(named.length ? named : list);
    if (named.length || chance(0.6)) say(room, b, pick(LINES[b.char.type].chat), 900 + Math.random() * 900);
  }

  const night = makeNight({ log, enterScene, need, clean, pick, chance, d, shuffle, persona, bots, has, say, react, uid });
  const isNight = (room) => room.auto.story === 'adisyon';

  /* ----- akış ----- */
  const live = (room) => { const s = room.auto; const src = BEATS[s.scene]; return s.at === 'key' ? src.key : s.at === 'final' ? src.final : src.pool[s.at]; };
  function openScene(room) {
    const s = room.auto;
    s.scene = s.route[s.step];
    enterScene(room, s.scene);
    for (const c of room.casts[s.scene]) c.hidden = false;
    const src = BEATS[s.scene];
    const free = src.pool.map((b, i) => (b.yok && has(room, b.yok) ? -1 : i)).filter((i) => i >= 0);
    s.queue = [...shuffle(free).slice(0, 2), 'key', ...(src.final ? ['final'] : [])];
    s.total = s.queue.length; s.at = null; s.aside = null; s.event = false;
    const link = s.step ? CROSSING[s.scene][s.last?.good ? 0 : 1] : OPENING[s.from13 ? 1 : 0];
    const text = SCENES.find((x) => x.id === s.scene).read;
    s.result = { kind: 'read', link, text };
    s.ara = ARA_MASAL[s.scene];
    log(room, { kind: 'story', text: link });
    log(room, { kind: 'story', text });
    const b = pick(bots(room));
    if (b && chance(0.6)) say(room, b, pick(LINES[b.char.type].chat), 3500);
  }
  function openBeat(room) {
    const s = room.auto, p = persona(room);
    s.at = s.queue.shift(); s.used = []; s.n++; s.result = null; s.aside = null; s.ara = s.at === 'final' ? ARA_MASAL.final : null;
    s.link = s.at === 'final' ? GATHERED[s.items.length >= 4 ? 0 : s.items.length >= 2 ? 1 : 2] : typeof s.last?.at === 'number' && s.last.scene === s.scene ? LINKS[s.scene][s.last.at].after[s.last.good ? 0 : 1] : null;
    // Rastgele olay sahnede en çok bir kez gelir ve kilit anların önüne geçmez.
    if (typeof s.at === 'number' && !s.event && chance(p.event)) {
      s.event = true;
      if (!room.deck?.length) room.deck = EVENTS.map((_, i) => i);
      s.aside = EVENTS[room.deck.splice(Math.floor(Math.random() * room.deck.length), 1)[0]];
      log(room, { kind: 'event', text: s.aside });
    }
    const b = live(room);
    if (s.link) log(room, { kind: 'story', text: s.link });
    log(room, { kind: 'story', text: b.text });
    const buddy = pick(bots(room).filter((x) => x.id !== s.tired));
    if (buddy && s.at !== 'final' && chance(0.45)) {
      const best = b.opts.map((o) => o[0]).sort((x, y) => TYPES[buddy.char.type].stats[y] - TYPES[buddy.char.type].stats[x])[0];
      say(room, buddy, pick(ADVICE[best]), 2200);
    }
  }
  function finish(room, key) {
    const s = room.auto;
    const people = room.players.filter((p) => p.char);
    if (key === 'sabah') for (const p of people) for (const m of p.memories) m.lost = false;
    if (key === 'ifsa') for (const p of people) { const m = p.memories.find((x) => x.lost); if (m) m.lost = false; }
    for (const p of people) p.owed = 0;
    s.phase = 'end'; s.end = key; s.result = null;
    // Baştan başlayan ya da kimliğini kaybeden bir gecenin sonrası olmaz.
    s.later = ['basa', 'personel'].includes(key) ? [] : shuffle(s.trace ?? []).slice(0, 4).map((x) => LINKS[x.scene][x.at].later[x.good ? 0 : 1]);
    log(room, { kind: 'scene', text: ENDINGS[key].title, sub: 'Gecenin sonu' });
    log(room, { kind: 'story', text: ENDINGS[key].text });
    const b = pick(bots(room));
    if (b) say(room, b, pick(LINES[b.char.type][key === 'basa' || key === 'personel' ? 'lose' : 'win']), 2500);
  }

  const moves = {
    // Masadaki yoldaşları seç: listedeki tipler kalır, diğerleri gider.
    bots(room, _, a) {
      need(room.auto.phase === 'lobby', 'Gece başladı, masa değişmez.');
      const want = [...new Set(Array.isArray(a.types) ? a.types : [])];
      need(want.length <= MAX_BOTS, `En fazla ${MAX_BOTS} yoldaş seçebilirsin.`);
      for (const t of want) need(Object.hasOwn(TYPES, t) && !humans(room).some((p) => p.char.type === t), 'Bu karakter alınamaz.');
      for (const b of bots(room)) if (!want.includes(b.char.type)) { room.players.splice(room.players.indexOf(b), 1); delete room.pos[b.id]; }
      for (const t of want) if (!has(room, t)) say(room, addBot(room, t), LINES[t].hi, 700);
    },
    story(room, _, a) {
      need(room.auto.phase === 'lobby', 'Gece zaten başladı.');
      need(['adisyon', '0333'].includes(a.key), 'Böyle bir hikâye yok.');
      room.auto.story = a.key;
    },
    check(room, me, a) {
      const s = room.auto;
      need(isNight(room) && s.phase === 'play' && !s.result && a.n === s.n && me.char, 'Bu an geçti.');
      night.check(room, me, a, me);
    },
    // Hesabı ödeyemeyenler aynı masayla 03:33'e geçer.
    on13(room, me) {
      need(room.auto.phase === 'end' && room.auto.end === 'onuc', 'O masaya herkes oturamaz.');
      moves.again(room);
      room.auto.story = '0333'; room.auto.from13 = true;
      moves.start(room, me);
    },
    start(room, me) {
      need(room.auto.phase === 'lobby', 'Gece zaten başladı.');
      need(me.char, 'Önce karakterini seç.');
      if (isNight(room)) {
        log(room, { kind: 'say', who: room.gm.name, face: room.auto.gm, text: persona(room).hi });
        return night.start(room);
      }
      Object.assign(room.auto, { phase: 'play', step: 0, items: [], tired: null, route: ROUTE, trace: [], last: null, past: null });
      log(room, { kind: 'say', who: room.gm.name, face: room.auto.gm, text: persona(room).hi });
      openScene(room);
    },
    choose(room, me, a) {
      const s = room.auto, p = persona(room);
      need(s.phase === 'play' && !s.result && a.n === s.n, 'Bu an geçti.');
      const actor = room.players.find((x) => x.id === (a.by ?? me.id));
      need(actor?.char && (actor === me || actor.bot), 'Onun yerine karar veremezsin.');
      need(!(actor.bot && s.tired === actor.id), `${actor.char.name} biraz dinleniyor.`);
      if (isNight(room)) return night.choose(room, me, a, actor);
      need(actor.can > 0, 'Önce ayağa kalkmak gerek.');
      need(!actor.owed, 'Önce bir anını bırakman gerek.');
      const beat = live(room), A = (t) => t.replaceAll('{A}', actor.char.name);
      let o, bonus = 0;
      if (a.i === -1) {
        need(canImprovise(room) && s.at !== 'final', 'Bu anda kendi fikrine yer yok.');
        const idea = clean(a.text, 160);
        need(idea && Object.hasOwn(STATS, a.stat ?? ''), 'Fikrini yaz ve bir özellik seç.');
        o = { stat: a.stat, good: pick(OWN.good), bad: pick(OWN.bad), idea };
      } else {
        const raw = beat.opts[a.i];
        need(Number.isInteger(a.i) && raw && !s.used.includes(a.i), 'Bu seçenek artık yok.');
        o = Array.isArray(raw) ? { stat: raw[0], label: raw[1], good: raw[2], bad: raw[3] } : raw;
        need((o.need ?? []).every((k) => s.items.includes(k)), 'Bunun için bir şey eksik.');
        bonus = o.perItem ? s.items.length - 2 : o.bonus ?? 0;
      }
      log(room, { kind: 'say', who: actor.char.name, type: actor.char.type, text: o.idea ?? o.label, act: true, raw: !!o.idea });
      s.tired = actor.bot ? actor.id : null;
      if (!o.stat) return finish(room, o.end);
      const at = room.casts[s.scene].find((c) => c.name === beat.who);
      if (at) room.pos[actor.id] = { x: Math.max(60, at.x - 78), y: Math.min(560, at.y + 30) };

      const { tier } = rollFor(room, actor, o.stat, !!a.credit, bonus);
      const good = tier !== 'fail' && tier !== 'shame', fx = [];
      const can = (n) => { changeCan(room, actor, n); fx.push(`${n > 0 ? '+' : '−'}${Math.abs(n)} Can`); };
      const clock = () => { if (room.clock < maxClock) { room.clock++; fx.push('Şafak +1'); } };
      let text = A(good ? o.good : o.bad);
      if (a.credit) fx.push('Hesap +1');
      if (tier === 'legend') { if (actor.can < 5) can(1); else if (actor.hesap > 0) { actor.hesap--; fx.push('Hesap −1'); } }
      if (tier === 'cost' && !o.end) {
        const x = pick(COSTS);
        text += ` ${x.text}`;
        if (x.hesap) { addHesap(room, actor, x.hesap); fx.push('Hesap +1'); }
        if (x.can) can(x.can);
        if (x.clock) clock();
      }
      if (!good) {
        can(chance(p.harm) ? -2 : -1);
        if (tier === 'shame' || o.end || chance(p.clock)) clock();
        const hurt = room.players.filter((x) => x.char && x.can > 0 && x.can < 5);
        if (chance(p.heal) && hurt.length) { const h = pick(hurt); h.can++; fx.push(`${persona(room).name} kıyamadı: ${h.char.name} +1 Can`); }
      }
      const prize = s.at === 'key' && beat.item;
      if (prize && good) { s.items.push(prize); fx.push(`Buldunuz: ${ITEMS[prize].name}`); log(room, { kind: 'clue', title: ITEMS[prize].name, text: ITEMS[prize].text }); }
      if (!good && a.i >= 0) s.used.push(a.i);
      // Önemli anlarda başarısızlık yolu kapatmaz, kalan seçeneklerle bir daha denenir.
      const retry = !good && (s.at === 'final' || (prize && a.i >= 0 && s.used.length < beat.opts.length));
      s.result = { kind: 'roll', tier, text, fx, who: actor.char.name, type: actor.char.type, quip: pick(p[good ? 'good' : 'bad']), retry, end: good ? o.end : undefined };
      s.last = { scene: s.scene, at: s.at, good };
      if (typeof s.at === 'number') (s.trace ??= []).push(s.last);
      s.past = { text: beat.text, who: beat.who, by: actor.char.name, act: { text: o.idea ?? o.label, raw: !!o.idea }, tier, result: text };
      log(room, { kind: 'story', text });
      settle(room);
      react(room, actor, good);
    },
    next(room, _, a) {
      const s = room.auto;
      need(s.phase === 'play' && s.result && a.n === s.n, 'Bu an geçti.');
      if (isNight(room)) return night.next(room);
      const h = humans(room);
      if (s.result.end) return finish(room, s.result.end);
      if (h.length && h.every((p) => p.memories.every((m) => m.lost))) return finish(room, 'personel');
      if (room.clock >= maxClock) return finish(room, 'basa');
      if (s.result.retry) { s.result = null; s.ara = null; s.aside = null; s.link = null; s.n++; return; }
      if (s.queue.length) return openBeat(room);
      s.step++; s.n++;
      openScene(room);
    },
    again(room) {
      need(room.auto.phase === 'end', 'Gece daha bitmedi.');
      Object.assign(room, { clock: 0, casts: {}, clues: [], log: [], deck: null });
      for (const p of room.players) if (p.char) { Object.assign(p, { can: 5, hesap: 0, owed: 0, skillUsed: false }); for (const m of p.memories) m.lost = false; }
      lobby(room);
      enterScene(room, 'salon');
    },
  };

  function view(room) {
    const s = room.auto, p = persona(room);
    const v = { phase: s.phase, n: s.n, story: s.story ?? '0333', gm: { key: p.key, name: p.name, desc: p.desc } };
    if (s.phase === 'lobby') return { ...v, hi: p.hi };
    if (isNight(room)) return { ...v, ...night.view(room) };
    Object.assign(v, { step: s.step + 1, steps: s.route.length, goal: s.phase === 'play' ? GOALS[s.scene] : undefined, past: s.past, items: s.items.map((k) => ({ key: k, ...ITEMS[k] })), tired: s.tired });
    if (s.phase === 'end') return { ...v, end: { key: s.end, ...ENDINGS[s.end], later: s.later } };
    const { end, ...result } = s.result ?? {};
    v.result = s.result && result;
    if (s.ara && (!s.result || s.result.kind === 'read')) v.ara = s.ara;
    if (s.at !== null && !s.result) {
      const b = live(room);
      v.beat = { text: b.text, link: s.link, who: b.who, aside: s.aside, own: canImprovise(room) && s.at !== 'final', num: s.total - s.queue.length, total: s.total,
        opts: b.opts.map((o, i) => (Array.isArray(o) ? { stat: o[0], label: o[1] } : { stat: o.stat, label: o.label, bonus: o.perItem ? s.items.length - 2 : o.bonus, missing: o.need.filter((k) => !s.items.includes(k)).map((k) => ITEMS[k].name) }))
          .map((o, i) => ({ ...o, i, used: s.used.includes(i) })) };
    }
    return v;
  }
  return { lobby, moves, view, reply, say, lines: LINES };
}
