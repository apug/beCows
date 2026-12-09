// Self-check dell'archivio oggetti e del param `obj`: `npm test`
import assert from 'node:assert/strict'
import { OBJECTS, CATEGORIES, searchObjects, parseObjects, serializeObjects, defaultCow, MAX_OBJECTS } from '../src/objects.js'

assert.equal(new Set(OBJECTS.map(o => o.id)).size, OBJECTS.length, 'id unici')
const cats = new Set(CATEGORIES.map(c => c.id))
for (const o of OBJECTS) {
  assert.ok(o.label && o.w > 0, `${o.id} senza nome o larghezza`)
  assert.match(o.svg, /^<svg viewBox="[-\d.]+ [-\d.]+ [\d.]+ [\d.]+"[^]*<\/svg>$/, o.id)
  assert.ok(!/undefined|NaN/.test(o.svg), `${o.id} con valori rotti`)
  // id usati nel param: niente separatori
  assert.match(o.id, /^[a-z0-9-]+$/, o.id)
  assert.ok(cats.has(o.cat), `${o.id} senza categoria valida`)
  // più copie dello stesso oggetto in scena: un id nel disegno si duplicherebbe
  assert.ok(!/ id=/.test(o.svg), `${o.id} con id nel disegno`)
}
const required = ['pizza', 'ciambella', 'birra', 'cuore', 'stella', 'pow', 'boom', 'pesce', 'pulcino', 'ombrellone', 'pallone', 'palma',
  'occhiali-sole', 'fucile', 'carro', 'fungo', 'ufo', 'alieno-verde', 'alieno-grigio', 'cappello-cowboy', 'cappello-corona', 'cappello-festa',
  'cappello-natale', 'naso-clown',
  'albero', 'regalo', 'candela', 'tazza', 'fulmine', 'fulmine-realistico',
  'pupazzo', 'pandoro', 'panettone', 'calza', 'renna', 'pallina', 'campanella', 'fiocco',
  'secchio', 'bottiglia', 'balla', 'trattore', 'formaggio', 'posate', 'hamburger',
  'dado', 'carte', 'carrarmatino-rosso', 'carrarmatino-blu', 'spada-laser', 'casco', 'bacchetta', 'cappello-mago', 'pillola-rossa', 'pillola-blu',
  'note', 'zzz', 'esclamativo', 'interrogativo', 'lampadina', 'teschio-ossa', 'fuoco', 'fumo',
  'utilitaria', 'auto-corsa', 'barca-vela', 'motoscafo', 'veliero', 'aereo', 'biplano', 'elicottero', 'mongolfiera']
for (const id of required) assert.ok(OBJECTS.some(o => o.id === id), `manca ${id}`)

// ricerca su nome e sinonimi, senza maiuscole né accenti
assert.ok(searchObjects('ufo').some(o => o.id === 'ufo'))
assert.ok(searchObjects('PIZZA').some(o => o.id === 'pizza'))
assert.ok(searchObjects('pìzza').some(o => o.id === 'pizza'))
assert.ok(searchObjects('arma').some(o => o.id === 'fucile'))
assert.equal(searchObjects('zzzz').length, 0)
assert.equal(searchObjects('  ').length, OBJECTS.length)

// categorie: ogni chip filtra solo la sua, "Tutti" (cat omessa) non filtra
for (const c of CATEGORIES) {
  assert.ok(searchObjects('', c.id).every(o => o.cat === c.id), `categoria ${c.id} mischiata`)
}
for (const c of ['natale', 'cibo', 'fattoria', 'animali', 'spiaggia', 'veicoli', 'guerra', 'giochi', 'simboli', 'meteo', 'accessori']) {
  assert.ok(searchObjects('', c).length > 0, `categoria ${c} vuota`)
}
// ricerca e categoria insieme: nella chip Accessori, "cappello" trova solo i cappelli
const hats = searchObjects('cappello', 'accessori')
assert.equal(hats.length, 8)
assert.ok(hats.every(o => o.cat === 'accessori' && o.id.startsWith('cappello-')))
assert.equal(searchObjects('pizza', 'veicoli').length, 0)
// scenario della spec: chip Veicoli + ricerca "barca" → solo le barche
assert.deepEqual(searchObjects('barca', 'veicoli').map(o => o.id).sort(), ['barca-vela', 'motoscafo', 'veliero'])
// corna e colli degli slot nell'archivio, senza classiche/nessuno
const acc = searchObjects('', 'accessori').map(o => o.id)
for (const id of ['corna-parabole', 'corna-gelato', 'collo-campanaccio', 'collo-catena', 'cappello-cowboy', 'occhiali-aviatore', 'naso-clown']) {
  assert.ok(acc.includes(id), `manca ${id} tra gli accessori`)
}
assert.ok(!acc.includes('corna-classiche') && !acc.includes('corna-nessuna') && !acc.includes('collo-nessuno'))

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
