// Self-check di cielo, meteo e fulmini: `npm test`
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SKIES, WEATHERS, validSky, validWeather, validBolt, skyIsDark, weatherLayers } from '../src/weather.js'

assert.deepEqual(SKIES.map(s => s.id), ['come', 'poche', 'nuvoloso', 'coperto', 'temporale'])
assert.deepEqual(WEATHERS.map(w => w.id), ['nessuno', 'pioggia', 'acquazzone', 'neve', 'nebbia'])

// default = nessuno strato: la scena resta identica allo sfondo
assert.deepEqual(weatherLayers({ sky: 'come', weather: 'nessuno', bolt: 0 }), { back: '', front: '' })

for (const sky of SKIES) {
  for (const weather of WEATHERS) {
    for (const bolt of [0, 1]) {
      const l = weatherLayers({ sky: sky.id, weather: weather.id, bolt })
      for (const s of [l.back, l.front].filter(Boolean)) {
        assert.match(s, /^<svg[^]*<\/svg>$/)
        assert.ok(!/undefined|NaN/.test(s), `${sky.id}/${weather.id}/${bolt} con valori rotti`)
        assert.ok(!/&(?!amp;|lt;|gt;)/.test(s))
      }
      // deterministico: stesso input, stessa stringa
      assert.deepEqual(weatherLayers({ sky: sky.id, weather: weather.id, bolt }), l)
    }
  }
}
assert.ok(weatherLayers({ sky: 'come', weather: 'pioggia', bolt: 0 }).front.includes('<path'))
assert.equal(weatherLayers({ sky: 'come', weather: 'pioggia', bolt: 0 }).back, '')
assert.ok(weatherLayers({ sky: 'poche', weather: 'nessuno', bolt: 1 }).front, 'il lampo sta davanti')

assert.equal(validSky('temporale'), 'temporale')
assert.equal(validSky('tornado'), 'come')
assert.equal(validWeather('grandine'), 'nessuno')
assert.equal(validWeather(undefined), 'nessuno')
assert.equal(validBolt('1'), 1)
assert.equal(validBolt('forse'), 0)
assert.equal(validBolt(undefined), 0)
assert.deepEqual(SKIES.filter(s => skyIsDark(s.id)).map(s => s.id), ['temporale'])

assert.ok(!readFileSync(new URL('../src/weather.js', import.meta.url), 'utf8').includes('Math.random('), 'posizioni casuali')
console.log('weather-check ok')
