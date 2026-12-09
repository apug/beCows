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
// perno della testa e bocca (sotto il muso) nel viewBox: servono alla freccia del fumetto
export const HEAD_PIVOT = { x: 150, y: 110 }
export const MOUTH = { x: 150, y: 190 }
export const VIEWBOX = '0 -26 300 358'

// Corpo della vecchia cow1.png, ricalcato sui pixel dell'immagine ingrandita 2x e centrato su x=150
const SILHOUETTE = 'M322 20 C375 22 440 55 470 100 C485 125 492 150 500 175 C522 225 538 275 538 325 C538 355 532 372 522 386 C512 410 500 432 489 448 L482 637 L394 635 L397 505 C365 520 335 527 300 527 C260 527 225 520 193 505 L182 635 L102 628 L117 442 C108 420 94 365 94 320 C94 260 112 200 136 160 C150 125 165 95 190 70 C225 35 275 19 322 20 Z'
// Corpo parametrico nelle coordinate del PNG (gruppo scalato 0.5): pelle, macchie, mammella, sagoma; under/over = dettagli sotto/sopra
const cowBody = ({ skin = WHITE, patch = INK, udder = PINK, outline = SILHOUETTE, under = '', over = '' } = {}) => `
<defs><clipPath id="cow-body"><path d="${outline}"/></clipPath></defs>
<g fill="${patch}" transform="translate(-7 2.2) scale(0.5)">${under}
  <path fill="${udder}" d="M255 515 L331 515 C330 545 322 575 316 594 C308 602 302 590 297 562 C294 545 288 545 286 560 C283 580 278 592 271 584 C262 565 256 540 255 515 Z"/>
  <path fill="${skin}" d="${outline}"/>
  <g clip-path="url(#cow-body)">
    <path d="M139 155 L143 258 L120 305 L130 382 L90 392 L80 290 L105 200 Z"/>
    <path d="M470 172 L495 150 L550 260 L550 370 L524 383 L478 362 L462 278 Z"/>
    <path d="M150 401 L208 420 L255 420 L304 476 L397 499 L397 508 C365 522 335 528 305 527 C240 524 172 492 130 448 Z"/>
    <path d="M100 594 L190 602 L188 645 L98 638 Z M390 599 L490 601 L490 645 L390 645 Z"/>
  </g>
  <path fill="none" stroke="${EDGE}" stroke-width="3" d="${outline}"/>${over}
</g>`

// Ossa: tratto chiaro con bordo scuro, in coordinate finali
const BONE = '#efe6cf'
const BONE_EDGE = '#6f6656'
const bone = (d, w) => `<path d="${d}" stroke="${BONE_EDGE}" stroke-width="${w + 4}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${BONE}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`
const knob = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${BONE}" stroke="${BONE_EDGE}" stroke-width="2"/>`

// Scheletro visto di fronte: colonna, costole sotto la testa, bacino, due zampe con zoccoli
const SKELETON_BODY = bone('M150 120 V262', 10) +
  Array.from({ length: 6 }, (_, i) => {
    const y = 150 + i * 18
    const w = 96 - i * 9
    return bone(`M150 ${y} Q${150 - w} ${y - 8} ${158 - w} ${y + 24} M150 ${y} Q${150 + w} ${y - 8} ${142 + w} ${y + 24}`, 6)
  }).join('') +
  bone('M104 250 Q150 232 196 250 Q190 272 150 266 Q110 272 104 250 Z', 6) +
  [66, 214].map(x => bone(`M${x} 228 V312`, 10) + knob(x - 4, 228) + knob(x + 4, 228) + knob(x - 4, 270) + knob(x + 4, 270) +
    `<rect x="${x - 20}" y="310" width="40" height="13" rx="4" fill="${INK}"/>`).join('')

// Zombie: pelle verdastra, macchie marce, cuciture e una ferita sulla pancia con le costole
const ZOMBIE_BODY = cowBody({
  skin: '#b7c99b',
  patch: '#4d6a3c',
  udder: '#a3868e',
  // sotto y≈400 (coordinate PNG): più in alto li coprirebbe la testa
  over: '<path d="M150 440 L250 470" stroke="#2f2a2a" stroke-width="5" fill="none"/>' +
    [0, 1, 2, 3, 4].map(i => `<path d="M${158 + i * 22} ${432 + i * 6.6} l6 18" stroke="#2f2a2a" stroke-width="4"/>`).join('') +
    '<ellipse cx="420" cy="440" rx="42" ry="30" fill="#7a2730"/><path d="M392 430 Q420 422 448 430 M390 444 Q420 436 450 444 M394 458 Q420 450 446 458" stroke="#efe6cf" stroke-width="6" fill="none"/>'
})

// Pirata: zampa destra sostituita da una gamba di legno sotto il corpo
const PEG = '<path d="M412 470 L468 470 L452 640 L432 640 Z" fill="#9a6331" stroke="#5a3a1c" stroke-width="6"/>' +
  '<path d="M418 520 L462 520 M424 580 L456 580" stroke="#5a3a1c" stroke-width="6"/><rect x="426" y="628" width="32" height="14" rx="4" fill="#5a3a1c"/>'
const PIRATE_BODY = cowBody({ outline: SILHOUETTE.replace('L482 637 L394 635 L397 505', 'L470 505 L397 505'), under: PEG })

export const BODIES = [
  { id: 'classico', label: 'Classico', svg: cowBody() },
  { id: 'scheletro', label: 'Scheletro', svg: SKELETON_BODY },
  { id: 'zombie', label: 'Zombie', svg: ZOMBIE_BODY },
  { id: 'pirata', label: 'Pirata (gamba di legno)', svg: PIRATE_BODY }
]

