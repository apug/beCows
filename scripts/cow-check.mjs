// Self-check del catalogo mucca: `npm test`
import assert from 'node:assert/strict'
import { BODIES, HEADS, EYES, HATS, GLASSES, HORNS, NECKS, validCowParts, validLensColor, validLensAlpha, lensOf, validBody, cowSvg, validHead, validEyes, validHat, validRot, validSize, validTextSize, validBubbleColor, validBorderWidth, validBubbleWidth, validBubbleHeight, BUBBLES, validStyle, BURST, validHaloWidth, validHaloColor, validHaloBlur } from '../src/cow.js'

for (const list of [BODIES, HEADS, EYES, HATS, GLASSES, HORNS, NECKS]) assert.equal(new Set(list.map(x => x.id)).size, list.length, 'id unici')
for (const h of HEADS) {
  assert.equal(typeof h.head, 'function', `testa ${h.id} senza parte head`)
  for (const e of EYES) {
    const svg = cowSvg({ head: h.id, eyes: e.id, rot: 0 })
    assert.match(svg, /^<svg[^]*<\/svg>$/)
    assert.ok(!svg.includes('undefined'), `${h.id}/${e.id}`)
  }
}
// il collo sta sotto la testa ruotata
const hawaii = cowSvg({ head: 'classica', neck: 'hawaii', eyes: 'classici', rot: 0 })
assert.ok(hawaii.indexOf('f7c600') < hawaii.indexOf('rotate('))
// ...e il fiore all'orecchio ruota con la testa, prima degli occhi
assert.ok(hawaii.lastIndexOf('ff4f9a') > hawaii.indexOf('rotate('))
// corna: classiche = quelle della testa; le altre al loro posto, dietro il cranio
const SKULL_START = 'M70 62 Q70 16'
for (const h of ['classica', 'lingua', 'cyborg', 'leone']) {
  const svg = cowSvg({ head: h, horns: 'carote' })
  assert.ok(svg.indexOf('#ff8c2a') < svg.indexOf(SKULL_START), `carote dietro il cranio: ${h}`)
  assert.ok(!svg.includes('M104 30 Q94 6'), `corna classiche sostituite: ${h}`)
}
assert.ok(!cowSvg({ horns: 'nessuna' }).includes('M104 30 Q94 6'))
assert.ok(cowSvg({ horns: 'classiche' }).includes('M104 30 Q94 6'))
assert.ok(cowSvg({ head: 'originale', horns: 'classiche' }).includes('M332 36'), 'originale con le sue corna')
assert.ok(!cowSvg({ head: 'originale', horns: 'diavolo' }).includes('M332 36'))

