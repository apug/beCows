// Self-check del catalogo mucca: `npm test`
import assert from 'node:assert/strict'
import { HEADS, EYES, cowSvg, validHead, validEyes, validRot } from '../src/cow.js'

for (const list of [HEADS, EYES]) assert.equal(new Set(list.map(x => x.id)).size, list.length, 'id unici')
for (const h of HEADS) {
  assert.ok(h.head, `testa ${h.id} senza parte head`)
  for (const e of EYES) {
    const svg = cowSvg({ head: h.id, eyes: e.id, rot: 0 })
    assert.match(svg, /^<svg[^]*<\/svg>$/)
    assert.ok(!svg.includes('undefined'), `${h.id}/${e.id}`)
  }
}
// il collo sta sotto la testa ruotata
const hawaii = cowSvg({ head: 'hawaii', eyes: 'classici', rot: 0 })
assert.ok(hawaii.indexOf('f7c600') < hawaii.indexOf('<g transform'))

assert.equal(validHead('drago'), 'classica')
assert.equal(validEyes('laser'), 'classici')
assert.equal(validHead('alce'), 'alce')
assert.equal(validRot('999'), 180)
assert.equal(validRot('-999'), -180)
assert.equal(validRot('abc'), 0)
assert.equal(validRot(null), 0)
assert.equal(validRot('-30'), -30)
console.log('cow-check ok')
