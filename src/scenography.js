// Scenografia a quattro slot: varianti come dati, contratto di ancoraggio dichiarato qui.
// Coordinate in unità di design dello stage 360×640; ogni SVG è largo 360 e alto `height`.
//   anchor 'full'    → occupa tutto lo stage (far)
//   anchor 'horizon' → base sull'orizzonte del near attivo (mid)
//   anchor 'bottom'  → base a `offset` px dal fondo (near, props a terra)
//   anchor 'sky'     → cima a `offset` px dall'alto (props in cielo)
// Le varianti near dichiarano `horizon`: px della linea d'orizzonte dal fondo.

export const SLOTS = ['far', 'mid', 'near', 'props']

const svg = (h, body) => `<svg viewBox="0 0 360 ${h}" width="360" height="${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Stelle in posizioni fisse: la scena deve essere identica a ogni render e nell'export
const STARS = [[24, 40], [70, 96], [118, 30], [160, 140], [206, 62], [250, 120], [300, 36], [336, 150], [40, 190], [96, 230],
  [180, 210], [228, 250], [290, 200], [340, 260], [16, 300], [130, 280], [270, 320], [60, 360]]
  .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.5 : 2.5}" fill="#fff8d6"/>`).join('')

const peaks = [[50, 70], [150, 56], [260, 78], [360, 92]]
const cap = ([x, y]) => `<path d="M${x} ${y} L${x + 16} ${y + 20} L${x + 8} ${y + 16} L${x} ${y + 24} L${x - 8} ${y + 16} L${x - 16} ${y + 20} Z" fill="#fff"/>`
const MOUNTAINS = `<path d="M0 200 L0 120 L50 70 L100 128 L150 56 L210 136 L260 78 L310 128 L360 92 L360 200 Z" fill="#7d93b8"/>
<path d="M0 200 L0 160 L70 112 L130 168 L190 120 L250 170 L300 132 L360 166 L360 200 Z" fill="#5f7aa3"/>`

// Fiamme e calze del camino
const stocking = (x, c) => `<path d="M${x} 40 L${x + 18} 40 L${x + 18} 78 L${x + 30} 86 Q${x + 34} 96 ${x + 22} 98 L${x + 4} 92 Q${x} 90 ${x} 84 Z" fill="${c}"/><rect x="${x - 2}" y="36" width="22" height="9" rx="3" fill="#fff"/>`

