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

// Corpo della vecchia cow1.png, ricalcato sui pixel dell'immagine ingrandita 2x e centrato su x=150
const SILHOUETTE = 'M322 20 C375 22 440 55 470 100 C485 125 492 150 500 175 C522 225 538 275 538 325 C538 355 532 372 522 386 C512 410 500 432 489 448 L482 637 L394 635 L397 505 C365 520 335 527 300 527 C260 527 225 520 193 505 L182 635 L102 628 L117 442 C108 420 94 365 94 320 C94 260 112 200 136 160 C150 125 165 95 190 70 C225 35 275 19 322 20 Z'
const BODY = `
<defs><clipPath id="cow-body"><path d="${SILHOUETTE}"/></clipPath></defs>
<g fill="${INK}" transform="translate(-7 2.2) scale(0.5)">
  <path fill="${PINK}" d="M255 515 L331 515 C330 545 322 575 316 594 C308 602 302 590 297 562 C294 545 288 545 286 560 C283 580 278 592 271 584 C262 565 256 540 255 515 Z"/>
  <path fill="${WHITE}" d="${SILHOUETTE}"/>
  <g clip-path="url(#cow-body)">
    <path d="M139 155 L143 258 L120 305 L130 382 L90 392 L80 290 L105 200 Z"/>
    <path d="M470 172 L495 150 L550 260 L550 370 L524 383 L478 362 L462 278 Z"/>
    <path d="M150 401 L208 420 L255 420 L304 476 L397 499 L397 508 C365 522 335 528 305 527 C240 524 172 492 130 448 Z"/>
    <path d="M100 594 L190 602 L188 645 L98 638 Z M390 599 L490 601 L490 645 L390 645 Z"/>
  </g>
  <path fill="none" stroke="${EDGE}" stroke-width="3" d="${SILHOUETTE}"/>
</g>`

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

// Testa della vecchia cow1.png, ricalcata sui pixel dell'immagine ingrandita 3x (gli occhi restano un livello a parte)
const ORIGINAL = `
<g transform="translate(150 81) scale(0.34) translate(-474 -222)">
  <path fill="${INK}" d="M310 95 C350 55 410 33 470 33 C540 33 610 55 655 90 C690 68 720 60 750 64 C785 70 802 85 800 98 C790 135 760 165 720 185 C700 196 685 202 670 205 C660 270 630 325 590 362 C585 400 615 430 615 470 C615 535 550 578 475 578 C400 578 338 535 338 465 C338 425 355 400 360 382 C360 355 330 340 310 300 C295 270 285 240 283 215 C240 205 200 180 175 145 C155 115 148 90 152 78 C165 58 215 62 250 74 C275 82 295 90 310 95 Z"/>
  <path fill="${HORN}" d="M332 36 C350 52 374 76 372 95 C370 112 352 120 337 112 C318 100 318 62 332 36 Z"/>
  <path fill="${HORN}" d="M638 36 C620 52 590 76 590 94 C592 110 608 118 624 110 C646 98 650 62 638 36 Z"/>
  <path fill="#b05c80" d="M378 480 C385 462 410 462 432 464 C455 468 470 485 474 506 C480 480 498 468 522 468 C552 470 566 488 566 508 L548 548 L544 570 L532 556 C490 545 435 546 386 556 L388 532 Z"/>
  <ellipse cx="425" cy="505" rx="32" ry="20" fill="${INK}"/>
  <ellipse cx="520" cy="511" rx="30" ry="20" fill="${INK}"/>
</g>`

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

