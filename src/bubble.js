// Geometria del fumetto libero: bocca della mucca nella scena e freccia verso di lei.
// Funzioni pure in px dello stage (360×640), testate da scripts/bubble-check.mjs.
import { MOUTH, HEAD_PIVOT } from './cow.js'
import { cowWidthAt } from './objects.js'

export const STAGE_W = 360
export const STAGE_H = 640
// viewBox della mucca: 0 -26 300 358 → centro verticale a y = 153
const VB = { x: 0, y: -26, w: 300, h: 358 }

export const TAILS = [
  { id: 'automatica', label: 'Automatica' },
  { id: 'dritta', label: 'Dritta' },
  { id: 'sinistra', label: 'Curva a sinistra' },
  { id: 'destra', label: 'Curva a destra' }
]
export const validTail = v => TAILS.some(t => t.id === v) ? v : TAILS[0].id

const rotate = (p, deg, c = { x: 0, y: 0 }) => {
  const a = deg * Math.PI / 180
  const dx = p.x - c.x
  const dy = p.y - c.y
  return { x: c.x + dx * Math.cos(a) - dy * Math.sin(a), y: c.y + dx * Math.sin(a) + dy * Math.cos(a) }
}

// Stessa catena dell'oggetto mucca: rotazione della testa nel viewBox, scala, specchio, rotazione e posizione
export function mouthPoint(cow, headRot = 0) {
  const p = rotate(MOUTH, headRot, HEAD_PIVOT)
  const k = cowWidthAt(cow.s) / VB.w
  let u = (p.x - (VB.x + VB.w / 2)) * k
  const v = (p.y - (VB.y + VB.h / 2)) * k
  if (cow.f) u = -u
  const q = rotate({ x: u, y: v }, cow.r || 0)
  return { x: cow.x + q.x, y: cow.y + q.y }
}

// Riquadro tutto dentro lo stage
export function clampRect(r) {
  return {
    ...r,
    x: Math.max(0, Math.min(STAGE_W - r.w, r.x)),
    y: Math.max(0, Math.min(STAGE_H - r.h, r.y))
  }
}

// `bubble` del link: scarto del centro del fumetto dal centro della mucca, `dx.dy` interi; null = default
export function parseBubble(v) {
  const m = /^(-?\d{1,4})\.(-?\d{1,4})$/.exec(String(v ?? ''))
  if (!m) return null
  return { dx: Math.max(-STAGE_W, Math.min(STAGE_W, +m[1])), dy: Math.max(-STAGE_H, Math.min(STAGE_H, +m[2])) }
}
export const serializeBubble = b => b ? `${b.dx}.${b.dy}` : ''

const BASE = 14 // mezza base della freccia
const GAP = 14 // distanza tra punta e bocca
const MAX_LEN = 90
const BEND = 0.35

