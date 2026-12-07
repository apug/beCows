<template>
  <div class="studio">
    <div class="stage-viewport" ref="viewport">
      <div class="stage-box" :style="{ width: 360 * scale + 'px', height: exportHeight * scale + 'px' }">
        <div class="stage-scaler" :style="{ transform: 'scale(' + scale + ')' }">
          <div class="export" ref="exportNode">
            <h1 v-if="title" class="title">{{ title }}</h1>
            <div class="stage">
              <div class="bubble" :class="{'thought': is_thinking, 'speech': !is_thinking}" :style="bubbleStyle"><span
                v-for="(part, i) in msgParts" :key="i" :class="{ 'cow-word': i % 2 }">{{ part }}</span></div>
              <div class="cow" :class="cowtype" v-html="cowMarkup"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <button v-show="!panelOpen" type="button" class="btn btn-primary drawer-open" ref="openBtn"
            aria-controls="panel" :aria-expanded="panelOpen" aria-label="Apri pannello"
            @click="panelOpen = true">
      <font-awesome-icon icon="sliders-h"></font-awesome-icon>
    </button>

    <aside id="panel" class="panel" :class="{ open: panelOpen }">
      <button type="button" class="btn drawer-close" aria-controls="panel" :aria-expanded="panelOpen"
              aria-label="Chiudi pannello" @click="closePanel()">
        <font-awesome-icon icon="times"></font-awesome-icon>
      </button>

      <label for="title">Titolo</label>
      <input id="title" class="form-control" v-model="title" placeholder="(nessun titolo)">

      <label for="msg">Fumetto</label>
      <textarea id="msg" class="form-control" rows="4" :maxlength="MAX_MSG" v-model="msg"></textarea>

      <button type="button" class="btn btn-primary" @click="is_thinking = !is_thinking">
        <font-awesome-icon :icon="is_thinking?['fas','brain']:['far','comment']"></font-awesome-icon>
        {{ is_thinking ? 'Pensato' : 'Parlato' }}
      </button>

      <label for="cow">Mucca</label>
      <select id="cow" class="form-control" v-model="cowtype">
        <option v-for="c in cows" :key="c.id" :value="c.id">{{ c.label }}</option>
      </select>

      <label for="head">Testa</label>
      <select id="head" class="form-control" v-model="head">
        <option v-for="h in heads" :key="h.id" :value="h.id">{{ h.label }}</option>
      </select>

      <span class="label" id="eyes-label">Occhi</span>
      <div class="stepper" role="group" aria-labelledby="eyes-label">
        <button type="button" class="btn btn-primary" aria-label="Occhi precedenti" @click="stepEyes(-1)">
          <font-awesome-icon icon="chevron-left"></font-awesome-icon>
        </button>
        <span class="stepper-value" aria-live="polite">{{ eyesLabel }}</span>
        <button type="button" class="btn btn-primary" aria-label="Occhi successivi" @click="stepEyes(1)">
          <font-awesome-icon icon="chevron-right"></font-awesome-icon>
        </button>
      </div>

      <label for="rot">Rotazione testa: {{ rot }}°</label>
      <div class="stepper">
        <input id="rot" type="range" min="-180" max="180" step="5" v-model.number="rot" @dblclick="rot = 0">
        <button type="button" class="btn" :disabled="rot === 0" @click="rot = 0">0°</button>
      </div>

      <div class="actions">
        <button type="button" class="btn btn-primary" @click="copyLink()">
          <font-awesome-icon :icon="copied?'check':'link'"></font-awesome-icon>
          {{ copied ? 'Copiato' : 'Copia link' }}
        </button>

        <button type="button" class="btn btn-primary" @click="exportPng()" :disabled="exporting">
          <font-awesome-icon icon="download"></font-awesome-icon>
          Scarica PNG
        </button>
      </div>
    </aside>
  </div>
</template>

<script>
import { toPng } from 'html-to-image'
import { HEADS, EYES, cowSvg, validHead, validEyes, validRot } from './cow.js'

const COWS = [
  { id: 'cow1', label: 'Classica' },
  { id: 'cow-brown', label: 'Bruna' },
  { id: 'cow-pink', label: 'Rosa' }
]
const STORAGE_KEY = 'becows'
const MOTTO = "There's no why, only beCows."
const MAX_MSG = 280
// Param che rendono l'URL la sorgente dello stato; layered-scenography aggiungerà quelli di scena
const STATE_PARAMS = ['msg', 'style', 'cow', 'title', 'head', 'eyes', 'rot']

