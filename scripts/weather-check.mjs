// Self-check di cielo e meteo: `npm test`
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SKIES, WEATHERS, validSky, validWeather, skyIsDark, weatherLayers } from '../src/weather.js'

assert.deepEqual(SKIES.map(s => s.id), ['come', 'poche', 'nuvoloso', 'coperto', 'temporale', 'temporale-animato'])
assert.deepEqual(WEATHERS.map(w => w.id), ['nessuno', 'pioggia', 'acquazzone', 'neve', 'nebbia', 'pioggia-animata', 'acquazzone-animato', 'neve-animata'])

// default = nessuno strato: la scena resta identica allo sfondo
assert.deepEqual(weatherLayers({ sky: 'come', weather: 'nessuno' }), { back: '', front: '' })

for (const sky of SKIES) {
  for (const weather of WEATHERS) {
    const l = weatherLayers({ sky: sky.id, weather: weather.id })
    for (const s of [l.back, l.front].filter(Boolean)) {
      assert.match(s, /^<svg[^]*<\/svg>$/)
      assert.ok(!/undefined|NaN/.test(s), `${sky.id}/${weather.id} con valori rotti`)
      assert.ok(!/&(?!amp;|lt;|gt;)/.test(s))
    }
    // deterministico: stesso input, stessa stringa
    assert.deepEqual(weatherLayers({ sky: sky.id, weather: weather.id }), l)
  }
}
assert.ok(weatherLayers({ sky: 'come', weather: 'pioggia' }).front.includes('<path'))
assert.equal(weatherLayers({ sky: 'come', weather: 'pioggia' }).back, '')

assert.equal(validSky('temporale'), 'temporale')
assert.equal(validSky('tornado'), 'come')
assert.equal(validWeather('grandine'), 'nessuno')
assert.equal(validWeather(undefined), 'nessuno')
assert.deepEqual(SKIES.filter(s => skyIsDark(s.id)).map(s => s.id), ['temporale', 'temporale-animato'])

assert.ok(!readFileSync(new URL('../src/weather.js', import.meta.url), 'utf8').includes('Math.random('), 'posizioni casuali')
console.log('weather-check ok')