// Testa cyborg: pelle strappata (bordo rosa) che lascia vedere placche di metallo con rivetti
const METAL = '#8f9aa4'
const torn = d => `<path d="${d}" fill="${METAL}" stroke="${PINK}" stroke-width="3" stroke-linejoin="round"/>`
const DAMAGE = torn('M168 34 L182 30 L196 38 L212 34 L222 48 L218 62 L226 76 L216 92 L222 108 L206 120 L196 114 L184 122 L172 112 L162 116 L158 100 L164 88 L156 74 L162 60 L156 46 Z') +
  `<path d="M168 60 L220 58 M166 102 L218 100" stroke="#6e7882" stroke-width="2"/><path d="M178 40 L192 36" stroke="#d5dde3" stroke-width="2"/>` +
  [[172, 48], [210, 46], [214, 110], [170, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#5b6670"/>`).join('') +
  torn('M94 36 L108 28 L122 34 L118 48 L102 50 Z') +
  `<path d="M106 122 L128 112 M110 132 L126 124" stroke="${PINK}" stroke-width="2.5" stroke-linecap="round"/>`

// Criniera da leone: due corone di ciuffi attorno al centro della testa, disegnate prima del cranio
const tufts = (n, radius, r, fill) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * 2 * Math.PI
  return `<circle cx="${(150 + radius * Math.cos(a)).toFixed(1)}" cy="${(104 + radius * 1.05 * Math.sin(a)).toFixed(1)}" r="${r}" fill="${fill}"/>`
}).join('')
// bordo esterno a punte (più leone che pecora), poi ciuffi tondi verso l'interno
const spikes = (n, inner, outer, fill) => `<path d="${Array.from({ length: n * 2 }, (_, i) => {
  const a = (i / (n * 2)) * 2 * Math.PI
  const r = i % 2 ? inner : outer
  return (i ? 'L' : 'M') + (150 + r * Math.cos(a)).toFixed(1) + ' ' + (104 + r * 1.05 * Math.sin(a)).toFixed(1)
}).join(' ')} Z" fill="${fill}"/>`
const MANE = spikes(16, 112, 150, '#a8561a') + tufts(20, 98, 26, '#c9741f') + tufts(18, 80, 24, '#e39a35') + tufts(14, 64, 20, '#f2bd5c')

export const HEADS = [
  { id: 'classica', label: 'Classica', head: EARS + HORNS + SKULL + NOSE },
  { id: 'originale', label: 'Originale', head: ORIGINAL },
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
  { id: 'hawaii', label: 'Hawaiana', head: EARS + HORNS + SKULL + NOSE + flower(232, 40, '#ff4f9a'), neck: lei() },
  { id: 'cyborg', label: 'Cyborg', head: EARS + HORNS + SKULL + NOSE + DAMAGE },
  { id: 'leone', label: 'Criniera da leone', head: MANE + EARS + HORNS + SKULL + NOSE }
]

const EYE_WHITES = `<ellipse cx="126" cy="80" rx="27" ry="33" fill="${WHITE}"/><ellipse cx="176" cy="82" rx="27" ry="33" fill="${WHITE}"/>`
const heart = (x, y) => `<path d="M${x} ${y + 24} L${x - 24} ${y - 2} Q${x - 28} ${y - 24} ${x - 11} ${y - 24} Q${x - 2} ${y - 24} ${x} ${y - 13} Q${x + 2} ${y - 24} ${x + 11} ${y - 24} Q${x + 28} ${y - 24} ${x + 24} ${y - 2} Z" fill="#e33"/>`

// Occhiali da sole stile Matrix: lenti strette sopra il bianco degli occhi, montatura chiara per staccare dal nero
const lens = x => `<path d="M${x} 71 Q${x + 24} 65 ${x + 48} 71 Q${x + 48} 97 ${x + 24} 99 Q${x} 97 ${x} 71 Z" fill="#050a06" stroke="#aab7bd" stroke-width="2.5"/>` +
  `<path d="M${x + 9} 75 v7 M${x + 9} 86 v5 M${x + 18} 79 v12 M${x + 36} 74 v5 M${x + 36} 83 v8" stroke="#3dff72" stroke-width="2.5" stroke-dasharray="3 2" opacity="0.85"/>`
const GLASSES = `<path d="M100 74 L72 64 M202 74 L230 64 M148 74 Q151 68 154 74" stroke="#aab7bd" stroke-width="3" fill="none" stroke-linecap="round"/>` + lens(100) + lens(154)

// Occhiali da sole neri: lenti grandi, bordo grigio e riflesso bianco per staccare dalla testa nera
const blackLens = x => `<path d="M${x} 64 L${x + 50} 64 Q${x + 50} 100 ${x + 25} 102 Q${x} 100 ${x} 64 Z" fill="#0b0b0b" stroke="#6b6b6b" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M${x + 8} 72 L${x + 18} 72 M${x + 8} 78 L${x + 13} 78" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`
const SUNGLASSES = `<path d="M100 68 L72 60 M202 68 L230 60 M150 68 L152 68" stroke="#6b6b6b" stroke-width="5" stroke-linecap="round"/>` + blackLens(100) + blackLens(152)