const EARS = `
<ellipse cx="56" cy="50" rx="40" ry="18" transform="rotate(-16 56 50)" fill="${INK}"/>
<ellipse cx="244" cy="50" rx="40" ry="18" transform="rotate(16 244 50)" fill="${INK}"/>`
const CLASSIC_HORNS = `
<path d="M104 30 Q94 6 108 -6 Q115 12 122 26 Z" fill="${HORN}"/>
<path d="M196 30 Q206 6 192 -6 Q185 12 178 26 Z" fill="${HORN}"/>`
const SKULL = `<path d="M70 62 Q70 16 150 16 Q230 16 230 62 Q230 110 202 140 Q208 192 150 198 Q92 192 98 140 Q70 110 70 62 Z" fill="${INK}"/>`
const NOSE = `
<ellipse cx="150" cy="166" rx="35" ry="21" fill="${PINK}"/>
<ellipse cx="137" cy="163" rx="9" ry="7" fill="${PINK_DARK}"/>
<ellipse cx="163" cy="163" rx="9" ry="7" fill="${PINK_DARK}"/>`

const ORIGINAL_HORNS = `  <path fill="${HORN}" d="M332 36 C350 52 374 76 372 95 C370 112 352 120 337 112 C318 100 318 62 332 36 Z"/>
  <path fill="${HORN}" d="M638 36 C620 52 590 76 590 94 C592 110 608 118 624 110 C646 98 650 62 638 36 Z"/>
`
// Testa della vecchia cow1.png, ricalcata sui pixel dell'immagine ingrandita 3x (gli occhi restano un livello a parte)
const ORIGINAL = own => `
<g transform="translate(150 81) scale(0.34) translate(-474 -222)">
  <path fill="${INK}" d="M310 95 C350 55 410 33 470 33 C540 33 610 55 655 90 C690 68 720 60 750 64 C785 70 802 85 800 98 C790 135 760 165 720 185 C700 196 685 202 670 205 C660 270 630 325 590 362 C585 400 615 430 615 470 C615 535 550 578 475 578 C400 578 338 535 338 465 C338 425 355 400 360 382 C360 355 330 340 310 300 C295 270 285 240 283 215 C240 205 200 180 175 145 C155 115 148 90 152 78 C165 58 215 62 250 74 C275 82 295 90 310 95 Z"/>
${own ? ORIGINAL_HORNS : ''}  <path fill="#b05c80" d="M378 480 C385 462 410 462 432 464 C455 468 470 485 474 506 C480 480 498 468 522 468 C552 470 566 488 566 508 L548 548 L544 570 L532 556 C490 545 435 546 386 556 L388 532 Z"/>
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

// Elmo e maschera di Vader: sagoma del cranio in nero lucido, cupola con falde, lenti e presa d'aria
const SKULL_PATH = 'M70 62 Q70 16 150 16 Q230 16 230 62 Q230 110 202 140 Q208 192 150 198 Q92 192 98 140 Q70 110 70 62 Z'
const VADER_MASK =
  '<path d="M74 50 L50 88 L78 84 Z M226 50 L250 88 L222 84 Z" fill="#232025" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/>' +
  `<path d="${SKULL_PATH}" fill="#232025" stroke="#000" stroke-width="3"/>` +
  '<path d="M74 44 Q74 -18 150 -18 Q226 -18 226 44 L232 58 Q234 66 226 66 L74 66 Q66 66 68 58 Z" fill="#232025" stroke="#000" stroke-width="3" stroke-linejoin="round"/>' +
  '<path d="M150 -18 V40" stroke="#3a3f45" stroke-width="4"/><path d="M74 44 H226" stroke="#101014" stroke-width="8"/>' +
  '<path d="M96 6 Q110 -8 132 -10" stroke="#6e7882" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.6"/>' +
  '<path d="M96 74 Q126 62 150 74 Q146 96 122 98 Q100 96 96 74 Z M204 74 Q174 62 150 74 Q154 96 178 98 Q200 96 204 74 Z" fill="#101014" stroke="#3a3f45" stroke-width="2.5"/>' +
  '<path d="M104 76 Q116 70 128 72" stroke="#6e7882" stroke-width="2.5" fill="none" opacity="0.7"/>' +
  '<path d="M96 66 L150 60 L204 66" stroke="#101014" stroke-width="6" fill="none"/>' +
  '<path d="M104 108 L128 132 M196 108 L172 132" stroke="#3a3f45" stroke-width="4" fill="none"/>' +
  '<path d="M150 128 L126 176 H174 Z" fill="#101014" stroke="#3a3f45" stroke-width="2.5"/>' +
  '<path d="M138 152 H162 M133 162 H167 M129 170 H171" stroke="#8f9aa4" stroke-width="2.5"/>' +
  '<path d="M112 150 Q104 168 116 182 M188 150 Q196 168 184 182" stroke="#3a3f45" stroke-width="5" fill="none"/>'

// Teschio di mucca: osso chiaro, narici vuote, denti, una crepa; le orbite le danno gli occhi "scheletro"
const BONE_SKULL = horns => horns + `<path d="${SKULL_PATH}" fill="${BONE}" stroke="${BONE_EDGE}" stroke-width="4"/>` +
  `<path d="M140 150 Q130 168 140 176 Q146 166 140 150 Z M160 150 Q170 168 160 176 Q154 166 160 150 Z" fill="${INK}"/>` +
  `<path d="M120 186 H180" stroke="${BONE_EDGE}" stroke-width="3"/>` + [126, 138, 150, 162, 174].map(x => `<path d="M${x} 180 V192" stroke="${BONE_EDGE}" stroke-width="2.5"/>`).join('') +
  `<path d="M150 18 L144 34 L154 44 L148 58" stroke="${BONE_EDGE}" stroke-width="2.5" fill="none"/>`

// Testa zombie: pelle verde marcia, orecchio morso, cuciture sulla fronte, muso spento
const ZOMBIE_GREEN = '#6d8a58'
const ZOMBIE_HEAD = horns => `<ellipse cx="56" cy="50" rx="40" ry="18" transform="rotate(-16 56 50)" fill="#4d6a3c"/>` +
  `<path d="M206 40 Q244 30 282 46 L270 52 L262 46 L256 58 L246 52 Q226 62 206 60 Z" fill="#4d6a3c"/>` + horns +
  `<path d="${SKULL_PATH}" fill="${ZOMBIE_GREEN}"/>` +
  '<path d="M84 80 Q100 60 118 74 Q112 100 92 104 Z M190 130 Q214 120 210 144 Q196 150 190 130 Z" fill="#4d6a3c"/>' +
  '<path d="M112 40 L188 46" stroke="#2f2a2a" stroke-width="3"/>' + [118, 134, 150, 166, 182].map(x => `<path d="M${x} 34 l-2 16" stroke="#2f2a2a" stroke-width="2.5"/>`).join('') +
  `<ellipse cx="150" cy="166" rx="35" ry="21" fill="#a3868e"/><ellipse cx="137" cy="163" rx="9" ry="7" fill="#5e3f4b"/><ellipse cx="163" cy="163" rx="9" ry="7" fill="#5e3f4b"/>`

// Teste: `head(horns)` riceve le corna da disegnare al loro posto (null = le corna proprie della testa).
// Le corna dello slot stanno dove stanno le classiche: dietro il cranio, davanti alle orecchie.
const std = extra => horns => EARS + (horns ?? CLASSIC_HORNS) + SKULL + NOSE + extra
export const HEADS = [
  { id: 'classica', label: 'Classica', head: std('') },
  // corna proprie dentro il disegno scalato; quelle dello slot vanno dietro tutta la testa
  { id: 'originale', label: 'Originale', head: horns => (horns ?? '') + ORIGINAL(horns === null) },
  {
    id: 'lingua', label: 'Lingua fuori',
    head: std(`<path d="M138 184 Q150 226 164 184 Z" fill="${TONGUE}"/><path d="M151 188 L151 208" stroke="${PINK_DARK}" stroke-width="2"/>`)
  },
  { id: 'cyborg', label: 'Cyborg', head: std(DAMAGE) },
  { id: 'leone', label: 'Criniera da leone', head: horns => MANE + std('')(horns) },
  { id: 'scheletro', label: 'Teschio', head: horns => BONE_SKULL(horns ?? CLASSIC_HORNS) },
  { id: 'zombie', label: 'Zombie', head: horns => ZOMBIE_HEAD(horns ?? CLASSIC_HORNS) },
  // elmo liscio: corna "classiche" = nessuna; gli occhi dello slot restano sopra la maschera
  { id: 'vader', label: 'Elmo di Darth Vader', head: horns => (horns ?? '') + VADER_MASK }
]

// Corna: slot nelle coordinate della testa (ruotano con lei); il disegno è il corno sinistro, il destro è lo specchio
const pair = left => left + `<g transform="translate(300 0) scale(-1 1)">${left}</g>`
const WOOD = '#8a5a32'
export const HORNS = [
  { id: 'classiche', label: 'classiche', svg: null },
  { id: 'nessuna', label: 'nessuna', svg: '' },
  {
    id: 'alce', label: 'corna da alce',
    svg: pair('<path d="M106 28 Q64 18 42 -16 L54 -20 Q62 -2 72 2 L70 -22 L82 -22 L84 4 Q96 6 96 -10 L108 -10 Q108 14 120 22 Z" fill="#b07a3c"/>')
  },
  {
    id: 'renna', label: 'corna da renna',
    svg: pair(`<path d="M114 28 Q100 2 82 -34 M98 0 L74 -6 M90 -14 L100 -40 M84 -28 L62 -36 M76 -4 L66 -20" stroke="${WOOD}" stroke-width="7" stroke-linecap="round" fill="none"/>`)
  },
  {
    id: 'ariete', label: 'corna da ariete',
    svg: pair('<path d="M112 30 Q78 0 56 26 Q40 52 62 68 Q84 80 92 60 Q96 44 80 42 Q70 44 72 54" stroke="#c9a86b" stroke-width="14" stroke-linecap="round" fill="none"/>' +
      '<path d="M100 18 l-6 10 M80 10 l0 12 M62 20 l8 8 M52 40 l12 2" stroke="#a88a52" stroke-width="2.5"/>')
  },
  {
    id: 'unicorno', label: 'corno da unicorno',
    svg: '<path d="M150 -58 L138 24 L162 24 Z" fill="#ffe680" stroke="#d4a72c" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M141 6 L160 -2 M143 -12 L157 -18 M145 -30 L155 -34" stroke="#d4a72c" stroke-width="2.5"/>'
  },
  { id: 'diavolo', label: 'corna da diavolo', svg: pair('<path d="M106 30 Q86 4 100 -30 Q108 0 126 24 Z" fill="#d62828" stroke="#8e1414" stroke-width="2"/>') },
  {
    id: 'triceratopo', label: 'corna da triceratopo',
    svg: pair('<path d="M104 30 L64 -52 L124 22 Z" fill="#efe6cf" stroke="#8a7d5c" stroke-width="2.5" stroke-linejoin="round"/>') +
      '<path d="M140 18 L150 -18 L160 18 Z" fill="#efe6cf" stroke="#8a7d5c" stroke-width="2.5" stroke-linejoin="round"/>'
  },
  {
    id: 'parabole', label: 'antenne paraboliche',
    svg: pair('<path d="M114 28 L96 -10" stroke="#6e7882" stroke-width="5"/>' +
      '<ellipse cx="88" cy="-24" rx="24" ry="11" transform="rotate(-30 88 -24)" fill="#e3e8ec" stroke="#6e7882" stroke-width="3"/>' +
      '<path d="M88 -24 L72 -46" stroke="#6e7882" stroke-width="2.5"/><circle cx="72" cy="-46" r="4" fill="#d22"/>')
  },
  {
    id: 'antenne-tv', label: 'antenne TV',
    svg: '<path d="M150 12 L92 -56 M150 12 L208 -56" stroke="#b9c3ca" stroke-width="4" stroke-linecap="round"/>' +
      `<circle cx="92" cy="-56" r="6" fill="${INK}"/><circle cx="208" cy="-56" r="6" fill="${INK}"/><path d="M128 20 Q150 -6 172 20 Z" fill="${INK}"/>`
  },
  {
    id: 'insetto', label: 'antenne da insetto',
    svg: pair(`<path d="M128 20 Q120 -16 92 -40" stroke="${INK}" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="90" cy="-42" r="7" fill="${INK}"/>`)
  },
  {
    id: 'candeline', label: 'candeline',
    svg: pair('<rect x="104" y="-22" width="14" height="50" rx="3" fill="#fff"/><path d="M104 -10 l14 -8 M104 6 l14 -8 M104 22 l14 -8" stroke="#e33" stroke-width="4"/>' +
      '<path d="M111 -26 V-22" stroke="#1b1418" stroke-width="2"/><path d="M111 -46 Q119 -34 111 -26 Q103 -34 111 -46 Z" fill="#ff9a1f"/><path d="M111 -38 Q114 -32 111 -29 Q108 -32 111 -38 Z" fill="#ffe680"/>')
  },
  {
    id: 'carote', label: 'carote',
    svg: pair('<path d="M116 28 L90 -34 L112 -40 Z" fill="#ff8c2a" stroke="#c95f0f" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M100 -24 l8 -2 M104 -8 l8 -2 M108 8 l6 -2" stroke="#c95f0f" stroke-width="2"/>' +
      '<path d="M100 -38 Q88 -58 92 -66 M102 -38 Q102 -60 110 -66 M104 -40 Q114 -56 122 -56" stroke="#2bb24c" stroke-width="5" stroke-linecap="round" fill="none"/>')
  },
  {
    id: 'banane', label: 'banane',
    svg: pair('<path d="M118 28 Q76 4 90 -46 Q96 -52 102 -46 Q90 -6 128 22 Z" fill="#ffd84a" stroke="#b8901f" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M90 -46 L94 -54 L100 -50" fill="#6b4a1c" stroke="#6b4a1c" stroke-width="3"/>')
  },
  {
    id: 'forchette', label: 'forchette',
    svg: pair('<path d="M116 30 L102 -8" stroke="#b9c3ca" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M90 -6 Q100 0 112 -10 L104 -26 L92 -22 Z" fill="#b9c3ca"/>' +
      '<path d="M92 -22 L84 -46 M96 -24 L90 -48 M100 -25 L96 -50 M104 -26 L102 -50" stroke="#b9c3ca" stroke-width="4" stroke-linecap="round"/>')
  },
  {
    id: 'lampadine', label: 'lampadine',
    svg: pair('<path d="M116 28 L108 4" stroke="#6e7882" stroke-width="5"/><rect x="98" y="-8" width="16" height="14" rx="2" fill="#9aa3ad" transform="rotate(-18 106 0)"/>' +
      '<circle cx="100" cy="-26" r="18" fill="#fff6b8" stroke="#d4a72c" stroke-width="3"/><path d="M96 -18 Q100 -30 104 -18" stroke="#d4a72c" stroke-width="2" fill="none"/>')
  },
  {
    id: 'gelato', label: 'coni gelato',
    svg: pair('<path d="M116 30 L94 -14 L122 -20 Z" fill="#e0a85a" stroke="#a8742f" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M100 -8 L118 -2 M98 -2 L120 4 M106 -16 L110 14" stroke="#a8742f" stroke-width="1.5"/>' +
      '<circle cx="106" cy="-28" r="16" fill="#ff9ec4"/><circle cx="100" cy="-34" r="3" fill="#fff" opacity="0.7"/>')
  }
]

// Collo: livello sotto la testa, non ruota; `head` è una parte opzionale disegnata sulla testa (ruota con lei)
// Curva del collo: quadratica da (82,188) a (218,188) con controllo (150,250), la stessa della collana
const NECK_CURVE = 'M82 188 Q150 250 218 188'
const alongNeck = (n, fn) => Array.from({ length: n + 1 }, (_, i) => {
  const t = i / n
  return fn(+((1 - t) ** 2 * 82 + 2 * (1 - t) * t * 150 + t ** 2 * 218).toFixed(1), +((1 - t) ** 2 * 188 + 2 * (1 - t) * t * 250 + t ** 2 * 188).toFixed(1), i)
}).join('')
export const NECKS = [
  { id: 'nessuno', label: 'nessuno', svg: '' },
  { id: 'hawaii', label: 'collana hawaiana', svg: lei(), head: flower(232, 40, '#ff4f9a') },
  {
    id: 'sciarpa', label: 'sciarpa',
    svg: '<path d="M182 214 L208 300 L180 306 L162 222 Z" fill="#d62828"/><path d="M186 270 L210 266 M190 286 L212 282" stroke="#fff" stroke-width="6"/>' +
      '<path d="M182 304 l0 10 M190 302 l1 10 M198 301 l1 10 M206 299 l1 10" stroke="#d62828" stroke-width="3"/>' +
      `<path d="${NECK_CURVE}" stroke="#d62828" stroke-width="30" stroke-linecap="round" fill="none"/>` +
      `<path d="${NECK_CURVE}" stroke="#fff" stroke-width="6" stroke-dasharray="14 18" fill="none"/>`
  },
  {
    id: 'campanaccio', label: 'campanaccio',
    svg: `<path d="${NECK_CURVE}" stroke="#7a4a22" stroke-width="12" fill="none"/>` +
      `<path d="M136 224 L164 224 L176 272 Q150 280 124 272 Z" fill="#d4a72c" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M132 238 L168 238" stroke="#b8860b" stroke-width="3"/><circle cx="150" cy="280" r="6" fill="${INK}"/>`
  },
  {
    id: 'papillon', label: 'papillon',
    svg: `<path d="M150 226 L118 210 L118 246 Z M150 226 L182 210 L182 246 Z" fill="#d62828" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="140" y="216" width="20" height="20" rx="4" fill="#a11" stroke="${INK}" stroke-width="3"/>`
  },
  {
    id: 'cravatta', label: 'cravatta',
    svg: `<path d="M138 214 L162 214 L156 232 L144 232 Z" fill="#2a5fd4" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M144 232 L156 232 L170 308 L150 326 L130 308 Z" fill="#2a5fd4" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      '<path d="M142 250 L162 262 M138 274 L166 290 M136 298 L168 314" stroke="#ffd84a" stroke-width="4"/>'
  },
  {
    id: 'collare', label: 'collare con borchie',
    svg: `<path d="${NECK_CURVE}" stroke="${INK}" stroke-width="18" fill="none"/>` +
      alongNeck(8, (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#d6dde3" stroke="#8f9aa4" stroke-width="1.5"/>`)
  },
  {
    id: 'catena', label: "catena d'oro",
    svg: alongNeck(14, (x, y) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="none" stroke="#e0b52c" stroke-width="4"/>`) +
      '<circle cx="150" cy="240" r="16" fill="#f2c230" stroke="#b8860b" stroke-width="3"/><text x="150" y="247" text-anchor="middle" font-size="20" font-weight="bold" fill="#b8860b">$</text>'
  }
]

// Cappelli: slot sopra testa e occhi, nelle coordinate della testa (ruotano con lei); coprono le corna dove serve
const GOLD = '#d4a72c'
export const HATS = [
  { id: 'nessuno', label: 'nessuno', svg: '' },
  {
    id: 'baseball', label: 'cappellino da baseball',
    svg: `<path d="M76 46 Q76 -8 150 -8 Q224 -8 224 46 Z" fill="#d22"/><path d="M150 -8 L150 46" stroke="#a11" stroke-width="2"/><path d="M206 42 Q262 40 286 56 Q248 60 212 54 Z" fill="#a11"/><circle cx="150" cy="-7" r="5" fill="#a11"/>`
  },
  {
    id: 'vichingo', label: 'elmo vichingo',
    svg: `<path d="M74 50 Q74 -10 150 -10 Q226 -10 226 50 Z" fill="#9aa3ad"/><rect x="70" y="42" width="160" height="14" rx="4" fill="#7b6a4e"/><rect x="145" y="-8" width="10" height="52" fill="#7b6a4e"/><path d="M80 34 Q40 22 36 -22 Q58 8 88 18 Z" fill="#f3ead2"/><path d="M220 34 Q260 22 264 -22 Q242 8 212 18 Z" fill="#f3ead2"/>`
  },
  {
    id: 'tricorno', label: 'tricorno da pirata',
    svg: `<circle cx="24" cy="64" r="7" fill="none" stroke="${GOLD}" stroke-width="3"/>` +
      `<path d="M44 40 Q150 -2 256 40 Q246 4 204 -8 Q150 -40 96 -8 Q54 4 44 40 Z" fill="#1d1a1f" stroke="${GOLD}" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M138 0 L162 18 M162 0 L138 18" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><circle cx="150" cy="2" r="8" fill="${WHITE}"/>` +
      `<circle cx="147" cy="1" r="2" fill="#1d1a1f"/><circle cx="153" cy="1" r="2" fill="#1d1a1f"/>`
  },
  {
    id: 'cowboy', label: 'cappello da cowboy',
    svg: '<path d="M86 56 Q80 -10 112 -20 Q130 -8 150 -14 Q170 -8 188 -20 Q220 -10 214 56 Z" fill="#a0692f"/>' +
      '<path d="M88 30 Q150 40 212 30 L213 42 Q150 52 87 42 Z" fill="#5a3a1c"/>' +
      '<path d="M24 28 Q60 54 150 50 Q240 54 276 28 Q268 62 150 66 Q32 62 24 28 Z" fill="#8b5a2b"/>'
  },
  {
    id: 'corona', label: 'corona',
    svg: `<path d="M106 26 L102 -22 L126 2 L150 -32 L174 2 L198 -22 L194 26 Z" fill="#f2c230" stroke="#b8860b" stroke-width="3" stroke-linejoin="round"/>` +
      '<circle cx="128" cy="14" r="5" fill="#d22"/><circle cx="150" cy="12" r="6" fill="#2a7fd4"/><circle cx="172" cy="14" r="5" fill="#2bb24c"/>'
  },
  {
    id: 'festa', label: 'cappello da festa',
    svg: '<path d="M118 26 L150 -58 L182 26 Z" fill="#ff5ca8"/>' +
      '<path d="M128 0 L166 -4 M122 16 L176 12 M138 -26 L160 -30" stroke="#ffe14d" stroke-width="5"/>' +
      `<circle cx="150" cy="-60" r="9" fill="#ffe14d"/><path d="M114 26 Q150 34 186 26" stroke="${WHITE}" stroke-width="4" fill="none"/>`
  },
  {
    // punta che ricade a destra, bordo di pelliccia sopra le corna, pompon
    id: 'natale', label: 'cappello di Babbo Natale',
    svg: '<path d="M80 40 Q96 -32 168 -42 Q232 -46 256 4 Q224 -14 198 -4 Q216 20 222 40 Z" fill="#d62828"/>' +
      '<path d="M120 -24 Q160 -38 200 -26" stroke="#b01e1e" stroke-width="4" fill="none"/>' +
      `<rect x="68" y="28" width="164" height="24" rx="12" fill="${WHITE}"/><circle cx="256" cy="6" r="14" fill="${WHITE}"/>` +
      '<path d="M82 36 h6 M110 44 h6 M150 36 h6 M190 44 h6 M214 36 h6" stroke="#dfe6ea" stroke-width="3" stroke-linecap="round"/>'
  },
  {
    // cappello da mago: cono blu con fascia dorata, stella e luna; sul livello cappello
    id: 'mago', label: 'cappello da mago',
    svg: `<path d="M92 34 L150 -66 L208 34 Z" fill="#2a5fd4" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      `<ellipse cx="150" cy="34" rx="82" ry="13" fill="#2a5fd4" stroke="${INK}" stroke-width="3"/>` +
      '<path d="M108 -8 Q150 -22 192 -8 L196 0 Q150 -14 104 0 Z" fill="#ffd531" stroke="#1b1418" stroke-width="1.5"/>' +
      '<polygon points="129,-18 131,-13 136,-13 132,-10 133,-5 129,-8 125,-5 126,-10 122,-13 127,-13" fill="#ffd531" stroke="#1b1418" stroke-width="1.5"/>' +
      '<path d="M168 -30 a9 9 0 1 0 9 11 a7 7 0 1 1 -9 -11 Z" fill="#ffd531"/>'
  }
]

const EYE_WHITES = `<ellipse cx="126" cy="80" rx="27" ry="33" fill="${WHITE}"/><ellipse cx="176" cy="82" rx="27" ry="33" fill="${WHITE}"/>`
const heart = (x, y) => `<path d="M${x} ${y + 24} L${x - 24} ${y - 2} Q${x - 28} ${y - 24} ${x - 11} ${y - 24} Q${x - 2} ${y - 24} ${x} ${y - 13} Q${x + 2} ${y - 24} ${x + 11} ${y - 24} Q${x + 28} ${y - 24} ${x + 24} ${y - 2} Z" fill="#e33"/>`

export const EYES = [
  { id: 'classici', label: 'classici', svg: EYE_WHITES + `<circle cx="131" cy="83" r="5" fill="${INK}"/><circle cx="170" cy="83" r="5" fill="${INK}"/>` },
  { id: 'sorpresi', label: 'sorpresi', svg: EYE_WHITES + `<circle cx="126" cy="80" r="11" fill="${INK}"/><circle cx="176" cy="82" r="11" fill="${INK}"/><circle cx="130" cy="75" r="3.5" fill="${WHITE}"/><circle cx="180" cy="77" r="3.5" fill="${WHITE}"/>` },
  { id: 'assonnati', label: 'assonnati', svg: EYE_WHITES + `<path d="M97 80 Q126 42 155 80 Z" fill="${INK}"/><path d="M147 82 Q176 44 205 82 Z" fill="${INK}"/><circle cx="126" cy="94" r="5" fill="${INK}"/><circle cx="176" cy="96" r="5" fill="${INK}"/>` },
  { id: 'strabici', label: 'strabici', svg: EYE_WHITES + `<circle cx="144" cy="88" r="6" fill="${INK}"/><circle cx="158" cy="88" r="6" fill="${INK}"/>` },
  { id: 'arrabbiati', label: 'arrabbiati', svg: EYE_WHITES + `<circle cx="130" cy="88" r="6" fill="${INK}"/><circle cx="172" cy="90" r="6" fill="${INK}"/><path d="M94 50 L150 70 L150 58 L98 38 Z" fill="${INK}"/><path d="M208 52 L152 72 L152 60 L204 40 Z" fill="${INK}"/>` },
  { id: 'cuori', label: 'a cuore', svg: heart(126, 82) + heart(176, 84) },
  // orbite vuote con una lucina in fondo
  { id: 'scheletro', label: 'orbite vuote', svg: `<ellipse cx="126" cy="84" rx="26" ry="30" fill="${INK}"/><ellipse cx="176" cy="86" rx="26" ry="30" fill="${INK}"/><circle cx="128" cy="88" r="3.5" fill="#ff5a3c"/><circle cx="174" cy="90" r="3.5" fill="#ff5a3c"/>` },
  // uno sbarrato con pupilla minuscola, l'altro giallastro a palpebra calata, occhiaie
  {
    id: 'zombie', label: 'zombie',
    svg: '<ellipse cx="126" cy="86" rx="31" ry="37" fill="#3e4f33"/><ellipse cx="176" cy="88" rx="31" ry="37" fill="#3e4f33"/>' +
      `<ellipse cx="126" cy="80" rx="27" ry="33" fill="${WHITE}"/><circle cx="118" cy="90" r="3" fill="${INK}"/>` +
      `<ellipse cx="176" cy="82" rx="27" ry="33" fill="#e8e3a0"/><circle cx="178" cy="94" r="7" fill="#7a2a2a"/><path d="M146 84 Q176 50 206 84 L206 64 Q176 40 146 64 Z" fill="#4d6a3c"/>`
  },
  // un occhio normale, l'altro un'orbita metallica con luce rossa (alone, luce, riflesso)
  {
    id: 'cyborg', label: 'cyborg',
    svg: `<ellipse cx="126" cy="80" rx="27" ry="33" fill="${WHITE}"/><circle cx="131" cy="83" r="5" fill="${INK}"/>` +
      `<ellipse cx="176" cy="82" rx="27" ry="33" fill="#2a2f35" stroke="${METAL}" stroke-width="4"/>` +
      '<circle cx="176" cy="84" r="20" fill="#ff2a2a" opacity="0.35"/><circle cx="176" cy="84" r="10" fill="#ff2a2a"/><circle cx="173" cy="81" r="3.5" fill="#ffd0d0"/>'
  },
  // palpebre calate: arco scuro sul bianco dell'occhio, così si vede anche sulle teste nere
  { id: 'chiusi', label: 'chiusi', svg: EYE_WHITES + `<path d="M99 82 Q126 96 153 82 M149 84 Q176 98 203 84" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>` },
  // sinistro aperto come il classico, destro con la palpebra calata
  {
    id: 'occhiolino', label: 'occhiolino',
    svg: `<ellipse cx="126" cy="80" rx="27" ry="33" fill="${WHITE}"/><circle cx="131" cy="83" r="5" fill="${INK}"/>` +
      `<ellipse cx="176" cy="82" rx="27" ry="33" fill="${WHITE}"/><path d="M149 84 Q176 98 203 84" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`
  },
  // in fondo all'elenco: non disegna occhi, si vede la testa (maschera, orbite) com'è; il default resta "classici"
  { id: 'nessuno', label: 'nessuno', svg: '' }
]

// Occhiali: slot sopra gli occhi; `lens` sono i default delle lenti (null = senza lenti), svg(colore, opacità 0..100)
const tint = (color, alpha) => `fill="${color}" fill-opacity="${(alpha / 100).toFixed(2)}"`
const matrixLens = (x, c, a) => `<path d="M${x} 71 Q${x + 24} 65 ${x + 48} 71 Q${x + 48} 97 ${x + 24} 99 Q${x} 97 ${x} 71 Z" ${tint(c, a)} stroke="#aab7bd" stroke-width="2.5"/>` +
  `<path d="M${x + 9} 75 v7 M${x + 9} 86 v5 M${x + 18} 79 v12 M${x + 36} 74 v5 M${x + 36} 83 v8" stroke="#3dff72" stroke-width="2.5" stroke-dasharray="3 2" opacity="0.85"/>`
const blackLens = (x, c, a) => `<path d="M${x} 64 L${x + 50} 64 Q${x + 50} 100 ${x + 25} 102 Q${x} 100 ${x} 64 Z" ${tint(c, a)} stroke="#6b6b6b" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M${x + 8} 72 L${x + 18} 72 M${x + 8} 78 L${x + 13} 78" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`
// specchio sotto (sfumatura), tinta sopra: entrambi seguono l'opacità, così si intravedono gli occhi
const aviatorShape = x => `M${x} 66 Q${x + 26} 58 ${x + 52} 66 Q${x + 54} 92 ${x + 34} 104 Q${x + 4} 108 ${x} 66 Z`
const aviatorLens = (x, c, a) => `<path d="${aviatorShape(x)}" fill="url(#mirror)" fill-opacity="${(a / 100).toFixed(2)}"/>` +
  `<path d="${aviatorShape(x)}" fill="${c}" fill-opacity="${(a / 250).toFixed(2)}" stroke="#d9b44a" stroke-width="2.5"/>` +
  `<path d="M${x + 12} 74 L${x + 30} 70" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`
const MIRROR = '<defs><linearGradient id="mirror" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#3b6fd6"/><stop offset="0.5" stop-color="#9fd3f0"/><stop offset="1" stop-color="#f2a33a"/></linearGradient></defs>'

export const GLASSES = [
  { id: 'nessuno', label: 'nessuno', lens: null, svg: () => '' },
  {
    id: 'matrix', label: 'occhiali Matrix', lens: { color: '#050a06', alpha: 100 },
    svg: (c, a) => `<path d="M100 74 L72 64 M202 74 L230 64 M148 74 Q151 68 154 74" stroke="#aab7bd" stroke-width="3" fill="none" stroke-linecap="round"/>` + matrixLens(100, c, a) + matrixLens(154, c, a)
  },
  {
    id: 'sole', label: 'occhiali da sole', lens: { color: '#0b0b0b', alpha: 100 },
    svg: (c, a) => `<path d="M100 68 L72 60 M202 68 L230 60 M150 68 L152 68" stroke="#6b6b6b" stroke-width="5" stroke-linecap="round"/>` + blackLens(100, c, a) + blackLens(152, c, a)
  },
  {
    id: 'aviatore', label: 'aviatore a specchio', lens: { color: '#3b6fd6', alpha: 75 },
    svg: (c, a) => MIRROR + `<path d="M100 68 L72 60 M204 68 L230 60 M150 66 Q153 62 154 66 M148 74 L156 74" stroke="#d9b44a" stroke-width="2.5" fill="none" stroke-linecap="round"/>` + aviatorLens(98, c, a) + aviatorLens(152, c, a)
  },
  {
    // calati sul naso, sulla parte bassa degli occhi
    id: 'vampiro', label: 'occhialini da vampiro', lens: { color: '#2f6fd0', alpha: 70 },
    svg: (c, a) => `<path d="M110 100 L72 74 M192 100 L230 74 M142 103 Q150 97 158 103" stroke="#c9a64a" stroke-width="2.5" fill="none" stroke-linecap="round"/>` +
      `<circle cx="127" cy="104" r="16" ${tint(c, a)} stroke="#c9a64a" stroke-width="2.5"/><circle cx="173" cy="105" r="16" ${tint(c, a)} stroke="#c9a64a" stroke-width="2.5"/>` +
      `<path d="M119 99 Q122 94 128 94 M165 100 Q168 95 174 95" stroke="${WHITE}" stroke-width="2" fill="none" opacity="0.7"/>`
  },
  {
    // copre l'occhio destro con cuoio e laccio
    id: 'benda', label: 'benda da pirata', lens: null,
    svg: () => '<path d="M74 40 L232 112" stroke="#6b4423" stroke-width="5"/>' +
      '<ellipse cx="176" cy="84" rx="30" ry="35" fill="#5a3a22" stroke="#3a2414" stroke-width="3"/><ellipse cx="176" cy="84" rx="22" ry="27" fill="none" stroke="#8a6040" stroke-width="2" stroke-dasharray="4 3"/>'
  }
]

const byId = (list, id) => list.find(x => x.id === id) || list[0]

// Gli argomenti arrivano già validati (id dal catalogo, rot numerico): nessun testo esterno entra nell'SVG
// Alone attorno alla sagoma: dilata l'alfa di `width`, lo colora e lo sfoca; dentro l'SVG così finisce nell'export
const haloFilter = ({ width, color, blur }) => '<defs><filter id="cow-halo" filterUnits="userSpaceOnUse" x="-150" y="-180" width="600" height="700" color-interpolation-filters="sRGB">' +
  `<feMorphology in="SourceAlpha" operator="dilate" radius="${width}" result="d"/><feFlood flood-color="${color}"/><feComposite in2="d" operator="in"/>` +
  `<feGaussianBlur stdDeviation="${blur}"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`

// halo: { width, color, blur } già validati (validHaloWidth/validHaloColor/validHaloBlur); width 0 = senza alone
// lens: { color, alpha } con null = default dell'occhiale (validLensColor/validLensAlpha)
export function cowSvg({ body, head, eyes, hat, glasses, horns, neck, lens, rot, halo }) {
  const b = byId(BODIES, body)
  const h = byId(HEADS, head)
  const e = byId(EYES, eyes)
  const g = byId(GLASSES, glasses)
  const n = byId(NECKS, neck)
  const l = lensOf(g.id, lens)
  const on = halo && halo.width > 0
  return `<svg viewBox="${VIEWBOX}" xmlns="http://www.w3.org/2000/svg">${on ? haloFilter(halo) : ''}<g${on ? ' filter="url(#cow-halo)"' : ''}>${b.svg}${n.svg}` +
    `<g transform="rotate(${Number(rot) || 0} ${PIVOT})">${h.head(byId(HORNS, horns).svg)}${n.head || ''}${e.svg}${g.svg(l.color, l.alpha)}${byId(HATS, hat).svg}</g></g></svg>`
}

// Lenti effettive: valori scelti o default dell'occhiale; occhiali senza lenti → valori neutri inutilizzati
export function lensOf(glasses, lens) {
  const def = byId(GLASSES, glasses).lens || { color: '#000000', alpha: 100 }
  return { color: lens?.color ?? def.color, alpha: lens?.alpha ?? def.alpha }
}

// Validazione al confine (URL/localStorage): id sconosciuto → primo del catalogo, rot limitato a ±180
export const validBody = id => byId(BODIES, id).id
export const validHead = id => byId(HEADS, id).id
export const validEyes = id => byId(EYES, id).id
export const validHat = id => byId(HATS, id).id
export const validGlasses = id => byId(GLASSES, id).id
export const validHorns = id => byId(HORNS, id).id
export const validNeck = id => byId(NECKS, id).id

// Link precedenti: teste e occhi che contenevano un accessorio diventano base + cappello/occhiali
const HEAD_ALIASES = { baseball: 'baseball', vichingo: 'vichingo', pirata: 'tricorno' }
const HORNS_ALIASES = { alce: 'alce' }
const NECK_ALIASES = { hawaii: 'hawaii' }
const EYES_ALIASES = { matrix: 'matrix', sole: 'sole', aviatore: 'aviatore', vampiro: 'vampiro', pirata: 'benda' }
// src: param grezzi; hat/glasses espliciti (anche non validi) prevalgono sull'alias
export function validCowParts(src) {
  return {
    head: validHead(src.head),
    eyes: validEyes(src.eyes),
    hat: validHat(src.hat ?? HEAD_ALIASES[src.head]),
    glasses: validGlasses(src.glasses ?? EYES_ALIASES[src.eyes]),
    horns: validHorns(src.horns ?? HORNS_ALIASES[src.head]),
    neck: validNeck(src.neck ?? NECK_ALIASES[src.head])
  }
}
// Lenti: null = default dell'occhiale; colore solo #rrggbb perché finisce nell'SVG
export const validLensColor = v => /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : null
export const validLensAlpha = v => (v == null || v === '') ? null : percent(v, null, 0, 100)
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

// Fumetto: bordo (spessore e colore) e dimensioni (larghezza, altezza minima).
// Il colore finisce nell'SVG/CSS: solo #rrggbb, come l'alone.
export const validBubbleColor = v => /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : '#333'
export const validBorderWidth = v => percent(v, 8, 2, 20)
export const validBubbleWidth = v => percent(v, 280, 120, 360)
// "auto" (default) = nessun minimo; un valore non valido o fuori limite ricade su auto o sui limiti
export const validBubbleHeight = v => (v === 'auto' || v == null || v === '') ? 'auto' : percent(v, 'auto', 80, 400)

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
