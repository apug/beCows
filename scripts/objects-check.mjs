// Self-check dell'archivio oggetti e del param `obj`: `npm test`
import assert from 'node:assert/strict'
import { OBJECTS, searchObjects, parseObjects, serializeObjects, defaultCow, MAX_OBJECTS } from '../src/objects.js'

assert.equal(new Set(OBJECTS.map(o => o.id)).size, OBJECTS.length, 'id unici')
for (const o of OBJECTS) {
  assert.ok(o.label && o.w > 0, `${o.id} senza nome o larghezza`)
  assert.match(o.svg, /^<svg viewBox="[-\d.]+ [-\d.]+ [\d.]+ [\d.]+"[^]*<\/svg>$/, o.id)
  assert.ok(!/undefined|NaN/.test(o.svg), `${o.id} con valori rotti`)
  // id usati nel param: niente separatori
  assert.match(o.id, /^[a-z0-9-]+$/, o.id)
}
const required = ['pizza', 'ciambella', 'birra', 'cuore', 'stella', 'pow', 'boom', 'pesce', 'pulcino', 'ombrellone', 'pallone', 'palma',
  'occhiali-sole', 'fucile', 'carro', 'fungo', 'ufo', 'alieno-verde', 'alieno-grigio', 'cappello-cowboy', 'cappello-corona', 'cappello-festa',
  'cappello-natale', 'albero', 'regalo', 'candela', 'tazza', 'fulmine', 'fulmine-realistico']
for (const id of required) assert.ok(OBJECTS.some(o => o.id === id), `manca ${id}`)

// ricerca su nome e sinonimi, senza maiuscole né accenti
assert.ok(searchObjects('ufo').some(o => o.id === 'ufo'))
assert.ok(searchObjects('PIZZA').some(o => o.id === 'pizza'))
assert.ok(searchObjects('pìzza').some(o => o.id === 'pizza'))
assert.ok(searchObjects('arma').some(o => o.id === 'fucile'))
assert.equal(searchObjects('zzzz').length, 0)
assert.equal(searchObjects('  ').length, OBJECTS.length)

// param obj: andata e ritorno, mucca di default omessa
const scene = [{ id: 'palma', x: 60, y: 420, s: 100, r: 0, f: 0 }, defaultCow(), { id: 'ufo', x: 280, y: 120, s: 70, r: -15, f: 1 }]
assert.deepEqual(parseObjects(serializeObjects(scene)), scene)
assert.equal(serializeObjects([defaultCow()]), null)
assert.deepEqual(parseObjects(null), [defaultCow()])
// segmenti malformati, id sconosciuti, valori fuori limite, mucca duplicata o mancante
assert.deepEqual(parseObjects('drago.1.2.3.4.0~ufo.999.-5.1000.720.1~mucca~mucca.0.0.20.0.0~...~'),
  [{ id: 'ufo', x: 360, y: 0, s: 300, r: 180, f: 1 }, { id: 'mucca', x: 180, y: 320, s: 80, r: 0, f: 0 }])
assert.deepEqual(parseObjects('ufo.10.10.50.0.0')[0], defaultCow())
// massimo 20 oggetti oltre la mucca
assert.equal(parseObjects(Array.from({ length: 25 }, () => 'stella.10.10.50.0.0').join('~')).length, MAX_OBJECTS + 1)
// size dei link precedenti, solo senza obj
assert.equal(parseObjects(null, '50')[0].s, 50)
assert.equal(parseObjects(null, '999')[0].s, 150)
assert.equal(parseObjects(null, 'abc')[0].s, 80)
assert.equal(parseObjects(null, '50')[0].y, defaultCow(50).y)
console.log('objects-check ok')
