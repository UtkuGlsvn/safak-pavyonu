// Bütün portreler 100x100 SVG. Ortak bir yüz, üstüne kişiye özel saç, kıyafet ve aksesuar.
const INK = '#3b1a35';
const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const ln = (d, w = 2.4, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const c = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const e = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const dots = (list, r, fill) => list.map(([x, y]) => c(x, y, r, fill)).join('');

const EYES = {
  dot: `<g class="blink">${e(40, 51, 3.6, 4.6, INK)}${e(60, 51, 3.6, 4.6, INK)}${c(41.4, 49.2, 1.4, '#fff')}${c(61.4, 49.2, 1.4, '#fff')}</g>`,
  lash: `<g class="blink">${e(40, 51, 3.8, 4.8, INK)}${e(60, 51, 3.8, 4.8, INK)}${c(41.4, 49, 1.5, '#fff')}${c(61.4, 49, 1.5, '#fff')}${ln('M36 48l-4-2.500M37 46l-2.500-3.500M64 48l4-2.500M63 46l2.500-3.500', 1.7)}</g>`,
  sleepy: `${ln('M35 51q5 4 10 0M55 51q5 4 10 0', 2.6)}`,
  shut: ln('M35 52q5-5 10 0M55 52q5-5 10 0', 2.6),
  down: ln('M36 47l8 8M44 47l-8 8M56 47l8 8M64 47l-8 8', 2.8),
  shades: `${p('M31 45h17v6q-1 6-8 6t-9-7zM52 45h17l0 5q-1 7-9 7t-8-6z', '#20101f')}${ln('M47 47h6', 2.4)}${ln('M35 48l4 0M56 48l4 0', 1.6, '#8b6f8c')}`,
  none: '',
};
const MOUTHS = {
  smile: ln('M43 61q7 6 14 0'), smirk: ln('M44 62q7 2 12-3'), flat: ln('M44 62h12'), sad: ln('M43 64q7-6 14 0'),
  open: `${p('M43 60h14q-1 9-7 9t-7-9z', '#8e2846')}${e(50, 66.500, 4, 2, '#ff8fa5')}`,
  lips: `${p('M43 61q3.500-3 7-1 3.500-2 7 1-3 5-7 5t-7-5z', '#d9315d')}`,
  stitch: ln('M42 62h16M45 59.500v5M49 59.500v5M53 59.500v5M57 59.500v5', 1.7), none: '',
};
const FACE = { skin: '#f3bd93', eyes: 'dot', mouth: 'smile', body: '#6c3f73', blush: true };

function build(o, mood) {
  const f = { ...FACE, ...o };
  const eyes = mood === 'down' && f.eyes !== 'none' ? 'down' : f.eyes;
  const mouth = mood === 'down' && f.mouth !== 'none' ? 'sad' : f.mouth;
  return `<rect width="100" height="100" fill="${f.bg}"/>${f.back ?? ''}`
    + p('M10 102c1-22 17-29 40-29s39 7 40 29z', f.body) + (f.wear ?? '')
    + `<rect x="43" y="64" width="14" height="14" rx="6" fill="${f.neck ?? f.skin}"/>`
    + (f.collar ?? '')
    + c(26.500, 51, 5, f.skin) + c(73.500, 51, 5, f.skin)
    + p('M26 45c0-17 11-24 24-24s24 7 24 24-9 27-24 27-24-10-24-27z', f.skin)
    + (f.blush ? `${e(34, 59, 4.600, 3, '#ff7d8d', 'opacity=".5"')}${e(66, 59, 4.600, 3, '#ff7d8d', 'opacity=".5"')}` : '')
    + (f.under ?? '') + EYES[eyes] + (f.nose === false ? '' : ln('M49 56q1.500 1.500 3 0', 1.8, '#b9724f')) + MOUTHS[mouth]
    + (f.front ?? '');
}
const brows = (d, col = INK, w = 2.8) => ln(d, w, col);
const calm = 'M35 43q5-3 10 0M55 43q5-3 10 0';
const suit = (tie) => p('M38 74l12 14 12-14 4 4-12 24h-8L34 78z', '#fff6e6') + p('M47 82h6l3 20H44z', tie);

const LOOK = {
  /* ----- oynanabilir ----- */
  kabadayi: { bg: '#f2a08c', body: '#2f2233', skin: '#e2a57c', eyes: 'dot', mouth: 'none',
    wear: p('M38 73l12 16 12-16 5 29H33z', '#fff6e6') + ln('M40 84q10 9 20 0', 2, '#e8b13d') + c(50, 90, 3, '#e8b13d'),
    front: p('M25 46c-4-22 10-31 26-30 17 0 27 11 24 30-3-4-4-9-5-13-12 1-30 1-40-3-2 6-2 11-5 16z', '#9a93a0') + p('M27 42c0-5 1-9 3-11l3 2c-2 3-2 6-3 10zM73 42c0-5-1-9-3-11l-3 2c2 3 2 6 3 10z', '#d9d4dc')
      + brows('M33 44l12-2M55 42l12 2', '#6d6573', 4) + p('M50 59c-4-3-13-2-18 5 6 2 14 2 18-1 4 3 12 3 18 1-5-7-14-8-18-5z', '#7d7583') + ln('M66 33l5 7', 1.8, '#b86a4e') },
  dolmuscu: { bg: '#9ddcd0', body: '#2f8f86', skin: '#d99a6c', mouth: 'open',
    back: dots([[25, 46], [23, 56], [27, 65], [75, 46], [77, 56], [73, 65]], 9, '#4a2420'),
    wear: p('M42 74h16l3 28H39z', '#fff1d6') + p('M31 76q6-5 10-4l-2 18-9-2zM69 76q-6-5-10-4l2 18 9-2z', '#fbfbf5') + ln('M32 85l7 1M61 86l7-1', 2, '#ff8a80'),
    front: dots([[31, 34], [39, 31], [61, 31], [69, 34]], 6.500, '#4a2420') + p('M23 31c1-16 15-21 28-21s26 6 26 20c-17-4-36-4-54 1z', '#ffb84d') + p('M23 31c17-6 37-6 54-1l3 5c-20-5-39-5-59 1z', '#d9822b') + c(50, 17, 4, '#fff1d6') + brows(calm) },
  memur: { bg: '#bcc3f7', body: '#5662b5', skin: '#f3c39f', mouth: 'flat',
    back: p('M21 72c-5-20-6-56 29-57 35 1 34 37 29 57-9 3-13 1-15-3H36c-2 4-6 6-15 3z', '#6b3d2e'), wear: p('M40 74l10 10 10-10 3 28H37z', '#fff6e6') + c(68, 90, 5, '#ff8a80') + ln('M66 90h4', 1.6, '#fff'),
    front: p('M25 48c-2-20 9-30 26-30 17 0 26 10 24 30-3-3-5-8-6-14-13 0-26-2-33-8-2 9-6 16-11 22z', '#7d4a38') + `<circle cx="40" cy="51" r="8.500" fill="#fff" fill-opacity=".25" stroke="${INK}" stroke-width="2.200"/><circle cx="60" cy="51" r="8.500" fill="#fff" fill-opacity=".25" stroke="${INK}" stroke-width="2.200"/>` + ln('M48.500 50q1.500-1.500 3 0', 2.200) + ln('M31.500 52q-7 16 4 25M68.500 52q7 16-4 25', 1.300, '#e8b13d') + brows('M34 39l11 1M55 40l11-1') },
  assolist: { bg: '#ffc0cf', body: '#d9315d', skin: '#f7c9a8', eyes: 'lash', mouth: 'lips',
    back: c(50, 24, 21, '#f6cf6b') + c(30, 36, 13, '#f6cf6b') + c(70, 36, 13, '#f6cf6b'), wear: dots([[28, 90], [38, 84], [50, 92], [62, 84], [72, 90], [44, 98], [57, 99]], 1.800, '#ffe9a8') + p('M10 102c0-14 6-22 16-25 4 6 3 16-2 25zM90 102c0-14-6-22-16-25-4 6-3 16 2 25z', '#ffe1ea'),
    under: p('M34 46q6-5 12 0zM54 46q6-5 12 0z', '#7fb6e8'), front: p('M26 45c-3-17 9-26 24-26s27 9 24 26c-4-9-9-13-14-14-9 5-25 3-34 14z', '#ffdf8a') + ln('M33 20q8-9 18-6M53 11q12 0 16 10', 2, '#d9a441') + c(58, 63.500, 1.200, INK) + dots([[26, 60], [74, 60]], 3.200, '#8fe0ea') + dots([[26, 66], [74, 66]], 2.200, '#8fe0ea') + brows('M34 41q6-4 11-1M55 40q5-3 11 1', '#a9762c', 2.200) },
  falci: { bg: '#d9bdf2', body: '#7a4aa8', skin: '#e0a57e', eyes: 'sleepy', mouth: 'smirk',
    back: p('M18 74c-6-26-3-61 32-61s38 35 32 61c-10 7-54 7-64 0z', '#8d4fc2'), wear: p('M30 76q20 16 40 0l-4 14q-16 10-32 0z', '#ffcf5c') + dots([[36, 86], [43, 89], [50, 90], [57, 89], [64, 86]], 2, '#d9822b'),
    under: p('M34 48q6-6 12 0zM54 48q6-6 12 0z', '#8fd6c5'), front: p('M24 45c-2-20 10-30 26-30s28 10 26 30c-9-14-17-17-26-17s-17 3-26 17z', '#a566da') + dots([[30, 35], [37, 30], [44, 27.500], [50, 27], [56, 27.500], [63, 30], [70, 35]], 2.600, '#ffcf5c') + `<circle cx="25" cy="63" r="5" fill="none" stroke="#ffcf5c" stroke-width="2.400"/><circle cx="75" cy="63" r="5" fill="none" stroke="#ffcf5c" stroke-width="2.400"/>` + brows('M34 43q6-4 11 0M55 43q5-4 11 0') + ln('M31 55l-2 1M69 55l2 1', 1.400, '#b9724f') },
  klavyeci: { bg: '#ffdf94', body: '#3a2d3f', skin: '#eab48a', mouth: 'smirk',
    back: p('M21 82c-6-26-7-65 29-66 36 1 35 40 29 66-6 4-11 2-14-2H35c-3 4-8 6-14 2z', '#3a2027'), wear: p('M39 73l11 12 11-12 2 29H37z', '#ffb84d') + ln('M33 77l8 12M67 77l-8 12', 3, '#5e4b64') + ln('M20 101L74 76', 3.500, '#d9822b'),
    front: p('M26 44c-3-19 9-27 24-27s27 8 24 27c-4-7-6-11-8-14H34c-3 3-5 7-8 14z', '#4c2c34') + p('M25 34q25-8 50 0v6q-25-8-50 0z', '#ff6f91') + ln('M34 34l4 3M44 32l3 3M54 32l3 3M64 34l3 3', 1.700, '#ffe9a8') + brows(calm) + p('M45 66h10l-5 8z', '#4c2c34') },
  utku: { bg: '#b9dcff', body: '#33506b', skin: '#f0bd94', mouth: 'smirk', wear: p('M33 77q17 15 34 0l4 6q-21 17-42 0z', '#456a8b') + ln('M44 86v9M56 86v9', 2, '#eaf4ff'),
    front: p('M25 46c-4-21 8-31 25-31s29 10 25 31c-4-4-5-9-7-14-4 4-9 4-13 1-4 4-10 4-14 0-5 3-9 7-16 13z', '#3b2430') + ln('M38 20q3-6 9-6M53 15q6-2 9 3', 2.400, '#3b2430') + ln('M24 49C20 6 80 6 76 49', 4, '#22384c') + e(24, 53, 5, 8.500, '#8ff3e2') + e(76, 53, 5, 8.500, '#8ff3e2') + brows(calm, '#3b2430') },
  mert: { bg: '#cdeeb4', body: '#2c3350', skin: '#e3a67d', mouth: 'smirk', wear: p('M38 73l12 16 12-16 4 29H34z', '#eef3ff') + p('M35 75l9 27H31zM65 75l-9 27h13z', '#1e2440') + p('M45 84l5-3 6 3-2 18h-7z', '#e0533d') + ln('M70 86l4 4 3-3 7 9', 2.400, '#ff6b5e') + p('M86 91v7h-7z', '#ff6b5e'),
    front: p('M25 45c-3-17 6-29 25-29s29 11 25 29c-3-5-4-10-7-14-10-6-27-6-36 0-3 4-4 9-7 14z', '#4a2c22') + ln('M34 26q14-8 31-1M32 31q16-9 35-1', 1.700, '#7a4f3c') + brows('M34 44q5-5 11-3M55 41q6-2 11 3', '#4a2c22', 3) + ln('M36 58q3 2 6 0M58 58q3 2 6 0', 1.400, '#b9724f') + p('M71 36q-3 6 0 8 4-2 0-8z', '#7cc7ec') },
  gorkem: { bg: '#ffd0b8', body: '#2b2030', skin: '#f2bb94', mouth: 'flat', collar: p('M38 69h24v10H38z', '#3d2d44') + ln('M39 74h22', 1.300, '#5a4562'), wear: p('M66 82l17-5 6 19-18 5z', '#fffaf0') + ln('M70 86l11-3M71 90l12-3M73 95l8-2', 1.400, '#c0607a'),
    front: p('M24 48c-5-18 3-34 26-34s31 16 26 34c-2-5-3-8-4-12-3 2-6 0-8-3-4 5-9 5-13 1-4 4-9 4-13 0-2 4-5 5-8 4-2 4-3 7-6 10z', '#24141f') + ln('M34 18q4-7 11-6M54 12q8-1 12 6', 2.600, '#24141f') + `<circle cx="40" cy="51" r="8" fill="#fff" fill-opacity=".22" stroke="#5a3a30" stroke-width="2"/><circle cx="60" cy="51" r="8" fill="#fff" fill-opacity=".22" stroke="#5a3a30" stroke-width="2"/>` + ln('M48 50q2-1.500 4 0', 2, '#5a3a30') + brows('M34 41q5-5 11-3M55 38q6-2 11 3', '#24141f', 2.400) + ln('M70 43l14-7', 3.600, '#ffce5c') + p('M83 34l5-1-3 5z', INK) + dots([[43, 67], [47, 69], [53, 69], [57, 67]], .8, '#7d5a4e') },
  alpay: { bg: '#bff0e4', body: '#e9f3ff', skin: '#d99a6e', mouth: 'none', wear: p('M12 102c1-18 11-26 24-28l7 28zM88 102c-1-18-11-26-24-28l-7 28z', '#6d4630') + p('M41 73l9 11 9-11 3 4-12 13-12-13z', '#fff') + `<g fill="none" stroke="#c0392f" stroke-width="1.600" stroke-dasharray=".1 4" stroke-linecap="round"><path d="M66 82q-4 14 6 17 10-3 6-18" stroke-width="4"/></g>` + ln('M72 99v3', 2.400, '#e8b13d'),
    front: p('M26 52c0 18 10 26 24 26s24-8 24-26c-3 5-6 7-11 6-8-3-18-3-26 0-5 1-8-1-11-6z', '#5b3524') + p('M43 63h14q-1 7-7 7t-7-7z', '#8e2846') + dots([[30, 33], [36, 25], [45, 21], [55, 21], [64, 25], [70, 33]], 7.500, '#5b3524') + brows(calm, '#5b3524', 3) + ln('M70 41l13-6', 2.600, '#fff') + c(84, 34.500, 1.600, '#ff9f43') },
  enes: { bg: '#ffe6ae', body: '#7b8194', skin: '#f3c39f', mouth: 'flat', wear: p('M39 73l11 15 11-15 4 29H35z', '#fffaf0') + p('M47 82h6l3 20H44z', '#8e2846') + ln('M36 75l6 27M64 75l-6 27', 1.800, '#5f6577') + p('M66 84l16-2 2 17-16 2z', '#ffd977') + ln('M69 88l10-1M70 92l10-1M70 96l6-1', 1.300, '#a9762c'),
    front: p('M25 46c-3-18 7-29 25-29s28 10 25 29c-3-4-5-8-6-13-11 1-24-1-31-6-2 8-7 13-13 19z', '#6b4430') + ln('M38 27q6-7 14-8', 2, '#94664c') + `<rect x="31.500" y="44" width="17" height="14" rx="4" fill="#fff" fill-opacity=".28" stroke="${INK}" stroke-width="2.200"/><rect x="51.500" y="44" width="17" height="14" rx="4" fill="#fff" fill-opacity=".28" stroke="${INK}" stroke-width="2.200"/>` + ln('M48.500 50h3', 2.200) + brows('M34 41q5-3 10-1M56 40q5-2 10 1', '#6b4430', 2.400) },
  onur: { bg: '#c9c9ff', body: '#e4574c', skin: '#f0bd94', mouth: 'none', wear: ln('M22 84v18M34 77v25M66 77v25M78 84v18M14 92h72', 2, '#b53a33') + p('M41 73l9 10 9-10 5 5-9 11-5-5-5 5-9-11z', '#fff') + `<rect x="60" y="88" width="13" height="12" rx="2" fill="#fff"/>` + ln('M63 91v-6M67 91v-6M71 91v-6', 2, '#2c6f9e') + c(66, 96, 2.500, '#5b7fd1'),
    front: p('M26 46c-1-5-1-9 0-12h48c1 3 1 7 0 12-3-3-4-5-5-8H31c-1 3-2 5-5 8z', '#7a4a2f') + `<g transform="rotate(-9 50 30)">${p('M25 33C25 14 38 9 50 9s25 5 25 24z', '#ffc928')}${p('M20 32h60q3 0 3 3t-3 3H20q-3 0-3-3t3-3z', '#e89f12')}${p('M46 9h8l1 23H45z', '#ffe07a')}</g>` + brows('M34 43q5-6 11-2M55 40q6-5 11 1', '#7a4a2f') + p('M40 59h20q0 11-10 11t-10-11z', '#8e2846') + p('M43 59h6v4h-6zM51 59h6v4h-6z', '#fff') + e(50, 67.500, 4, 2, '#ff8fa5') + dots([[82, 84], [87, 89], [80, 91]], 2.700, '#e8c27a') },
  emirhan: { bg: '#b5e9f3', body: '#fffaf0', skin: '#efb98f', mouth: 'smile', wear: p('M27 77l12-4 11 17 11-17 12 4 3 25H24z', '#2f2233') + p('M50 81l-8-5v10zM50 81l8-5v10z', '#4fc6dd') + c(50, 81, 2.300, '#1f8ba3') + dots([[50, 92], [50, 99]], 1.500, '#ffcf5c') + e(80, 88, 15, 3.500, '#c9c4cf') + p('M74 72h9l-1.500 14h-6z', '#fff', 'fill-opacity=".85"') + p('M74.700 78h7.600l-.8 8h-6z', '#d9315d') + ln('M88 79v7M85.500 79h5', 1.700, '#8d868d'),
    front: p('M25 46c-4-19 7-30 24-31 18-1 30 11 26 31-3-4-4-8-6-12-3 3-7 3-10 0-3 4-8 5-12 1-3 4-7 5-11 2-2 3-3 5-4 7z', '#5a3626') + dots([[35, 21], [45, 16], [56, 16], [66, 22]], 6, '#5a3626') + ln('M37 21q5-5 10-4', 2, '#8a5a3f') + brows('M34 44q5-5 11-3M55 41q6-2 11 3', '#5a3626', 2.600) + ln('M36 58.500q4 2 7 0M57 58.500q4 2 7 0', 1.500, '#b9724f') },
  /* ----- pavyonun kadınları ----- */
  zumrut: { bg: '#a5e5c4', body: '#168a5d', skin: '#efb78e', eyes: 'lash', mouth: 'lips',
    back: p('M19 92c-8-18-6-34-2-46 3-22 16-32 33-32s30 10 33 32c4 12 6 28-2 46-7 3-12-3-15-10H34c-3 7-8 13-15 10z', '#2d1a2c'), wear: p('M40 72h20v8q-10 5-20 0z', '#168a5d') + dots([[30, 88], [40, 94], [50, 87], [60, 94], [70, 88]], 1.700, '#b9ffdf'),
    collar: p('M42 71h16v6H42z', '#0f6e49'), under: p('M34 46.500q6-5 12 0zM54 46.500q6-5 12 0z', '#58c896'),
    front: p('M25 52c-4-23 8-34 25-34 18 0 29 12 25 34-3-6-5-13-9-19-9 1-18-2-23-8-4 11-13 13-18 27z', '#3d243b') + ln('M31 27q6-6 14-6', 2, '#7a4f73') + `<path d="M26 58l4 5-4 7-4-7zM74 58l4 5-4 7-4-7z" fill="#36d594" stroke="#0f6e49" stroke-width="1.200"/>` + brows('M34 41q6-4 11-1M55 40q5-3 11 1', '#3d243b', 2.200) },
  gulseren: { bg: '#ffcaa4', body: '#b5532f', skin: '#eeb68f', mouth: 'smirk', eyes: 'dot',
    back: dots([[28, 34], [37, 23], [50, 19], [63, 23], [72, 34], [25, 46], [75, 46]], 12, '#d9432f'), wear: p('M12 100c2-20 14-26 27-27l-3 29zM88 100c-2-20-14-26-27-27l3 29z', '#ffc65c') + dots([[20, 90], [27, 83], [27, 95], [33, 88], [80, 90], [73, 83], [73, 95], [67, 88]], 2.300, '#7a3b1d') + dots([[41, 78], [45, 82], [50, 83.500], [55, 82], [59, 78]], 2.300, '#fff6e6'),
    front: dots([[31, 33], [40, 27], [51, 25], [61, 28], [69, 34]], 8, '#ee5a43') + `<path d="M33 54h14l-2 6h-10zM53 54h14l-2 6H55z" fill="#fff" fill-opacity=".3" stroke="#8e2846" stroke-width="2"/>` + ln('M47 55h6', 1.800, '#8e2846') + ln('M70 40l14-9', 4, '#ffce5c') + p('M84 28l5-1-2 5z', INK) + brows('M34 42q6-5 11-2M55 40q5-3 11 2', '#a8321f') },
  sibel: { bg: '#ffc2e0', body: '#d63f86', skin: '#d79b70', eyes: 'lash', mouth: 'open',
    back: p('M58 14c22-8 36 8 30 34-2 12-9 18-14 24 0-16 0-36-16-50z', '#2b1626') + p('M24 58c-5-28 6-42 26-42s31 14 26 42z', '#2b1626'), wear: p('M36 74q14 12 28 0l4 28H32z', '#ffe1f0') + dots([[34, 88], [42, 92], [50, 93], [58, 92], [66, 88]], 2.700, '#ffcf5c') + ln('M31 84q19 12 38 0', 1.500, '#d9a441'),
    front: p('M25 47c-3-19 9-29 25-29s28 10 25 29c-5-11-13-16-25-16s-20 5-25 16z', '#3b2034') + ln('M27 38q23-15 46 0', 3, '#ffcf5c') + dots([[36, 35], [43, 33], [57, 33], [64, 35]], 2.400, '#ffe9a8') + p('M50 30l4 5-4 6-4-6z', '#ff5f9e') + `<circle cx="25.500" cy="61" r="4" fill="#ffcf5c"/><circle cx="74.500" cy="61" r="4" fill="#ffcf5c"/>` + brows('M34 42q6-4 11-1M55 41q5-3 11 1', '#3b2034', 2.200) },
  nergis: { bg: '#fdeaa2', body: '#eeb52f', skin: '#f6c8a5', eyes: 'dot', mouth: 'smile',
    back: c(24, 66, 7, '#8a5230') + c(23, 77, 6, '#8a5230') + c(24, 87, 5, '#8a5230') + c(76, 66, 7, '#8a5230') + c(77, 77, 6, '#8a5230') + c(76, 87, 5, '#8a5230') + p('M23 60c-5-28 6-44 27-44s32 16 27 44z', '#8a5230'), wear: p('M41 74l9 10 9-10 2 28H39z', '#fff6e6') + dots([[43, 92], [43, 99]], 1.700, '#b57a12') + `<rect x="62" y="85" width="13" height="8" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.300"/>` + ln('M65 89h7', 1.300),
    front: p('M25 48c-3-20 9-30 25-30s28 10 25 30c-5-6-8-10-10-15-4 3-7 2-9-1-4 4-9 4-12 0-4 2-6 1-8 0-3 6-6 11-11 16z', '#a4683f') + `<g transform="translate(70 27)">${dots([[0, -6], [5.700, -2], [3.500, 5], [-3.500, 5], [-5.700, -2]], 4, '#fff')}${c(0, 0, 3.600, '#ff9f2e')}</g>` + dots([[24, 71], [76, 71]], 2.500, '#ff6f91') + brows(calm, '#8a5230', 2.300) },
  /* ----- pavyon halkı ----- */
  sukru: { bg: '#e7dcc9', body: '#2f2233', skin: '#ecc7a5', mouth: 'none', wear: p('M37 73l13 15 13-15 3 29H34z', '#fff6e6') + p('M50 81l-9-5v10zM50 81l9-5v10z', '#d9315d') + c(50, 81, 2.500, '#8e2846'), front: p('M25 46c-2-12 2-20 9-24-2 8-4 15-9 24zM75 46c2-12-2-20-9-24 2 8 4 15 9 24z', '#4a3a45') + ln('M39 24q4-5 8 0M50 23q4-5 8 0', 1.700, '#4a3a45') + brows('M35 41q5-5 10-2M55 39q5-3 10 2', '#4a3a45', 2) + ln('M41 62q5-3 9 0 4-3 9 0', 2.200, '#4a3a45') },
  tuncay: { bg: '#c9a7b7', body: '#241823', skin: '#cf946b', eyes: 'shades', mouth: 'flat', wear: suit('#8e2846'), front: ln('M38 26q6-5 14-3', 3, '#f0c4a2') + ln('M75 52q7 6 3 14t2 14', 1.600, '#fff') },
  haydar: { bg: '#a7b9c9', body: '#182330', skin: '#cf946b', eyes: 'shades', mouth: 'sad', wear: suit('#2c6f9e'), front: ln('M38 26q6-5 14-3', 3, '#f0c4a2') + ln('M75 52q7 6 3 14t2 14', 1.600, '#fff') + `<rect x="28" y="32" width="13" height="5" rx="2" transform="rotate(-20 34 34)" fill="#ffe1c9"/>` },
  zerrin: { bg: '#ffe7ae', body: '#fff1d0', skin: '#f9d5b6', eyes: 'lash', mouth: 'sad',
    back: p('M17 96c-6-22-4-44 1-54 4-19 17-28 32-28s28 9 32 28c5 10 7 32 1 54-8 2-13-4-16-12H33c-3 8-8 14-16 12z', '#f0b84a'), wear: p('M50 73c23 0 39 7 40 29H50z', '#e9ad35') + dots([[24, 92], [34, 86], [42, 95]], 1.600, '#e8b13d'),
    under: p('M50 21c13 0 24 7 24 24s-9 27-24 27z', '#f2bd48') + p('M50 73V21', 'none', 'stroke="#fff3cf" stroke-width="1.600" stroke-dasharray="3 4"'), front: p('M25 52c-4-24 8-35 25-35s29 11 25 35c-3-11-10-20-25-22-15 2-22 11-25 22z', '#ffd66e') + p('M35 19l5-10 6 7 4-10 4 10 6-7 5 10q-15-5-30 0z', '#e9a52c') + c(50, 14, 2, '#ff6f91') + p('M38 58q-2 5 0 6 3-1 0-6z', '#7cc7ec') },
  perihan: { bg: '#f7c9dd', body: '#8d5fa8', skin: '#fbe6d8', eyes: 'none', mouth: 'none', nose: false, back: c(50, 20, 15, '#c95b84'), wear: p('M36 75h28l3 27H33z', '#fff6e6') + ln('M42 88h16M42 94h16', 1.600, '#c95b84'),
    front: p('M25 46c-2-19 9-28 25-28s27 9 25 28c-6-10-13-14-25-14s-19 4-25 14z', '#db6f98') + ln('M33 49q6-6 13 1M54 52q6-8 13-3', 2.600, '#5b7fd1') + p('M42 61l8-1 9 3-9 5z', '#e8325f') + ln('M35 53l1 3M40 54v3M59 54v3M64 53l1 3', 1.400) + ln('M76 60L88 44', 3.500, '#a9762c') + e(89, 42, 4, 6, '#ffb3c9', 'transform="rotate(35 89 42)"') },
  ihsan: { bg: '#cfe3df', body: '#f4f7f3', skin: '#dfb08b', eyes: 'dot', mouth: 'stitch', wear: ln('M50 78v24', 1.700, '#9ab') + dots([[54, 86], [54, 94]], 1.600, '#789'), front: p('M24 50c-5-8-4-20 4-26 2 8 0 17-4 26zM76 50c5-8 4-20-4-26-2 8 0 17 4 26z', '#f4f1ec') + brows('M33 44q6-7 12-3M55 41q6-4 12 3', '#f4f1ec', 4) + `<rect x="58" y="15" width="16" height="6" rx="1.500" transform="rotate(24 66 18)" fill="#e8b13d"/>` + ln('M61 20l-1.500 5M65 22l-1.500 5M69 24l-1.500 5', 1.500, '#e8b13d') },
  palto: { raw: `<rect width="100" height="100" fill="#8fa9a5"/>${p('M22 102c-4-34 2-58 16-68h24c14 10 20 34 16 68z', '#6a4632')}${p('M36 34c-6 10-4 20 14 30 18-10 20-20 14-30-8-7-20-7-28 0z', '#1c0f16')}${p('M36 33l-10 12 22 20zM64 33l10 12-22 20z', '#80573f')}<g class="blink">${e(43, 46, 4, 5, '#ffe36e')}${e(57, 46, 4, 5, '#ffe36e')}${c(43, 47, 1.700, INK)}${c(57, 47, 1.700, INK)}</g>${ln('M44 20q0-9 7-9t6 7q-1 5-7 6v8', 3, '#e8b13d')}${dots([[50, 74], [50, 86]], 3, '#e8b13d')}` },
  tellak: { bg: '#bfe0d8', body: '#d8a789', skin: '#dcae90', eyes: 'none', mouth: 'none', nose: false, blush: false, wear: p('M22 90q28 9 56 0v12H22z', '#d9535f') + ln('M22 96q28 8 56 0', 1.600, '#fff'), front: e(50, 46, 14, 17, '#efcbb2', 'opacity=".7"') + ln('M42 38q-4 8 0 16', 2.500, '#fff6ee') + dots([[34, 22], [43, 17], [53, 16], [63, 20], [48, 23], [58, 24]], 6, '#fff') },
  unutulan: { raw: `<rect width="100" height="100" fill="#a9c3c0"/>${[[26, 46, .7], [74, 46, .7], [50, 56, 1]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})">${p('M-32 48c0-20 14-28 32-28s32 8 32 28z', '#7e9a98')}${e(0, 0, 21, 24, '#e6dcd2')}${ln('M-9-4q-3 6 0 12', 2.400, '#fff')}${c(8, 5, 3, '#8fc7e0', 'opacity=".8"')}</g>`).join('')}` },
  esek: { raw: `<rect width="100" height="100" fill="#3a1440"/><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"><path d="M36 38C24 26 22 12 28 6c9 6 14 17 15 29M64 38c12-12 14-26 8-32-9 6-14 17-15 29" stroke="#ffd45e"/><path d="M35 36c-6 14-3 24 3 32-2 12 2 22 12 22s14-10 12-22c6-8 9-18 3-32-9-6-21-6-30 0z" stroke="#ff6f9d"/><path d="M45 80v1M55 80v1" stroke="#ff6f9d" stroke-width="5"/></g><g class="blink">${c(42, 52, 4, '#8ff3e2')}${c(58, 52, 4, '#8ff3e2')}</g>` },
  ses: { raw: `<rect width="100" height="100" fill="#8fc3e8"/><circle cx="50" cy="50" r="33" fill="none" stroke="#33233b" stroke-width="9"/><circle cx="50" cy="54" r="15" fill="#33233b"/><path d="M18 48l20 4M82 48l-20 4M50 68v14" stroke="#33233b" stroke-width="7"/>${brows('M40 48l7 3M60 48l-7 3', '#fff6e6')}${ln('M43 61q7-5 14 0', 2.600, '#fff6e6')}<path d="M24 17q8 10 0 20" stroke="#ff6f91" stroke-width="3" fill="none"/>${c(24, 39, 4, '#ff6f91')}` },
  midas: { bg: '#f7cf6d', body: '#4a2036', skin: '#eac077', eyes: 'lash', mouth: 'lips',
    back: p('M20 82c-6-14-3-36 4-46h52c7 10 10 32 4 46-6 4-12 2-15-4H35c-3 6-9 8-15 4z', '#cfc6cf'), wear: p('M12 102c1-20 13-28 27-28l11 17 11-17c14 0 26 8 27 28z', '#6a2f4e') + p('M28 78q8-7 14-4l8 17-7 11H32zM72 78q-8-7-14-4l-8 17 7 11h11z', '#f1e6ee') + dots([[41, 77], [45, 81], [50, 82.500], [55, 81], [59, 77]], 2.300, '#fffaf0') + c(50, 88, 3, '#e8b13d'),
    under: p('M34 46q6-5 12 0zM54 46q6-5 12 0z', '#b07ac0'), front: p('M26 52c-3-8-2-14 1-18h12c-4 4-9 9-13 18zM74 52c3-8 2-14-1-18H61c4 4 9 9 13 18z', '#e6dee6') + p('M31 31c-1-13 2-22 9-22 4 0 6 3 10 3s6-3 10-3c7 0 10 9 9 22z', '#5e2a45') + p('M30 26h40v6H30z', '#e8b13d') + e(50, 33, 34, 6.500, '#5e2a45') + dots([[26, 61], [74, 61]], 3.400, '#e8b13d') + dots([[26, 67], [74, 67]], 2.200, '#fffaf0') + brows('M34 43q6-4 11-1M55 42q5-3 11 1', '#8d7f8c', 2.200) + c(60, 60, 1.100, INK) + p('M66 55q-2 5 0 6 3-1 0-6z', '#fff0b8') },
  nejat: { bg: '#ffd9a0', body: '#e9e2d2', skin: '#e9a983', eyes: 'dot', mouth: 'open', wear: p('M40 73l10 14 10-14 4 29H36z', '#7b3fa0') + ln('M42 80q8 10 16 0', 2.600, '#e8b13d') + c(24, 92, 5, '#e8b13d'), front: p('M26 42c0-15 9-24 24-24s25 9 24 24c-5-8-9-12-14-14-10 3-24 3-34 14z', '#2f2028') + ln('M33 27q12-8 28-3', 2, '#7d6470') + brows(calm) + p('M34 57q-2 4 0 5 3-1 0-5z', '#8fd0ea') + p('M66 40q-2 4 0 5 3-1 0-5z', '#8fd0ea') },
  emre: { bg: '#cfe8ff', body: '#fbfbff', skin: '#f6c8a5', eyes: 'dot', mouth: 'sad', wear: p('M50 82l-9-5v10zM50 82l9-5v10z', '#4a5fc1') + c(50, 82, 2.500, '#2f3f8f'), front: p('M26 45c-1-17 9-26 24-26s25 9 24 26c-4-6-6-9-8-12-10 2-24 1-32-2-2 5-4 9-8 14z', '#7a4a2f') + p('M31 25l3-16 9 9 7-13 7 13 9-9 3 16q-19-7-38 0z', '#ffcf5c') + dots([[34, 10], [50, 6], [66, 10]], 2.600, '#ff6f91') + brows('M34 45q4-5 11-6M66 45q-4-5-11-6', '#7a4a2f', 2.400) + p('M37 57q-3 6 0 8 4-2 0-8z', '#69b8ea') },
  duran: { bg: '#f3cda0', body: '#7d4b32', skin: '#d99f78', eyes: 'shut', mouth: 'none', wear: p('M41 73l9 12 9-12 2 29H39z', '#fff1d6') + ln('M8 98L84 74', 5, '#c98236') + ln('M8 96L84 72M9 100l75-24', 1, '#fff1d6') + p('M70 72l10-6 3 9-9 5z', '#a7d9a0'), front: p('M25 45c-2-17 8-28 25-28s27 11 25 28c-3-7-6-11-9-13-9 4-23 4-32 0-3 3-6 7-9 13z', '#8d868d') + brows('M34 43q5-5 11-2M55 41q6-3 11 2', '#6d666d') + p('M50 60c-4-3-11-2-15 3 5 2 12 1 15-1 3 2 10 3 15 1-4-5-11-6-15-3z', '#6d666d') },
  cevdet: { bg: '#a58fb0', body: '#1f1a2a', skin: '#c98f69', eyes: 'sleepy', mouth: 'flat', wear: p('M38 73l12 15 12-15 4 29H34z', '#2f2740') + ln('M41 80q9 9 18 0', 2.400, '#e8b13d'), front: p('M25 43c-1-17 9-27 25-27s26 10 25 27c-3-6-5-9-8-11q-17-6-34 0c-3 2-5 5-8 11z', '#e8e4ea') + brows('M33 45l12-3M67 45l-12-3', '#e8e4ea', 4) + ln('M62 56l6 8', 1.800, '#9a6244') + ln('M36 57q3 2 6 0M58 57q3 2 6 0', 1.500, '#9a6244') },
  /* ----- GM'ler ----- */
  mualla: { bg: '#ffd1dc', body: '#ef7f9c', skin: '#f6c8a5', eyes: 'shut', mouth: 'smile', back: c(50, 15, 12, '#d8d2dc'), wear: dots([[38, 78], [44, 82], [50, 83.500], [56, 82], [62, 78]], 2.300, '#fff6e6'), front: p('M25 47c-3-19 9-29 25-29s28 10 25 29c-4-9-11-15-25-15s-21 6-25 15z', '#e9e4ec') + `<circle cx="40" cy="51" r="8" fill="none" stroke="#c95b84" stroke-width="2"/><circle cx="60" cy="51" r="8" fill="none" stroke="#c95b84" stroke-width="2"/>` },
  nihat: { bg: '#b9a6c9', body: '#2b1c30', skin: '#e5b592', eyes: 'dot', mouth: 'smirk', collar: p('M39 68h22v11H39z', '#3d2944'), front: p('M25 44c-3-18 6-29 25-29s28 11 25 29c-3-4-4-8-5-12L50 38 30 32c-1 4-2 8-5 12z', '#33202f') + brows('M34 40l12 5M66 40l-12 5', '#33202f', 3.600) + p('M44 66h12l-6 9z', '#33202f') },
  kadir: { bg: '#b8f0dc', body: '#ff9f43', skin: '#f3bd93', eyes: 'dot', mouth: 'open', back: p('M18 50l-8-12 12-2-6-14 14 4-1-14 12 8 9-13 9 13 12-8-1 14 14-4-6 14 12 2-8 12z', '#5b8def'), wear: p('M46 74h8l5 28H41z', '#fff6e6') + dots([[26, 88], [74, 88], [32, 97], [68, 97]], 3, '#ff5f9e'), front: p('M26 44c0-16 9-23 24-23s24 7 24 23c-6-6-8-10-10-14-5 5-9 4-13 0-5 4-10 4-14 0-2 6-6 10-11 14z', '#79a5f7') + p('M40 21L52 0l10 20q-11-5-22 1z', '#ff5f9e') + c(52, 2, 3.500, '#ffe36e') + brows('M34 42q5-6 10-2M55 45l10-3') },
  orhan: { bg: '#bfd9f2', body: '#5c7fa8', skin: '#efc09b', eyes: 'dot', mouth: 'none', wear: p('M40 73l10 12 10-12 2 29H38z', '#fff6e6'), front: p('M25 47c-3-20 9-30 26-30 16 0 27 10 24 30-3-5-5-9-6-14-14 3-27 1-35-5-1 7-4 13-9 19z', '#4e3a3a') + brows('M34 45q4-5 11-6M66 45q-4-5-11-6', '#4e3a3a') + p('M50 60c-5-2-11 0-14 8 6-1 11-3 14-5 3 2 8 4 14 5-3-8-9-10-14-8z', '#4e3a3a') + p('M36 57q-4 8 0 10 4-2 0-10zM64 57q-4 8 0 10 4-2 0-10z', '#69b8ea') },
};
const BY_NAME = { 'Şef Garson Şükrü': 'sukru', 'Müteahhit Nejat': 'nejat', 'Damat Emre': 'emre', 'Bağlamacı Duran': 'duran', 'Cevdet Reis': 'cevdet', 'Fedai Tuncay': 'tuncay', 'Fedai Haydar': 'haydar', Zerrin: 'zerrin', 'Makyöz Perihan': 'perihan', 'Berber İhsan': 'ihsan', 'Aç Palto': 'palto', 'Yüzsüz Tellak': 'tellak', Unutulanlar: 'unutulan', 'Neon Eşek': 'esek', 'Şoförsüz Ses': 'ses', 'Nazmiye Hanım (Midas)': 'midas', 'Nazmiye Hanım': 'midas', Zümrüt: 'zumrut', 'Gülseren Abla': 'gulseren', Sibel: 'sibel', Nergis: 'nergis' };

