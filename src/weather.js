// Cielo, meteo e fulmini sovrapposti a qualunque sfondo (360×640, orizzonte a y=429).
// Due strati: `back` sopra lo sfondo e dietro gli oggetti (nuvole, saetta, incupimento),
// `front` davanti agli oggetti e sotto il fumetto (pioggia, neve, nebbia, lampo).
// Posizioni fisse, mai Math.random: lo stesso stato dà sempre la stessa immagine.

const W = 360
const H = 640

const svg = body => body ? `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>` : ''
const veil = (color, opacity) => `<rect width="${W}" height="${H}" fill="${color}" opacity="${opacity}"/>`

// Nuvola a tre lobi con base piatta, come quelle degli sfondi
const cloud = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}">` +
  '<circle cx="-26" cy="4" r="16"/><circle cx="-4" cy="-8" r="24"/><circle cx="22" cy="0" r="20"/><rect x="-42" y="0" width="82" height="20" rx="10"/></g>'

// Banco di nuvole che copre il cielo fino a y≈330 (anche le nuvole basse degli sfondi), bordo inferiore a lobi
const bank = (dark, light) => `<rect width="${W}" height="290" fill="${dark}"/>` +
  Array.from({ length: 9 }, (_, i) => `<circle cx="${i * 45}" cy="${290 + (i % 2) * 14}" r="${34 + (i % 3) * 6}" fill="${dark}"/>`).join('') +
  [[50, 60, 1.6], [190, 40, 1.9], [320, 80, 1.5], [120, 160, 1.4], [270, 190, 1.6], [40, 250, 1.3], [330, 270, 1.2]].map(([x, y, s]) => cloud(x, y, s, light)).join('')

export const SKIES = [
  { id: 'come', label: "com'è", back: '' },
  { id: 'poche', label: 'poche nuvole', back: [[70, 70, 0.9], [250, 130, 0.7], [320, 40, 0.6]].map(([x, y, s]) => cloud(x, y, s, '#fff')).join('') },
  {
    id: 'nuvoloso', label: 'nuvoloso',
    back: [[50, 50, 1.1], [180, 30, 1.3], [310, 70, 1.1], [110, 130, 0.9], [250, 150, 1], [30, 210, 0.8], [340, 230, 0.8]]
      .map(([x, y, s], i) => cloud(x, y, s, i % 2 ? '#e8edf2' : '#fff')).join('')
  },
  { id: 'coperto', label: 'coperto', back: veil('#2a3038', 0.15) + bank('#9aa4ad', '#b8c0c8') },
  { id: 'temporale', label: 'temporale', dark: true, back: veil('#0c1018', 0.35) + bank('#3e4653', '#545d6b') }
]

// Gocce: trattini inclinati verso sinistra, posizioni dalla stessa formula modulare delle stelle
const drops = (n, len, width, color, opacity) => `<g stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}">` +
  Array.from({ length: n }, (_, i) => {
    const x = (i * 89) % (W + 40)
    const y = (i * 53) % H
    return `<path d="M${x} ${y} l${-len / 4} ${len}"/>`
  }).join('') + '</g>'

// Schizzi all'orizzonte e sul terreno davanti
const splashes = '<g stroke="#d6e6f7" stroke-width="1.5" fill="none" opacity="0.7">' +
  Array.from({ length: 18 }, (_, i) => {
    const x = (i * 67) % W
    const y = 432 + (i * 37) % 200
    return `<path d="M${x - 5} ${y} q5 -7 10 0"/>`
  }).join('') + '</g>'

const flakes = '<g fill="#fff" opacity="0.9">' +
  Array.from({ length: 80 }, (_, i) => `<circle cx="${(i * 71) % W}" cy="${(i * 113) % H}" r="${[1.5, 2.5, 4][i % 3]}"/>`).join('') + '</g>'

