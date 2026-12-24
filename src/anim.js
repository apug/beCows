// Animazioni della scena: tessere periodiche che scorrono e lampi, in funzione dell'istante t del ciclo.
// Niente @keyframes: lo stile inline per istante è ciò che html-to-image copia, così la GIF è uguale alla vista.
// Traccia: { layer: 'bg'|'back'|'front', tile, w, h, dx, dy } (tessera w×h che scorre di dx,dy per ciclo,
// multipli di w e h) oppure { layer, flash: true, body?, windows? } (velo bianco, o `body`, visibile nelle finestre del ciclo).

export const W = 360
export const H = 640
export const LOOP = 4000
export const FPS = 10
export const FRAMES = LOOP * FPS / 1000

const mod = (a, n) => ((a % n) + n) % n

// SVG della traccia: copie della tessera da -w/-h fino a coprire lo stage anche dopo la traslazione [0,w)×[0,h)
export function trackSvg(tr) {
  if (tr.flash || tr.burst) return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${tr.body ?? `<rect width="${W}" height="${H}" fill="#fff"/>`}</svg>`
  const copies = []
  for (let y = -tr.h; y < H; y += tr.h) {
    for (let x = -tr.w; x < W; x += tr.w) copies.push(`<g transform="translate(${x} ${y})">${tr.tile}</g>`)
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${copies.join('')}</svg>`
}

// Due lampi ravvicinati verso metà ciclo: [inizio, fine, opacità] in frazioni del ciclo
export const FLASHES = [[0.5, 0.53, 0.7], [0.57, 0.6, 0.45]]
export function flashOpacity(t, windows = FLASHES) {
  const p = mod(t, LOOP) / LOOP
  const f = windows.find(([a, b]) => p >= a && p < b)
  return f ? f[2] : 0
}

// Stile inline della traccia all'istante t
export function trackStyle(tr, t) {
  if (tr.flash) return { opacity: flashOpacity(t, tr.windows) }
  const p = mod(t, LOOP) / LOOP
  if (tr.burst) {
    const { x, y, start } = tr.burst
    // In un terzo del ciclo le scintille si espandono, rallentano e ricadono.
    const age = Math.min(1, mod(p - start, 1) * 3)
    return {
      transformOrigin: `${x}px ${y}px`,
      transform: `translateY(${26 * age ** 2}px) scale(${1 - (1 - age) ** 3})`,
      opacity: 1 - age ** 2
    }
  }
  const x = mod(tr.dx * p, tr.w)
  const y = mod(tr.dy * p, tr.h)
  return { transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)` }
}
