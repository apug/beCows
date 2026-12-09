// Archivio degli oggetti della scena e param `obj`.
// Ogni oggetto è un SVG con viewBox ritagliato sul disegno; `w` è la larghezza di design in px dello stage (al 100%).
// La mucca è l'oggetto speciale `mucca`: il suo disegno viene da cow.js, qui ci sono solo posizione e limiti.
import { HATS, GLASSES, lensOf } from './cow.js'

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

const DRAWN = [
  {
    id: 'pizza', label: 'Pizza', tags: 'cibo fetta', w: 90, viewBox: '0 0 100 100',
    svg: '<path d="M10 14 Q50 -2 90 14 L50 96 Z" fill="#f5c84c" stroke="#c98a2a" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M8 12 Q50 -6 92 12 L88 22 Q50 6 12 22 Z" fill="#d89040"/>' +
      '<circle cx="40" cy="34" r="8" fill="#c8342b"/><circle cx="62" cy="40" r="7" fill="#c8342b"/><circle cx="50" cy="62" r="6" fill="#c8342b"/><circle cx="30" cy="22" r="3" fill="#2e8b3a"/><circle cx="66" cy="24" r="3" fill="#2e8b3a"/>'
  },
  {
    id: 'ciambella', label: 'Ciambella', tags: 'cibo dolce donut', w: 80, viewBox: '0 0 100 100',
    // buco vero (evenodd): attraverso si vede la scena
    svg: '<path fill-rule="evenodd" d="M50 6 a44 44 0 1 0 0.01 0 Z M50 36 a14 14 0 1 0 0.01 0 Z" fill="#d9a35b"/>' +
      '<path fill-rule="evenodd" d="M50 10 a38 38 0 1 0 0.01 0 Z M50 32 a18 18 0 1 0 0.01 0 Z" fill="#ff8fc0"/>' +
      [[30, 24, '#fff'], [62, 20, '#ffe14d'], [76, 46, '#2a7fd4'], [24, 58, '#2bb24c'], [56, 76, '#fff'], [72, 66, '#ffe14d'], [34, 36, '#2a7fd4']]
        .map(([x, y, c]) => `<rect x="${x}" y="${y}" width="8" height="3" rx="1.5" fill="${c}" transform="rotate(${x * 7} ${x + 4} ${y + 1.5})"/>`).join('')
  },
  {
    id: 'birra', label: 'Boccale di birra', tags: 'bevanda bere pinta', w: 80, viewBox: '0 0 100 110',
    svg: '<path d="M70 38 Q96 38 96 62 Q96 86 70 86" fill="none" stroke="#d9e4ea" stroke-width="10"/>' +
      '<rect x="14" y="30" width="58" height="74" rx="6" fill="#f2a81d" stroke="#d9e4ea" stroke-width="6"/>' +
      '<path d="M26 44 V94 M40 44 V94 M54 44 V94" stroke="#ffd36b" stroke-width="4"/>' +
      '<path d="M10 34 Q10 14 26 18 Q32 4 46 12 Q58 2 66 16 Q80 14 76 34 Z" fill="#fff" stroke="#d9e4ea" stroke-width="3"/>'
  },
  {
    id: 'cuore', label: 'Cuore', tags: 'amore love', w: 70, viewBox: '0 0 100 90',
    svg: `<path d="M50 86 L10 46 Q-4 28 10 14 Q28 -2 50 22 Q72 -2 90 14 Q104 28 90 46 Z" fill="#e33" stroke="${INK}" stroke-width="3"/><path d="M22 22 Q30 16 36 22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>`
  },
  {
    id: 'stella', label: 'Stella', tags: 'star', w: 70, viewBox: '0 0 100 100',
    svg: `<polygon points="${Array.from({ length: 10 }, (_, i) => {
      const a = -Math.PI / 2 + (i / 10) * 2 * Math.PI
      const r = i % 2 ? 20 : 48
      return `${(50 + r * Math.cos(a)).toFixed(1)},${(54 + r * Math.sin(a)).toFixed(1)}`
    }).join(' ')}" fill="#ffd531" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`
  },
  { id: 'pow', label: 'POW!', tags: 'scritta fumetto colpo', w: 120, viewBox: '0 0 120 100', svg: burst('#ffe14d', 'POW!', '#e33') },
  { id: 'boom', label: 'BOOM!', tags: 'scritta fumetto esplosione', w: 120, viewBox: '0 0 120 100', svg: burst('#ff8c2a', 'BOOM!', '#ffe14d') },
  {
    id: 'pesce', label: 'Pesce', tags: 'animale mare', w: 90, viewBox: '0 0 120 70',
    svg: `<path d="M86 35 L116 10 L112 35 L116 60 Z" fill="#ff7a2a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<ellipse cx="52" cy="35" rx="46" ry="28" fill="#ff9a3c" stroke="${INK}" stroke-width="3"/>` +
      '<path d="M56 10 Q66 22 56 60" stroke="#ff7a2a" stroke-width="4" fill="none"/>' +
      `<circle cx="24" cy="28" r="7" fill="#fff"/><circle cx="22" cy="28" r="3.5" fill="${INK}"/><path d="M8 40 Q14 44 18 40" stroke="${INK}" stroke-width="2.5" fill="none"/>`
  },
  {
    id: 'pulcino', label: 'Pulcino', tags: 'animale uccellino', w: 70, viewBox: '0 0 100 100',
    svg: '<path d="M38 92 L36 98 M60 92 L62 98" stroke="#f08a1a" stroke-width="4" stroke-linecap="round"/>' +
      `<ellipse cx="50" cy="64" rx="36" ry="30" fill="#ffd531" stroke="${INK}" stroke-width="3"/><circle cx="50" cy="32" r="22" fill="#ffd531" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M46 34 L60 38 L46 42 Z" fill="#f08a1a"/><circle cx="44" cy="26" r="3.5" fill="${INK}"/><path d="M50 10 Q54 2 60 6 M50 10 Q46 2 40 4" stroke="#e0b000" stroke-width="3" fill="none"/>` +
      '<path d="M26 60 Q16 72 30 78" stroke="#e0b000" stroke-width="4" fill="none" stroke-linecap="round"/>'
  },
  {
    id: 'ombrellone', label: 'Ombrellone', tags: 'spiaggia mare sole', w: 120, viewBox: '0 0 120 130',
    svg: umbrella()
  },
  {
    id: 'fulmine', label: 'Fulmine', tags: 'saetta temporale tempesta meteo lampo', w: 60, viewBox: '30 -6 112 334',
    svg: `<path d="${ZIGZAG}" fill="#fff6b8" stroke="#ffe14d" stroke-width="10" stroke-linejoin="round" opacity="0.5"/>` +
      `<path d="${ZIGZAG}" fill="#fffbe0" stroke="#ffe680" stroke-width="3" stroke-linejoin="round"/>`
  },
  {
    id: 'fulmine-realistico', label: 'Fulmine realistico', tags: 'saetta temporale tempesta meteo lampo scarica', w: 70, viewBox: '130 -10 128 352',
    svg: '<g fill="none" stroke-linejoin="round" stroke-linecap="round">' + glow(BRANCHES, 1.4) + glow(CHANNEL, 2.6) + '</g>'
  },
  {
    id: 'pallone', label: 'Pallone da spiaggia', tags: 'palla gioco mare', w: 70, viewBox: '0 0 100 100',
    svg: '<circle cx="50" cy="50" r="44" fill="#fff"/>' +
      '<path d="M50 6 Q20 50 50 94 Q34 50 50 6 Z" fill="#e33"/><path d="M50 6 Q80 50 50 94 Q66 50 50 6 Z" fill="#2a7fd4"/>' +
      '<path d="M50 6 Q4 30 10 66 Q24 36 50 6 Z" fill="#ffd531"/><path d="M50 6 Q96 30 90 66 Q76 36 50 6 Z" fill="#2bb24c"/>' +
      `<circle cx="50" cy="50" r="44" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="50" cy="12" r="6" fill="#fff" stroke="${INK}" stroke-width="2"/>`
  },
  {
    id: 'palma', label: 'Palma', tags: 'albero spiaggia tropicale', w: 140, viewBox: '0 0 140 200',
    svg: '<path d="M70 196 Q84 130 66 64" stroke="#8a5a32" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      Array.from({ length: 6 }, (_, i) => `<path d="M${74 + (i > 3 ? 4 : 2)} ${180 - i * 20} l-10 -3" stroke="#6e4526" stroke-width="3"/>`).join('') +
      '<g fill="#2e8b3a"><path d="M66 64 Q26 30 -2 60 Q30 46 66 70 Z"/><path d="M66 64 Q36 76 22 120 Q48 88 70 72 Z"/><path d="M66 64 Q56 18 16 8 Q52 30 62 70 Z"/><path d="M66 64 Q84 16 120 14 Q90 36 74 70 Z"/><path d="M66 64 Q108 56 138 96 Q100 74 70 72 Z"/></g>' +
      '<circle cx="60" cy="74" r="7" fill="#6e4526"/><circle cx="72" cy="78" r="7" fill="#5a3a22"/>'
  },
  {
    id: 'fucile', label: 'Fucile', tags: 'arma sparare', w: 160, viewBox: '0 0 170 60',
    svg: `<path d="M4 30 L44 22 L52 40 L18 52 Q6 54 4 44 Z" fill="#9a6331" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="44" y="18" width="70" height="16" rx="3" fill="#6b4a2a" stroke="${INK}" stroke-width="3"/>` +
      `<rect x="110" y="20" width="56" height="8" rx="2" fill="#7d8790" stroke="${INK}" stroke-width="3"/><rect x="60" y="12" width="26" height="7" rx="2" fill="#7d8790" stroke="${INK}" stroke-width="2"/>` +
      `<path d="M66 34 L62 48 L72 48 L76 34" fill="#555" stroke="${INK}" stroke-width="2.5"/><path d="M80 34 Q84 44 76 46" stroke="${INK}" stroke-width="2.5" fill="none"/>`
  },
  {
    id: 'carro', label: 'Carro armato', tags: 'tank guerra militare', w: 170, viewBox: '0 0 170 100',
    svg: `<rect x="56" y="22" width="76" height="8" rx="3" fill="#4f6b3f" stroke="${INK}" stroke-width="3" transform="rotate(-8 56 26)"/>` +
      `<path d="M40 50 Q44 22 74 22 Q100 22 104 50 Z" fill="#6f8f4e" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M14 50 H156 L148 66 H22 Z" fill="#5f7d42" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="8" y="64" width="154" height="30" rx="15" fill="#3a3f36" stroke="${INK}" stroke-width="3"/>` +
      [26, 50, 74, 98, 122, 144].map(x => `<circle cx="${x}" cy="79" r="9" fill="#7d8790" stroke="${INK}" stroke-width="2.5"/>`).join('') +
      '<polygon points="66,32 69,40 77,40 71,45 73,53 66,48 59,53 61,45 55,40 63,40" fill="#fff" transform="translate(6 -6) scale(0.8)"/>'
  },
  {
    id: 'fungo', label: 'Fungo atomico', tags: 'esplosione bomba nucleare', w: 130, viewBox: '0 0 130 160',
    svg: '<path d="M48 70 Q54 110 40 150 H90 Q76 110 82 70 Z" fill="#ffb03a"/><path d="M56 76 Q60 110 52 150 H78 Q70 110 74 76 Z" fill="#ffd66b"/>' +
      '<ellipse cx="65" cy="150" rx="62" ry="10" fill="#e07a24"/>' +
      '<g fill="#ff8c2a"><circle cx="30" cy="48" r="24"/><circle cx="100" cy="48" r="24"/><circle cx="65" cy="30" r="30"/><circle cx="46" cy="62" r="20"/><circle cx="84" cy="62" r="20"/></g>' +
      '<g fill="#ffc04a"><circle cx="40" cy="40" r="14"/><circle cx="66" cy="26" r="16"/><circle cx="90" cy="42" r="12"/></g>' +
      '<ellipse cx="65" cy="84" rx="40" ry="8" fill="none" stroke="#ffd66b" stroke-width="5"/>'
  },
  {
    id: 'ufo', label: 'Disco volante', tags: 'ufo navicella alieni spazio', w: 150, viewBox: '0 0 150 100',
    svg: '<path d="M58 54 L34 98 H116 L92 54 Z" fill="#c8ff8a" fill-opacity="0.45"/>' +
      `<path d="M44 34 Q46 6 75 6 Q104 6 106 34 Z" fill="#a8e4ff" fill-opacity="0.85" stroke="${INK}" stroke-width="3"/>` +
      `<ellipse cx="75" cy="42" rx="70" ry="16" fill="#aab4bd" stroke="${INK}" stroke-width="3"/><ellipse cx="75" cy="38" rx="52" ry="8" fill="#cfd7de"/>` +
      ['#ff4f4f', '#ffd531', '#4fd16a', '#ffd531', '#ff4f4f'].map((c, i) => `<circle cx="${27 + i * 24}" cy="${i % 4 ? 50 : 46}" r="4.5" fill="${c}" stroke="${INK}" stroke-width="1.5"/>`).join('')
  },
  {
    id: 'alieno-verde', label: 'Alieno verde', tags: 'marziano extraterrestre spazio', w: 90, viewBox: '0 0 100 140',
    svg: `<path d="M36 18 L28 2 M64 18 L72 2" stroke="${INK}" stroke-width="3"/><circle cx="28" cy="2" r="5" fill="#ff4fa0"/><circle cx="72" cy="2" r="5" fill="#ff4fa0"/>` +
      `<path d="M30 88 Q50 80 70 88 L74 128 H26 Z" fill="#5fd35a" stroke="${INK}" stroke-width="3"/><path d="M30 96 L14 116 M70 96 L86 116" stroke="#5fd35a" stroke-width="8" stroke-linecap="round"/>` +
      `<ellipse cx="50" cy="52" rx="38" ry="40" fill="#6fe36a" stroke="${INK}" stroke-width="3"/>` +
      `<ellipse cx="34" cy="50" rx="10" ry="13" fill="${INK}"/><ellipse cx="66" cy="50" rx="10" ry="13" fill="${INK}"/><circle cx="31" cy="45" r="3" fill="#fff"/><circle cx="63" cy="45" r="3" fill="#fff"/>` +
      `<path d="M38 74 Q50 82 62 74" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`
  },
  {
    id: 'alieno-grigio', label: 'Alieno grigio', tags: 'grey extraterrestre spazio area 51', w: 90, viewBox: '0 0 100 150',
    svg: `<path d="M40 92 Q50 88 60 92 L64 146 H36 Z" fill="#b8c0c4" stroke="${INK}" stroke-width="3"/><path d="M40 100 L24 132 M60 100 L76 132" stroke="#b8c0c4" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M50 4 Q94 4 94 46 Q94 76 50 98 Q6 76 6 46 Q6 4 50 4 Z" fill="#c9d0d3" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M18 46 Q30 36 44 48 Q40 66 26 64 Q16 58 18 46 Z" fill="${INK}"/><path d="M82 46 Q70 36 56 48 Q60 66 74 64 Q84 58 82 46 Z" fill="${INK}"/>` +
      '<path d="M24 46 Q30 42 34 48" stroke="#5a6266" stroke-width="2" fill="none"/><path d="M45 80 H55" stroke="#5a6266" stroke-width="2.5" stroke-linecap="round"/>'
  },
  // pacchetto natalizio
  {
    id: 'albero', label: 'Albero di Natale', tags: 'natale abete pino feste', w: 120, viewBox: '0 0 120 170',
    svg: '<rect x="50" y="140" width="20" height="26" fill="#8a5a32"/>' +
      `<path d="M60 14 L100 70 H80 L110 110 H86 L116 146 H4 L34 110 H10 L40 70 H20 Z" fill="#2e8b3a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M30 92 Q60 104 92 86 M20 128 Q62 142 104 122" stroke="#ffd531" stroke-width="3" fill="none"/>' +
      [[46, 60, '#e33'], [74, 82, '#2a7fd4'], [40, 104, '#ffd531'], [84, 112, '#e33'], [56, 124, '#ff8fc0'], [30, 138, '#2a7fd4'], [94, 138, '#ffd531']]
        .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}" stroke="${INK}" stroke-width="1.5"/>`).join('') +
      `<polygon points="60,0 64,10 75,10 66,17 69,28 60,21 51,28 54,17 45,10 56,10" fill="#ffd531" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
  },
  {
    id: 'regalo', label: 'Pacco regalo', tags: 'natale dono pacchetto sorpresa', w: 80, viewBox: '0 0 100 100',
    svg: `<rect x="10" y="36" width="80" height="60" rx="4" fill="#e33" stroke="${INK}" stroke-width="3"/><rect x="6" y="26" width="88" height="16" rx="3" fill="#ff5050" stroke="${INK}" stroke-width="3"/>` +
      '<rect x="44" y="26" width="12" height="70" fill="#2bb24c"/>' +
      `<path d="M50 26 Q30 2 20 14 Q16 26 50 26 Q84 26 80 14 Q70 2 50 26 Z" fill="#2bb24c" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`
  },
  {
    id: 'candela', label: 'Candela', tags: 'natale luce santa lucia fiamma', w: 50, viewBox: '0 0 60 130',
    svg: '<ellipse cx="30" cy="28" rx="20" ry="26" fill="#ffd36b" opacity="0.35"/>' +
      '<path d="M30 10 Q42 28 30 40 Q18 28 30 10 Z" fill="#ff9a1f"/><path d="M30 22 Q36 32 30 38 Q24 32 30 22 Z" fill="#ffe680"/>' +
      `<path d="M30 40 V48" stroke="${INK}" stroke-width="2.5"/><rect x="16" y="48" width="28" height="70" rx="3" fill="#fff8ec" stroke="${INK}" stroke-width="3"/>` +
      '<path d="M16 60 Q24 66 26 58 Q28 76 34 62 Q38 70 44 58" fill="#fff8ec" stroke="#e8dcc8" stroke-width="2"/>' +
      `<rect x="10" y="116" width="40" height="10" rx="4" fill="#d4a72c" stroke="${INK}" stroke-width="2.5"/>`
  },
  {
    id: 'tazza', label: 'Tazza di caffè', tags: 'caffè colazione bevanda lunedì', w: 80, viewBox: '0 0 110 100',
    svg: '<path d="M34 6 Q26 18 34 28 Q42 38 34 48 M54 2 Q46 14 54 24 Q62 34 54 44" stroke="#b9c3ca" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      `<path d="M78 58 Q100 58 100 72 Q100 86 76 86" fill="none" stroke="${INK}" stroke-width="10"/><path d="M78 58 Q100 58 100 72 Q100 86 76 86" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<path d="M14 50 H84 L78 90 Q76 98 66 98 H32 Q22 98 20 90 Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<ellipse cx="49" cy="52" rx="33" ry="6" fill="#6b3e1f"/><path d="M30 70 Q49 80 68 70" stroke="#e33" stroke-width="4" fill="none"/>'
  }
]

