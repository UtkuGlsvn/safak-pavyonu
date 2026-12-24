// Özgün pavyon müziği. Ses dosyası yok: şarkı tarayıcıda bir kez hesaplanır, sonra döngüde çalar.
// Hicaz ezgi iki halde: "adisyon" salonda çalan hali, "0333" aynı şarkının ağırlaşmış, bozuk hali.
const RATE = 32000;
const D = 62, Eb = 63, Fs = 66, G = 67, A = 69, Bb = 70, C = 72, D2 = 74, Eb2 = 75;
// Her satır bir ölçü: [nota, sekizlik sayısı]; 0 sustur.
const SONG = [
  [[A, 2], [Bb, 1], [A, 1], [G, 2], [Fs, 2]], [[G, 3], [Fs, 1], [Eb, 2], [D, 2]], [[D, 1], [Eb, 1], [Fs, 2], [G, 2], [A, 2]], [[A, 6], [0, 2]],
  [[C, 2], [Bb, 1], [A, 1], [Bb, 2], [G, 2]], [[A, 3], [G, 1], [Fs, 2], [Eb, 2]], [[Fs, 1], [G, 1], [Fs, 1], [Eb, 1], [D, 2], [Eb, 2]], [[D, 6], [0, 2]],
  [[D2, 3], [C, 1], [Bb, 2], [A, 2]], [[Bb, 3], [A, 1], [G, 2], [A, 2]], [[C, 3], [Bb, 1], [A, 2], [G, 2]], [[A, 6], [0, 2]],
  [[Eb2, 2], [D2, 1], [C, 1], [Bb, 2], [C, 2]], [[D2, 2], [C, 1], [Bb, 1], [A, 2], [G, 2]], [[Fs, 1], [G, 1], [A, 1], [G, 1], [Fs, 2], [Eb, 2]], [[D, 6], [0, 2]],
];
const CH = { D: [50, 57, 62, 66], g: [43, 58, 62, 67], c: [48, 55, 60, 63] };
const CHORDS = ['D', 'c', 'D', 'D', 'g', 'D', 'c', 'D', 'g', 'g', 'c', 'D', 'c', 'g', 'c', 'D'];
const MOODS = { adisyon: { bpm: 84, shift: 0, wet: 0.22 }, '0333': { bpm: 54, shift: -12, wet: 0.5 } };
const hz = (m) => 440 * 2 ** ((m - 69) / 12);