// Haritada görünen kısa ad, unvan ve oyuncuya açık tanıtım. Sır içermez.
export const WHO = {
  sukru: ['Şükrü', 'Şef Garson', 'İkram der, hesaba yazar. Gülümsemesi servise dahil.'],
  tuncay: ['Tuncay', 'Fedai', 'Az konuşur, çok bakar. Cebinde hep katlanmış bir kâğıt var.'],
  haydar: ['Haydar', 'Fedai', 'Tuncay ne derse onu söyler, bir saniye geç.'],
  zerrin: ['Zerrin', 'Assolist', 'Sesi salonu susturur. Gözü hep saatte.'],
  perihan: ['Perihan', 'Makyöz', 'Herkesi güzelleştirir. Kendi yüzünü her gece yeniden çizer.'],
  ihsan: ['İhsan', 'Berber', 'Söyleyecek çok şeyi var, ağzı dikili.'],
  palto: ['Aç Palto', 'Askıdan inme', 'İçi boş ama üşüyor.'],
  tellak: ['Tellak', 'Hamamın yüzsüz tellağı', 'Kese atar. Kirle birlikte başka şeyler de gider.'],
  unutulan: ['Unutulanlar', 'Hamamın müşterileri', 'Sıra bekliyorlar. Neyin sırası, onu da unutmuşlar.'],
  esek: ['Neon Eşek', 'Tabeladan inme', 'Cızırdar, yolu keser, aile yeri önerir.'],
  ses: ['Şoförsüz Ses', 'Dolmuşun şoförü', 'Direksiyonda kimse yok. Yine de söyleniyor.'],
  midas: ['Nazmiye Hanım', 'Patron', 'Fötrünü hiç çıkarmaz, sesini hiç yükseltmez.'],
  nejat: ['Nejat', 'Müteahhit', 'Bütün salona ısmarlar. Saatine pek bakmayın.'],
  emre: ['Emre', 'Damat', 'Bekârlığa veda gecesi. Vedalaşan bir tek o.'],
  duran: ['Duran', 'Bağlamacı', 'Yaralı parça sorar. Cevabı zaten biliyordur.'],
  cevdet: ['Cevdet Reis', 'Köşe locası', 'Üç telefonu var, hiçbirini açmıyor.'],
};
const SHORT = { dolmuscu: 'Songül', memur: 'Nermin', assolist: 'Ayla', falci: 'Müzeyyen', gulseren: 'Gülseren' };
// Uzun adı kelime sınırında kısaltır; tam ad bilgi kartında durur.
export function shortName(key, name) {
  const s = WHO[key]?.[0] ?? SHORT[key] ?? name;
  if (s.length <= 14) return s;
  const cut = s.slice(0, 14), at = cut.lastIndexOf(' ');
  return at > 3 ? cut.slice(0, at) : `${s.slice(0, 13)}…`;
}
export const faceFor = (name) => BY_NAME[name];
// SVG'nin iç parçaları. Bilinmeyen kişi için null döner.
export function face(key, mood) {
  const o = Object.hasOwn(LOOK, key ?? '') ? LOOK[key] : null;
  return o && (o.raw ?? build(o, mood));
}
