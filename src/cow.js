// Mucca a livelli: parti SVG come stringhe fidate, tutte nello stesso sistema di coordinate.
// Ordine z: corpo → collo → testa+occhi (ruotati attorno a PIVOT).

const INK = '#1b1418'
const WHITE = '#fff'
const EDGE = '#d6dde3'
const PINK = '#c0718e'
const PINK_DARK = '#8e4562'
const HORN = '#d8de62'
const TONGUE = '#e0587a'

const PIVOT = '150 110'
export const VIEWBOX = '0 -26 300 358'

// Zampe prima del busto (spuntano da sotto), macchie ritagliate sul profilo del busto
const TORSO = 'M150 78 C222 78 262 124 262 178 C262 232 216 266 150 266 C84 266 38 232 38 178 C38 124 78 78 150 78 Z'
const leg = x => `<path d="M${x} 230 L${x + 48} 230 L${x + 46} 318 Q${x + 46} 330 ${x + 34} 330 L${x + 14} 330 Q${x + 2} 330 ${x + 2} 318 Z" fill="${WHITE}" stroke="${EDGE}" stroke-width="2"/>` +
  `<path d="M${x + 2} 312 L${x + 46} 312 L${x + 46} 318 Q${x + 46} 330 ${x + 34} 330 L${x + 14} 330 Q${x + 2} 330 ${x + 2} 318 Z" fill="${INK}"/>`
const BODY = `
<defs><clipPath id="cow-torso"><path d="${TORSO}"/></clipPath></defs>
${leg(88)}${leg(164)}
<path d="${TORSO}" fill="${WHITE}"/>
<g clip-path="url(#cow-torso)" fill="${INK}">
  <path d="M30 118 C66 104 100 126 94 162 C88 194 62 212 30 200 Z"/>
  <path d="M214 104 C246 94 270 120 264 152 C258 178 230 182 220 162 C208 142 200 116 214 104 Z"/>
  <path d="M190 212 C216 198 254 208 252 240 C250 266 212 274 196 258 C182 244 176 224 190 212 Z"/>
  <path d="M64 214 C84 204 108 218 104 236 C100 254 74 258 64 244 C56 232 56 220 64 214 Z"/>
</g>
<path d="${TORSO}" fill="none" stroke="${EDGE}" stroke-width="2"/>
<path d="M128 248 Q150 234 172 248 L170 262 Q150 270 130 262 Z" fill="${PINK}"/>
<rect x="135" y="258" width="7" height="22" rx="3.5" fill="${PINK}"/>
<rect x="146" y="260" width="7" height="24" rx="3.5" fill="${PINK}"/>
<rect x="157" y="258" width="7" height="22" rx="3.5" fill="${PINK}"/>`

const EARS = `
<ellipse cx="56" cy="50" rx="40" ry="18" transform="rotate(-16 56 50)" fill="${INK}"/>
<ellipse cx="244" cy="50" rx="40" ry="18" transform="rotate(16 244 50)" fill="${INK}"/>`
const HORNS = `
<path d="M104 30 Q94 6 108 -6 Q115 12 122 26 Z" fill="${HORN}"/>
<path d="M196 30 Q206 6 192 -6 Q185 12 178 26 Z" fill="${HORN}"/>`
const SKULL = `<path d="M70 62 Q70 16 150 16 Q230 16 230 62 Q230 110 202 140 Q208 192 150 198 Q92 192 98 140 Q70 110 70 62 Z" fill="${INK}"/>`
const NOSE = `
<ellipse cx="150" cy="166" rx="35" ry="21" fill="${PINK}"/>
<ellipse cx="137" cy="163" rx="9" ry="7" fill="${PINK_DARK}"/>
<ellipse cx="163" cy="163" rx="9" ry="7" fill="${PINK_DARK}"/>`

function flower(x, y, color) {
  let petals = ''
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 * Math.PI) / 180
    petals += `<circle cx="${(x + 7 * Math.cos(a)).toFixed(1)}" cy="${(y + 7 * Math.sin(a)).toFixed(1)}" r="6" fill="${color}" stroke="#0002"/>`
  }
  return petals + `<circle cx="${x}" cy="${y}" r="3.5" fill="#f7c600"/>`
}

// Collana: fiori lungo una curva quadratica da (82,188) a (218,188) con controllo (150,250)
function lei() {
  const colors = ['#ff4f9a', '#ffd23f', '#ff8c42', '#ffffff', '#b45cff']
  let out = ''
  for (let i = 0; i <= 10; i++) {
    const t = i / 10
    const x = (1 - t) ** 2 * 82 + 2 * (1 - t) * t * 150 + t ** 2 * 218
    const y = (1 - t) ** 2 * 188 + 2 * (1 - t) * t * 250 + t ** 2 * 188
    out += flower(+x.toFixed(1), +y.toFixed(1), colors[i % colors.length])
  }
  return out
}