// Cappelli e occhiali degli slot della mucca, ritagliati attorno al disegno (coordinate della testa, ~1 px per unità)
const HAT_BOX = { natale: '62 -52 212 110', baseball: '70 -14 222 80', vichingo: '30 -28 240 90', tricorno: '14 -34 248 106', cowboy: '20 -24 260 94', corona: '96 -38 108 70', festa: '108 -72 84 108' }
const GLASSES_BOX = { matrix: '66 58 170 48', sole: '66 54 170 54', aviatore: '66 54 170 58', vampiro: '66 70 170 56', benda: '68 34 170 90' }
const boxWidth = vb => Number(vb.split(' ')[2])

export const OBJECTS = [
  ...DRAWN.map(o => ({ ...o, svg: svg(o.viewBox, o.svg) })),
  ...HATS.filter(h => HAT_BOX[h.id]).map(h => ({ id: 'cappello-' + h.id, label: h.label[0].toUpperCase() + h.label.slice(1), tags: 'cappello testa', w: boxWidth(HAT_BOX[h.id]), svg: svg(HAT_BOX[h.id], h.svg) })),
  ...GLASSES.filter(g => GLASSES_BOX[g.id]).map(g => {
    const l = lensOf(g.id, null)
    return { id: 'occhiali-' + g.id, label: g.label[0].toUpperCase() + g.label.slice(1), tags: 'occhiali lenti vista', w: boxWidth(GLASSES_BOX[g.id]), svg: svg(GLASSES_BOX[g.id], g.svg(l.color, l.alpha)) }
  })
]

export const objectById = id => OBJECTS.find(o => o.id === id)

// Ricerca: minuscole e senza accenti, su nome e sinonimi
const fold = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
export function searchObjects(query) {
  const q = fold(query.trim())
  return q ? OBJECTS.filter(o => fold(o.label + ' ' + (o.tags || '')).includes(q)) : OBJECTS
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
