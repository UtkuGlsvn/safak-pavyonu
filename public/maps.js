// Sahne zeminleri, 1000x640 kuşbakışı SVG.
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const glow = (id, c, o = 0.55) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const pool = (id, x, y, r, ry = r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="url(#${id})"/>`;
const label = (x, y, t, rot = 0) => `<text class="map-label" x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})">${t}</text>`;
// Arka plandaki masalar siliktir, yalnızca 13 numara öne çıkar.
const table = (x, y, n) => `<g opacity=".25"><circle cx="${x}" cy="${y}" r="33" fill="#c9a6b8"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="#2c1238">${n}</text></g>`;
const table13 = (x, y) => `<g class="spot" data-spot="masa" tabindex="0" role="button" aria-label="Masa 13"><circle cx="${x}" cy="${y}" r="74" fill="transparent"/>${many(6, (i) => {
  const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
  return `<circle cx="${(x + Math.cos(a) * 60).toFixed(1)}" cy="${(y + Math.sin(a) * 60).toFixed(1)}" r="13" fill="#8a4a72"/>`;
})}<circle class="hot" cx="${x}" cy="${y}" r="42" fill="#fff3dc" stroke="#ffcf62" stroke-width="5"/><text x="${x}" y="${y + 10}" text-anchor="middle" font-size="29" font-weight="800" fill="#43203f">13</text></g>`;
const wall = (fill, inner = '') => `<rect width="1000" height="640" fill="#371843"/><rect x="24" y="24" width="952" height="592" rx="18" fill="${fill}"/>${inner}<rect x="24" y="24" width="952" height="592" rx="18" fill="none" stroke="#1d0a24" stroke-width="6"/>`;

