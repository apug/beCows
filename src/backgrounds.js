// Catalogo degli sfondi: ogni voce riempie lo stage 360×640 con un SVG statico.
// La mucca copre il centro sotto y≈300: i soggetti stanno in alto o ai lati; orizzonte a y=429.
// Posizioni fisse: la scena deve essere identica a ogni render e nell'export.

const svg = body => `<svg viewBox="0 0 360 640" width="360" height="640" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
const sky = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient><rect width="360" height="640" fill="url(#${id})"/>`

const STARS = [[24, 40], [70, 96], [118, 30], [160, 140], [206, 62], [250, 120], [300, 36], [336, 150], [40, 190], [96, 230],
  [180, 210], [228, 250], [290, 200], [340, 260], [16, 300], [130, 280], [270, 320], [60, 360], [200, 20], [14, 120]]
  .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.5 : 2.5}" fill="#fff8d6"/>`).join('')

// Prato: solo sole e nuvole, il resto (cielo e strip d'erba) viene dalla classe CSS
const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff"><circle cx="-26" cy="4" r="16"/><circle cx="-4" cy="-8" r="24"/><circle cx="22" cy="0" r="20"/><circle cx="40" cy="8" r="12"/><rect x="-30" y="4" width="72" height="16" rx="8"/></g>`
const prato = svg('<circle cx="300" cy="66" r="44" fill="#ffe680" opacity="0.45"/><circle cx="300" cy="66" r="32" fill="#ffd531"/>' +
  cloud(74, 62, 1) + cloud(190, 136, 0.75) + cloud(46, 300, 0.6) + cloud(318, 296, 0.6))

const notte = svg(sky('bg-night', [[0, '#050b24'], [1, '#2a3d75']]) + STARS +
  // luna crescente con maschera: un disco scuro sopra si vedrebbe sul gradiente
  '<mask id="bg-moon-cut"><rect width="360" height="640" fill="#fff"/><circle cx="304" cy="70" r="24" fill="#000"/></mask><circle cx="292" cy="78" r="26" fill="#f6efc4" mask="url(#bg-moon-cut)"/>' +
  '<path d="M0 436 Q90 412 190 432 T360 424 L360 640 L0 640 Z" fill="#14301f"/><path d="M0 520 Q110 496 230 522 T360 512 L360 640 L0 640 Z" fill="#0e2418"/>')

const palm = '<path d="M340 440 Q356 300 306 176" stroke="#8a5a32" stroke-width="16" fill="none" stroke-linecap="round"/>' +
  Array.from({ length: 8 }, (_, i) => `<path d="M338 ${414 - i * 28} l-14 -4" stroke="#6e4526" stroke-width="3"/>`).join('') +
  '<g fill="#2e8b3a"><path d="M306 176 Q250 130 188 170 Q250 158 306 182 Z"/><path d="M306 176 Q262 190 232 250 Q274 206 310 184 Z"/><path d="M306 176 Q286 110 222 96 Q276 128 300 180 Z"/><path d="M306 176 Q330 112 372 108 Q334 136 314 182 Z"/><path d="M306 176 Q350 160 380 214 Q344 184 308 186 Z"/></g>' +
  '<circle cx="298" cy="188" r="9" fill="#6e4526"/><circle cx="314" cy="192" r="9" fill="#5a3a22"/>'