export async function render(mood) {
  const { bpm, shift, wet } = MOODS[mood], dark = mood === '0333';
  const e = 30 / bpm, loop = SONG.length * 8 * e, tail = 4;
  const ac = new OfflineAudioContext(2, Math.ceil((loop + tail) * RATE), RATE);
  const out = ac.createGain(), room = ac.createConvolver(), send = ac.createGain();
  const noise = (sec, f) => { const b = ac.createBuffer(1, sec * RATE, RATE), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * f(i / d.length); return b; };
  room.buffer = noise(dark ? 3.2 : 1.6, (t) => (1 - t) ** 3);
  send.gain.value = wet; send.connect(room).connect(out); out.connect(ac.destination);
  const bus = (vol, pan) => { const g = ac.createGain(), p = ac.createStereoPanner(); g.gain.value = vol; p.pan.value = pan; g.connect(p); p.connect(out); p.connect(send); return g; };
  const env = (to, t, a, len, v) => { const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + Math.max(a, len - 0.08)); g.gain.linearRampToValueAtTime(0, t + len + 0.12); g.connect(to); return g; };

  // Telli saz (Karplus-Strong), nota başına bir kez hesaplanır.
  const strings = new Map();
  const string = (m) => {
    if (strings.has(m)) return strings.get(m);
    const n = Math.floor(RATE / hz(m) - 0.5), len = Math.floor(RATE * 1.8), buf = ac.createBuffer(1, len, RATE), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    for (let k = 0; k < 2; k++) for (let i = 1; i < n; i++) d[i] = (d[i] + d[i - 1]) / 2;
    d[n] = d[0] * 0.5;
    for (let i = n + 1; i < len; i++) d[i] = (d[i - n] + d[i - n - 1]) * 0.4975;
    const r = { buf, rate: hz(m) / (RATE / (n + 0.5)) };
    strings.set(m, r);
    return r;
  };
  const pluck = (to, m, t, v) => {
    const { buf, rate } = string(m);
    for (const cents of [-5, 6]) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf; s.playbackRate.value = rate; s.detune.value = cents; g.gain.value = v; s.connect(g).connect(to); s.start(t); }
  };
  const bow = (to, m, t, len, v, type = 'sawtooth', cut = 1500) => {
    const o = ac.createOscillator(), f = ac.createBiquadFilter(), lfo = ac.createOscillator(), depth = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(hz(m - 0.6), t); o.frequency.exponentialRampToValueAtTime(hz(m), t + 0.09);
    lfo.frequency.value = dark ? 3.6 : 5.4; depth.gain.setValueAtTime(0, t); depth.gain.linearRampToValueAtTime(dark ? 24 : 13, t + Math.min(len, 0.6)); lfo.connect(depth).connect(o.detune);
    f.type = 'lowpass'; f.frequency.value = cut;
    o.connect(f).connect(env(to, t, 0.07, len, v));
    for (const x of [o, lfo]) { x.start(t); x.stop(t + len + 0.2); }
  };
  const tone = (to, m, t, len, v, type = 'triangle') => { const o = ac.createOscillator(); o.type = type; o.frequency.value = hz(m); o.connect(env(to, t, 0.02, len, v)); o.start(t); o.stop(t + len + 0.2); };
  const hit = noise(0.12, (t) => (1 - t) ** 4);
  const dum = (to, t, v) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(58, t + 0.12); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.4); o.connect(g).connect(to); o.start(t); o.stop(t + 0.45); };
  const tek = (to, t, v, freq = 2600) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = hit; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 2.5; g.gain.value = v; s.connect(f).connect(g).connect(to); s.start(t); };

  const saz = bus(0.5, -0.25), keman = bus(dark ? 0.16 : 0.11, 0.3), bas = bus(0.3, 0), org = bus(dark ? 0.05 : 0.035, 0.1), drum = bus(0.5, 0.05);
  SONG.forEach((bar, b) => {
    let at = b * 8;
    const chord = CH[CHORDS[b]];
    for (const [m, n] of bar) {
      const t = at * e;
      if (m) {
        pluck(saz, m + shift, t, 0.5);
        // Uzun notalarda bağlama tezenesi titrer.
        if (!dark && n >= 3) for (let i = 2; i < n * 2 - 1; i++) pluck(saz, m, t + (i * e) / 2, 0.13 + 0.04 * (i % 2));
        if (dark || b >= 8) bow(keman, m + shift + (dark ? 12 : 0), t, n * e * 0.96, 1);
      }
      at += n;
    }
    const t0 = b * 8 * e;
    for (const m of chord.slice(1)) tone(org, m, t0, 8 * e * 0.97, 1, 'sine');
    if (dark) {
      tone(bas, 38, t0, 8 * e * 0.98, 0.7);
      dum(drum, t0, 0.8); dum(drum, t0 + 0.32, 0.45); // kalp atışı
      for (let i = 0; i < 8; i += 2) tek(drum, t0 + i * e, 0.22, i % 4 ? 3400 : 4200); // duran saatin tıkırtısı
    } else {
      [[0, 0], [3, 0], [4, 7], [6, 0]].forEach(([i, up]) => tone(bas, chord[0] - (chord[0] > 45 ? 12 : 0) + up, t0 + i * e, e * 1.4, 0.8));
      for (const i of [0, 4]) dum(drum, t0 + i * e, 0.85);
      for (const i of [1, 3, 6]) tek(drum, t0 + i * e, 0.6);
      if (b % 4 === 3) for (const i of [6.5, 7, 7.5]) tek(drum, t0 + i * e, 0.4, 3200);
    }
  });
  const long = await ac.startRendering();
  // Son notaların uzantısını başa ekle ki döngünün eki duyulmasın.
  const size = Math.round(loop * RATE), res = new AudioBuffer({ numberOfChannels: 2, length: size, sampleRate: RATE });
  let peak = 0;
  for (let c = 0; c < 2; c++) {
    const src = long.getChannelData(c), dst = res.getChannelData(c);
    dst.set(src.subarray(0, size));
    for (let i = size; i < src.length; i++) dst[i - size] += src[i];
    for (const v of dst) peak = Math.max(peak, Math.abs(v));
  }
  for (let c = 0; c < 2; c++) { const d = res.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] *= 0.85 / peak; }
  return res;
}

/* ---- çalar ---- */
const KEY = 'safak-pavyonu-muzik', VOLUME = 0.45;
let low = false;
const level = () => VOLUME * (low ? 0.3 : 1);
const read = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
const cache = {};
let ctx, now = null, want = 'adisyon';
export const music = { on: read(), change: () => {} };

async function play() {
  if (!music.on || !ctx || now?.mood === want) return;
  const mood = want;
  const buffer = await (cache[mood] ??= render(mood));
  if (!music.on || mood !== want || now?.mood === mood) return;
  fade();
  const src = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime;
  src.buffer = buffer; src.loop = true;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level(), t + 1.5);
  src.connect(g).connect(ctx.destination); src.start();
  now = { mood, src, g };
}
function fade() {
  if (!now) return;
  const { src, g } = now, t = ctx.currentTime;
  g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 0.6);
  src.stop(t + 0.7); now = null;
}
// Tarayıcı sesi ancak bir dokunuştan sonra açtırır; bu yüzden dokunuş sırasında çağrılır.
function start() {
  ctx ??= new AudioContext();
  ctx.resume();
  play().catch(() => { music.on = false; music.change(false); });
}
export function toggle() {
  music.on = !(music.on && ctx);
  try { localStorage.setItem(KEY, music.on ? '1' : '0'); } catch { /* depolama kapalı */ }
  if (music.on) start(); else fade();
  music.change(music.on);
}
export function mood(key) { if (want !== key) { want = key; play().catch(() => {}); } }

// Sesli sohbet sırasında müzik kısılır.
export function duck(on) {
  if (low === on) return;
  low = on;
  if (now) { const t = ctx.currentTime, { gain } = now.g; gain.cancelScheduledValues(t); gain.setValueAtTime(gain.value, t); gain.linearRampToValueAtTime(level(), t + 0.5); }
}

// Geçen sefer açık bırakıldıysa ilk dokunuşta kaldığı yerden başlar.
if (music.on) {
  const first = (e) => {
    for (const n of ['click', 'keydown']) removeEventListener(n, first, true);
    if (!e.target.closest?.('.sound') && music.on) start();
  };
  for (const n of ['click', 'keydown']) addEventListener(n, first, true);
}
// Sekme arkadayken sus.
document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : music.on && ctx.resume(); });