export const VARIANTS = {
  far: [
    { id: 'giorno', label: 'Giorno', anchor: 'full', style: { background: '#86B7E4' } },
    {
      id: 'notte', label: 'Notte', anchor: 'full', style: { background: 'linear-gradient(#0b1638, #2a3d75)' },
      // luna crescente con maschera: un disco scuro sopra si vedrebbe sul gradiente
      svg: svg(640, STARS + '<mask id="moon-cut"><rect width="360" height="640" fill="#fff"/><circle cx="304" cy="70" r="24" fill="#000"/></mask><circle cx="292" cy="78" r="26" fill="#f6efc4" mask="url(#moon-cut)"/>')
    },
    {
      id: 'muro', label: 'Muro', anchor: 'full', style: { background: '#a8463a' },
      svg: svg(640, Array.from({ length: 12 }, (_, i) => `<rect x="${i * 30 + 10}" y="0" width="10" height="640" fill="#b9564a"/>`).join(''))
    }
  ],
  mid: [
    { id: 'nessuno', label: 'Nessuno', anchor: 'horizon', height: 0 },
    { id: 'montagne', label: 'Montagne', anchor: 'horizon', height: 200, svg: svg(200, MOUNTAINS) },
    { id: 'montagne-neve', label: 'Montagne innevate', anchor: 'horizon', height: 200, svg: svg(200, MOUNTAINS + peaks.map(cap).join('')) }
  ],
  near: [
    // strip originale ritagliata sotto l'orizzonte; lo sfondo ripetuto sta nella classe CSS
    { id: 'prato', label: 'Prato', anchor: 'bottom', offset: 0, height: 211, horizon: 211, className: 'near-prato' },
    {
      id: 'neve', label: 'Neve', anchor: 'bottom', offset: 0, height: 230, horizon: 211,
      svg: svg(230, '<path d="M0 24 Q40 10 90 22 T180 20 T270 24 T360 18 L360 230 L0 230 Z" fill="#f4f8ff"/><path d="M0 60 Q60 48 120 62 T240 58 T360 64" stroke="#d5e2f3" stroke-width="4" fill="none"/>')
    },
    {
      id: 'parquet', label: 'Parquet', anchor: 'bottom', offset: 0, height: 211, horizon: 211,
      svg: svg(211, '<rect width="360" height="211" fill="#a86b3c"/>' +
        Array.from({ length: 10 }, (_, i) => `<rect y="${14 + i * 20}" width="360" height="10" fill="#9a5f33"/><line x1="${(i * 97) % 360}" y1="${14 + i * 20}" x2="${(i * 97) % 360}" y2="${34 + i * 20}" stroke="#7d4a26" stroke-width="2"/>`).join('') +
        '<rect width="360" height="14" fill="#5a3a22"/>')
    }
  ],
  props: [
    { id: 'nessuno', label: 'Nessuno', anchor: 'bottom', offset: 0, height: 0 },
    {
      id: 'slitta', label: 'Slitta', anchor: 'sky', offset: 24, height: 100,
      svg: svg(100, `<path d="M196 58 L246 52" stroke="#5a3a22" stroke-width="2"/>
<ellipse cx="186" cy="58" rx="22" ry="9" fill="#8a5a32"/><circle cx="208" cy="48" r="7" fill="#8a5a32"/><circle cx="215" cy="48" r="2.5" fill="#e33"/>
<path d="M205 42 L200 30 M200 34 L194 30 M211 41 L214 29 M213 33 L219 29" stroke="#5a3a22" stroke-width="2"/>
<path d="M172 64 L166 78 M180 66 L178 80 M194 66 L198 80 M200 63 L208 76" stroke="#8a5a32" stroke-width="3"/>
<ellipse cx="290" cy="40" rx="20" ry="14" fill="#7a4a2a"/><rect x="306" y="34" width="16" height="16" fill="#2e8b3a"/><rect x="312" y="34" width="4" height="16" fill="#f2d16b"/>
<path d="M250 50 L330 50 Q342 50 340 62 L332 80 L262 80 Q248 80 250 66 Z" fill="#c62828"/>
<path d="M240 92 L330 92 Q348 92 350 78" stroke="#e0b040" stroke-width="4" fill="none"/><path d="M266 80 L262 92 M318 80 L322 92" stroke="#e0b040" stroke-width="3"/>`)
    },
    {
      id: 'camino-calze', label: 'Camino e calze', anchor: 'bottom', offset: 200, height: 200,
      svg: svg(200, `<rect x="6" y="30" width="134" height="170" fill="#8d3b2f"/>
${Array.from({ length: 8 }, (_, r) => `<line x1="6" y1="${50 + r * 20}" x2="140" y2="${50 + r * 20}" stroke="#74302a" stroke-width="2"/>`).join('')}
<rect x="30" y="92" width="86" height="108" fill="#1b1418"/>
<path d="M44 200 Q50 150 64 176 Q72 130 84 172 Q96 146 102 200 Z" fill="#ff8c2a"/><path d="M58 200 Q64 172 72 186 Q80 164 88 200 Z" fill="#ffd23f"/>
<rect x="0" y="22" width="146" height="16" rx="3" fill="#5a3a22"/>
${stocking(14, '#d22')}${stocking(58, '#2e8b3a')}${stocking(102, '#d22')}`)
    },
    {
      id: 'lampada', label: 'Lampada', anchor: 'bottom', offset: 205, height: 220,
      svg: svg(220, `<circle cx="320" cy="44" r="40" fill="#fff3b0" opacity="0.35"/>
<path d="M296 20 L344 20 L354 62 L286 62 Z" fill="#f2d16b"/><rect x="318" y="62" width="5" height="148" fill="#3a2a1e"/>
<ellipse cx="320" cy="212" rx="26" ry="7" fill="#3a2a1e"/>`)
    }
  ]
}

export const PRESETS = [
  { id: 'classica', label: 'Classica', scene: { far: 'giorno', mid: 'nessuno', near: 'prato', props: 'nessuno' } },
  { id: 'notte-natale', label: 'Notte di Natale', scene: { far: 'notte', mid: 'montagne-neve', near: 'neve', props: 'slitta' } },
  { id: 'interno-natale', label: 'Natale in casa', scene: { far: 'muro', mid: 'nessuno', near: 'parquet', props: 'camino-calze' } }
]

export const DEFAULT_SCENE = PRESETS[0].scene

export const variant = (slot, id) => VARIANTS[slot].find(v => v.id === id)

// Validazione al confine: `scene` espande un preset, i param espliciti lo sovrascrivono,
// un id sconosciuto vale come il preset classica per quello slot
export function validScene(src) {
  const preset = PRESETS.find(p => p.id === src.scene)
  const scene = { ...DEFAULT_SCENE, ...(preset && preset.scene) }
  for (const slot of SLOTS) {
    if (src[slot] == null) continue
    scene[slot] = variant(slot, src[slot]) ? src[slot] : DEFAULT_SCENE[slot]
  }
  return scene
}

// Preset che coincide con la quaterna corrente, se c'è
export const presetOf = scene => PRESETS.find(p => SLOTS.every(s => p.scene[s] === scene[s]))

// Stile di un livello secondo il contratto di ancoraggio
export function layerStyle(slot, scene) {
  const v = variant(slot, scene[slot])
  const style = { ...v.style }
  if (v.anchor === 'full') return { ...style, top: 0, bottom: 0 }
  style.height = v.height + 'px'
  if (v.anchor === 'sky') style.top = v.offset + 'px'
  else if (v.anchor === 'horizon') style.bottom = variant('near', scene.near).horizon + 'px'
  else style.bottom = v.offset + 'px'
  return style
}
