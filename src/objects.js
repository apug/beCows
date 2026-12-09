// Archivio degli oggetti della scena e param `obj`.
// Ogni oggetto è un SVG con viewBox ritagliato sul disegno; `w` è la larghezza di design in px dello stage (al 100%).
// La mucca è l'oggetto speciale `mucca`: il suo disegno viene da cow.js, qui ci sono solo posizione e limiti.
import { HATS, GLASSES, HORNS, NECKS, lensOf } from './cow.js'

// Categorie dell'archivio: id fisso per il campo `cat` e etichetta delle chip
export const CATEGORIES = [
  { id: 'natale', label: 'Natale e inverno' },
  { id: 'cibo', label: 'Cibo' },
  { id: 'fattoria', label: 'Fattoria' },
  { id: 'animali', label: 'Animali e creature' },
  { id: 'spiaggia', label: 'Spiaggia' },
  { id: 'veicoli', label: 'Veicoli' },
  { id: 'guerra', label: 'Guerra' },
  { id: 'giochi', label: 'Giochi e film' },
  { id: 'simboli', label: 'Simboli' },
  { id: 'meteo', label: 'Meteo' },
  { id: 'accessori', label: 'Accessori' }
]

const svg = (viewBox, body) => `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
const INK = '#1b1418'

// Scritta a fumetto dentro un'esplosione a punte
const burst = (fill, text, color) => {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * 2 * Math.PI
    const r = i % 2 ? 34 : 48
    return `${(60 + r * 1.2 * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  return `<polygon points="${pts}" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
    `<text x="60" y="61" text-anchor="middle" style="font-family:Impact,'Arial Black',sans-serif" font-size="30" font-weight="900" fill="${color}" stroke="${INK}" stroke-width="2" transform="rotate(-8 60 50)">${text}</text>`
}

// Fulmini: saetta stilizzata e scarica realistica (canale frastagliato con rami, bianca con alone azzurro a più spessori)
const ZIGZAG = 'M92 0 L62 96 L90 96 L56 212 L74 212 L40 320 L118 168 L92 168 L132 64 L104 64 L124 0 Z'
const CHANNEL = 'M210 0 L202 28 L214 50 L198 82 L206 108 L188 144 L196 168 L180 202 L186 230 L170 266 L176 296 L164 330'
const BRANCHES = 'M206 108 L224 130 L220 148 L238 174 L234 196 M196 168 L172 184 L160 212 L146 226 M186 230 L200 250 L198 270 ' +
  'M214 50 L232 64 L244 60 M180 202 L162 214 M170 266 L156 284'
const glow = (d, w) => `<path d="${d}" stroke="#7fbfff" stroke-width="${w * 6}" opacity="0.18"/>` +
  `<path d="${d}" stroke="#b9dcff" stroke-width="${w * 2.5}" opacity="0.45"/><path d="${d}" stroke="#fff" stroke-width="${w}"/>`

// Ombrellone: 6 spicchi dall'apice (60,20) all'orlo smerlato a y=50; i due esterni seguono la cupola
// M4 50 Q60 -10 116 50, gli interni hanno cuciture leggermente curve che restano dentro la cupola.
function umbrella () {
  const xs = [4, 22.67, 41.33, 60, 78.67, 97.33, 116]
  const seam = (x) => x === 4 ? 'Q32 20 4 50' : x === 116 ? 'Q88 20 116 50' : `Q${(60 + (x - 60) * 0.75).toFixed(2)} 24 ${x} 50`
  const seamBack = (x) => x === 4 ? 'Q32 20 60 20' : x === 116 ? 'Q88 20 60 20' : `Q${(60 + (x - 60) * 0.75).toFixed(2)} 24 60 20`
  const panels = xs.slice(0, -1).map((x, i) => {
    const x2 = xs[i + 1]
    return `<path d="M60 20 ${seam(x)} Q${((x + x2) / 2).toFixed(2)} 58 ${x2} 50 ${seamBack(x2)} Z" fill="${i % 2 ? '#fff' : '#e33'}"/>`
  }).join('')
  const rim = xs.slice(0, -1).map((x, i) => `Q${((x + xs[i + 1]) / 2).toFixed(2)} 58 ${xs[i + 1]} 50`).join(' ')
  return '<path d="M60 40 V126" stroke="#8a5a32" stroke-width="5"/>' + panels +
    `<path d="M4 50 Q60 -10 116 50 M4 50 ${rim}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="60" cy="18" r="4" fill="#e33" stroke="${INK}" stroke-width="2"/>`
}

// Stella a cinque punte per bacchetta e cappello da mago
const star = (cx, cy, r, fill) => `<polygon points="${Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i / 10) * 2 * Math.PI
  const rr = i % 2 ? r * 0.42 : r
  return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`
}).join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`

// Carrarmatino giocattolo e pillola: stesso disegno, due colori
const toyTank = c => `<rect x="48" y="16" width="26" height="6" rx="3" fill="${c}" stroke="${INK}" stroke-width="2.5"/>` +
  `<rect x="26" y="12" width="22" height="14" rx="4" fill="${c}" stroke="${INK}" stroke-width="2.5"/>` +
  `<path d="M10 38 L16 26 H58 L66 38 Z" fill="${c}" stroke="${INK}" stroke-width="2.5"/>` +
  `<rect x="6" y="36" width="68" height="18" rx="9" fill="${c}" stroke="${INK}" stroke-width="3"/>` +
  [18, 34, 50, 62].map(x => `<circle cx="${x}" cy="45" r="3.5" fill="${INK}"/>`).join('')
const pill = c => '<g transform="rotate(-20 45 25)">' +
  `<rect x="10" y="10" width="70" height="30" rx="15" fill="#fff" stroke="${INK}" stroke-width="3"/>` +
  `<path d="M45 10 H65 a15 15 0 0 1 0 30 H45 Z" fill="${c}"/><path d="M45 10 V40" stroke="${INK}" stroke-width="2.5"/>` +
  '<path d="M20 18 Q28 14 36 16" stroke="#d9dde3" stroke-width="4" fill="none" stroke-linecap="round"/></g>'

const DRAWN = [
  {
    id: 'pizza', label: 'Pizza', tags: 'cibo fetta', cat: 'cibo', w: 90, viewBox: '0 0 100 100',
    svg: '<path d="M10 14 Q50 -2 90 14 L50 96 Z" fill="#f5c84c" stroke="#c98a2a" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M8 12 Q50 -6 92 12 L88 22 Q50 6 12 22 Z" fill="#d89040"/>' +
      '<circle cx="40" cy="34" r="8" fill="#c8342b"/><circle cx="62" cy="40" r="7" fill="#c8342b"/><circle cx="50" cy="62" r="6" fill="#c8342b"/><circle cx="30" cy="22" r="3" fill="#2e8b3a"/><circle cx="66" cy="24" r="3" fill="#2e8b3a"/>'
  },
  {
    id: 'ciambella', label: 'Ciambella', tags: 'cibo dolce donut', cat: 'cibo', w: 80, viewBox: '0 0 100 100',
    // buco vero (evenodd): attraverso si vede la scena
    svg: '<path fill-rule="evenodd" d="M50 6 a44 44 0 1 0 0.01 0 Z M50 36 a14 14 0 1 0 0.01 0 Z" fill="#d9a35b"/>' +
      '<path fill-rule="evenodd" d="M50 10 a38 38 0 1 0 0.01 0 Z M50 32 a18 18 0 1 0 0.01 0 Z" fill="#ff8fc0"/>' +
      [[30, 24, '#fff'], [62, 20, '#ffe14d'], [76, 46, '#2a7fd4'], [24, 58, '#2bb24c'], [56, 76, '#fff'], [72, 66, '#ffe14d'], [34, 36, '#2a7fd4']]
        .map(([x, y, c]) => `<rect x="${x}" y="${y}" width="8" height="3" rx="1.5" fill="${c}" transform="rotate(${x * 7} ${x + 4} ${y + 1.5})"/>`).join('')
  },
  {
    id: 'birra', label: 'Boccale di birra', tags: 'bevanda bere pinta', cat: 'cibo', w: 80, viewBox: '0 0 100 110',
    svg: '<path d="M70 38 Q96 38 96 62 Q96 86 70 86" fill="none" stroke="#d9e4ea" stroke-width="10"/>' +
      '<rect x="14" y="30" width="58" height="74" rx="6" fill="#f2a81d" stroke="#d9e4ea" stroke-width="6"/>' +
      '<path d="M26 44 V94 M40 44 V94 M54 44 V94" stroke="#ffd36b" stroke-width="4"/>' +
      '<path d="M10 34 Q10 14 26 18 Q32 4 46 12 Q58 2 66 16 Q80 14 76 34 Z" fill="#fff" stroke="#d9e4ea" stroke-width="3"/>'
  },
  {
    id: 'cuore', label: 'Cuore', tags: 'amore love', cat: 'simboli', w: 70, viewBox: '0 0 100 90',
    svg: `<path d="M50 86 L10 46 Q-4 28 10 14 Q28 -2 50 22 Q72 -2 90 14 Q104 28 90 46 Z" fill="#e33" stroke="${INK}" stroke-width="3"/><path d="M22 22 Q30 16 36 22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>`
  },
  {
    id: 'stella', label: 'Stella', tags: 'star', cat: 'simboli', w: 70, viewBox: '0 0 100 100',
    svg: `<polygon points="${Array.from({ length: 10 }, (_, i) => {
      const a = -Math.PI / 2 + (i / 10) * 2 * Math.PI
      const r = i % 2 ? 20 : 48
      return `${(50 + r * Math.cos(a)).toFixed(1)},${(54 + r * Math.sin(a)).toFixed(1)}`
    }).join(' ')}" fill="#ffd531" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`
  },
  { id: 'pow', label: 'POW!', tags: 'scritta fumetto colpo', cat: 'simboli', w: 120, viewBox: '0 0 120 100', svg: burst('#ffe14d', 'POW!', '#e33') },
  { id: 'boom', label: 'BOOM!', tags: 'scritta fumetto esplosione', cat: 'simboli', w: 120, viewBox: '0 0 120 100', svg: burst('#ff8c2a', 'BOOM!', '#ffe14d') },
  {
    id: 'pesce', label: 'Pesce', tags: 'animale mare', cat: 'animali', w: 90, viewBox: '0 0 120 70',
    svg: `<path d="M86 35 L116 10 L112 35 L116 60 Z" fill="#ff7a2a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<ellipse cx="52" cy="35" rx="46" ry="28" fill="#ff9a3c" stroke="${INK}" stroke-width="3"/>` +
      '<path d="M56 10 Q66 22 56 60" stroke="#ff7a2a" stroke-width="4" fill="none"/>' +
      `<circle cx="24" cy="28" r="7" fill="#fff"/><circle cx="22" cy="28" r="3.5" fill="${INK}"/><path d="M8 40 Q14 44 18 40" stroke="${INK}" stroke-width="2.5" fill="none"/>`
  },
  {
    id: 'pulcino', label: 'Pulcino', tags: 'animale uccellino', cat: 'animali', w: 70, viewBox: '0 0 100 100',
    svg: '<path d="M38 92 L36 98 M60 92 L62 98" stroke="#f08a1a" stroke-width="4" stroke-linecap="round"/>' +
      `<ellipse cx="50" cy="64" rx="36" ry="30" fill="#ffd531" stroke="${INK}" stroke-width="3"/><circle cx="50" cy="32" r="22" fill="#ffd531" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M46 34 L60 38 L46 42 Z" fill="#f08a1a"/><circle cx="44" cy="26" r="3.5" fill="${INK}"/><path d="M50 10 Q54 2 60 6 M50 10 Q46 2 40 4" stroke="#e0b000" stroke-width="3" fill="none"/>` +
      '<path d="M26 60 Q16 72 30 78" stroke="#e0b000" stroke-width="4" fill="none" stroke-linecap="round"/>'
  },
  {
    id: 'ombrellone', label: 'Ombrellone', tags: 'spiaggia mare sole', cat: 'spiaggia', w: 120, viewBox: '0 0 120 130',
    svg: umbrella()
  },
  {
    id: 'fulmine', label: 'Fulmine', tags: 'saetta temporale tempesta meteo lampo', cat: 'meteo', w: 60, viewBox: '30 -6 112 334',
    svg: `<path d="${ZIGZAG}" fill="#fff6b8" stroke="#ffe14d" stroke-width="10" stroke-linejoin="round" opacity="0.5"/>` +
      `<path d="${ZIGZAG}" fill="#fffbe0" stroke="#ffe680" stroke-width="3" stroke-linejoin="round"/>`
  },
  {
    id: 'fulmine-realistico', label: 'Fulmine realistico', tags: 'saetta temporale tempesta meteo lampo scarica', cat: 'meteo', w: 70, viewBox: '130 -10 128 352',
    svg: '<g fill="none" stroke-linejoin="round" stroke-linecap="round">' + glow(BRANCHES, 1.4) + glow(CHANNEL, 2.6) + '</g>'
  },
  {
    id: 'pallone', label: 'Pallone da spiaggia', tags: 'palla gioco mare', cat: 'spiaggia', w: 70, viewBox: '0 0 100 100',
    svg: '<circle cx="50" cy="50" r="44" fill="#fff"/>' +
      '<path d="M50 6 Q20 50 50 94 Q34 50 50 6 Z" fill="#e33"/><path d="M50 6 Q80 50 50 94 Q66 50 50 6 Z" fill="#2a7fd4"/>' +
      '<path d="M50 6 Q4 30 10 66 Q24 36 50 6 Z" fill="#ffd531"/><path d="M50 6 Q96 30 90 66 Q76 36 50 6 Z" fill="#2bb24c"/>' +
      `<circle cx="50" cy="50" r="44" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="50" cy="12" r="6" fill="#fff" stroke="${INK}" stroke-width="2"/>`
  },
  {
    id: 'palma', label: 'Palma', tags: 'albero spiaggia tropicale', cat: 'spiaggia', w: 140, viewBox: '0 0 140 200',
    svg: '<path d="M70 196 Q84 130 66 64" stroke="#8a5a32" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      Array.from({ length: 6 }, (_, i) => `<path d="M${74 + (i > 3 ? 4 : 2)} ${180 - i * 20} l-10 -3" stroke="#6e4526" stroke-width="3"/>`).join('') +
      '<g fill="#2e8b3a"><path d="M66 64 Q26 30 -2 60 Q30 46 66 70 Z"/><path d="M66 64 Q36 76 22 120 Q48 88 70 72 Z"/><path d="M66 64 Q56 18 16 8 Q52 30 62 70 Z"/><path d="M66 64 Q84 16 120 14 Q90 36 74 70 Z"/><path d="M66 64 Q108 56 138 96 Q100 74 70 72 Z"/></g>' +
      '<circle cx="60" cy="74" r="7" fill="#6e4526"/><circle cx="72" cy="78" r="7" fill="#5a3a22"/>'
  },
  {
    id: 'fucile', label: 'Fucile', tags: 'arma sparare', cat: 'guerra', w: 160, viewBox: '0 0 170 60',
    svg: `<path d="M4 30 L44 22 L52 40 L18 52 Q6 54 4 44 Z" fill="#9a6331" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="44" y="18" width="70" height="16" rx="3" fill="#6b4a2a" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="110" y="20" width="56" height="8" rx="2" fill="#7d8790" stroke="${INK}" stroke-width="3"/><rect x="60" y="12" width="26" height="7" rx="2" fill="#7d8790" stroke="${INK}" stroke-width="2"/>` +
      `<path d="M66 34 L62 48 L72 48 L76 34" fill="#555" stroke="${INK}" stroke-width="2.5"/><path d="M80 34 Q84 44 76 46" stroke="${INK}" stroke-width="2.5" fill="none"/>`
  },
  {
    id: 'carro', label: 'Carro armato', tags: 'tank guerra militare', cat: 'guerra', w: 170, viewBox: '0 0 170 100',
    svg: `<rect x="56" y="22" width="76" height="8" rx="3" fill="#4f6b3f" stroke="${INK}" stroke-width="3" transform="rotate(-8 56 26)"/>` +
      `<path d="M40 50 Q44 22 74 22 Q100 22 104 50 Z" fill="#6f8f4e" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M14 50 H156 L148 66 H22 Z" fill="#5f7d42" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="8" y="64" width="154" height="30" rx="15" fill="#3a3f36" stroke="${INK}" stroke-width="3"/>` +
      [26, 50, 74, 98, 122, 144].map(x => `<circle cx="${x}" cy="79" r="9" fill="#7d8790" stroke="${INK}" stroke-width="2.5"/>`).join('') +
      '<polygon points="66,32 69,40 77,40 71,45 73,53 66,48 59,53 61,45 55,40 63,40" fill="#fff" transform="translate(6 -6) scale(0.8)"/>'
  },
  {
    id: 'fungo', label: 'Fungo atomico', tags: 'esplosione bomba nucleare', cat: 'guerra', w: 130, viewBox: '0 0 130 160',
    svg: '<path d="M48 70 Q54 110 40 150 H90 Q76 110 82 70 Z" fill="#ffb03a"/><path d="M56 76 Q60 110 52 150 H78 Q70 110 74 76 Z" fill="#ffd66b"/>' +
      '<ellipse cx="65" cy="150" rx="62" ry="10" fill="#e07a24"/>' +
      '<g fill="#ff8c2a"><circle cx="30" cy="48" r="24"/><circle cx="100" cy="48" r="24"/><circle cx="65" cy="30" r="30"/><circle cx="46" cy="62" r="20"/><circle cx="84" cy="62" r="20"/></g>' +
      '<g fill="#ffc04a"><circle cx="40" cy="40" r="14"/><circle cx="66" cy="26" r="16"/><circle cx="90" cy="42" r="12"/></g>' +
      '<ellipse cx="65" cy="84" rx="40" ry="8" fill="none" stroke="#ffd66b" stroke-width="5"/>'
  },
  {
    id: 'ufo', label: 'Disco volante', tags: 'ufo navicella alieni spazio', cat: 'veicoli', w: 150, viewBox: '0 0 150 100',
    svg: '<path d="M58 54 L34 98 H116 L92 54 Z" fill="#c8ff8a" fill-opacity="0.45"/>' +
      `<path d="M44 34 Q46 6 75 6 Q104 6 106 34 Z" fill="#a8e4ff" fill-opacity="0.85" stroke="${INK}" stroke-width="3"/>` +
      `<ellipse cx="75" cy="42" rx="70" ry="16" fill="#aab4bd" stroke="${INK}" stroke-width="3"/><ellipse cx="75" cy="38" rx="52" ry="8" fill="#cfd7de"/>` +
      ['#ff4f4f', '#ffd531', '#4fd16a', '#ffd531', '#ff4f4f'].map((c, i) => `<circle cx="${27 + i * 24}" cy="${i % 4 ? 50 : 46}" r="4.5" fill="${c}" stroke="${INK}" stroke-width="1.5"/>`).join('')
  },
  {
    id: 'alieno-verde', label: 'Alieno verde', tags: 'marziano extraterrestre spazio', cat: 'animali', w: 90, viewBox: '0 0 100 140',
    svg: `<path d="M36 18 L28 2 M64 18 L72 2" stroke="${INK}" stroke-width="3"/><circle cx="28" cy="2" r="5" fill="#ff4fa0"/><circle cx="72" cy="2" r="5" fill="#ff4fa0"/>` +
      `<path d="M30 88 Q50 80 70 88 L74 128 H26 Z" fill="#5fd35a" stroke="${INK}" stroke-width="3"/><path d="M30 96 L14 116 M70 96 L86 116" stroke="#5fd35a" stroke-width="8" stroke-linecap="round"/>` +
      `<ellipse cx="50" cy="52" rx="38" ry="40" fill="#6fe36a" stroke="${INK}" stroke-width="3"/>` +
      `<ellipse cx="34" cy="50" rx="10" ry="13" fill="${INK}"/><ellipse cx="66" cy="50" rx="10" ry="13" fill="${INK}"/><circle cx="31" cy="45" r="3" fill="#fff"/><circle cx="63" cy="45" r="3" fill="#fff"/>` +
      `<path d="M38 74 Q50 82 62 74" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`
  },
  {
    id: 'alieno-grigio', label: 'Alieno grigio', tags: 'grey extraterrestre spazio area 51', cat: 'animali', w: 90, viewBox: '0 0 100 150',
    svg: `<path d="M40 92 Q50 88 60 92 L64 146 H36 Z" fill="#b8c0c4" stroke="${INK}" stroke-width="3"/><path d="M40 100 L24 132 M60 100 L76 132" stroke="#b8c0c4" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M50 4 Q94 4 94 46 Q94 76 50 98 Q6 76 6 46 Q6 4 50 4 Z" fill="#c9d0d3" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M18 46 Q30 36 44 48 Q40 66 26 64 Q16 58 18 46 Z" fill="${INK}"/><path d="M82 46 Q70 36 56 48 Q60 66 74 64 Q84 58 82 46 Z" fill="${INK}"/>` +
      '<path d="M24 46 Q30 42 34 48" stroke="#5a6266" stroke-width="2" fill="none"/><path d="M45 80 H55" stroke="#5a6266" stroke-width="2.5" stroke-linecap="round"/>'
  },
  // pacchetto natalizio
  {
    id: 'albero', label: 'Albero di Natale', tags: 'natale abete pino feste', cat: 'natale', w: 120, viewBox: '0 0 120 170',
    svg: '<rect x="50" y="140" width="20" height="26" fill="#8a5a32"/>' +
      `<path d="M60 14 L100 70 H80 L110 110 H86 L116 146 H4 L34 110 H10 L40 70 H20 Z" fill="#2e8b3a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M30 92 Q60 104 92 86 M20 128 Q62 142 104 122" stroke="#ffd531" stroke-width="3" fill="none"/>' +
      [[46, 60, '#e33'], [74, 82, '#2a7fd4'], [40, 104, '#ffd531'], [84, 112, '#e33'], [56, 124, '#ff8fc0'], [30, 138, '#2a7fd4'], [94, 138, '#ffd531']]
        .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}" stroke="${INK}" stroke-width="1.5"/>`).join('') +
      `<polygon points="60,0 64,10 75,10 66,17 69,28 60,21 51,28 54,17 45,10 56,10" fill="#ffd531" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
  },
  {
    id: 'regalo', label: 'Pacco regalo', tags: 'natale dono pacchetto sorpresa', cat: 'natale', w: 80, viewBox: '0 0 100 100',
    svg: `<rect x="10" y="36" width="80" height="60" rx="4" fill="#e33" stroke="${INK}" stroke-width="3"/><rect x="6" y="26" width="88" height="16" rx="3" fill="#ff5050" stroke="${INK}" stroke-width="3"/>` +
      '<rect x="44" y="26" width="12" height="70" fill="#2bb24c"/>' +
      `<path d="M50 26 Q30 2 20 14 Q16 26 50 26 Q84 26 80 14 Q70 2 50 26 Z" fill="#2bb24c" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`
  },
  {
    id: 'candela', label: 'Candela', tags: 'natale luce santa lucia fiamma', cat: 'natale', w: 50, viewBox: '0 0 60 130',
    svg: '<ellipse cx="30" cy="28" rx="20" ry="26" fill="#ffd36b" opacity="0.35"/>' +
      '<path d="M30 10 Q42 28 30 40 Q18 28 30 10 Z" fill="#ff9a1f"/><path d="M30 22 Q36 32 30 38 Q24 32 30 22 Z" fill="#ffe680"/>' +
      `<path d="M30 40 V48" stroke="${INK}" stroke-width="2.5"/><rect x="16" y="48" width="28" height="70" rx="3" fill="#fff8ec" stroke="${INK}" stroke-width="3"/>` +
      '<path d="M16 60 Q24 66 26 58 Q28 76 34 62 Q38 70 44 58" fill="#fff8ec" stroke="#e8dcc8" stroke-width="2"/>' +
      `<rect x="10" y="116" width="40" height="10" rx="4" fill="#d4a72c" stroke="${INK}" stroke-width="2.5"/>`
  },
  {
    id: 'tazza', label: 'Tazza di caffè', tags: 'caffè colazione bevanda lunedì', cat: 'cibo', w: 80, viewBox: '0 0 110 100',
    svg: '<path d="M34 6 Q26 18 34 28 Q42 38 34 48 M54 2 Q46 14 54 24 Q62 34 54 44" stroke="#b9c3ca" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      `<path d="M78 58 Q100 58 100 72 Q100 86 76 86" fill="none" stroke="${INK}" stroke-width="10"/><path d="M78 58 Q100 58 100 72 Q100 86 76 86" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<path d="M14 50 H84 L78 90 Q76 98 66 98 H32 Q22 98 20 90 Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<ellipse cx="49" cy="52" rx="33" ry="6" fill="#6b3e1f"/><path d="M30 70 Q49 80 68 70" stroke="#e33" stroke-width="4" fill="none"/>'
  },
  // inverno/Natale e fattoria/COW (more-objects)
  {
    id: 'pupazzo', label: 'Pupazzo di neve', tags: 'natale inverno neve pupazzo', cat: 'natale', w: 90, viewBox: '0 0 100 140',
    svg: '<path d="M28 62 L8 46 M8 46 l-3 -8 M8 46 l8 -3 M72 62 L92 46 M92 46 l3 -8 M92 46 l-8 -3" stroke="#8a5a32" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      `<circle cx="50" cy="104" r="32" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="50" cy="62" r="24" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="50" cy="26" r="17" fill="#fff" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="44" cy="24" r="2.5" fill="${INK}"/><circle cx="56" cy="24" r="2.5" fill="${INK}"/><path d="M50 27 L66 31 L50 33 Z" fill="#ff8c2a"/>` +
      `<circle cx="44" cy="34" r="1.8" fill="${INK}"/><circle cx="50" cy="36" r="1.8" fill="${INK}"/><circle cx="56" cy="34" r="1.8" fill="${INK}"/>` +
      `<circle cx="50" cy="58" r="2.5" fill="${INK}"/><circle cx="50" cy="70" r="2.5" fill="${INK}"/>` +
      '<path d="M34 41 Q50 49 66 41" stroke="#d62828" stroke-width="8" fill="none"/><path d="M60 45 L64 60" stroke="#d62828" stroke-width="7" stroke-linecap="round"/>' +
      `<rect x="36" y="2" width="28" height="14" fill="${INK}"/><rect x="30" y="14" width="40" height="5" rx="2" fill="${INK}"/>`
  },
  {
    id: 'pandoro', label: 'Pandoro', tags: 'natale dolce pandoro', cat: 'natale', w: 90, viewBox: '0 0 100 100',
    svg: `<path d="M20 90 L26 40 Q28 22 50 20 Q72 22 74 40 L80 90 Z" fill="#e8b04b" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M36 88 L40 28 M50 88 V22 M64 88 L60 28" stroke="#c98a2a" stroke-width="3" fill="none"/>' +
      '<path d="M30 38 Q38 30 50 32 Q62 30 70 38" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="32" cy="34" r="2" fill="#fff"/><circle cx="46" cy="26" r="2" fill="#fff"/><circle cx="60" cy="28" r="2" fill="#fff"/><circle cx="70" cy="36" r="2" fill="#fff"/>' +
      `<rect x="16" y="88" width="68" height="8" rx="3" fill="#d9a35b" stroke="${INK}" stroke-width="2.5"/>`
  },
  {
    id: 'panettone', label: 'Panettone', tags: 'natale dolce panettone', cat: 'natale', w: 90, viewBox: '0 0 100 100',
    svg: `<path d="M22 52 Q20 16 50 14 Q80 16 78 52 Z" fill="#b0702f" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M22 52 L26 92 H74 L78 52 Z" fill="#e8d9b0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M33 54 L36 90 M45 54 L46 90 M55 54 L54 90 M67 54 L64 90" stroke="#c9b989" stroke-width="3"/>' +
      '<path d="M36 32 Q42 26 48 32 M54 26 Q60 20 66 26" stroke="#8a5a32" stroke-width="2.5" fill="none"/>' +
      '<circle cx="40" cy="42" r="3" fill="#e33"/><circle cx="58" cy="38" r="2.5" fill="#2bb24c"/><circle cx="50" cy="46" r="2.5" fill="#ff8c2a"/>'
  },
  {
    id: 'calza', label: 'Calza della Befana', tags: 'natale befana calza epifania', cat: 'natale', w: 70, viewBox: '0 0 80 110',
    svg: `<path d="M24 16 V64 Q24 82 40 90 L52 96 Q66 100 70 88 Q72 78 60 74 Q56 72 56 64 V16 Z" fill="#d62828" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M56 74 Q68 78 68 88 Q66 96 56 95 Q60 84 56 74 Z" fill="#fff" stroke="#a11" stroke-width="2"/>' +
      '<circle cx="38" cy="80" r="6" fill="#2bb24c" stroke="#1e7a30" stroke-width="2"/>' +
      `<rect x="20" y="4" width="40" height="14" rx="5" fill="#fff" stroke="${INK}" stroke-width="3"/>`
  },
  {
    id: 'renna', label: 'Renna', tags: 'natale animale renna rudolph', cat: 'natale', w: 110, viewBox: '0 0 120 110',
    svg: '<path d="M90 28 Q84 12 74 8 M84 16 L74 18 M88 22 L80 26 M98 26 Q100 10 110 6 M102 14 L112 14" stroke="#8a5a32" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '<path d="M42 84 V104 M52 86 V106 M70 86 V106 M80 84 V104" stroke="#8a5a32" stroke-width="5" stroke-linecap="round"/>' +
      `<ellipse cx="30" cy="62" rx="5" ry="7" fill="#c99a63" stroke="${INK}" stroke-width="2.5"/>` +
      '<path d="M88 48 L76 66" stroke="#a8703c" stroke-width="14" stroke-linecap="round"/>' +
      `<ellipse cx="58" cy="70" rx="30" ry="20" fill="#a8703c" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="95" cy="40" r="14" fill="#a8703c" stroke="${INK}" stroke-width="3"/>` +
      `<ellipse cx="105" cy="46" rx="8" ry="6" fill="#c99a63" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="110" cy="43" r="4.5" fill="#e33" stroke="${INK}" stroke-width="2"/><circle cx="93" cy="36" r="2.5" fill="${INK}"/>`
  },
  {
    id: 'pallina', label: "Pallina dell'albero", tags: 'natale albero pallina ornamento', cat: 'natale', w: 60, viewBox: '0 0 70 90',
    svg: '<circle cx="35" cy="7" r="5" fill="none" stroke="#d4a72c" stroke-width="3"/>' +
      `<rect x="27" y="12" width="16" height="10" rx="2" fill="#d4a72c" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="35" cy="52" r="30" fill="#e33" stroke="${INK}" stroke-width="3"/>` +
      '<path d="M7 46 Q21 38 35 46 Q49 54 63 46" stroke="#ffd531" stroke-width="5" fill="none"/>' +
      '<circle cx="24" cy="64" r="3" fill="#fff"/><circle cx="35" cy="68" r="3" fill="#fff"/><circle cx="46" cy="64" r="3" fill="#fff"/>' +
      '<path d="M20 34 Q24 28 30 26" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.7"/>'
  },
  {
    id: 'campanella', label: 'Campanella', tags: 'natale campana bell', cat: 'natale', w: 60, viewBox: '0 0 80 90',
    svg: `<path d="M40 12 Q28 2 24 10 Q22 18 40 14 Q58 18 56 10 Q52 2 40 12 Z" fill="#d62828" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M40 14 Q22 18 20 44 Q18 58 12 64 H68 Q62 58 60 44 Q58 18 40 14 Z" fill="#f2c230" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="10" y="62" width="60" height="8" rx="4" fill="#d4a72c" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="40" cy="76" r="6" fill="#b8860b" stroke="${INK}" stroke-width="2.5"/>` +
      '<path d="M30 26 Q26 34 26 44" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>'
  },
  {
    id: 'fiocco', label: 'Fiocco di neve', tags: 'natale inverno neve fiocco', cat: 'natale', w: 70, viewBox: '0 0 100 100',
    svg: Array.from({ length: 6 }, (_, i) => {
      const a = (i * Math.PI) / 3
      const c = Math.cos(a), s = Math.sin(a)
      const bx = 50 + 26 * c, by = 50 + 26 * s
      const b1 = a + 0.6, b2 = a - 0.6
      return `<path d="M50 50 L${(50 + 42 * c).toFixed(1)} ${(50 + 42 * s).toFixed(1)} M${bx.toFixed(1)} ${by.toFixed(1)} L${(bx + 12 * Math.cos(b1)).toFixed(1)} ${(by + 12 * Math.sin(b1)).toFixed(1)} M${bx.toFixed(1)} ${by.toFixed(1)} L${(bx + 12 * Math.cos(b2)).toFixed(1)} ${(by + 12 * Math.sin(b2)).toFixed(1)}" stroke="#5aa7e0" stroke-width="5" stroke-linecap="round" fill="none"/>`
    }).join('') + '<circle cx="50" cy="50" r="7" fill="#b9dcff" stroke="#5aa7e0" stroke-width="3"/>'
  },
  {
    id: 'secchio', label: 'Secchio del latte', tags: 'fattoria latte secchio', cat: 'fattoria', w: 80, viewBox: '0 0 100 100',
    svg: '<path d="M18 30 Q50 -6 82 30" fill="none" stroke="#6e7882" stroke-width="4"/>' +
      `<path d="M18 30 L26 92 H74 L82 30 Z" fill="#b9c3ca" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M22 50 H78 M25 72 H75" stroke="#8f9aa4" stroke-width="3"/>' +
      `<ellipse cx="50" cy="30" rx="32" ry="8" fill="#d9e4ea" stroke="${INK}" stroke-width="3"/><ellipse cx="50" cy="30" rx="25" ry="5" fill="#fff"/>`
  },
  {
    id: 'bottiglia', label: 'Bottiglia di latte', tags: 'fattoria latte bottiglia', cat: 'fattoria', w: 50, viewBox: '0 0 60 120',
    svg: `<rect x="22" y="4" width="16" height="8" rx="2" fill="#d4a72c" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M24 12 V30 Q14 40 14 56 V108 Q14 114 20 114 H40 Q46 114 46 108 V56 Q46 40 36 30 V12 Z" fill="#eef4f8" stroke="${INK}" stroke-width="3"/>` +
      '<path d="M17 60 V106 Q17 111 22 111 H38 Q43 111 43 106 V60 Z" fill="#fff"/>' +
      `<rect x="16" y="72" width="28" height="20" rx="2" fill="#fff" stroke="#2a7fd4" stroke-width="2.5"/><ellipse cx="30" cy="82" rx="7" ry="5" fill="${INK}"/>`
  },
  {
    id: 'balla', label: 'Balla di fieno', tags: 'fattoria fieno balla', cat: 'fattoria', w: 100, viewBox: '0 0 120 80',
    svg: '<path d="M16 20 l-9 -6 M104 20 l9 -6 M16 66 l-9 6 M104 66 l9 6" stroke="#c9a86b" stroke-width="3" stroke-linecap="round"/>' +
      `<circle cx="60" cy="44" r="34" fill="#e8c56b" stroke="${INK}" stroke-width="3"/>` +
      '<circle cx="60" cy="44" r="24" fill="none" stroke="#c9a86b" stroke-width="3"/><circle cx="60" cy="44" r="14" fill="none" stroke="#c9a86b" stroke-width="3"/><circle cx="60" cy="44" r="5" fill="none" stroke="#c9a86b" stroke-width="3"/>'
  },
  {
    id: 'trattore', label: 'Trattore', tags: 'fattoria trattore veicolo', cat: 'fattoria', w: 130, viewBox: '0 0 140 100',
    svg: `<rect x="70" y="22" width="6" height="24" fill="#6e7882" stroke="${INK}" stroke-width="2"/>` +
      `<path d="M22 34 L26 14 H58 L62 34 Z" fill="#d62828" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M30 30 L33 18 H52 L55 30 Z" fill="#a8e4ff" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M16 66 L20 34 H62 L66 44 H120 Q126 44 126 52 L128 66 Z" fill="#d62828" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<circle cx="40" cy="72" r="24" fill="#3a3f36" stroke="${INK}" stroke-width="3"/><circle cx="40" cy="72" r="10" fill="#d9dde3" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="112" cy="80" r="14" fill="#3a3f36" stroke="${INK}" stroke-width="3"/><circle cx="112" cy="80" r="6" fill="#d9dde3" stroke="${INK}" stroke-width="2.5"/>`
  },
  {
    id: 'formaggio', label: 'Formaggio', tags: 'cibo formaggio cheese', cat: 'cibo', w: 90, viewBox: '0 0 110 80',
    svg: `<path d="M10 44 L96 16 Q104 14 104 22 L104 40 Z" fill="#ffd531" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M10 44 L104 40 V62 Q104 68 96 68 L18 72 Q10 72 10 64 Z" fill="#f5c84c" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<circle cx="40" cy="56" r="6" fill="#e0a825"/><circle cx="66" cy="53" r="4.5" fill="#e0a825"/><circle cx="86" cy="51" r="3.5" fill="#e0a825"/><ellipse cx="60" cy="30" rx="7" ry="3.5" fill="#e0a825"/>'
  },
  {
    id: 'posate', label: 'Forchetta e coltello', tags: 'cibo posate forchetta coltello', cat: 'cibo', w: 70, viewBox: '0 0 80 110',
    svg: '<path d="M18 6 V26 M26 6 V26 M34 6 V26" stroke="#b9c3ca" stroke-width="5" stroke-linecap="round"/>' +
      `<path d="M15 26 Q26 38 37 26 L34 44 H18 Z" fill="#b9c3ca" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<rect x="22" y="42" width="8" height="62" rx="4" fill="#b9c3ca" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M56 6 Q66 18 64 42 H52 V10 Q52 6 56 6 Z" fill="#d9e4ea" stroke="${INK}" stroke-width="2.5"/>` +
      `<rect x="52" y="42" width="8" height="62" rx="4" fill="#b9c3ca" stroke="${INK}" stroke-width="2.5"/>`
  },
  {
    id: 'hamburger', label: 'Hamburger', tags: 'cibo hamburger panino', cat: 'cibo', w: 100, viewBox: '0 0 110 80',
    svg: `<path d="M12 56 H98 L96 68 Q94 74 86 74 H24 Q16 74 14 68 Z" fill="#e8b04b" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="12" y="44" width="86" height="12" rx="6" fill="#6b4a2a" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M12 40 H98 L92 48 L80 42 L60 48 L40 42 L24 48 Z" fill="#ffd531" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<path d="M10 32 H100 V36 Q90 44 80 36 Q70 44 60 36 Q50 44 40 36 Q30 44 20 36 Q14 40 10 36 Z" fill="#2bb24c" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M12 34 Q12 8 55 8 Q98 8 98 34 Z" fill="#e8b04b" stroke="${INK}" stroke-width="3"/>` +
      '<circle cx="35" cy="20" r="2.5" fill="#fff8ec"/><circle cx="55" cy="16" r="2.5" fill="#fff8ec"/><circle cx="75" cy="20" r="2.5" fill="#fff8ec"/>'
  },
  // giochi/film e simboli (more-objects)
  {
    id: 'dado', label: 'Dado', tags: 'gioco dado dadi', cat: 'giochi', w: 70, viewBox: '0 0 100 100',
    svg: `<rect x="10" y="10" width="80" height="80" rx="14" fill="#fff" stroke="${INK}" stroke-width="4"/>` +
      [[32, 32], [68, 32], [50, 50], [32, 68], [68, 68]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${INK}"/>`).join('')
  },
  {
    id: 'carte', label: 'Carte da gioco', tags: 'gioco carte poker asso', cat: 'giochi', w: 80, viewBox: '0 0 100 100',
    svg: `<g transform="rotate(-10 40 46)"><rect x="14" y="10" width="52" height="72" rx="6" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="20" y="16" width="40" height="60" rx="4" fill="none" stroke="#e33" stroke-width="2"/></g>` +
      `<g transform="rotate(8 60 54)"><rect x="34" y="18" width="52" height="72" rx="6" fill="#fff" stroke="${INK}" stroke-width="3"/>` +
      '<path d="M60 66 L48 54 Q44 46 50 42 Q56 40 60 46 Q64 40 70 42 Q76 46 72 54 Z" fill="#e33"/>' +
      '<circle cx="42" cy="26" r="3" fill="#e33"/><circle cx="78" cy="82" r="3" fill="#e33"/></g>'
  },
  { id: 'carrarmatino-rosso', label: 'Carrarmatino rosso', tags: 'gioco risiko carrarmatino rosso', cat: 'giochi', w: 60, viewBox: '0 0 80 60', svg: toyTank('#d62828') },
  { id: 'carrarmatino-blu', label: 'Carrarmatino blu', tags: 'gioco risiko carrarmatino blu', cat: 'giochi', w: 60, viewBox: '0 0 80 60', svg: toyTank('#2a7fd4') },
  {
    id: 'spada-laser', label: 'Spada laser', tags: 'gioco film spada laser sci-fi', cat: 'giochi', w: 40, viewBox: '0 0 50 160',
    svg: '<rect x="19" y="5" width="14" height="98" rx="7" fill="#ff5a5a" opacity="0.3"/>' +
      '<rect x="22" y="8" width="8" height="92" rx="4" fill="#ff5a5a"/><rect x="24" y="10" width="4" height="88" rx="2" fill="#fff"/>' +
      `<rect x="20" y="100" width="12" height="44" rx="3" fill="#9aa3ad" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M20 112 h12 M20 120 h12 M20 128 h12" stroke="${INK}" stroke-width="2"/><circle cx="26" cy="106" r="2.5" fill="#e33"/>`
  },
  {
    id: 'casco', label: 'Casco da astronauta', tags: 'gioco film astronauta casco spazio', cat: 'giochi', w: 80, viewBox: '0 0 100 100',
    svg: `<circle cx="14" cy="46" r="6" fill="#d9dde3" stroke="${INK}" stroke-width="2.5"/><circle cx="86" cy="46" r="6" fill="#d9dde3" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="50" cy="46" r="36" fill="#fff" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M26 40 Q26 24 50 24 Q74 24 74 40 Q74 58 50 60 Q26 58 26 40 Z" fill="#2a3f5f" stroke="${INK}" stroke-width="3"/>` +
      '<path d="M34 34 Q40 28 48 28" stroke="#9fd3f0" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      `<rect x="28" y="78" width="44" height="12" rx="5" fill="#d9dde3" stroke="${INK}" stroke-width="3"/>`
  },
  {
    id: 'bacchetta', label: 'Bacchetta magica', tags: 'gioco film bacchetta magica fata', cat: 'giochi', w: 50, viewBox: '0 0 80 120',
    svg: '<path d="M40 114 L52 44" stroke="#6b4a2a" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M52 44 L56 26" stroke="#fff" stroke-width="8" stroke-linecap="round"/>' +
      star(56, 20, 14, '#ffd531') +
      '<path d="M20 24 v12 M14 30 h12 M68 44 v12 M62 50 h12 M24 66 v10 M19 71 h10" stroke="#ffd531" stroke-width="3" stroke-linecap="round"/>'
  },
  {
    id: 'cappello-mago', label: 'Cappello da mago', tags: 'gioco film mago cappello stregone', cat: 'giochi', w: 90, viewBox: '0 0 110 110',
    svg: `<path d="M32 78 Q48 40 50 18 Q52 6 66 8 Q60 14 62 24 Q70 48 78 78 Z" fill="#2a5fd4" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M56 34 a8 8 0 1 0 8 10 a6 6 0 1 1 -8 -10 Z" fill="#ffd531"/>' +
      star(48, 56, 7, '#ffd531') + star(64, 66, 6, '#ffd531') +
      `<ellipse cx="55" cy="80" rx="44" ry="12" fill="#2a5fd4" stroke="${INK}" stroke-width="3"/>`
  },
  { id: 'pillola-rossa', label: 'Pillola rossa', tags: 'gioco film matrix pillola rossa', cat: 'giochi', w: 60, viewBox: '0 0 90 50', svg: pill('#d62828') },
  { id: 'pillola-blu', label: 'Pillola blu', tags: 'gioco film matrix pillola blu', cat: 'giochi', w: 60, viewBox: '0 0 90 50', svg: pill('#2a7fd4') },
  {
    id: 'note', label: 'Note musicali', tags: 'musica note canto', cat: 'simboli', w: 70, viewBox: '0 0 90 90',
    svg: `<path d="M30 68 V18 M66 62 V12" stroke="${INK}" stroke-width="5"/>` +
      `<path d="M28 18 L68 12 L68 22 L28 28 Z" fill="${INK}"/>` +
      `<ellipse cx="24" cy="68" rx="9" ry="7" transform="rotate(-20 24 68)" fill="${INK}"/><ellipse cx="60" cy="62" rx="9" ry="7" transform="rotate(-20 60 62)" fill="${INK}"/>`
  },
  {
    id: 'zzz', label: 'zZz', tags: 'sonno dormire zzz', cat: 'simboli', w: 80, viewBox: '0 0 100 80',
    svg: `<text x="12" y="72" style="font-family:Impact,'Arial Black',sans-serif" font-size="30" font-weight="900" fill="#5a7fd4" stroke="${INK}" stroke-width="1.5">z</text>` +
      `<text x="38" y="52" style="font-family:Impact,'Arial Black',sans-serif" font-size="38" font-weight="900" fill="#5a7fd4" stroke="${INK}" stroke-width="1.5">Z</text>` +
      `<text x="66" y="30" style="font-family:Impact,'Arial Black',sans-serif" font-size="46" font-weight="900" fill="#5a7fd4" stroke="${INK}" stroke-width="1.5">Z</text>`
  },
  {
    id: 'esclamativo', label: 'Punto esclamativo', tags: 'scritta fumetto esclamativo', cat: 'simboli', w: 40, viewBox: '0 0 50 100',
    svg: `<path d="M18 6 Q25 2 32 6 L29 62 Q25 66 21 62 Z" fill="#ffd531" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<circle cx="25" cy="82" r="9" fill="#ffd531" stroke="${INK}" stroke-width="3"/>`
  },
  {
    id: 'interrogativo', label: 'Punto interrogativo', tags: 'scritta fumetto interrogativo domanda', cat: 'simboli', w: 50, viewBox: '0 0 60 100',
    svg: `<path d="M14 26 Q14 6 32 6 Q50 6 50 24 Q50 38 34 42 L32 58" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>` +
      '<path d="M14 26 Q14 6 32 6 Q50 6 50 24 Q50 38 34 42 L32 58" fill="none" stroke="#ffd531" stroke-width="10" stroke-linecap="round"/>' +
      `<circle cx="32" cy="82" r="9" fill="#ffd531" stroke="${INK}" stroke-width="3"/>`
  },
  {
    id: 'lampadina', label: 'Lampadina', tags: 'idea luce lampadina', cat: 'simboli', w: 60, viewBox: '0 0 70 100',
    svg: '<path d="M10 14 L4 8 M60 14 L66 8 M6 40 H2 M64 40 H68" stroke="#ffd531" stroke-width="4" stroke-linecap="round"/>' +
      `<circle cx="35" cy="36" r="26" fill="#fff6b8" stroke="${INK}" stroke-width="3"/>` +
      '<path d="M28 44 Q35 30 42 44 M30 44 V52 M40 44 V52" stroke="#d4a72c" stroke-width="2.5" fill="none"/>' +
      `<rect x="26" y="60" width="18" height="8" rx="2" fill="#9aa3ad" stroke="${INK}" stroke-width="2.5"/><rect x="27" y="68" width="16" height="6" rx="2" fill="#9aa3ad" stroke="${INK}" stroke-width="2.5"/><rect x="28" y="74" width="14" height="6" rx="2" fill="#9aa3ad" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="35" cy="84" r="4" fill="#6e7882" stroke="${INK}" stroke-width="2"/>`
  },
  {
    id: 'teschio-ossa', label: 'Teschio con le ossa', tags: 'pirata teschio ossa pericolo', cat: 'simboli', w: 90, viewBox: '0 0 110 100',
    svg: [24, -24].map(a => `<g transform="rotate(${a} 55 62)"><rect x="15" y="57" width="80" height="10" rx="5" fill="#efe6cf" stroke="${INK}" stroke-width="2.5"/>` +
      [[15, 57], [15, 67], [95, 57], [95, 67]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#efe6cf" stroke="${INK}" stroke-width="2.5"/>`).join('') + '</g>').join('') +
      `<path d="M55 18 Q28 18 28 44 Q28 58 38 64 L38 74 Q38 80 46 80 H64 Q72 80 72 74 L72 64 Q82 58 82 44 Q82 18 55 18 Z" fill="#efe6cf" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="44" cy="44" r="7" fill="${INK}"/><circle cx="66" cy="44" r="7" fill="${INK}"/><path d="M55 52 L51 60 H59 Z" fill="${INK}"/>` +
      `<path d="M46 70 V78 M55 70 V80 M64 70 V78" stroke="${INK}" stroke-width="2.5"/>`
  },
  {
    id: 'fuoco', label: 'Fuoco', tags: 'fiamma fuoco incendio', cat: 'simboli', w: 70, viewBox: '0 0 80 100',
    svg: `<path d="M40 4 Q54 24 62 38 Q74 58 62 78 Q52 94 40 94 Q28 94 18 78 Q6 58 18 38 Q22 30 26 22 Q30 32 34 36 Q36 20 40 4 Z" fill="#ff8c2a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M40 40 Q50 54 48 68 Q46 82 40 84 Q34 82 32 68 Q30 54 40 40 Z" fill="#ffd531"/>' +
      '<path d="M40 62 Q44 70 40 78 Q36 70 40 62 Z" fill="#fff6b8"/>'
  },
  {
    id: 'fumo', label: 'Nuvola di fumo', tags: 'fumo nuvola sbuffo', cat: 'simboli', w: 90, viewBox: '0 0 110 80',
    svg: `<path d="M14 58 Q6 44 18 36 Q16 22 32 20 Q40 8 56 12 Q72 6 78 20 Q94 22 92 36 Q102 46 92 56 Q88 66 74 64 H30 Q18 66 14 58 Z" fill="#cfd7de" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M36 40 Q44 34 52 40 M60 46 Q68 40 76 46" stroke="#9aa3ad" stroke-width="3" fill="none"/>' +
      `<circle cx="100" cy="66" r="6" fill="#cfd7de" stroke="${INK}" stroke-width="2.5"/>`
  },
  // veicoli generici, senza modelli o marchi (more-objects)
  {
    id: 'utilitaria', label: 'Utilitaria', tags: 'veicolo auto macchina utilitaria', cat: 'veicoli', w: 120, viewBox: '0 0 140 70',
    svg: `<path d="M10 48 L14 34 Q16 28 24 26 L40 24 Q48 12 62 12 H88 Q100 12 108 24 L124 28 Q132 30 132 40 L132 48 Z" fill="#2bb24c" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M46 24 Q52 16 62 16 H74 V24 Z" fill="#a8e4ff" stroke="${INK}" stroke-width="2.5"/><path d="M80 16 H88 Q96 16 102 24 H80 Z" fill="#a8e4ff" stroke="${INK}" stroke-width="2.5"/>` +
      `<rect x="126" y="32" width="6" height="6" rx="2" fill="#ffd531" stroke="${INK}" stroke-width="2"/>` +
      `<circle cx="36" cy="50" r="12" fill="#3a3f36" stroke="${INK}" stroke-width="3"/><circle cx="36" cy="50" r="5" fill="#d9dde3" stroke="${INK}" stroke-width="2"/>` +
      `<circle cx="108" cy="50" r="12" fill="#3a3f36" stroke="${INK}" stroke-width="3"/><circle cx="108" cy="50" r="5" fill="#d9dde3" stroke="${INK}" stroke-width="2"/>`
  },
  {
    id: 'auto-corsa', label: 'Auto da corsa', tags: 'veicolo auto corsa formula', cat: 'veicoli', w: 130, viewBox: '0 0 150 60',
    svg: `<rect x="132" y="16" width="14" height="5" rx="2" fill="#a11" stroke="${INK}" stroke-width="2.5"/><rect x="138" y="21" width="4" height="8" fill="#a11" stroke="${INK}" stroke-width="2"/>` +
      `<path d="M6 40 L10 30 L36 26 Q48 14 66 14 H84 Q96 14 104 24 L136 28 L146 36 L146 42 H6 Z" fill="#e33" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M52 24 Q60 16 70 16 H80 Q88 16 92 24 Z" fill="#2a3f5f" stroke="${INK}" stroke-width="2.5"/>` +
      '<path d="M20 32 H120" stroke="#fff" stroke-width="4"/><circle cx="70" cy="33" r="7" fill="#fff" stroke="${INK}" stroke-width="2"/>' +
      `<circle cx="34" cy="44" r="12" fill="#3a3f36" stroke="${INK}" stroke-width="3"/><circle cx="34" cy="44" r="5" fill="#d9dde3" stroke="${INK}" stroke-width="2"/>` +
      `<circle cx="116" cy="44" r="12" fill="#3a3f36" stroke="${INK}" stroke-width="3"/><circle cx="116" cy="44" r="5" fill="#d9dde3" stroke="${INK}" stroke-width="2"/>`
  },
  {
    id: 'barca-vela', label: 'Barca a vela', tags: 'veicolo barca vela mare', cat: 'veicoli', w: 90, viewBox: '0 0 110 110',
    svg: `<rect x="52" y="6" width="5" height="72" fill="#6b4a2a" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M57 10 Q88 40 92 74 H57 Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M50 14 Q24 44 20 74 H50 Z" fill="#e33" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M54 6 L66 10 L54 14 Z" fill="#e33"/>' +
      `<path d="M14 78 H96 L84 96 H26 Z" fill="#8a5a32" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M6 102 Q16 96 26 102 Q36 108 46 102 Q56 96 66 102 Q76 108 86 102 Q96 96 104 102" stroke="#5aa7e0" stroke-width="4" fill="none" stroke-linecap="round"/>'
  },
  {
    id: 'motoscafo', label: 'Motoscafo', tags: 'veicolo barca motoscafo mare', cat: 'veicoli', w: 120, viewBox: '0 0 140 70',
    svg: `<rect x="4" y="30" width="8" height="12" rx="2" fill="#6e7882" stroke="${INK}" stroke-width="2"/>` +
      `<path d="M8 40 L20 34 H110 Q126 34 134 26 L132 44 Q128 52 116 52 H24 Q12 52 8 44 Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M12 44 H130" stroke="#e33" stroke-width="5"/>' +
      `<rect x="30" y="28" width="40" height="6" rx="3" fill="#d9dde3" stroke="${INK}" stroke-width="2"/>` +
      `<path d="M78 34 L86 22 H98 L94 34 Z" fill="#a8e4ff" stroke="${INK}" stroke-width="2.5"/>` +
      '<path d="M4 60 Q14 54 24 60 M116 60 Q126 54 136 60" stroke="#5aa7e0" stroke-width="4" fill="none" stroke-linecap="round"/>'
  },
  {
    id: 'veliero', label: 'Veliero', tags: 'veicolo barca vela nave veliero', cat: 'veicoli', w: 140, viewBox: '0 0 160 130',
    svg: `<rect x="52" y="10" width="5" height="78" fill="#6b4a2a" stroke="${INK}" stroke-width="2.5"/><rect x="102" y="16" width="5" height="72" fill="#6b4a2a" stroke="${INK}" stroke-width="2.5"/>` +
      '<path d="M54 10 L68 14 L54 18 Z" fill="#e33"/>' +
      `<path d="M30 20 H78 Q74 34 78 44 H30 Q34 34 30 20 Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M32 50 H76 Q72 62 76 74 H32 Q36 62 32 50 Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M82 26 H126 Q122 38 126 50 H82 Q86 38 82 26 Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M84 56 H124 Q120 66 124 78 H84 Q88 66 84 56 Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/>` +
      '<path d="M144 92 L158 84" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/>' +
      `<rect x="14" y="86" width="132" height="8" rx="3" fill="#8a5a32" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M16 94 H144 L130 114 H30 Z" fill="#6b4a2a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M10 122 Q22 116 34 122 Q46 128 58 122 Q70 116 82 122 Q94 128 106 122 Q118 116 130 122 Q142 128 152 122" stroke="#5aa7e0" stroke-width="4" fill="none" stroke-linecap="round"/>'
  },
  {
    id: 'aereo', label: 'Aereo di linea', tags: 'veicolo aereo linea volo', cat: 'veicoli', w: 140, viewBox: '0 0 160 70',
    svg: `<path d="M76 26 L64 12 L74 12 L92 24 Z" fill="#b9c3ca" stroke="${INK}" stroke-width="2"/>` +
      `<path d="M18 26 L8 8 L26 10 L34 24 Z" fill="#e33" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M10 36 Q10 28 22 26 L120 22 Q140 22 150 30 Q140 38 120 38 L22 40 Q10 40 10 36 Z" fill="#fff" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M70 30 L48 56 L64 56 L92 32 Z" fill="#d9dde3" stroke="${INK}" stroke-width="2.5"/>` +
      `<rect x="58" y="40" width="18" height="9" rx="4" fill="#9aa3ad" stroke="${INK}" stroke-width="2"/>` +
      [[40, 30], [52, 29], [64, 29], [76, 28], [88, 28], [100, 27]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${INK}"/>`).join('') +
      '<path d="M132 26 Q140 26 144 30 L132 30 Z" fill="#2a3f5f"/>'
  },
  {
    id: 'biplano', label: 'Biplano', tags: 'veicolo aereo biplano volo', cat: 'veicoli', w: 110, viewBox: '0 0 130 80',
    svg: `<path d="M22 34 L10 22 L26 24 L32 32 Z" fill="#e33" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M20 34 L96 30 Q112 30 118 36 Q112 42 96 42 L20 40 Z" fill="#ffd531" stroke="${INK}" stroke-width="3"/>` +
      `<circle cx="70" cy="26" r="5" fill="#c99a63" stroke="${INK}" stroke-width="2"/>` +
      `<rect x="30" y="14" width="70" height="8" rx="4" fill="#e33" stroke="${INK}" stroke-width="2.5"/><rect x="34" y="44" width="66" height="8" rx="4" fill="#e33" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M40 22 V44 M90 22 V44" stroke="${INK}" stroke-width="3"/>` +
      `<ellipse cx="120" cy="36" rx="3" ry="14" fill="#6e7882" stroke="${INK}" stroke-width="2"/><circle cx="118" cy="36" r="3" fill="${INK}"/>` +
      `<path d="M56 42 L60 55 M70 42 L60 55" stroke="${INK}" stroke-width="2.5"/><circle cx="60" cy="62" r="7" fill="#3a3f36" stroke="${INK}" stroke-width="2.5"/>`
  },
  {
    id: 'elicottero', label: 'Elicottero', tags: 'veicolo elicottero volo', cat: 'veicoli', w: 120, viewBox: '0 0 150 80',
    svg: `<rect x="20" y="8" width="110" height="5" rx="2.5" fill="#6e7882" stroke="${INK}" stroke-width="2"/><rect x="72" y="13" width="6" height="10" fill="#6e7882" stroke="${INK}" stroke-width="2"/>` +
      `<path d="M38 40 L8 34 L8 44 L38 50 Z" fill="#2bb24c" stroke="${INK}" stroke-width="2.5"/>` +
      `<circle cx="8" cy="39" r="8" fill="none" stroke="${INK}" stroke-width="3"/><path d="M8 31 V47 M0 39 H16" stroke="${INK}" stroke-width="2.5"/>` +
      `<ellipse cx="70" cy="44" rx="34" ry="22" fill="#2bb24c" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M84 32 Q100 36 102 46 Q96 52 84 52 Z" fill="#a8e4ff" stroke="${INK}" stroke-width="2.5"/>` +
      `<path d="M46 66 H96 M52 60 L48 66 M88 60 L92 66" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`
  },
  {
    id: 'mongolfiera', label: 'Mongolfiera', tags: 'veicolo mongolfiera pallone volo', cat: 'veicoli', w: 100, viewBox: '0 0 110 140',
    svg: `<path d="M55 6 Q92 6 96 44 Q98 70 68 92 L42 92 Q12 70 14 44 Q18 6 55 6 Z" fill="#e33" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M55 6 Q40 40 46 92 M55 6 Q70 40 64 92 M55 6 V92" stroke="#ffd531" stroke-width="5" fill="none"/>' +
      `<path d="M46 92 L48 108 M64 92 L62 108" stroke="#6b4a2a" stroke-width="2.5"/>` +
      `<rect x="42" y="108" width="26" height="20" rx="4" fill="#8a5a32" stroke="${INK}" stroke-width="3"/>` +
      '<path d="M42 116 H68 M50 108 V128 M60 108 V128" stroke="#6b4a2a" stroke-width="2"/>'
  }
]

// Cappelli e occhiali degli slot della mucca, ritagliati attorno al disegno (coordinate della testa, ~1 px per unità)
const HAT_BOX = { natale: '62 -52 212 110', baseball: '70 -14 222 80', vichingo: '30 -28 240 90', tricorno: '14 -34 248 106', cowboy: '20 -24 260 94', corona: '96 -38 108 70', festa: '108 -72 84 108' }
const GLASSES_BOX = { matrix: '66 58 170 48', sole: '66 54 170 54', aviatore: '66 54 170 58', vampiro: '66 70 170 56', benda: '68 34 170 90' }
// Corna e colli: ritaglio nelle coordinate della testa (corna) e del corpo (colli)
const HORNS_BOX = { alce: '36 -28 228 62', renna: '54 -46 192 80', ariete: '28 -12 244 104', unicorno: '132 -64 36 94', diavolo: '80 -36 140 72', triceratopo: '58 -58 184 94', parabole: '56 -54 188 90', 'antenne-tv': '80 -66 140 92', insetto: '76 -54 148 80', candeline: '98 -52 104 86', carote: '82 -72 136 106', banane: '70 -60 160 94', forchette: '76 -56 148 92', lampadine: '76 -50 148 84', gelato: '84 -50 132 86' }
const NECK_BOX = { hawaii: '66 172 168 64', sciarpa: '64 170 172 150', campanaccio: '76 178 148 112', papillon: '112 204 76 48', cravatta: '124 208 52 124', collare: '70 176 160 56', catena: '70 178 160 84' }
const boxWidth = vb => Number(vb.split(' ')[2])
const capital = s => s[0].toUpperCase() + s.slice(1)

export const OBJECTS = [
  ...DRAWN.map(o => ({ ...o, svg: svg(o.viewBox, o.svg) })),
  ...HATS.filter(h => HAT_BOX[h.id]).map(h => ({ id: 'cappello-' + h.id, label: capital(h.label), tags: 'cappello testa', cat: 'accessori', w: boxWidth(HAT_BOX[h.id]), svg: svg(HAT_BOX[h.id], h.svg) })),
  ...GLASSES.filter(g => GLASSES_BOX[g.id]).map(g => {
    const l = lensOf(g.id, null)
    // niente id nei disegni: più copie dello stesso oggetto duplicherebbero il gradiente specchio → tinta piatta
    const art = g.svg(l.color, l.alpha).replace(/<defs>[^]*?<\/defs>/, '').replace('url(#mirror)', '#9fd3f0')
    return { id: 'occhiali-' + g.id, label: capital(g.label), tags: 'occhiali lenti vista', cat: 'accessori', w: boxWidth(GLASSES_BOX[g.id]), svg: svg(GLASSES_BOX[g.id], art) }
  }),
  ...HORNS.filter(h => HORNS_BOX[h.id]).map(h => ({ id: 'corna-' + h.id, label: capital(h.label), tags: 'corna testa', cat: 'accessori', w: boxWidth(HORNS_BOX[h.id]), svg: svg(HORNS_BOX[h.id], h.svg) })),
  ...NECKS.filter(n => NECK_BOX[n.id]).map(n => ({ id: 'collo-' + n.id, label: capital(n.label), tags: 'collo accessorio', cat: 'accessori', w: boxWidth(NECK_BOX[n.id]), svg: svg(NECK_BOX[n.id], n.svg) }))
]

export const objectById = id => OBJECTS.find(o => o.id === id)

// Ricerca: minuscole e senza accenti, su nome e sinonimi; cat null/omessa = tutte le categorie
const fold = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
export function searchObjects(query, cat) {
  const q = fold(query.trim())
  return OBJECTS.filter(o => (!cat || o.cat === cat) && (!q || fold(o.label + ' ' + (o.tags || '')).includes(q)))
}

// Mucca come oggetto: 377,5 px di larghezza al 100% (302 px all'80%, la misura di design), viewBox 300×358
export const COW = 'mucca'
export const COW_DEFAULT_SIZE = 80
const COW_RATIO = 358 / 300
export const cowWidthAt = s => 377.5 * s / 100
// appoggiata in basso al centro, come prima che la mucca diventasse un oggetto
export const defaultCow = (s = COW_DEFAULT_SIZE) => ({ id: COW, x: 180, y: Math.round(640 - cowWidthAt(s) * COW_RATIO / 2), s, r: 0, f: 0 })
export const cowHeightAt = s => cowWidthAt(s) * COW_RATIO

export const MAX_OBJECTS = 20
const clampInt = (v, min, max, def) => {
  const n = parseInt(v, 10)
  return Number.isNaN(n) ? def : Math.max(min, Math.min(max, n))
}
export const sizeLimits = id => id === COW ? [20, 150] : [20, 300]
// Un oggetto validato: id noto, centro dentro lo stage, scala e rotazione nei limiti
export function clampObject(o) {
  const [min, max] = sizeLimits(o.id)
  return {
    id: o.id,
    x: clampInt(o.x, 0, 360, 180),
    y: clampInt(o.y, 0, 640, 320),
    s: clampInt(o.s, min, max, o.id === COW ? COW_DEFAULT_SIZE : 100),
    r: clampInt(o.r, -180, 180, 0),
    f: o.f === 1 || o.f === '1' || o.f === true ? 1 : 0
  }
}

// Param `obj`: "id.x.y.s.r.f~…" dal fondo al davanti. size = param `size` dei link precedenti (solo senza obj)
export function parseObjects(param, size) {
  const list = []
  let cow = false
  for (const part of String(param ?? '').split('~')) {
    const [id, x, y, s, r, f] = part.split('.')
    if (id === COW ? cow : !objectById(id)) continue
    if (id !== COW && list.length - (cow ? 1 : 0) >= MAX_OBJECTS) continue
    if (id === COW) cow = true
    list.push(clampObject({ id, x, y, s, r, f }))
  }
  if (!cow) {
    const s = param ? COW_DEFAULT_SIZE : clampInt(size, 20, 150, COW_DEFAULT_SIZE)
    list.unshift(defaultCow(s))
  }
  return list
}

// null quando la scena è solo la mucca di default: il param si omette
export function serializeObjects(list) {
  const d = defaultCow()
  if (list.length === 1 && ['x', 'y', 's', 'r', 'f'].every(k => list[0][k] === d[k])) return null
  return list.map(o => [o.id, Math.round(o.x), Math.round(o.y), Math.round(o.s), Math.round(o.r), o.f ? 1 : 0].join('.')).join('~')
}