const spiaggia = svg(sky('bg-beach', [[0, '#4fb7ec'], [0.7, '#c9efff']]) +
  '<circle cx="62" cy="80" r="34" fill="#ffd84a"/>' +
  '<rect y="360" width="360" height="90" fill="#1d93c4"/><path d="M0 384 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#bfeaf7" stroke-width="3" fill="none"/>' +
  '<path d="M0 436 Q90 416 190 430 T360 424 L360 640 L0 640 Z" fill="#f3d9a0"/>' +
  [[24, 500], [60, 596], [320, 560], [338, 610], [290, 624], [20, 560]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#dcba78"/>`).join('') +
  '<path d="M32 604 l5 12 13 1 -10 8 3 13 -11 -7 -11 7 3 -13 -10 -8 13 -1 Z" fill="#f07a4a"/>' + palm)

// Surf: mare alto sopra l'orizzonte con un'onda grande che si arriccia a sinistra, tavola piantata nella sabbia a destra
const surfboard = '<g transform="translate(326 470) rotate(10)"><path d="M0 -170 Q26 -100 24 0 Q22 90 0 120 Q-22 90 -24 0 Q-26 -100 0 -170 Z" fill="#ff7a3d" stroke="#fff3e0" stroke-width="3"/>' +
  '<path d="M0 -164 V114" stroke="#fff3e0" stroke-width="5"/><path d="M-22 -30 H22 M-22 -18 H22" stroke="#2a7fd4" stroke-width="5"/></g>' +
  '<ellipse cx="342" cy="590" rx="30" ry="7" fill="#d8b878"/>'
const surf = svg(sky('bg-surf', [[0, '#6ec6f0'], [0.5, '#d4f1ff']]) +
  '<circle cx="290" cy="70" r="30" fill="#fff2a8"/>' + cloud(90, 90, 0.7) +
  // mare di fondo e onda alta che si arriccia verso destra
  '<rect y="250" width="360" height="190" fill="#0f6e9c"/>' +
  '<path d="M0 440 V250 Q60 150 150 142 Q214 138 226 196 Q206 172 182 182 Q166 200 190 236 Q240 290 360 270 V440 Z" fill="#1688bd"/>' +
  '<path d="M0 250 Q60 150 150 142 Q214 138 226 196 Q206 172 182 182" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>' +
  '<path d="M150 150 q20 -10 40 2 M176 152 q14 -4 26 6 M120 158 q16 -10 30 -4" stroke="#e8fbff" stroke-width="3" fill="none" stroke-linecap="round"/>' +
  '<path d="M20 300 q40 -50 70 -40 M60 330 q40 -30 80 -24 M240 300 q30 -20 70 -16" stroke="#7fd3f2" stroke-width="3" fill="none" stroke-linecap="round"/>' +
  // seconda fila di onde più vicina, con schiuma
  '<path d="M0 440 V376 q30 -40 60 -10 t60 0 t60 0 t60 0 t60 0 t60 0 V440 Z" fill="#22a2d6"/>' +
  '<path d="M0 376 q30 -40 60 -10 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#fff" stroke-width="5" fill="none"/>' +
  // sabbia con battigia bagnata
  '<path d="M0 432 Q90 420 190 434 T360 428 L360 640 L0 640 Z" fill="#f3d9a0"/>' +
  '<path d="M0 432 Q90 420 190 434 T360 428" stroke="#fff" stroke-width="4" fill="none" opacity="0.8"/>' +
  [[24, 500], [60, 596], [300, 520], [20, 560], [110, 620]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#dcba78"/>`).join('') +
  surfboard)

const mountain = (x, y, half, color) => `<path d="M${x - half} 430 L${x} ${y} L${x + half} 430 Z" fill="${color}"/>` +
  `<path d="M${x} ${y} L${x + half * 0.28} ${y + (430 - y) * 0.28} L${x + half * 0.12} ${y + (430 - y) * 0.22} L${x} ${y + (430 - y) * 0.32} L${x - half * 0.12} ${y + (430 - y) * 0.22} L${x - half * 0.28} ${y + (430 - y) * 0.28} Z" fill="#fff"/>`

const tramonto = svg(sky('bg-sunset', [[0, '#4b2a6e'], [0.35, '#d9536b'], [0.65, '#ffae57']]) +
  '<circle cx="184" cy="150" r="46" fill="#ffe08a"/>' +
  mountain(48, 190, 130, '#6d5a8c') + mountain(310, 214, 140, '#6d5a8c') + mountain(180, 262, 150, '#54466f') +
  '<path d="M0 428 Q90 416 190 430 T360 424 L360 640 L0 640 Z" fill="#5c7a3c"/>')

const notteAlpina = svg(sky('bg-alpi', [[0, '#060a25'], [0.32, '#28265c'], [0.61, '#a76b98']]) + STARS +
  mountain(166, 204, 158, '#555b90') + mountain(306, 226, 138, '#384573') + mountain(52, 214, 143, '#2c3865') +
  '<path d="M0 389 Q96 418 200 395 T360 380 V640 H0Z" fill="#849ac8"/>' +
  '<path d="M0 416 Q114 395 224 422 T360 408 V640 H0Z" fill="#c5dafa"/>')

function firework(x, y, color, start) {
  const sparks = Array.from({ length: 32 }, (_, i) => {
    const r = i % 2 ? 36 + i % 9 : 58 + i % 11
    return `<g transform="rotate(${i * 11.25}) translate(0 -${r})">
      <path d="M0 3v10 M0 18v2" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
      <circle r="5" fill="${color}" opacity=".28"/><circle r="2" fill="#fff9db"/></g>`
  }).join('')
  return { layer: 'bg', burst: { x, y, start }, body: `<g transform="translate(${x} ${y})">${sparks}</g>` }
}
const fireworks = [
  firework(82, 102, '#ff669f', 0.88), firework(267, 89, '#ffce56', 0.06),
  firework(162, 108, '#65faff', 0.34), firework(274, 128, '#cc91ff', 0.59)
]

// Colonne di caratteri ASCII; lo style batte la regola globale sul font
const GLYPHS = '01<>[]{}#$%&*+=?/\\ABCDEFXYZ9753'
// wrap: y modulo 640 per la tessera animata; cols: quali colonne disegnare
const matrixGlyphs = (wrap = false, cols = () => true) =>
  Array.from({ length: 20 }, (_, c) => {
    if (!cols(c)) return ''
    const start = (c * 137) % 260 - 60
    const length = 14 + (c * 7) % 22
    return Array.from({ length }, (_, r) => {
      const glyph = GLYPHS[(c * 31 + r * 17) % GLYPHS.length].replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
      const head = r === length - 1
      return `<text x="${c * 18 + 4}" y="${wrap ? ((start + r * 18 + (c % 3) * 120) % 640 + 640) % 640 : start + r * 18 + (c % 3) * 120}" style="font-family:monospace" font-size="15" fill="${head ? '#d8ffe0' : '#27e05a'}" opacity="${head ? 1 : ((r + 1) / length).toFixed(2)}">${glyph}</text>`
    }).join('')
  }).join('')
const MATRIX_BG = '<rect width="360" height="640" fill="#020a04"/>'
const matrix = svg(MATRIX_BG + matrixGlyphs())
// colonne pari lente, dispari veloci (tessere 360×640, src/anim.js)
const matrixTracks = [
  { layer: 'bg', tile: matrixGlyphs(true, c => c % 2 === 0), w: 360, h: 640, dx: 0, dy: 640 },
  { layer: 'bg', tile: matrixGlyphs(true, c => c % 2 === 1), w: 360, h: 640, dx: 0, dy: 1280 }
]

const fish = (x, y, s, color, dir = 1) => `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})"><path d="M-18 0 L-34 -13 L-34 13 Z" fill="${color}"/><ellipse rx="22" ry="14" fill="${color}"/><circle cx="10" cy="-3" r="4" fill="#fff"/><circle cx="11" cy="-3" r="2" fill="#1b1418"/></g>`
const weed = (x, h, color) => `<path d="M${x} 640 q-18 ${-h / 4} 0 ${-h / 2} t0 ${-h / 2}" stroke="${color}" stroke-width="10" fill="none" stroke-linecap="round"/>`

const acqua = svg(sky('bg-sea', [[0, '#7fd6ea'], [1, '#0c4f86']]) +
  '<g fill="#fff" opacity="0.12"><path d="M60 0 L110 0 L60 430 L0 430 Z"/><path d="M220 0 L250 0 L240 430 L190 430 Z"/></g>' +
  fish(66, 76, 1.2, '#ff8c2a') + fish(276, 130, 1, '#ffd23f', -1) + fish(150, 40, 0.7, '#ff4f9a') + fish(34, 330, 0.9, '#ffd23f') + fish(330, 292, 0.9, '#ff6a4a', -1) +
  [[30, 200, 6], [40, 176, 4], [326, 210, 7], [316, 182, 4], [200, 100, 5], [210, 74, 3], [20, 260, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e6faff" stroke-width="1.5"/>`).join('') +
  '<path d="M0 440 Q90 420 190 438 T360 430 L360 640 L0 640 Z" fill="#c9b27a"/>' +
  weed(18, 270, '#2e8b57') + weed(48, 180, '#3aa96b') + weed(342, 250, '#2e8b57') + weed(314, 150, '#3aa96b'))

// Neve: cielo d'inverno con fiocchi, colline innevate, abeti ai lati e un pupazzo di neve
const pine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="0" width="10" height="16" fill="#6e4526"/>` +
  '<path d="M0 -70 L26 -30 H14 L34 0 H-34 L-14 -30 H-26 Z" fill="#1f6b3a"/><path d="M0 -70 L12 -52 Q0 -46 -12 -52 Z M-14 -30 L-6 -24 Q4 -20 14 -30 Z" fill="#fff"/></g>'
const neve = svg(sky('bg-snow', [[0, '#8fb3d6'], [1, '#e6eef6']]) +
  Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 89) % 360}" cy="${(i * 53) % 400 + 8}" r="${i % 3 ? 2 : 3.5}" fill="#fff" opacity="0.9"/>`).join('') +
  '<path d="M0 400 Q80 360 170 392 T360 376 V640 H0 Z" fill="#dbe6ef"/>' + pine(36, 412, 1) + pine(330, 404, 0.9) + pine(70, 420, 0.7) +
  '<path d="M0 436 Q90 416 190 432 T360 424 V640 H0 Z" fill="#f6f9fc"/>' +
  // pupazzo di neve a sinistra, dove la mucca non arriva
  '<circle cx="34" cy="560" r="28" fill="#fff" stroke="#c9d6e2" stroke-width="2"/><circle cx="34" cy="516" r="19" fill="#fff" stroke="#c9d6e2" stroke-width="2"/>' +
  '<circle cx="28" cy="512" r="2.5" fill="#1b1418"/><circle cx="40" cy="512" r="2.5" fill="#1b1418"/><path d="M34 518 L48 522 L34 522 Z" fill="#ff8c2a"/>' +
  '<rect x="20" y="490" width="28" height="12" fill="#1b1418"/><rect x="14" y="500" width="40" height="4" fill="#1b1418"/><path d="M18 530 Q34 538 50 530 L52 542 L46 540" stroke="#d62828" stroke-width="6" fill="none"/>')

const baita = svg(
  // pareti a tronchi
  '<rect width="360" height="640" fill="#8a5a32"/>' +
  Array.from({ length: 15 }, (_, i) => `<rect y="${i * 30}" width="360" height="4" fill="#6e4526"/>`).join('') +
  // finestra con la neve fuori
  '<rect x="222" y="54" width="104" height="104" fill="#1c2c55" stroke="#5a3a22" stroke-width="8"/><path d="M274 54 V158 M222 106 H326" stroke="#5a3a22" stroke-width="5"/>' +
  [[240, 74], [258, 128], [296, 82], [310, 134], [286, 118], [236, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join('') +
  // parquet
  '<rect y="429" width="360" height="211" fill="#a86b3c"/>' +
  Array.from({ length: 10 }, (_, i) => `<rect y="${443 + i * 20}" width="360" height="10" fill="#9a5f33"/><line x1="${(i * 97) % 360}" y1="${443 + i * 20}" x2="${(i * 97) % 360}" y2="${463 + i * 20}" stroke="#7d4a26" stroke-width="2"/>`).join('') +
  '<rect y="429" width="360" height="14" fill="#5a3a22"/>' +
  // camino a sinistra, stretto perché il fuoco resti accanto alla mucca
  '<rect x="14" y="0" width="52" height="286" fill="#7d352b"/><rect x="0" y="296" width="92" height="144" fill="#8d3b2f"/>' +
  Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${314 + i * 18}" x2="92" y2="${314 + i * 18}" stroke="#74302a" stroke-width="2"/>`).join('') +
  '<rect x="0" y="284" width="100" height="16" rx="3" fill="#5a3a22"/>' +
  '<ellipse cx="40" cy="410" rx="62" ry="54" fill="#ffb347" opacity="0.25"/><path d="M8 440 V372 Q40 340 72 372 V440 Z" fill="#1b1418"/>' +
  '<path d="M14 432 Q14 392 28 408 Q32 366 46 400 Q60 384 66 432 Z" fill="#ff8c2a"/><path d="M26 432 Q28 404 38 416 Q46 394 54 432 Z" fill="#ffd23f"/>' +
  '<path d="M12 436 L68 426 M12 426 L68 436" stroke="#5a3a22" stroke-width="7" stroke-linecap="round"/>')

// Città: palazzi ai lati con finestre, strada al centro; la mucca resta nel gap centrale
const tower = (x, w, h, fill) => {
  const top = 430 - h
  let win = ''
  for (let row = 0; row < Math.floor(h / 26); row++) {
    for (let col = 0; col < Math.floor((w - 10) / 14); col++) {
      win += `<rect x="${x + 7 + col * 14}" y="${top + 12 + row * 26}" width="8" height="12" fill="${row % 2 ? '#cfe6f5' : '#b8d8ec'}"/>`
    }
  }
  return `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${fill}" stroke="#1b1418" stroke-width="3"/>` + win
}
const citta = svg(sky('bg-city', [[0, '#8ec7ef'], [1, '#e8f6ff']]) +
  '<circle cx="62" cy="78" r="34" fill="#ffd84a"/>' + cloud(240, 96, 0.8) + cloud(318, 180, 0.55) +
  // palazzi a sinistra (dal fondo al davanti) e a destra, gap centrale per la mucca
  tower(0, 84, 230, '#aab4bd') + tower(66, 60, 158, '#8f9aa4') + tower(10, 50, 116, '#b9c3ca') +
  tower(276, 84, 248, '#9aa3ad') + tower(232, 60, 170, '#8f9aa4') + tower(300, 60, 128, '#b9c3ca') +
  // strada con marciapiede e tratteggio centrale
  '<path d="M0 430 H360 V640 H0 Z" fill="#6b7280"/><rect y="430" width="360" height="14" fill="#9aa3ad" stroke="#1b1418" stroke-width="2"/>' +
  '<path d="M180 452 V632" stroke="#ffd531" stroke-width="4" stroke-dasharray="24 18"/>' +
  '<circle cx="48" cy="560" r="16" fill="#3a3f36" stroke="#1b1418" stroke-width="2.5"/><circle cx="316" cy="600" r="13" fill="#3a3f36" stroke="#1b1418" stroke-width="2.5"/>')

// Villaggio di campagna: colline, casette col tetto rosso, chiesa con campanile, albero e recinto
const house = (x, y, roof) => `<g transform="translate(${x} ${y})"><rect x="-24" y="-14" width="48" height="20" fill="#f3ead2" stroke="#1b1418" stroke-width="2.5"/>` +
  `<path d="M-26 -14 L0 -32 L26 -14 Z" fill="${roof}" stroke="#1b1418" stroke-width="2.5" stroke-linejoin="round"/>` +
  '<rect x="-16" y="-10" width="10" height="10" fill="#a8e4ff" stroke="#1b1418" stroke-width="1.5"/><rect x="9" y="-8" width="10" height="14" fill="#6b4a2a" stroke="#1b1418" stroke-width="1.5"/></g>'
const church = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-16 -2 L0 -26 L16 -2 Z" fill="#8a5a32" stroke="#1b1418" stroke-width="2.5"/>` +
  '<rect x="-4" y="-58" width="8" height="34" fill="#d9dde3" stroke="#1b1418" stroke-width="2.5"/><path d="M0 -58 L-8 -74 L8 -74 Z" fill="#d62828" stroke="#1b1418" stroke-width="2"/>' +
  '<circle cx="0" cy="-79" r="4" fill="#ffd531" stroke="#1b1418" stroke-width="1.5"/>' +
  `<rect x="-20" y="-2" width="40" height="18" fill="#f3ead2" stroke="#1b1418" stroke-width="2.5"/><rect x="-11" y="-16" width="22" height="14" fill="#d62828" stroke="#1b1418" stroke-width="2"/></g>`
const tree = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-5" y="-44" width="10" height="44" fill="#6b4a2a" stroke="#1b1418" stroke-width="2"/>` +
  '<circle cx="0" cy="-60" r="26" fill="#2e8b3a" stroke="#1b1418" stroke-width="2.5"/><circle cx="-15" cy="-48" r="12" fill="#3aa96b" stroke="#1b1418" stroke-width="2"/><circle cx="15" cy="-48" r="12" fill="#3aa96b" stroke="#1b1418" stroke-width="2"/></g>'
const fence = (x, y, n) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * 34}" y="${y}" width="5" height="18" fill="#a8703c" stroke="#1b1418" stroke-width="1.5"/>`).join('') +
  `<path d="M${x} ${y + 5} H${x + (n - 1) * 34} M${x} ${y + 12} H${x + (n - 1) * 34}" stroke="#a8703c" stroke-width="4" stroke-linecap="round"/>`
const villaggio = svg(sky('bg-village', [[0, '#8ec7ef'], [1, '#eef8e6']]) +
  '<circle cx="296" cy="70" r="32" fill="#ffe680"/>' + cloud(96, 84, 0.8) + cloud(40, 190, 0.55) +
  '<path d="M0 320 Q90 262 200 318 T360 306 L360 640 H0 Z" fill="#a9d490"/>' +
  '<path d="M0 400 Q120 348 250 402 T360 392 L360 640 H0 Z" fill="#8cbe68"/>' +
  '<path d="M0 429 H360 V640 H0 Z" fill="#6aa34a"/>' +
  tree(44, 640) + house(96, 512, '#d62828') + house(150, 532, '#e08a2a') + house(306, 512, '#c2503a') +
  church(244, 480) + fence(20, 596, 9) + fence(252, 620, 3))

export const BACKGROUNDS = [
  // strip originale del prato: lo sfondo ripetuto sta nella classe CSS
  { id: 'prato', label: 'Prato', className: 'bg-prato', svg: prato },
  { id: 'notte', label: 'Notte stellata', dark: true, svg: notte },
  { id: 'spiaggia', label: 'Spiaggia tropicale', svg: spiaggia },
  { id: 'surf', label: 'Surf', svg: surf },
  { id: 'tramonto', label: 'Tramonto in montagna', svg: tramonto },
  { id: 'matrix', label: 'Matrix', dark: true, svg: matrix },
  { id: 'acqua', label: "Sott'acqua", svg: acqua },
  { id: 'baita', label: 'Baita', svg: baita },
  { id: 'neve', label: 'Neve', svg: neve },
  { id: 'citta', label: 'Città', svg: citta },
  { id: 'villaggio', label: 'Villaggio di campagna', svg: villaggio },
  { id: 'matrix-animato', label: 'Matrix animato', dark: true, svg: svg(MATRIX_BG), tracks: matrixTracks },
  { id: 'notte-alpina', label: 'Notte alpina', dark: true, svg: notteAlpina },
  { id: 'fuochi', label: "Fuochi d'artificio in montagna", dark: true, svg: notteAlpina, tracks: fireworks }
]

// Validazione al confine: id sconosciuto o assente → prato
export const validBg = id => (BACKGROUNDS.find(b => b.id === id) || BACKGROUNDS[0]).id
