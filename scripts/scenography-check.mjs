// Self-check del catalogo scenografia: `npm test`
import assert from 'node:assert/strict'
import { SLOTS, VARIANTS, PRESETS, DEFAULT_SCENE, variant, validScene, presetOf, layerStyle } from '../src/scenography.js'

const ANCHORS = ['full', 'horizon', 'bottom', 'sky']
for (const slot of SLOTS) {
  const ids = VARIANTS[slot].map(v => v.id)
  assert.equal(new Set(ids).size, ids.length, `id unici in ${slot}`)
  for (const v of VARIANTS[slot]) {
    assert.ok(ANCHORS.includes(v.anchor), `${slot}/${v.id} senza ancora valida`)
    if (v.anchor !== 'full') assert.equal(typeof v.height, 'number', `${slot}/${v.id} senza height`)
    if (v.anchor === 'bottom' || v.anchor === 'sky') assert.equal(typeof v.offset, 'number', `${slot}/${v.id} senza offset`)
  }
}
for (const v of VARIANTS.near) assert.equal(typeof v.horizon, 'number', `near/${v.id} senza horizon`)
for (const p of PRESETS) for (const slot of SLOTS) assert.ok(variant(slot, p.scene[slot]), `${p.id}.${slot} inesistente`)

assert.deepEqual(DEFAULT_SCENE, { far: 'giorno', mid: 'nessuno', near: 'prato', props: 'nessuno' })
assert.deepEqual(validScene({}), DEFAULT_SCENE)
assert.deepEqual(validScene({ scene: 'notte-natale' }), PRESETS[1].scene)
assert.deepEqual(validScene({ mid: 'drago', far: 'notte' }), { ...DEFAULT_SCENE, far: 'notte' })
assert.deepEqual(validScene({ scene: 'interno-natale', props: 'lampada' }), { ...PRESETS[2].scene, props: 'lampada' })
assert.equal(presetOf(PRESETS[2].scene).id, 'interno-natale')
assert.equal(presetOf({ ...DEFAULT_SCENE, props: 'slitta' }), undefined)

// mid poggia sull'orizzonte del near attivo
assert.equal(layerStyle('mid', { ...DEFAULT_SCENE, mid: 'montagne', near: 'neve' }).bottom, '211px')
assert.equal(layerStyle('props', PRESETS[1].scene).top, '24px')
console.log('scenography-check ok')