export const MAPS = {
  salon: () => `<defs>${glow('g1', '#ff7ba3', 0.5)}${glow('g2', '#ffcf62', 0.42)}
    <pattern id="p1" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M30 6 54 30 30 54 6 30Z" fill="none" stroke="#ffd9ea" stroke-width="2"/></pattern></defs>
    ${wall('#47183f', '<rect x="24" y="24" width="952" height="592" fill="url(#p1)" opacity=".07"/>')}
    ${pool('g1', 500, 110, 300, 190)}
    <g class="spot" data-spot="sahne" tabindex="0" role="button" aria-label="Sahne"><path class="hot" d="M330 29h340v84q-170 70-340 0z" fill="#9a6238" stroke="#d99a5f" stroke-width="3"/><path d="M352 101q148 52 296 0" fill="none" stroke="#ffe0b0" stroke-width="2" opacity=".55"/>${label(500, 60, 'SAHNE')}</g>
    <path d="M52 190h44q14 0 14 14v272q0 14-14 14H52" fill="#2b1035" fill-opacity=".55" stroke="#c79bd0" stroke-width="3" opacity=".7"/>${label(80, 344, 'BAR', -90)}
    ${table(255, 235, 7)}${table(300, 380, 9)}${table(235, 520, 4)}${table(700, 245, 11)}${table(760, 390, 2)}${table(700, 530, 5)}
    ${pool('g2', 500, 335, 230)}${table13(500, 335)}
    <path d="M971 150v120M962 150h9M962 270h9" fill="none" stroke="#c79bd0" stroke-width="3" opacity=".8"/>${label(946, 212, 'KULİS', 90)}
    <path d="M440 611h120M440 602v9M560 602v9" fill="none" stroke="#c79bd0" stroke-width="3" opacity=".8"/>${label(500, 594, 'ÇIKIŞ (SÖZDE)')}`,

  kulis: () => `<defs>${glow('g1', '#ffd98a', 0.7)}${glow('g2', '#d9a441', 0.6)}</defs>
    ${wall('#5a3442', many(15, (i) => `<path d="M24 ${64 + i * 40}h952" stroke="#4b2a37" stroke-width="3"/>`))}
    <rect x="330" y="50" width="340" height="74" rx="4" fill="#b9c9c6" stroke="#d9a441" stroke-width="7"/><path d="M360 112 430 58M560 114l70-56" stroke="#e8f1ef" stroke-width="7" opacity=".6"/>
    ${many(16, (i) => `<circle cx="${338 + i * 21.6}" cy="38" r="7" fill="${i === 11 ? '#3b2028' : '#ffe9b5'}"/>`)}
    ${pool('g1', 500, 120, 330, 190)}<rect x="350" y="138" width="300" height="46" rx="6" fill="#8a5a3a" stroke="#2a1018" stroke-width="4"/>
    ${many(6, (i) => `<circle cx="${380 + i * 46}" cy="${156 + (i % 2) * 12}" r="8" fill="${['#ff6f91', '#f0e2c4', '#b98ae0'][i % 3]}"/>`)}${label(500, 92, 'AYNA')}
    <circle cx="500" cy="225" r="24" fill="#7a1f3a" stroke="#2a1018" stroke-width="4"/>
    <g stroke="#2a1018" stroke-width="3">${many(9, (i) => `<ellipse cx="${100 + (i % 2) * 12}" cy="${120 + i * 44}" rx="50" ry="17" fill="${['#c9423f', '#1f6f6b', '#d9a441', '#7d4aa0'][i % 4]}"/>`)}</g>${label(180, 310, 'KOSTÜMLER', 90)}
    ${pool('g2', 850, 440, 140)}<ellipse cx="850" cy="470" rx="42" ry="56" fill="#b8762e" stroke="#2a1018" stroke-width="4"/><circle cx="850" cy="466" r="12" fill="#2a1018"/><path d="M850 420V310" stroke="#6b4423" stroke-width="13"/>${label(850, 556, 'KAMIŞ SAZ')}
    <rect x="400" y="430" width="220" height="86" rx="26" fill="#6e2440" stroke="#2a1018" stroke-width="5"/><path d="M473 434v78M547 434v78" stroke="#55192f" stroke-width="4"/>
    <rect x="955" y="130" width="24" height="110" fill="#d9a441"/>${label(938, 186, 'SAHNEYE', 90)}<rect x="250" y="598" width="110" height="20" fill="#d9a441"/>${label(305, 588, 'VESTİYER')}`,

  vestiyer: () => `<defs>${glow('g1', '#9fd6cf', 0.4)}</defs>
    ${wall('#24464a', many(20, (i) => `<path d="M${50 + i * 50} 24v592" stroke="#1d3b3f" stroke-width="3"/>`))}
    ${many(5, (r) => `<path d="M80 ${80 + r * 80}h840" stroke="#c6a25a" stroke-width="5"/>${many(26, (i) => (i > 10 && i < 15 ? '' : `<path d="M${88 + i * 32} ${66 + r * 80}q13-9 24 0l5 ${28 + ((i * 7 + r) % 9)}q-17 9-34 0z" fill="${['#6e2440', '#8a5a3a', '#39576e', '#4a3a5c', '#7b7355', '#a3473d'][(i * 5 + r * 3) % 6]}" stroke="#12262a" stroke-width="2"/>`))}`)}
    ${pool('g1', 500, 270, 230, 320)}
    <path d="M330 500h340v66H330z" fill="#8a5a3a" stroke="#12262a" stroke-width="5"/>${label(500, 590, 'TEZGÂH')}
    ${many(6, (i) => `<rect x="${352 + i * 52}" y="516" width="26" height="16" rx="2" fill="#f0e2c4" stroke="#12262a" stroke-width="2"/>`)}
    <g transform="translate(486 62)"><path d="M2 4q12-8 24 0l5 20q-17 7-34 0z" fill="#d9a441" stroke="#12262a" stroke-width="2"/></g>
    <circle cx="880" cy="540" r="44" fill="#0b191b"/><circle cx="880" cy="540" r="30" fill="#050b0c"/>${label(880, 602, 'AŞAĞISI')}`,

  hamam: () => `<defs>${glow('g1', '#8fe0d0', 0.5)}${glow('g2', '#e6efe9', 0.22)}</defs>
    ${wall('#4b5552', many(9, (r) => many(14, (i) => `<rect x="${30 + i * 72 - (r % 2) * 34}" y="${30 + r * 66}" width="68" height="62" rx="5" fill="${['#525d59', '#465049', '#5a6560'][(i * 3 + r) % 3]}"/>`)))}
    <rect width="24" height="640" fill="#371843"/><rect x="976" width="24" height="640" fill="#371843"/>
    <path d="M500 170 620 220 670 330 620 440 500 490 380 440 330 330 380 220Z" fill="#b9b4a2" stroke="#2a302d" stroke-width="7"/><path d="M500 205 595 244 635 330 595 416 500 455 405 416 365 330 405 244Z" fill="none" stroke="#918c7b" stroke-width="4"/>${label(500, 337, 'GÖBEK TAŞI')}
    ${many(4, (i) => { const [x, y] = [[110, 110], [890, 110], [110, 530], [890, 530]][i]; return `${pool('g1', x, y, 130)}<circle cx="${x}" cy="${y}" r="42" fill="#cfc9b5" stroke="#2a302d" stroke-width="5"/><circle cx="${x}" cy="${y}" r="29" fill="${i === 3 ? '#e0b94f' : '#3e918a'}"/>`; })}${label(890, 594, 'PAKTOLOS KURNASI')}
    ${many(6, (i) => { const x = [230, 770][i % 2], y = 150 + Math.floor(i / 2) * 170; return `<circle cx="${x}" cy="${y}" r="24" fill="#8f8a78" stroke="#2a302d" stroke-width="5"/><circle cx="${x}" cy="${y}" r="13" fill="#a9a490"/>`; })}
    ${pool('g2', 360, 260, 240, 130)}${pool('g2', 660, 400, 280, 140)}
    ${many(6, (i) => `<rect x="${440 + i * 3}" y="${578 + i * 7}" width="${120 - i * 6}" height="5" fill="#1c211f"/>`)}${label(500, 570, 'MERDİVEN')}`,

  dolmus: () => `<defs>${glow('g1', '#ffb347', 0.55)}${glow('g2', '#ff4f78', 0.65)}</defs>
    <rect width="1000" height="640" fill="#27314a"/><rect y="150" width="1000" height="350" fill="#333746"/><path d="M0 150h1000M0 500h1000" stroke="#9a9689" stroke-width="12"/>
    <path d="M0 325h1000" stroke="#e8d9a8" stroke-width="7" stroke-dasharray="54 38"/>
    ${many(7, (i) => `<rect x="${i * 150 - 20}" y="${-20 + (i % 3) * 12}" width="132" height="130" fill="${['#4c3a4b', '#3b4a5c', '#5a4544'][i % 3]}" stroke="#171c2b" stroke-width="5"/>${many(4, (j) => `<rect x="${i * 150 + 4 + (j % 2) * 50}" y="${26 + Math.floor(j / 2) * 34}" width="26" height="18" fill="${(i + j) % 3 ? '#232b3f' : '#f1c86b'}"/>`)}`)}
    ${many(5, (i) => `${pool('g1', 100 + i * 210, 530, 110)}<circle cx="${100 + i * 210}" cy="530" r="8" fill="#ffe2a0"/>`)}
    ${pool('g2', 150, 320, 210)}
    <g><rect x="555" y="222" width="300" height="136" rx="22" fill="#2f7fb0" stroke="#10192a" stroke-width="6"/><rect x="555" y="282" width="300" height="16" fill="#e9e3cf"/><path d="M796 236h26q16 0 16 18v72q0 18-16 18h-26z" fill="#a9d2dc" stroke="#10192a" stroke-width="4"/>${many(8, (i) => `<rect x="${580 + (i % 4) * 52}" y="${238 + Math.floor(i / 4) * 72}" width="34" height="32" rx="6" fill="#6e2440" stroke="#10192a" stroke-width="3"/>`)}<path d="M855 240l120-36v92l-120-26zM855 340l120 36v-92l-120 26z" fill="#ffe9a8" opacity=".25"/></g>${label(700, 390, '06 GORDİON DOLMUŞU')}
    ${many(44, (i) => `<circle cx="${(i * 379 + i * i * 53) % 1000}" cy="${(i * 211 + i * i * 17) % 640}" r="${2 + (i % 3)}" fill="#eef3f7" opacity=".7"/>`)}
    ${label(500, 588, 'KAR YUKARI YAĞIYOR')}`,

  tumulus: () => `<defs>${glow('g1', '#ffd25e', 0.6)}${glow('g2', '#c9f0e0', 0.3)}</defs>
    <rect width="1000" height="640" fill="#1c100b"/><circle cx="500" cy="320" r="470" fill="#33211a"/><circle cx="500" cy="320" r="390" fill="#3f2a1e"/>
    <rect x="120" y="60" width="760" height="520" fill="#7a5433" stroke="#1c100b" stroke-width="8"/>${many(13, (i) => `<rect x="124" y="${64 + i * 39.5}" width="752" height="35" fill="${i % 2 ? '#6d4a2c' : '#7d5735'}"/><circle cx="${190 + ((i * 173) % 620)}" cy="${81 + i * 39.5}" r="7" fill="#573920"/>`)}
    ${pool('g1', 500, 210, 340, 230)}
    <path d="M590 64h270v86q-20 16-34 0t-34 0-34 0-34 0-34 0-34 0-34 0-32 0z" fill="#a02c3f" stroke="#1c100b" stroke-width="5"/>${label(735, 110, 'PERDE')}
    <rect x="370" y="250" width="260" height="92" rx="4" fill="#4d2a1c" stroke="#1c100b" stroke-width="6"/><rect x="448" y="262" width="104" height="64" fill="#f1e4c8" stroke="#1c100b" stroke-width="3"/><path d="M500 262v64M460 278h30M460 290h30M460 302h22M510 278h30M510 290h24" stroke="#7a5433" stroke-width="3"/><circle cx="596" cy="296" r="14" fill="#b3532a" stroke="#f1e4c8" stroke-width="4"/>${label(500, 366, 'HESAP DEFTERİ')}
    ${many(6, (i) => `<rect x="140" y="${84 + i * 78}" width="52" height="68" fill="#75847f" stroke="#1c100b" stroke-width="4"/><path d="M150 ${108 + i * 78}h32M150 ${130 + i * 78}h32" stroke="#4d5a56" stroke-width="4"/>`)}${label(214, 316, '700 M.Ö. – BUGÜN', 90)}
    ${many(22, (i) => `<ellipse cx="${800 + ((i * 29) % 66)}" cy="${420 + ((i * 47) % 140)}" rx="11" ry="8" fill="#e0b040" stroke="#7b5313" stroke-width="2"/>`)}
    ${pool('g2', 500, 470, 260, 90)}<rect x="440" y="560" width="120" height="26" fill="#1c100b"/>${label(500, 548, 'GİRİŞ')}`,
};

// Haritada tıklanabilen yerler: [başlık, alt başlık, açıklama]
export const SPOTS = {
  sahne: ['Sahne', 'Salonun en parlak yeri', 'Şarkı bitse de ışığı sönmez. Buraya çıkan herkes biraz daha uzun görünür.'],
  masa: ['Masa 13', 'Sizin masanız', 'Rezervasyonu kimin yaptırdığı belli değil. Kartta yine de adınız yazıyor.'],
};
