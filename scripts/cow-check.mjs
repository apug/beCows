// Self-check del catalogo mucca: `npm test`
import assert from 'node:assert/strict'
import { HEADS, EYES, cowSvg, validHead, validEyes, validRot, validSize, validTextSize, BUBBLES, validStyle, BURST } from '../src/cow.js'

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
assert.ok(hawaii.indexOf('f7c600') < hawaii.indexOf('rotate('))

assert.equal(validHead('drago'), 'classica')
assert.equal(validEyes('laser'), 'classici')
assert.equal(validHead('alce'), 'alce')
assert.equal(validRot('999'), 180)
assert.equal(validRot('-999'), -180)
assert.equal(validRot('abc'), 0)
assert.equal(validRot(null), 0)
assert.equal(validRot('-30'), -30)
assert.equal(validSize('999'), 100)
assert.equal(validSize('1'), 20)
assert.equal(validSize('abc'), 80)
assert.equal(validSize(undefined), 80)
assert.equal(validSize('45'), 45)
assert.equal(validTextSize('999'), 200)
assert.equal(validTextSize('1'), 50)
assert.equal(validTextSize(null), 100)
assert.deepEqual(BUBBLES.map(b => b.id), ['speech', 'thought', 'shout'])
assert.equal(validStyle('shout'), 'shout')
assert.equal(validStyle('sussurrato'), 'speech')
assert.equal(validStyle(undefined), 'speech')
assert.ok(!/NaN|undefined/.test(BURST))
console.log('cow-check ok')
