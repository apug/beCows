// Self-check del catalogo sfondi: `npm test`
import assert from 'node:assert/strict'
import { BACKGROUNDS, validBg } from '../src/backgrounds.js'

assert.deepEqual(BACKGROUNDS.map(b => b.id), ['prato', 'notte', 'spiaggia', 'surf', 'tramonto', 'matrix', 'acqua', 'baita', 'neve', 'citta', 'villaggio', 'matrix-animato', 'notte-alpina', 'fuochi'])
for (const b of BACKGROUNDS) {
  assert.ok(b.label, `${b.id} senza nome`)
  assert.ok(b.svg || b.className, `${b.id} senza disegno`)
  if (b.svg) {
    assert.match(b.svg, /^<svg[^]*<\/svg>$/)
    assert.ok(!/undefined|NaN/.test(b.svg), `${b.id} con valori rotti`)
    // un & non seguito da un'entità rompe l'SVG nell'export
    assert.ok(!/&(?!amp;|lt;|gt;)/.test(b.svg), `${b.id} con & non codificata`)
  }
}
assert.deepEqual(BACKGROUNDS.filter(b => b.dark).map(b => b.id), ['notte', 'matrix', 'matrix-animato', 'notte-alpina', 'fuochi'])
const alpine = BACKGROUNDS.find(b => b.id === 'notte-alpina')
assert.equal(alpine.svg, BACKGROUNDS.find(b => b.id === 'fuochi').svg)
assert.ok(!alpine.tracks)
assert.equal(validBg('matrix'), 'matrix')
assert.equal(validBg('citta'), 'citta')
assert.equal(validBg('villaggio'), 'villaggio')
assert.equal(validBg('drago'), 'prato')
assert.equal(validBg(undefined), 'prato')
console.log('backgrounds-check ok')
