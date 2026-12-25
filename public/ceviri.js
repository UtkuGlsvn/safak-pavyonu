// Çeviri motoru; sunucu ve tarayıcı ortak kullanır. Sözlüğün anahtarı Türkçe cümlenin kendisidir.
// Kalıplar: {N} sayı, {S} işaretli sayı, {U} kullanıcı yazısı (çevrilmez), diğer {X}'ler kendi içinde çevrilir.
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PART = /\{([A-Z])(\d?)\}/g;
const number = (s) => s.replace(/[.,]/g, (c) => (c === '.' ? ',' : '.'));

export function translator(dict, tails = []) {
  const plain = new Map(), forms = [], memo = new Map();
  for (const [tr, en] of Object.entries(dict)) {
    if (!/\{[A-Z]\d?\}/.test(tr)) { plain.set(tr, en); continue; }
    const names = [], used = new Map();
    let re = '', at = 0;
    for (const m of tr.matchAll(PART)) {
      re += esc(tr.slice(at, m.index)); at = m.index + m[0].length;
      const key = m[1] + m[2];
      if (used.has(key)) { re += `\\${used.get(key)}`; continue; }
      names.push(key); used.set(key, names.length);
      re += m[1] === 'N' ? '([\\d.,]+)' : m[1] === 'S' ? '([+−-]?[\\d.,]+)' : '(.+?)';
    }
    forms.push({ re: new RegExp(`^${re}${esc(tr.slice(at))}$`, 's'), names, en, size: tr.replace(PART, '').length });
  }
  forms.sort((a, b) => b.size - a.size); // en belirli kalıp önce denenir
  const find = (s) => {
    if (plain.has(s)) return plain.get(s);
    const tail = tails.find((x) => s.endsWith(` ${x}`));
    if (tail) return `${say(s.slice(0, -tail.length - 1))} ${say(tail)}`;
    for (const f of forms) {
      const m = f.re.exec(s);
      if (m) return f.en.replace(PART, (_, a, b) => { const v = m[f.names.indexOf(a + b) + 1]; return a === 'U' ? v : 'NS'.includes(a) ? number(v) : say(v); });
    }
    return s;
  };
  function say(text) {
    if (typeof text !== 'string' || !/\p{L}|\d/u.test(text)) return text;
    if (memo.has(text)) return memo.get(text);
    const s = text.trim(), out = text.replace(s, () => find(s));
    if (memo.size > 4000) memo.clear();
    memo.set(text, out);
    return out;
  }
  return say;
}