// Aviatore a specchio: lenti a goccia sfumate, montatura sottile dorata con doppio ponte
const aviatorLens = x => `<path d="M${x} 66 Q${x + 26} 58 ${x + 52} 66 Q${x + 54} 92 ${x + 34} 104 Q${x + 4} 108 ${x} 66 Z" fill="url(#mirror)" stroke="#d9b44a" stroke-width="2.5"/>` +
  `<path d="M${x + 12} 74 L${x + 30} 70" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`
const AVIATOR = '<defs><linearGradient id="mirror" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#3b6fd6"/><stop offset="0.5" stop-color="#9fd3f0"/><stop offset="1" stop-color="#f2a33a"/></linearGradient></defs>' +
  `<path d="M100 68 L72 60 M204 68 L230 60 M150 66 Q153 62 154 66 M148 74 L156 74" stroke="#d9b44a" stroke-width="2.5" fill="none" stroke-linecap="round"/>` + aviatorLens(98) + aviatorLens(152)

// Occhialini tondi da vampiro: lenti piccole blu calate sul naso sulla parte bassa degli occhi, pupille dietro le lenti
const VAMPIRE = EYE_WHITES + `<circle cx="128" cy="105" r="5" fill="${INK}"/><circle cx="172" cy="106" r="5" fill="${INK}"/>` +
  `<path d="M110 100 L72 74 M192 100 L230 74 M142 103 Q150 97 158 103" stroke="#c9a64a" stroke-width="2.5" fill="none" stroke-linecap="round"/>` +
  `<circle cx="127" cy="104" r="16" fill="#2f6fd0" fill-opacity="0.7" stroke="#c9a64a" stroke-width="2.5"/><circle cx="173" cy="105" r="16" fill="#2f6fd0" fill-opacity="0.7" stroke="#c9a64a" stroke-width="2.5"/>` +
  `<path d="M119 99 Q122 94 128 94 M165 100 Q168 95 174 95" stroke="${WHITE}" stroke-width="2" fill="none" opacity="0.7"/>`

export const EYES = [
  { id: 'classici', label: 'classici', svg: EYE_WHITES + `<circle cx="131" cy="83" r="5" fill="${INK}"/><circle cx="170" cy="83" r="5" fill="${INK}"/>` },
  { id: 'sorpresi', label: 'sorpresi', svg: EYE_WHITES + `<circle cx="126" cy="80" r="11" fill="${INK}"/><circle cx="176" cy="82" r="11" fill="${INK}"/><circle cx="130" cy="75" r="3.5" fill="${WHITE}"/><circle cx="180" cy="77" r="3.5" fill="${WHITE}"/>` },
  { id: 'assonnati', label: 'assonnati', svg: EYE_WHITES + `<path d="M97 80 Q126 42 155 80 Z" fill="${INK}"/><path d="M147 82 Q176 44 205 82 Z" fill="${INK}"/><circle cx="126" cy="94" r="5" fill="${INK}"/><circle cx="176" cy="96" r="5" fill="${INK}"/>` },
  { id: 'strabici', label: 'strabici', svg: EYE_WHITES + `<circle cx="144" cy="88" r="6" fill="${INK}"/><circle cx="158" cy="88" r="6" fill="${INK}"/>` },
  { id: 'arrabbiati', label: 'arrabbiati', svg: EYE_WHITES + `<circle cx="130" cy="88" r="6" fill="${INK}"/><circle cx="172" cy="90" r="6" fill="${INK}"/><path d="M94 50 L150 70 L150 58 L98 38 Z" fill="${INK}"/><path d="M208 52 L152 72 L152 60 L204 40 Z" fill="${INK}"/>` },
  { id: 'cuori', label: 'a cuore', svg: heart(126, 82) + heart(176, 84) },
  { id: 'matrix', label: 'occhiali Matrix', svg: EYE_WHITES + GLASSES },
  { id: 'sole', label: 'occhiali da sole', svg: SUNGLASSES },
  { id: 'aviatore', label: 'aviatore a specchio', svg: AVIATOR },
  { id: 'vampiro', label: 'occhialini da vampiro', svg: VAMPIRE },
  // un occhio normale, l'altro un'orbita metallica con luce rossa (alone, luce, riflesso)
  {
    id: 'cyborg', label: 'cyborg',
    svg: `<ellipse cx="126" cy="80" rx="27" ry="33" fill="${WHITE}"/><circle cx="131" cy="83" r="5" fill="${INK}"/>` +
      `<ellipse cx="176" cy="82" rx="27" ry="33" fill="#2a2f35" stroke="${METAL}" stroke-width="4"/>` +
      '<circle cx="176" cy="84" r="20" fill="#ff2a2a" opacity="0.35"/><circle cx="176" cy="84" r="10" fill="#ff2a2a"/><circle cx="173" cy="81" r="3.5" fill="#ffd0d0"/>'
  }
]