// Nebbia: fasce sfumate (gradiente verticale) più dense in basso; id con prefisso wx-: lo strato esiste una volta sola
const fog = '<defs><linearGradient id="wx-fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/>' +
  '<stop offset="0.5" stop-color="#fff" stop-opacity="0.75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
  veil('#fff', 0.06) +
  [[180, 160], [300, 200], [400, 180], [480, 200]].map(([y, h]) => `<rect y="${y}" width="${W}" height="${h}" fill="url(#wx-fog)" opacity="0.5"/>`).join('')

export const WEATHERS = [
  { id: 'nessuno', label: 'nessuno', back: '', front: '' },
  { id: 'pioggia', label: 'pioggia leggera', back: '', front: drops(70, 16, 2, '#eef5ff', 0.85) },
  { id: 'acquazzone', label: 'acquazzone', back: veil('#1a2230', 0.12), front: drops(140, 26, 2, '#b9d3f0', 0.55) + splashes },
  { id: 'neve', label: 'neve', back: '', front: flakes },
  { id: 'nebbia', label: 'nebbia', back: '', front: fog }
]

// Fulmini: in cielo (dietro) la scarica, davanti un lampo leggero su tutta la scena
const ZIGZAG = 'M92 0 L62 96 L90 96 L56 212 L74 212 L40 320 L118 168 L92 168 L132 64 L104 64 L124 0 Z'
const saetta = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` +
  `<path d="${ZIGZAG}" fill="#fff6b8" stroke="#ffe14d" stroke-width="10" stroke-linejoin="round" opacity="0.5"/>` +
  `<path d="${ZIGZAG}" fill="#fffbe0" stroke="#ffe680" stroke-width="3" stroke-linejoin="round"/></g>`

// Realistico: canale principale frastagliato con rami, bianco con alone azzurro a più spessori
const CHANNEL = 'M210 0 L202 28 L214 50 L198 82 L206 108 L188 144 L196 168 L180 202 L186 230 L170 266 L176 296 L164 330'
const BRANCHES = 'M206 108 L224 130 L220 148 L238 174 L234 196 M196 168 L172 184 L160 212 L146 226 M186 230 L200 250 L198 270 ' +
  'M214 50 L232 64 L244 60 M180 202 L162 214 M170 266 L156 284'
const glow = (d, w) => `<path d="${d}" stroke="#7fbfff" stroke-width="${w * 6}" opacity="0.18"/>` +
  `<path d="${d}" stroke="#b9dcff" stroke-width="${w * 2.5}" opacity="0.45"/><path d="${d}" stroke="#fff" stroke-width="${w}"/>`
const scarica = '<g fill="none" stroke-linejoin="round" stroke-linecap="round">' + glow(BRANCHES, 1.4) + glow(CHANNEL, 2.6) + '</g>'

export const BOLTS = [
  { id: 'nessuno', label: 'nessuno', back: '', front: '' },
  { id: 'singolo', label: 'singolo', back: saetta(0, 0, 1), front: veil('#fff', 0.18) },
  { id: 'multipli', label: 'multipli', back: saetta(0, 0, 1) + saetta(232, 20, 0.6) + saetta(150, 60, 0.4), front: veil('#fff', 0.2) },
  { id: 'realistici', label: 'realistici', back: scarica, front: veil('#dbeeff', 0.2) }
]

const byId = (list, id) => list.find(x => x.id === id) || list[0]

export const validSky = v => byId(SKIES, v).id
export const validWeather = v => byId(WEATHERS, v).id
// bolt=1 dei primi link = fulmine singolo
export const validBolt = v => (v === 1 || v === '1' || v === true) ? 'singolo' : byId(BOLTS, v).id

export const skyIsDark = sky => !!byId(SKIES, sky).dark

// Strati SVG pronti per v-html; stringa vuota quando lo strato non ha nulla da disegnare
export function weatherLayers ({ sky, weather, bolt }) {
  const s = byId(SKIES, sky)
  const w = byId(WEATHERS, weather)
  const b = byId(BOLTS, validBolt(bolt))
  return {
    back: svg(s.back + w.back + b.back),
    front: svg(w.front + b.front)
  }
}
