// Self-check delle animazioni: node scripts/anim-check.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { LOOP, FRAMES, trackSvg, trackStyle, flashOpacity } from '../src/anim.js'
import { SKIES, WEATHERS, weatherTracks, weatherLayers } from '../src/weather.js'
import { BACKGROUNDS } from '../src/backgrounds.js'

assert.equal(FRAMES, 40)
const tracks = [
  ...SKIES.flatMap(s => s.tracks || []),
  ...WEATHERS.flatMap(w => w.tracks || []),
  ...BACKGROUNDS.flatMap(b => b.tracks || [])
]
assert.ok(tracks.length >= 6)
for (const tr of tracks) {
  assert.ok(['bg', 'back', 'front'].includes(tr.layer))
  // ciclo senza salti: inizio e fine coincidono
  assert.deepEqual(trackStyle(tr, 0), trackStyle(tr, LOOP))
  assert.deepEqual(trackStyle(tr, 1234), trackStyle(tr, 1234))
  if (tr.burst) {
    assert.match(trackSvg(tr), /<circle/)
    const start = tr.burst.start * LOOP
    assert.ok(trackStyle(tr, start + 500).opacity > 0)
    assert.equal(trackStyle(tr, start + 1500).opacity, 0)
  } else if (!tr.flash) {
    assert.ok(tr.dx % tr.w === 0, 'dx multiplo della tessera')
    assert.ok(tr.dy % tr.h === 0, 'dy multiplo della tessera')
    assert.ok(tr.dx !== 0 || tr.dy !== 0, 'la tessera si muove')
    const s = trackSvg(tr)
    assert.match(s, /^<svg[^]*<\/svg>$/)
    assert.ok(!/undefined|NaN/.test(s))
    // copie da -w/-h: coprono lo stage per ogni traslazione in [0,w)×[0,h)
    assert.ok(s.includes(`translate(${-tr.w} ${-tr.h})`))
  }
}
assert.equal(flashOpacity(0), 0)
assert.ok(flashOpacity(LOOP * 0.51) > 0)

// statiche invariate, animate con tracce
assert.deepEqual(weatherTracks({ sky: 'temporale', weather: 'pioggia' }), [])
assert.equal(weatherTracks({ sky: 'temporale-animato', weather: 'neve-animata' }).length, 5)
assert.ok(trackSvg(SKIES.find(s => s.id === 'temporale-animato').tracks[0]).includes('<svg x="20"'), 'fulmine nel temporale')
assert.equal(flashOpacity(LOOP * 0.51, [[0.5, 0.53, 1]]), 1)
assert.equal(weatherLayers({ sky: 'come', weather: 'pioggia-animata' }).front, '')
for (const id of ['pioggia', 'acquazzone', 'neve', 'nebbia']) assert.ok(!WEATHERS.find(w => w.id === id).tracks)
assert.ok(!BACKGROUNDS.find(b => b.id === 'matrix').tracks)
assert.ok(BACKGROUNDS.find(b => b.id === 'matrix-animato').dark)
assert.ok(BACKGROUNDS.find(b => b.id === 'fuochi').tracks.some(tr => trackStyle(tr, 0).opacity > 0))

for (const f of ['anim.js', 'weather.js', 'backgrounds.js']) {
  assert.ok(!readFileSync(new URL('../src/' + f, import.meta.url), 'utf8').includes('Math.random('), f)
}
console.log('anim-check ok')