// Sorgente unica: se l'URL ha almeno un param di stato comanda solo l'URL, altrimenti localStorage
function initialState() {
  const q = new URLSearchParams(location.search)
  let src = {}
  if (STATE_PARAMS.some(p => q.has(p))) {
    for (const p of STATE_PARAMS) if (q.has(p)) src[p] = q.get(p)
  } else {
    try {
      src = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
    } catch {
      // stato salvato corrotto: si riparte da vuoto
    }
  }
  return {
    msg: String(src.msg ?? '').slice(0, MAX_MSG),
    is_thinking: src.style === 'thought',
    cowtype: COWS.some(c => c.id === src.cow) ? src.cow : 'cow1',
    title: String(src.title ?? MOTTO),
    head: validHead(src.head),
    eyes: validEyes(src.eyes),
    rot: validRot(src.rot)
  }
}

export default {
  name: 'App',
  data: function () {
    return {
      ...initialState(),
      cows: COWS,
      heads: HEADS,
      MAX_MSG,
      copied: false,
      exporting: false,
      panelOpen: true,
      scale: 1,
      exportHeight: 640
    }
  },
  computed: {
    // split con gruppo di cattura: gli indici dispari sono le occorrenze di cow/cows
    msgParts: function () {
      return this.msg.split(/(cows?)/i)
    },
    cowMarkup: function () {
      return cowSvg({ head: this.head, eyes: this.eyes, rot: this.rot })
    },
    eyesLabel: function () {
      return EYES.find(e => e.id === this.eyes).label
    },
    bubbleStyle: function () {
      const n = this.msg.length
      return { fontSize: n > 240 ? '0.75rem' : n > 120 ? '0.9rem' : '1rem' }
    },
    query: function () {
      const q = new URLSearchParams()
      if (this.msg) q.set('msg', this.msg)
      if (this.is_thinking) q.set('style', 'thought')
      if (this.cowtype !== 'cow1') q.set('cow', this.cowtype)
      if (this.title !== MOTTO) q.set('title', this.title)
      if (this.head !== HEADS[0].id) q.set('head', this.head)
      if (this.eyes !== EYES[0].id) q.set('eyes', this.eyes)
      if (this.rot !== 0) q.set('rot', this.rot)
      return q.toString()
    }
  },
  watch: {
    query: function () {
      this.persist()
    }
  },
  mounted: function () {
    // transform non cambia l'ingombro: il box esterno prende le misure scalate a mano
    this.resizeObserver = new ResizeObserver(() => this.fit())
    this.resizeObserver.observe(this.$refs.viewport)
    this.resizeObserver.observe(this.$refs.exportNode)
    this.onKeydown = (e) => {
      if (e.key === 'Escape' && this.panelOpen && matchMedia('(max-width: 767.98px)').matches) this.closePanel()
    }
    document.addEventListener('keydown', this.onKeydown)
  },
  beforeUnmount: function () {
    this.resizeObserver.disconnect()
    document.removeEventListener('keydown', this.onKeydown)
    this.writeUrl()
  },
  methods: {
    fit: function () {
      const v = this.$refs.viewport
      this.exportHeight = this.$refs.exportNode.offsetHeight
      this.scale = Math.min(1, v.clientWidth / 360, v.clientHeight / this.exportHeight)
    },
    stepEyes: function (dir) {
      const i = EYES.findIndex(e => e.id === this.eyes)
      this.eyes = EYES[(i + dir + EYES.length) % EYES.length].id
    },
    closePanel: function () {
      this.panelOpen = false
      this.$nextTick(() => this.$refs.openBtn.focus())
    },
    persist: function () {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        msg: this.msg,
        style: this.is_thinking ? 'thought' : 'speech',
        cow: this.cowtype,
        title: this.title,
        head: this.head,
        eyes: this.eyes,
        rot: this.rot
      }))
      // Safari lancia SecurityError oltre 100 replaceState in 10 s: l'URL segue in debounce
      clearTimeout(this.urlTimer)
      this.urlTimer = setTimeout(() => this.writeUrl(), 300)
    },
    writeUrl: function () {
      clearTimeout(this.urlTimer)
      const qs = this.query
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''))
    },
    copyLink: function () {
      this.writeUrl()
      navigator.clipboard.writeText(location.href).then(() => {
        this.copied = true
        setTimeout(() => { this.copied = false }, 1500)
      })
    },
    exportPng: async function () {
      this.exporting = true
      try {
        const a = document.createElement('a')
        a.href = await toPng(this.$refs.exportNode, { pixelRatio: 2 })
        a.download = 'cow.png'
        a.click()
      } finally {
        this.exporting = false
      }
    }
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css?family=Coming+Soon');

