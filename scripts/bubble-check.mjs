// Self-check della geometria del fumetto: node scripts/bubble-check.mjs
import assert from 'node:assert/strict'
import { mouthPoint, tailGeometry, clampRect, parseBubble, serializeBubble, validTail, speechPath, alongTail, TAILS } from '../src/bubble.js'
import { defaultCow, cowWidthAt } from '../src/objects.js'

const near = (a, b, msg, eps = 0.01) => assert.ok(Math.abs(a - b) < eps, `${msg}: ${a} ≠ ${b}`)

// --- bocca nella scena
const cow = defaultCow()
const m0 = mouthPoint(cow)
near(m0.x, 180, 'bocca centrata')
// 190 nel viewBox, centro a 153: 37 unità sotto il centro
near(m0.y, cow.y + 37 * cowWidthAt(cow.s) / 300, 'bocca sotto il centro')
const moved = mouthPoint({ ...cow, x: 100 })
near(moved.x, 100, 'segue la x')
near(mouthPoint({ ...cow, f: 1 }).x, 180, 'specchio: bocca sull\'asse resta lì')
const r90 = mouthPoint({ ...cow, r: 90 })
assert.ok(r90.x < cow.x && Math.abs(r90.y - cow.y) < 0.01, 'mucca ruotata di 90°: bocca a sinistra')
const head180 = mouthPoint(cow, 180)
assert.ok(head180.y < cow.y, 'testa a 180°: bocca sopra il centro')
const tilt = mouthPoint(cow, 30)
assert.ok(tilt.x < 180, 'testa ruotata in senso orario: bocca a sinistra')
assert.ok(mouthPoint({ ...cow, f: 1 }, 30).x > 180, 'specchiata: la rotazione si ribalta')
const small = mouthPoint({ ...cow, s: 20 })
const big = mouthPoint({ ...cow, s: 150 })
near(small.y - cow.y, (big.y - cow.y) * 20 / 150, 'scala lineare')

// --- freccia
const rect = { x: 40, y: 100, w: 280, h: 120 }
assert.equal(tailGeometry(rect, { x: 180, y: 160 }), null, 'bocca dentro: niente freccia')
assert.equal(tailGeometry(rect, { x: 180, y: 240 }), null, 'bocca appena sotto: niente freccia')
const below = tailGeometry(rect, { x: 180, y: 400 })
assert.equal(below.side, 'bottom')
near(below.tip.y, 220 + 90, 'lunghezza massima 90')
assert.equal(below.bent, 0, 'automatica allineata al centro: dritta')
const right = tailGeometry(rect, { x: 500, y: 170 })
assert.equal(right.side, 'right')
const above = tailGeometry(rect, { x: 100, y: 0 })
assert.equal(above.side, 'top')
const left = tailGeometry(rect, { x: -200, y: 120 })
assert.equal(left.side, 'left')
// base lontana dagli angoli: raggio 30 + mezza base 14
const corner = tailGeometry(rect, { x: 400, y: 600 })
assert.equal(corner.side, 'bottom')
assert.ok(Math.max(corner.b1.x, corner.b2.x) <= rect.x + rect.w - 30 + 0.01, 'base lontana dall\'angolo')
// punta: gap 14 dalla bocca quando la bocca è vicina
const close = tailGeometry(rect, { x: 180, y: 280 })
near(close.tip.y, 280 - 14, 'gap dalla bocca')
// curve: segno per modalità (bocca in basso a destra)
const m = { x: 300, y: 420 }
const auto = tailGeometry(rect, m, 'automatica')
const straight = tailGeometry(rect, m, 'dritta')
const sx = tailGeometry(rect, m, 'sinistra')
const dx = tailGeometry(rect, m, 'destra')
assert.equal(straight.bent, 0)
assert.equal(sx.bent, 1)
assert.equal(dx.bent, -1)
assert.notEqual(auto.bent, 0, 'automatica con bocca di lato: curva')
// verso l'esterno: con la bocca a destra il controllo sta più a destra della corda
const chordX = (auto.b1.x + auto.tip.x) / 2
assert.ok(auto.c1.x > chordX, 'automatica curva verso l\'esterno')
// freccia corta: automatica dritta
assert.equal(tailGeometry(rect, { x: 260, y: 260 }, 'automatica').bent, 0, 'corta: dritta')
assert.ok(tailGeometry(rect, { x: 260, y: 260 }, 'sinistra').bent === 1, 'scelta esplicita vale anche se corta')

// --- tracciati
const path = speechPath(rect, 30, auto)
assert.match(path, /^M[\d. -]+L.*Q.*Q.*Z$/, 'contorno con freccia')
assert.equal((path.match(/A/g) || []).length, 4, 'quattro angoli')
assert.ok(!speechPath(rect, 30, null).includes('Q'), 'senza freccia niente curve')
const mid = alongTail(auto, 0.5)
assert.ok(mid.y > rect.y + rect.h && mid.y < auto.tip.y, 'bollicina tra base e punta')

// --- stato
assert.deepEqual(clampRect({ x: -20, y: 700, w: 100, h: 50 }), { x: 0, y: 590, w: 100, h: 50 })
assert.deepEqual(parseBubble('-40.-120'), { dx: -40, dy: -120 })
assert.deepEqual(parseBubble('9999.0'), { dx: 360, dy: 0 })
for (const bad of ['abc', '', null, undefined, '1.2.3', '1,2', '12']) assert.equal(parseBubble(bad), null, `bubble non valido: ${bad}`)
assert.equal(serializeBubble({ dx: 5, dy: -7 }), '5.-7')
assert.equal(serializeBubble(null), '')
assert.deepEqual(parseBubble(serializeBubble({ dx: -3, dy: 44 })), { dx: -3, dy: 44 })
assert.equal(validTail('destra'), 'destra')
assert.equal(validTail('boh'), TAILS[0].id)
assert.equal(validTail(undefined), 'automatica')

console.log('bubble-check ok')