assert.equal(validHead('drago'), 'classica')
assert.equal(validEyes('laser'), 'classici')
assert.equal(validHead('alce'), 'classica')
assert.equal(validHead('hawaii'), 'classica')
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
// fumetto: bordo e dimensioni al confine
assert.equal(validBubbleColor('#FF0000'), '#ff0000')
assert.equal(validBubbleColor('red"/><script>'), '#333')
assert.equal(validBubbleColor(undefined), '#333')
assert.equal(validBorderWidth('abc'), 8)
assert.equal(validBorderWidth('1'), 2)
assert.equal(validBorderWidth('99'), 20)
assert.equal(validBorderWidth('14'), 14)
assert.equal(validBubbleWidth('999'), 360)
assert.equal(validBubbleWidth('1'), 120)
assert.equal(validBubbleWidth('280'), 280)
assert.equal(validBubbleHeight('auto'), 'auto')
assert.equal(validBubbleHeight(''), 'auto')
assert.equal(validBubbleHeight(undefined), 'auto')
assert.equal(validBubbleHeight('200'), 200)
assert.equal(validBubbleHeight('999'), 400)
assert.equal(validBubbleHeight('10'), 80)
assert.equal(validBubbleHeight('abc'), 'auto')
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
// ogni combinazione di testa, occhi, cappello e occhiali produce un SVG valido
for (const h of HEADS) {
  for (const e of EYES) {
    for (const hat of HATS) {
      for (const g of GLASSES) {
        const svg = cowSvg({ head: h.id, eyes: e.id, hat: hat.id, glasses: g.id, rot: 0 })
        assert.ok(!/undefined|NaN|null/.test(svg), `${h.id}/${e.id}/${hat.id}/${g.id}`)
      }
    }
  }
}
for (const h of HEADS) {
  for (const horns of HORNS) {
    for (const neck of NECKS) {
      const svg = cowSvg({ head: h.id, horns: horns.id, neck: neck.id, rot: 20 })
      assert.match(svg, /^<svg[^]*<\/svg>$/)
      assert.ok(!/undefined|NaN|null/.test(svg), `${h.id}/${horns.id}/${neck.id}`)
    }
  }
}
// teste e occhi con accessori non esistono più: sono cappelli e occhiali
for (const id of ['baseball', 'vichingo', 'pirata', 'alce', 'hawaii']) assert.ok(!HEADS.some(h => h.id === id), `testa ${id}`)
for (const id of ['matrix', 'sole', 'aviatore', 'vampiro', 'pirata']) assert.ok(!EYES.some(e => e.id === id), `occhi ${id}`)
// testa Vader (elmo + maschera) e occhi extra
assert.equal(validHead('vader'), 'vader')
assert.equal(validHat('vader'), 'nessuno')
assert.equal(validEyes('chiusi'), 'chiusi')
assert.equal(validEyes('occhiolino'), 'occhiolino')
const chiusi = cowSvg({ eyes: 'chiusi' })
assert.ok(chiusi.includes('M99 82 Q126 96') && !chiusi.includes('cx="131" cy="83"'), 'occhi chiusi: palpebre senza pupille')
const wink = cowSvg({ eyes: 'occhiolino' })
assert.ok(wink.includes('M149 84 Q176 98') && wink.includes('cx="131" cy="83"') && !wink.includes('cx="170" cy="83"'), 'occhiolino: destro chiuso, sinistro aperto')
// occhi "nessuno": niente bianco né pupille, la testa resta visibile (Vader con le lenti)
assert.equal(validEyes('nessuno'), 'nessuno')
assert.equal(EYES[0].id, 'classici', 'default occhi invariato')
const none = cowSvg({ head: 'vader', eyes: 'nessuno' })
assert.ok(!none.includes('rx="27" ry="33"') && !none.includes('cx="131" cy="83"'), "nessuno senza elementi dell'occhio")
assert.ok(none.includes('M150 128 L126 176'), 'maschera di Vader integra')
const vader = cowSvg({ head: 'vader', eyes: 'classici' })
assert.ok(vader.includes('M150 128 L126 176'), "maschera con presa d'aria")
assert.ok(vader.indexOf('#232025') < vader.indexOf('cx="131" cy="83"'), 'maschera sotto gli occhi dello slot')
assert.ok(!cowSvg({ head: 'vader', horns: 'classiche' }).includes('M104 30 Q94 6'), 'vader senza corna proprie')
assert.ok(cowSvg({ head: 'vader', horns: 'renna' }).indexOf('#8a5a32') < cowSvg({ head: 'vader', horns: 'renna' }).indexOf('#232025'), "corna dietro l'elmo")
// alias dei link precedenti; hat/glasses espliciti prevalgono, anche se non validi
assert.deepEqual(validCowParts({ head: 'vichingo', eyes: 'aviatore' }), { head: 'classica', eyes: 'classici', hat: 'vichingo', glasses: 'aviatore', horns: 'classiche', neck: 'nessuno' })
assert.deepEqual(validCowParts({ head: 'pirata', eyes: 'pirata' }), { head: 'classica', eyes: 'classici', hat: 'tricorno', glasses: 'benda', horns: 'classiche', neck: 'nessuno' })
assert.deepEqual(validCowParts({ head: 'baseball', hat: 'corona' }), { head: 'classica', eyes: 'classici', hat: 'corona', glasses: 'nessuno', horns: 'classiche', neck: 'nessuno' })
assert.deepEqual(validCowParts({ head: 'drago', eyes: 'laser', hat: 'razzo' }), { head: 'classica', eyes: 'classici', hat: 'nessuno', glasses: 'nessuno', horns: 'classiche', neck: 'nessuno' })
assert.deepEqual(validCowParts({ head: 'alce', eyes: 'cuori', hat: 'cowboy', glasses: 'sole' }), { head: 'classica', eyes: 'cuori', hat: 'cowboy', glasses: 'sole', horns: 'alce', neck: 'nessuno' })
assert.deepEqual(validCowParts({ head: 'hawaii' }), { head: 'classica', eyes: 'classici', hat: 'nessuno', glasses: 'nessuno', horns: 'classiche', neck: 'hawaii' })
assert.deepEqual(validCowParts({ head: 'hawaii', neck: 'sciarpa', horns: 'ali' }), { head: 'classica', eyes: 'classici', hat: 'nessuno', glasses: 'nessuno', horns: 'classiche', neck: 'sciarpa' })
assert.deepEqual(validCowParts({ head: 'leone', horns: 'renna', neck: 'mantello' }), { head: 'leone', eyes: 'classici', hat: 'nessuno', glasses: 'nessuno', horns: 'renna', neck: 'nessuno' })
// cappello da mago come slot, non solo oggetto
assert.equal(validHat('mago'), 'mago')
assert.ok(cowSvg({ hat: 'mago' }).includes('#2a5fd4'), 'cappello da mago sul livello cappello')
// lenti: null = default dell'occhiale, colore solo #rrggbb
assert.equal(validLensColor('#FF0000'), '#ff0000')
assert.equal(validLensColor('red"/>'), null)
assert.equal(validLensColor(undefined), null)
assert.equal(validLensAlpha('150'), 100)
assert.equal(validLensAlpha('-3'), 0)
assert.equal(validLensAlpha(''), null)
assert.equal(validLensAlpha('abc'), null)
assert.deepEqual(lensOf('vampiro', { color: null, alpha: null }), { color: '#2f6fd0', alpha: 70 })
assert.deepEqual(lensOf('vampiro', { color: '#ff0000', alpha: 40 }), { color: '#ff0000', alpha: 40 })
assert.deepEqual(lensOf('sole', null), { color: '#0b0b0b', alpha: 100 })
const red = cowSvg({ glasses: 'vampiro', lens: { color: '#ff0000', alpha: 40 } })
assert.ok(red.includes('fill="#ff0000" fill-opacity="0.40"'))
// il cappello sta sopra gli occhiali, che stanno sopra gli occhi
const stack = cowSvg({ eyes: 'classici', glasses: 'sole', hat: 'corona' })
assert.ok(stack.indexOf('r="5"') < stack.indexOf('#6b6b6b') && stack.indexOf('#6b6b6b') < stack.indexOf('#f2c230'))
console.log('cow-check ok')