export const HEADS = [
  { id: 'classica', label: 'Classica', head: EARS + HORNS + SKULL + NOSE },
  {
    id: 'lingua', label: 'Lingua fuori',
    head: EARS + HORNS + SKULL + NOSE +
      `<path d="M138 184 Q150 226 164 184 Z" fill="${TONGUE}"/><path d="M151 188 L151 208" stroke="${PINK_DARK}" stroke-width="2"/>`
  },
  {
    id: 'alce', label: 'Corna da alce',
    head: EARS + SKULL + NOSE +
      `<g fill="#b07a3c"><path d="M106 28 Q64 18 42 -16 L54 -20 Q62 -2 72 2 L70 -22 L82 -22 L84 4 Q96 6 96 -10 L108 -10 Q108 14 120 22 Z"/><path d="M194 28 Q236 18 258 -16 L246 -20 Q238 -2 228 2 L230 -22 L218 -22 L216 4 Q204 6 204 -10 L192 -10 Q192 14 180 22 Z"/></g>`
  },
  {
    id: 'baseball', label: 'Cappellino da baseball',
    head: EARS + SKULL + NOSE +
      `<path d="M76 46 Q76 -8 150 -8 Q224 -8 224 46 Z" fill="#d22"/><path d="M150 -8 L150 46" stroke="#a11" stroke-width="2"/><path d="M206 42 Q262 40 286 56 Q248 60 212 54 Z" fill="#a11"/><circle cx="150" cy="-7" r="5" fill="#a11"/>`
  },
  {
    id: 'vichingo', label: 'Elmo vichingo',
    head: EARS + SKULL + NOSE +
      `<path d="M74 50 Q74 -10 150 -10 Q226 -10 226 50 Z" fill="#9aa3ad"/><rect x="70" y="42" width="160" height="14" rx="4" fill="#7b6a4e"/><rect x="145" y="-8" width="10" height="52" fill="#7b6a4e"/><path d="M80 34 Q40 22 36 -22 Q58 8 88 18 Z" fill="#f3ead2"/><path d="M220 34 Q260 22 264 -22 Q242 8 212 18 Z" fill="#f3ead2"/>`
  },
  { id: 'hawaii', label: 'Hawaiana', head: EARS + HORNS + SKULL + NOSE + flower(232, 40, '#ff4f9a'), neck: lei() }
]

const EYE_WHITES = `<ellipse cx="126" cy="80" rx="27" ry="33" fill="${WHITE}"/><ellipse cx="176" cy="82" rx="27" ry="33" fill="${WHITE}"/>`
const heart = (x, y) => `<path d="M${x} ${y + 24} L${x - 24} ${y - 2} Q${x - 28} ${y - 24} ${x - 11} ${y - 24} Q${x - 2} ${y - 24} ${x} ${y - 13} Q${x + 2} ${y - 24} ${x + 11} ${y - 24} Q${x + 28} ${y - 24} ${x + 24} ${y - 2} Z" fill="#e33"/>`

export const EYES = [
  { id: 'classici', label: 'classici', svg: EYE_WHITES + `<circle cx="131" cy="83" r="5" fill="${INK}"/><circle cx="170" cy="83" r="5" fill="${INK}"/>` },
  { id: 'sorpresi', label: 'sorpresi', svg: EYE_WHITES + `<circle cx="126" cy="80" r="11" fill="${INK}"/><circle cx="176" cy="82" r="11" fill="${INK}"/><circle cx="130" cy="75" r="3.5" fill="${WHITE}"/><circle cx="180" cy="77" r="3.5" fill="${WHITE}"/>` },
  { id: 'assonnati', label: 'assonnati', svg: EYE_WHITES + `<path d="M97 80 Q126 42 155 80 Z" fill="${INK}"/><path d="M147 82 Q176 44 205 82 Z" fill="${INK}"/><circle cx="126" cy="94" r="5" fill="${INK}"/><circle cx="176" cy="96" r="5" fill="${INK}"/>` },
  { id: 'strabici', label: 'strabici', svg: EYE_WHITES + `<circle cx="144" cy="88" r="6" fill="${INK}"/><circle cx="158" cy="88" r="6" fill="${INK}"/>` },
  { id: 'arrabbiati', label: 'arrabbiati', svg: EYE_WHITES + `<circle cx="130" cy="88" r="6" fill="${INK}"/><circle cx="172" cy="90" r="6" fill="${INK}"/><path d="M94 50 L150 70 L150 58 L98 38 Z" fill="${INK}"/><path d="M208 52 L152 72 L152 60 L204 40 Z" fill="${INK}"/>` },
  { id: 'cuori', label: 'a cuore', svg: heart(126, 82) + heart(176, 84) }
]

const byId = (list, id) => list.find(x => x.id === id) || list[0]

// Gli argomenti arrivano già validati (id dal catalogo, rot numerico): nessun testo esterno entra nell'SVG
export function cowSvg({ head, eyes, rot }) {
  const h = byId(HEADS, head)
  const e = byId(EYES, eyes)
  return `<svg viewBox="${VIEWBOX}" xmlns="http://www.w3.org/2000/svg">${BODY}${h.neck || ''}` +
    `<g transform="rotate(${Number(rot) || 0} ${PIVOT})">${h.head}${e.svg}</g></svg>`
}

// Validazione al confine (URL/localStorage): id sconosciuto → primo del catalogo, rot limitato a ±180
export const validHead = id => byId(HEADS, id).id
export const validEyes = id => byId(EYES, id).id
export function validRot(v) {
  const n = parseInt(v, 10)
  return Number.isNaN(n) ? 0 : Math.max(-180, Math.min(180, n))
}