// Freccia dal riquadro `rect` {x,y,w,h} (raggio degli angoli `radius`) verso `mouth`.
// Restituisce null se la bocca è dentro il riquadro o troppo vicina, altrimenti
// { side, b1, b2, tip, c1, c2 }: b1→b2 in senso orario lungo il lato, c1/c2 controlli delle curve b1→tip e tip→b2.
export function tailGeometry(rect, mouth, mode = 'automatica', radius = 30) {
  const c = { x: rect.x + rect.w / 2, y: rect.y + rect.h / 2 }
  const mx = mouth.x - c.x
  const my = mouth.y - c.y
  if (Math.abs(mx) <= rect.w / 2 && Math.abs(my) <= rect.h / 2) return null
  // lato attraversato dal segmento centro→bocca
  const vertical = Math.abs(my) * rect.w >= Math.abs(mx) * rect.h
  const side = vertical ? (my > 0 ? 'bottom' : 'top') : (mx > 0 ? 'right' : 'left')
  const inset = Math.min(radius + BASE, (vertical ? rect.w : rect.h) / 2)
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
  let B
  if (vertical) B = { x: clamp(mouth.x, rect.x + inset, rect.x + rect.w - inset), y: side === 'bottom' ? rect.y + rect.h : rect.y }
  else B = { x: side === 'right' ? rect.x + rect.w : rect.x, y: clamp(mouth.y, rect.y + inset, rect.y + rect.h - inset) }
  const d = Math.hypot(mouth.x - B.x, mouth.y - B.y)
  if (d < 30) return null
  const len = Math.min(d - GAP, MAX_LEN)
  const t = { x: (mouth.x - B.x) / d, y: (mouth.y - B.y) / d }
  const tip = { x: B.x + t.x * len, y: B.y + t.y * len }
  // b1 prima di b2 in senso orario: top +x, right +y, bottom −x, left −y
  const along = { top: { x: 1, y: 0 }, right: { x: 0, y: 1 }, bottom: { x: -1, y: 0 }, left: { x: 0, y: -1 } }[side]
  const b1 = { x: B.x - along.x * BASE, y: B.y - along.y * BASE }
  const b2 = { x: B.x + along.x * BASE, y: B.y + along.y * BASE }
  // normale "a sinistra" guardando dal fumetto verso la bocca (y verso il basso)
  const left = { x: t.y, y: -t.x }
  let sign = 0
  if (mode === 'sinistra') sign = 1
  else if (mode === 'destra') sign = -1
  else if (mode === 'automatica') {
    // verso l'esterno: dalla parte del lato opposta al centro; dritta se allineata o corta
    const off = vertical ? B.x - c.x : B.y - c.y
    const offMouth = vertical ? mouth.x - c.x : mouth.y - c.y
    if (Math.abs(offMouth) >= 10 && len >= 40) {
      const out = vertical ? { x: Math.sign(off || offMouth), y: 0 } : { x: 0, y: Math.sign(off || offMouth) }
      sign = Math.sign(left.x * out.x + left.y * out.y)
    }
  }
  const k = sign * BEND * len
  const ctrl = p => ({ x: (p.x + tip.x) / 2 + left.x * k, y: (p.y + tip.y) / 2 + left.y * k })
  return { side, b1, b2, tip, c1: ctrl(b1), c2: ctrl(b2), bent: sign }
}

const f = n => +n.toFixed(1)
const pt = p => `${f(p.x)} ${f(p.y)}`

// Contorno unico del parlato: rettangolo arrotondato con la freccia sul lato `g.side` (o senza, se g è null)
export function speechPath(rect, radius, g) {
  const { x, y, w, h } = rect
  const r = Math.min(radius, w / 2, h / 2)
  const sides = [
    { id: 'top', a: { x: x + r, y }, b: { x: x + w - r, y } },
    { id: 'right', a: { x: x + w, y: y + r }, b: { x: x + w, y: y + h - r } },
    { id: 'bottom', a: { x: x + w - r, y: y + h }, b: { x: x + r, y: y + h } },
    { id: 'left', a: { x, y: y + h - r }, b: { x, y: y + r } }
  ]
  const arc = p => `A${r} ${r} 0 0 1 ${pt(p)}`
  if (!g) return `M${pt(sides[0].a)}` + sides.map((s, i) => `L${pt(s.b)}${arc(sides[(i + 1) % 4].a)}`).join('') + 'Z'
  const i = sides.findIndex(s => s.id === g.side)
  let d = `M${pt(g.b2)}L${pt(sides[i].b)}`
  for (let j = 1; j <= 3; j++) {
    const s = sides[(i + j) % 4]
    d += `${arc(s.a)}L${pt(s.b)}`
  }
  d += `${arc(sides[i].a)}L${pt(g.b1)}Q${pt(g.c1)} ${pt(g.tip)}Q${pt(g.c2)} ${pt(g.b2)}Z`
  return d
}

// Punto sulla curva quadratica b→tip (controllo c) per le bollicine del pensato
export function alongTail(g, t) {
  const b = { x: (g.b1.x + g.b2.x) / 2, y: (g.b1.y + g.b2.y) / 2 }
  const c = { x: (g.c1.x + g.c2.x) / 2, y: (g.c1.y + g.c2.y) / 2 }
  const s = 1 - t
  return { x: s * s * b.x + 2 * s * t * c.x + t * t * g.tip.x, y: s * s * b.y + 2 * s * t * c.y + t * t * g.tip.y }
}
