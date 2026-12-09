// Self-check del catalogo mucca: `npm test`
import assert from 'node:assert/strict'
import { BODIES, HEADS, EYES, validBody, cowSvg, validHead, validEyes, validRot, validSize, validTextSize, BUBBLES, validStyle, BURST, validHaloWidth, validHaloColor, validHaloBlur } from '../src/cow.js'

for (const list of [BODIES, HEADS, EYES]) assert.equal(new Set(list.map(x => x.id)).size, list.length, 'id unici')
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
assert.equal(validHaloWidth(undefined), null)
assert.equal(validHaloWidth(''), null)
assert.equal(validHaloWidth('99'), 10)
assert.equal(validHaloWidth('0'), 0)
assert.equal(validHaloWidth('abc'), null)
assert.equal(validHaloColor('#FF0000'), '#ff0000')
assert.equal(validHaloColor('red"/><script>'), '#ffffff')
assert.equal(validHaloBlur('-4'), 0)
assert.equal(validHaloBlur(undefined), 3)
assert.ok(cowSvg({ head: 'classica', eyes: 'classici', rot: 0, halo: { width: 2, color: '#ff0000', blur: 1 } }).includes('url(#cow-halo)'))
assert.ok(!cowSvg({ head: 'classica', eyes: 'classici', rot: 0, halo: { width: 0, color: '#ff0000', blur: 1 } }).includes('cow-halo'))
for (const b of BODIES) {
  const svg = cowSvg({ body: b.id, head: 'classica', eyes: 'classici', rot: 0 })
  assert.ok(!/undefined|NaN/.test(svg), `corpo ${b.id}`)
}
assert.equal(validBody('drago'), 'classico')
assert.equal(validBody('pirata'), 'pirata')
// la gamba di legno sostituisce la zampa destra: la sagoma del pirata non ha più lo zoccolo destro
assert.ok(!BODIES.find(b => b.id === 'pirata').svg.includes('L482 637'))
console.log('cow-check ok')