* {
  font-family: 'Coming Soon';
}

body {
  margin: 0;
}

.studio {
  display: grid;
  /* stage e pannello affiancati e centrati: la colonna stage misura lo spazio, non il contenuto */
  grid-template-columns: minmax(0, 360px) 320px;
  justify-content: center;
  gap: 32px;
  height: 100dvh;
  padding: 16px;
  box-sizing: border-box;
}

.stage-viewport {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

.stage-scaler {
  transform-origin: top left;
}

/* Wrapper di export: misure in unità di design, mai scalato */
.export {
  width: 360px;
  background: #fff;
}

.title {
  margin: 0;
  padding: 12px 16px;
  font-size: 1.5rem;
  text-align: center;
  overflow-wrap: anywhere;
}

.stage {
  position: relative;
  width: 360px;
  height: 640px;
  overflow: hidden;
  background-color: #86B7E4;
  background-image: url("./assets/cow1-bg.png");
  background-repeat: repeat-x;
  background-position: left bottom;
}

.cow {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

/* overflow visibile: corna e visiere ruotate possono uscire dal viewBox */
.cow svg {
  display: block;
  width: 302px;
  margin: 0 auto;
  overflow: visible;
}

/* Varianti colore senza asset nuovi: filtri sulla stessa mucca */
.cow-brown {
  filter: sepia(0.55) saturate(2.2);
}

.cow-pink {
  filter: sepia(0.5) saturate(3) hue-rotate(310deg);
}

.panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
}

/* il pannello scorre invece di schiacciare i controlli quando non c'è spazio */
.panel > * {
  flex-shrink: 0;
}

.panel label,
.panel .label {
  font-weight: bold;
}

.stepper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stepper-value {
  flex: 1;
  text-align: center;
}

.stepper input[type="range"] {
  flex: 1;
}

.panel .btn {
  align-self: flex-start;
  white-space: nowrap;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

/* .studio/.panel davanti: .btn di style.css arriva dopo nel bundle e vincerebbe */
.studio .drawer-open,
.panel .drawer-close {
  display: none;
}

@media (max-width: 767.98px) {
  .studio {
    grid-template-columns: minmax(0, 1fr);
  }

  .panel {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(320px, 85vw);
    padding: 16px;
    box-sizing: border-box;
    background: #fff;
    box-shadow: -4px 0 16px rgba(0, 0, 0, 0.25);
    z-index: 10;
  }

  .panel:not(.open) {
    display: none;
  }

  .panel .drawer-close {
    display: inline-block;
    align-self: flex-end;
  }

  .studio .drawer-open {
    display: inline-block;
    position: fixed;
    top: 16px;
    right: 16px;
    z-index: 10;
  }
}

div.bubble {
  position: absolute;
  top: 16px;
  left: 0;
  right: 0;
  margin: 0 auto;
  width: 280px;
  white-space: pre-line;
  overflow-wrap: anywhere;
  text-align: center;
  line-height: 1.4em;
  background-color: #fff;
  border: 8px solid #333;
  border-radius: 30px;
  font-family: 'Coming Soon';
  padding: 20px;

  font-weight: bold;
}

.cow-word {
  color: #d00;
}

div.thought {
  border-radius: 200px;
  padding: 30px;
}

div.bubble:before,
div.bubble:after {
  content: ' ';
  position: absolute;
  width: 0;
  height: 0;
}

div.speech:before {
  left: 170px;
  bottom: -50px;
  border: 25px solid;
  border-color: #333 transparent transparent #333;
}

div.speech:after {
  left: 178px;
  bottom: -30px;
  border: 15px solid;
  border-color: #fff transparent transparent #fff;
}

div.thought:before,
div.thought:after {
  left: 120px;
  bottom: -35px;
  width: 40px;
  height: 40px;
  background-color: #fff;
  border: 8px solid #333;
  -webkit-border-radius: 28px;
  -moz-border-radius: 28px;
  border-radius: 28px;
}

div.thought:after {
  width: 20px;
  height: 20px;
  left: 120px;
  bottom: -50px;
  -webkit-border-radius: 18px;
  -moz-border-radius: 18px;
  border-radius: 18px;
}
</style>