const byId = (list, id) => list.find(x => x.id === id) || list[0]

// Gli argomenti arrivano già validati (id dal catalogo, rot numerico): nessun testo esterno entra nell'SVG
// Alone attorno alla sagoma: dilata l'alfa di `width`, lo colora e lo sfoca; dentro l'SVG così finisce nell'export
const haloFilter = ({ width, color, blur }) => '<defs><filter id="cow-halo" filterUnits="userSpaceOnUse" x="-150" y="-180" width="600" height="700" color-interpolation-filters="sRGB">' +
  `<feMorphology in="SourceAlpha" operator="dilate" radius="${width}" result="d"/><feFlood flood-color="${color}"/><feComposite in2="d" operator="in"/>` +
  `<feGaussianBlur stdDeviation="${blur}"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`

// halo: { width, color, blur } già validati (validHaloWidth/validHaloColor/validHaloBlur); width 0 = senza alone
export function cowSvg({ head, eyes, rot, halo }) {
  const h = byId(HEADS, head)
  const e = byId(EYES, eyes)
  const on = halo && halo.width > 0
  return `<svg viewBox="${VIEWBOX}" xmlns="http://www.w3.org/2000/svg">${on ? haloFilter(halo) : ''}<g${on ? ' filter="url(#cow-halo)"' : ''}>${BODY}${h.neck || ''}` +
    `<g transform="rotate(${Number(rot) || 0} ${PIVOT})">${h.head}${e.svg}</g></g></svg>`
}

// Validazione al confine (URL/localStorage): id sconosciuto → primo del catalogo, rot limitato a ±180
export const validHead = id => byId(HEADS, id).id
export const validEyes = id => byId(EYES, id).id
export function validRot(v) {
  const n = parseInt(v, 10)
  return Number.isNaN(n) ? 0 : Math.max(-180, Math.min(180, n))
}

// Dimensione in percentuale: DEFAULT_SIZE è la misura di design (302px sullo stage)
export const DEFAULT_SIZE = 80
const percent = (v, def, min, max) => {
  const n = parseInt(v, 10)
  return Number.isNaN(n) ? def : Math.max(min, Math.min(max, n))
}
export const validSize = v => percent(v, DEFAULT_SIZE, 20, 100)
// dimensione del testo nel fumetto, rispetto all'adattamento automatico
export const validTextSize = v => percent(v, 100, 50, 200)

// Alone: spessore assente = automatico (null: acceso solo sugli sfondi scuri), colore solo #rrggbb perché finisce nell'SVG
export const HALO_AUTO_WIDTH = 3
export const validHaloWidth = v => (v == null || v === '') ? null : percent(v, null, 0, 10)
export const validHaloColor = v => /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : '#ffffff'
export const validHaloBlur = v => percent(v, 3, 0, 10)

// Tipi di balloon: id usato come param `style` e come classe CSS
export const BUBBLES = [
  { id: 'speech', label: 'Parlato', icon: ['far', 'comment'] },
  { id: 'thought', label: 'Pensato', icon: ['fas', 'brain'] },
  { id: 'shout', label: 'Urlato', icon: ['fas', 'bullhorn'] }
]
export const validStyle = id => byId(BUBBLES, id).id

// Contorno frastagliato dell'urlato in un box 100×100: punte alternate lungo un rettangolo arrotondato
const squircle = v => Math.sign(v) * Math.abs(v) ** 0.6
export const BURST = Array.from({ length: 36 }, (_, i) => {
  const a = (i * Math.PI) / 18
  const r = i % 2 ? 41 : 50
  return `${(50 + r * squircle(Math.cos(a))).toFixed(1)},${(50 + r * squircle(Math.sin(a))).toFixed(1)}`
}).join(' ')
