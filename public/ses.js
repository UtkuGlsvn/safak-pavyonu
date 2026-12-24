// Sesli sohbet: ses tarayıcılar arasında doğrudan akar (WebRTC), sunucu yalnızca tanıştırır.
// Her çiftte kimliği küçük olan taraf arar, diğeri cevaplar.
let send, change, notify, sid = null, ice = [], mic = null, ctx = null, meter = null, busy = false, queue = Promise.resolve();
const peers = new Map(); // sid -> { pc, id, audio, an, chain, tries }
const talking = new Set(); // konuşan kişilerin kimlikleri
let mine = null, onTalk = () => {};
export const voice = { on: false, muted: false, listener: false, get busy() { return busy; }, status: (s) => peers.get(s)?.pc.connectionState ?? 'new', talks: (id) => talking.has(id) };
export function setup(o) { ({ send, change, notify, onTalk } = o); }

// İletiler sırayla gitsin: teklif, adaylardan önce varmalı.
const signal = (to, data) => { const from = sid; queue = queue.then(() => send('/api/signal', { from, to, data: JSON.stringify(data) })).catch(() => {}); };

function listen(stream) {
  const an = ctx.createAnalyser(); an.fftSize = 512;
  ctx.createMediaStreamSource(stream).connect(an);
  return an;
}
function measure() {
  const buf = new Float32Array(512);
  const loud = (an) => { if (!an) return false; an.getFloatTimeDomainData(buf); let s = 0; for (const v of buf) s += v * v; return Math.sqrt(s / buf.length) > 0.02; };
  const now = new Set();
  if (mic && !voice.muted && loud(mic.an)) now.add(mine);
  for (const p of peers.values()) if (loud(p.an)) now.add(p.id);
  // Heceler arasında yanıp sönmesin diye ışık biraz geç söner.
  const t = Date.now();
  for (const id of now) held.set(id, t);
  let moved = false;
  for (const [id, at] of held) {
    const lit = t - at < 450;
    if (lit !== talking.has(id)) { moved = true; lit ? talking.add(id) : talking.delete(id); }
    if (!lit) held.delete(id);
  }
  if (moved) onTalk();
}
const held = new Map();

function open(other) {
  const pc = new RTCPeerConnection({ iceServers: ice });
  const p = { pc, id: other.id, audio: new Audio(), an: null, chain: Promise.resolve(), tries: 0 };
  p.audio.autoplay = true;
  peers.set(other.sid, p);
  const caller = sid < other.sid, track = mic?.stream.getAudioTracks()[0];
  pc.onicecandidate = (e) => { if (e.candidate) signal(other.sid, { ice: e.candidate }); };
  pc.ontrack = (e) => {
    const stream = new MediaStream([e.track]);
    p.audio.srcObject = stream; p.audio.play().catch(() => {});
    p.an = listen(stream);
  };
  pc.onconnectionstatechange = () => {
    if (pc.connectionState === 'connected') p.tries = 0;
    if (pc.connectionState === 'failed') {
      if (caller && p.tries < 2) { p.tries++; pc.restartIce(); } else if (caller) notify(`${other.name} ile ses bağlantısı kurulamadı. Ağlarınızdan biri doğrudan bağlantıya izin vermiyor olabilir.`);
    }
    change();
  };
  if (caller) {
    pc.onnegotiationneeded = () => { p.chain = p.chain.then(async () => { await pc.setLocalDescription(); signal(other.sid, { sdp: pc.localDescription }); }).catch(console.warn); };
    pc.addTransceiver(track ?? 'audio', { direction: track ? 'sendrecv' : 'recvonly' });
  } else if (track) pc.addTrack(track, mic.stream);
  return p;
}
function close(key) {
  const p = peers.get(key);
  if (!p) return;
  peers.delete(key);
  p.pc.onconnectionstatechange = null; p.pc.close();
  p.audio.srcObject = null;
}
function stop() {
  for (const k of [...peers.keys()]) close(k);
  for (const t of mic?.stream.getTracks() ?? []) t.stop();
  clearInterval(meter);
  ctx?.close();
  mic = ctx = meter = null;
  held.clear(); talking.clear();
  Object.assign(voice, { on: false, muted: false, listener: false });
  onTalk();
}

/* ---- sunucudan gelenler ---- */
// Olay akışı her bağlandığında yeni bir kimlik verir; sesteysek yeniden katılırız.
export function hello(id) {
  sid = id;
  if (!voice.on) return;
  for (const k of [...peers.keys()]) close(k);
  announce().catch(() => { stop(); change(); });
}
export function sync(list) {
  if (!voice.on || !sid) return;
  if (!list.some((v) => v.sid === sid)) { if (seen === sid) { stop(); change(); } return; } // başka sekmeden katıldık
  seen = sid;
  const others = new Map(list.filter((v) => v.sid !== sid).map((v) => [v.sid, v]));
  for (const k of [...peers.keys()]) if (!others.has(k)) close(k);
  for (const [k, v] of others) if (!peers.has(k)) open(v);
}
let seen = null;
export function receive({ from, data }) {
  const p = peers.get(from);
  if (!p) return;
  const m = JSON.parse(data), { pc } = p;
  p.chain = p.chain.then(async () => {
    if (m.sdp) {
      await pc.setRemoteDescription(m.sdp);
      if (m.sdp.type === 'offer') { await pc.setLocalDescription(); signal(from, { sdp: pc.localDescription }); }
    } else if (m.ice) await pc.addIceCandidate(m.ice);
  }).catch(console.warn);
}

/* ---- düğmeler ---- */
const announce = async () => { ({ ice } = await send('/api/voice', { sid, on: true, muted: voice.muted })); };
export async function join(me) {
  if (busy || voice.on) return;
  if (!window.RTCPeerConnection || !sid) return notify('Bu tarayıcı sesli sohbeti desteklemiyor.');
  busy = true; mine = me; change();
  ctx = new AudioContext(); ctx.resume();
  let stream = null;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch { /* izin yoksa dinleyici olur */ }
  if (!ctx) { for (const t of stream?.getTracks() ?? []) t.stop(); busy = false; return; } // beklerken masadan çıkıldı
  try {
    if (stream) mic = { stream, an: listen(stream) };
    voice.on = true; voice.listener = voice.muted = !stream; seen = null;
    // Bağlantılar kurulmadan önce sunucunun ayarları gelsin.
    ice = (await send('/api/voice', { check: true })).ice;
    if (!voice.on) return;
    await announce();
    meter = setInterval(measure, 120);
    if (!stream) notify('Mikrofona izin yok, yalnızca dinliyorsun. Konuşmak için tarayıcıdan izin verip yeniden katıl.');
  } catch (e) { stop(); notify(e.message); } finally { busy = false; change(); }
}
export function mute() {
  if (!mic) return;
  voice.muted = !voice.muted;
  for (const t of mic.stream.getAudioTracks()) t.enabled = !voice.muted;
  send('/api/voice', { sid, on: true, muted: voice.muted }).catch((e) => notify(e.message));
  change();
}
export function hangup(tell = true) {
  if (!voice.on && !ctx) return;
  if (tell && sid) send('/api/voice', { sid, on: false }).catch(() => {});
  stop(); change();
}
