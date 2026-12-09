// Cielo e meteo sovrapposti a qualunque sfondo (360×640, orizzonte a y=429).
// Due strati: `back` sopra lo sfondo e dietro gli oggetti (nuvole, incupimento),
// `front` davanti agli oggetti e sotto il fumetto (pioggia, neve, nebbia).
// Posizioni fisse, mai Math.random: lo stesso stato dà sempre la stessa immagine.

import { objectById } from './objects.js'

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

// Fulmine realistico dell'archivio oggetti, largo w e appoggiato in (x, y)
const BOLT = objectById('fulmine-realistico')
const bolt = (x, y, w) => {
  const [, , vw, vh] = BOLT.viewBox.split(' ').map(Number)
  return BOLT.svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${(w * vh / vw).toFixed(1)}" `)
}

export const SKIES = [
  { id: 'come', label: "com'è", back: '' },
  { id: 'poche', label: 'poche nuvole', back: [[70, 70, 0.9], [250, 130, 0.7], [320, 40, 0.6]].map(([x, y, s]) => cloud(x, y, s, '#fff')).join('') },
  {
    id: 'nuvoloso', label: 'nuvoloso',
    back: [[50, 50, 1.1], [180, 30, 1.3], [310, 70, 1.1], [110, 130, 0.9], [250, 150, 1], [30, 210, 0.8], [340, 230, 0.8]]
      .map(([x, y, s], i) => cloud(x, y, s, i % 2 ? '#e8edf2' : '#fff')).join('')
  },
  { id: 'coperto', label: 'coperto', back: veil('#2a3038', 0.15) + bank('#9aa4ad', '#b8c0c8') },
  { id: 'temporale', label: 'temporale', dark: true, back: veil('#0c1018', 0.35) + bank('#3e4653', '#545d6b') },
  {
    id: 'temporale-animato', label: 'temporale animato', dark: true, back: veil('#0c1018', 0.35) + bank('#3e4653', '#545d6b'),
    // fulmini realistici dietro gli oggetti, ciascuno col suo lampo; il velo bianco davanti illumina la scena
    tracks: [
      { layer: 'back', flash: true, body: bolt(20, 225, 90), windows: [[0.5, 0.53, 1]] },
      { layer: 'back', flash: true, body: bolt(255, 225, 76), windows: [[0.57, 0.6, 1]] },
      { layer: 'front', flash: true, windows: [[0.5, 0.53, 0.4], [0.57, 0.6, 0.3]] }
    ]
  }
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

// Tessere periodiche per le voci animate (src/anim.js): posizioni modulo la tessera, così le copie combaciano
// Generatore pseudocasuale con seme fisso (mulberry32): gocce sparse senza reticoli, sempre uguali a ogni render
const rng = seed => () => {
  seed = (seed + 0x6D2B79F5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
// Gocce di uno strato di profondità: inclinate come il loro moto (dx/dy) più un piccolo scarto, lunghezze diverse
const dropTile = ({ n, len, width, color, opacity, dx, dy, seed }) => {
  const r = rng(seed)
  const slope = dx / dy
  return `<g stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}">` +
    Array.from({ length: n }, () => {
      const l = len * (0.6 + 0.8 * r())
      const k = slope + (r() - 0.5) * 0.08
      return `<path d="M${(r() * W).toFixed(1)} ${(r() * H).toFixed(1)} l${(k * l).toFixed(1)} ${l.toFixed(1)}"/>`
    }).join('') + '</g>'
}
// Tre strati: lontano (lento, sottile, quasi verticale), medio, vicino (veloce, lungo, più inclinato)
const rainTracks = (density, color, opacity, scale) => [
  { n: 40, len: 10, width: 1, op: 0.6, dx: -W, dy: 4 * H, seed: 11 },
  { n: 28, len: 16, width: 1.6, op: 0.85, dx: -W, dy: 3 * H, seed: 23 },
  { n: 14, len: 24, width: 2.2, op: 1, dx: -W, dy: 2 * H, seed: 37 }
].map(d => {
  const dx = d.dx
  // acquazzone più veloce di un ciclo intero: dy resta multiplo di H
  const dy = d.dy + (scale > 1 ? H : 0)
  return { layer: 'front', tile: dropTile({ n: Math.round(d.n * density), len: d.len * scale, width: d.width, color, opacity: (d.op * opacity).toFixed(2), dx, dy, seed: d.seed }), w: W, h: H, dx, dy }
})
const flakeTile = (n, r, seed) => '<g fill="#fff" opacity="0.9">' +
  Array.from({ length: n }, (_, i) => `<circle cx="${(i * 71 + seed) % W}" cy="${(i * 113 + seed) % 320}" r="${r}"/>`).join('') + '</g>'

export const WEATHERS = [
  { id: 'nessuno', label: 'nessuno', back: '', front: '' },
  { id: 'pioggia', label: 'pioggia leggera', back: '', front: drops(70, 16, 2, '#eef5ff', 0.85) },
  { id: 'acquazzone', label: 'acquazzone', back: veil('#1a2230', 0.12), front: drops(140, 26, 2, '#b9d3f0', 0.55) + splashes },
  { id: 'neve', label: 'neve', back: '', front: flakes },
  { id: 'nebbia', label: 'nebbia', back: '', front: fog },
  // gocce in diagonale: dx = -W per ciclo con dy = 2H (pendenza ~0.28 come il disegno)
  { id: 'pioggia-animata', label: 'pioggia leggera animata', back: '', front: '', tracks: rainTracks(1, '#eef5ff', 0.85, 1) },
  { id: 'acquazzone-animato', label: 'acquazzone animato', back: veil('#1a2230', 0.12), front: splashes, tracks: rainTracks(2, '#b9d3f0', 0.6, 1.5) },
  // fiocchi grandi più veloci di quelli piccoli: tessere alte 320
  {
    id: 'neve-animata', label: 'neve animata', back: '', front: '', tracks: [
      { layer: 'front', tile: flakeTile(30, 1.5, 0), w: W, h: 320, dx: 0, dy: 320 },
      { layer: 'front', tile: flakeTile(16, 4, 37), w: W, h: 320, dx: 0, dy: 640 }
    ]
  }
]

const byId = (list, id) => list.find(x => x.id === id) || list[0]

export const validSky = v => byId(SKIES, v).id
export const validWeather = v => byId(WEATHERS, v).id

// Tracce animate di cielo e meteo; vuoto per le voci statiche
export const weatherTracks = ({ sky, weather }) => [...(byId(SKIES, sky).tracks || []), ...(byId(WEATHERS, weather).tracks || [])]

export const skyIsDark = sky => !!byId(SKIES, sky).dark

// Strati SVG pronti per v-html; stringa vuota quando lo strato non ha nulla da disegnare
export function weatherLayers ({ sky, weather }) {
  const s = byId(SKIES, sky)
  const w = byId(WEATHERS, weather)
  return {
    back: svg(s.back + w.back),
    front: svg(w.front)
  }
}
