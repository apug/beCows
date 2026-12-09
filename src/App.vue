<template>
  <div class="studio">
    <div class="stage-viewport" ref="viewport">
      <div class="stage-box" :style="{ width: 360 * scale + 'px', height: exportHeight * scale + 'px' }">
        <div class="stage-scaler" :style="{ transform: 'scale(' + scale + ')' }">
          <div class="export" ref="exportNode">
            <h1 v-if="title" class="title">{{ title }}</h1>
            <div class="stage">
              <div class="background" :class="background.className" v-html="background.svg || ''"></div>
              <div class="bubble-slot" :style="{ bottom: bubbleBottom + 'px' }">
                <div class="bubble" :class="style" :style="bubbleStyle"><svg v-if="style === 'shout'" class="burst" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon :points="BURST" fill="#fff" stroke="#333" stroke-width="6" vector-effect="non-scaling-stroke"/></svg><span
                  v-for="(part, i) in msgParts" :key="i" :class="{ 'cow-word': i % 2 }">{{ part }}</span></div>
              </div>
              <div class="cow" :style="{ '--cow-width': cowWidth + 'px' }" v-html="cowMarkup"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <aside id="panel" class="panel" :class="{ open: panelOpen }">
      <!-- solo su mobile verticale: riduce il pannello alla barra delle schede per vedere la scena grande -->
      <button type="button" class="btn sheet-toggle" aria-controls="panel" :aria-expanded="panelOpen"
              :aria-label="panelOpen ? 'Riduci pannello' : 'Espandi pannello'" @click="panelOpen = !panelOpen">
        <font-awesome-icon :icon="panelOpen ? 'chevron-down' : 'chevron-up'"></font-awesome-icon>
      </button>

      <div class="tabs" role="tablist" aria-label="Sezioni del pannello">
        <button v-for="t in TABS" :key="t.id" :id="'tab-' + t.id" type="button" class="tab" role="tab"
                :aria-controls="'pane-' + t.id" :aria-selected="tab === t.id" :tabindex="tab === t.id ? 0 : -1"
                :aria-label="t.label" :title="t.label" @click="tab = t.id; panelOpen = true"
                @keydown.left.prevent="moveTab(-1)" @keydown.right.prevent="moveTab(1)">
          <font-awesome-icon v-if="t.icon" :icon="t.icon"></font-awesome-icon>
          <!-- testa di mucca: FontAwesome 5 non la ha -->
          <svg v-else class="cow-icon" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <path d="M10 7Q7 4 9 .5Q12 2.500 13 6ZM22 7Q25 4 23 .5Q20 2.5 19 6ZM8 11Q3 7 .5 10Q2 15 8.500 15.500ZM24 11Q29 7 31.500 10Q30 15 23.500 15.500Z"/>
            <path fill-rule="evenodd" d="M16 6C21 6 24 8.500 24 12.500C24 17 22 19 22.500 21C26.500 26 23 31.500 16 31.500C9 31.500 5.500 26 9.500 21C10 19 8 17 8 12.500C8 8.500 11 6 16 6ZM10.300 13a2.200 2.600 0 1 0 4.400 0a2.200 2.600 0 1 0-4.400 0ZM17.300 13a2.200 2.600 0 1 0 4.400 0a2.200 2.600 0 1 0-4.400 0ZM9.800 25.500a6.200 3.800 0 1 0 12.400 0a6.200 3.800 0 1 0-12.400 0ZM12.300 25.500a1.400 1.400 0 1 0 2.800 0a1.400 1.400 0 1 0-2.800 0ZM16.900 25.500a1.400 1.400 0 1 0 2.800 0a1.400 1.400 0 1 0-2.800 0Z"/>
          </svg>
        </button>
      </div>

      <div id="pane-text" class="tabpanel" role="tabpanel" aria-labelledby="tab-text" v-show="tab === 'text'">
        <label for="title">Titolo</label>
        <input id="title" class="form-control" v-model="title" placeholder="(nessun titolo)">

        <label for="msg">Balloon</label>
        <textarea id="msg" class="form-control" rows="4" :maxlength="MAX_MSG" v-model="msg"></textarea>

        <label for="textsize">Dimensione testo: {{ textsize }}%</label>
        <div class="stepper">
          <input id="textsize" type="range" min="50" max="200" step="10" v-model.number="textsize" @dblclick="textsize = 100">
          <button type="button" class="btn" :disabled="textsize === 100" @click="textsize = 100">100%</button>
        </div>

        <span class="label" id="style-label">Stile</span>
        <div class="stepper" role="group" aria-labelledby="style-label">
          <button type="button" class="btn btn-primary" aria-label="Stile precedente" @click="style = step(BUBBLES, style, -1)">
            <font-awesome-icon icon="chevron-left"></font-awesome-icon>
          </button>
          <span class="stepper-value" aria-live="polite">
            <font-awesome-icon :icon="bubbleType.icon"></font-awesome-icon>
            {{ bubbleType.label }}
          </span>
          <button type="button" class="btn btn-primary" aria-label="Stile successivo" @click="style = step(BUBBLES, style, 1)">
            <font-awesome-icon icon="chevron-right"></font-awesome-icon>
          </button>
        </div>
      </div>

      <div id="pane-cow" class="tabpanel" role="tabpanel" aria-labelledby="tab-cow" v-show="tab === 'cow'">
        <span class="label" id="body-label">Corpo</span>
        <div class="stepper" role="group" aria-labelledby="body-label">
          <button type="button" class="btn btn-primary" aria-label="Corpo precedente" @click="body = step(BODIES, body, -1)">
            <font-awesome-icon icon="chevron-left"></font-awesome-icon>
          </button>
          <span class="stepper-value" aria-live="polite">{{ bodyLabel }}</span>
          <button type="button" class="btn btn-primary" aria-label="Corpo successivo" @click="body = step(BODIES, body, 1)">
            <font-awesome-icon icon="chevron-right"></font-awesome-icon>
          </button>
        </div>

        <span class="label" id="head-label">Testa</span>
        <div class="stepper" role="group" aria-labelledby="head-label">
          <button type="button" class="btn btn-primary" aria-label="Testa precedente" @click="head = step(HEADS, head, -1)">
            <font-awesome-icon icon="chevron-left"></font-awesome-icon>
          </button>
          <span class="stepper-value" aria-live="polite">{{ headLabel }}</span>
          <button type="button" class="btn btn-primary" aria-label="Testa successiva" @click="head = step(HEADS, head, 1)">
            <font-awesome-icon icon="chevron-right"></font-awesome-icon>
          </button>
        </div>

        <span class="label" id="eyes-label">Occhi</span>
        <div class="stepper" role="group" aria-labelledby="eyes-label">
          <button type="button" class="btn btn-primary" aria-label="Occhi precedenti" @click="eyes = step(EYES, eyes, -1)">
            <font-awesome-icon icon="chevron-left"></font-awesome-icon>
          </button>
          <span class="stepper-value" aria-live="polite">{{ eyesLabel }}</span>
          <button type="button" class="btn btn-primary" aria-label="Occhi successivi" @click="eyes = step(EYES, eyes, 1)">
            <font-awesome-icon icon="chevron-right"></font-awesome-icon>
          </button>
        </div>

        <label for="rot">Rotazione testa: {{ rot }}°</label>
        <div class="stepper">
          <input id="rot" type="range" min="-180" max="180" step="5" v-model.number="rot" @dblclick="rot = 0">
          <button type="button" class="btn" :disabled="rot === 0" @click="rot = 0">0°</button>
        </div>

        <label for="size">Dimensione mucca: {{ size }}%</label>
        <div class="stepper">
          <input id="size" type="range" min="20" max="100" step="5" v-model.number="size" @dblclick="size = DEFAULT_SIZE">
          <button type="button" class="btn" :disabled="size === DEFAULT_SIZE" @click="size = DEFAULT_SIZE">{{ DEFAULT_SIZE }}%</button>
        </div>

        <label for="halo">Spessore alone: {{ halo === null ? 'auto (' + haloWidth + ')' : halo }}</label>
        <div class="stepper">
          <input id="halo" type="range" min="0" max="10" step="1" :value="haloWidth" @input="halo = +$event.target.value" @dblclick="halo = null">
          <button type="button" class="btn" :disabled="halo === null" title="Alone solo sugli sfondi scuri" @click="halo = null">auto</button>
        </div>

        <label for="halocolor">Colore alone</label>
        <input id="halocolor" type="color" class="halo-color" v-model="halocolor">

        <label for="haloblur">Sfocatura alone: {{ haloblur }}</label>
        <div class="stepper">
          <input id="haloblur" type="range" min="0" max="10" step="1" v-model.number="haloblur" @dblclick="haloblur = 3">
          <button type="button" class="btn" :disabled="haloblur === 3" @click="haloblur = 3">3</button>
        </div>
      </div>

      <div id="pane-scene" class="tabpanel" role="tabpanel" aria-labelledby="tab-scene" v-show="tab === 'scene'">
        <span class="label" id="bg-label">Sfondo</span>
        <div class="stepper" role="group" aria-labelledby="bg-label">
          <button type="button" class="btn btn-primary" aria-label="Sfondo precedente" @click="bg = step(BACKGROUNDS, bg, -1)">
            <font-awesome-icon icon="chevron-left"></font-awesome-icon>
          </button>
          <span class="stepper-value" aria-live="polite">{{ background.label }}</span>
          <button type="button" class="btn btn-primary" aria-label="Sfondo successivo" @click="bg = step(BACKGROUNDS, bg, 1)">
            <font-awesome-icon icon="chevron-right"></font-awesome-icon>
          </button>
        </div>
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
import { BACKGROUNDS, validBg } from './backgrounds.js'
import { BODIES, HEADS, EYES, cowSvg, validBody, validHead, validEyes, validRot, DEFAULT_SIZE, validSize, validTextSize, BUBBLES, validStyle, BURST, HALO_AUTO_WIDTH, validHaloWidth, validHaloColor, validHaloBlur } from './cow.js'

const STORAGE_KEY = 'becows'
// stessa condizione della media query del pannello in basso
const MOBILE_SHEET = '(max-width: 767.98px) and (orientation: portrait)'
const MOTTO = "There's no why, only beCows."
const MAX_MSG = 280
// Schede del pannello: stato di sola interfaccia, non va né nel link né in localStorage
const TABS = [
  { id: 'text', label: 'Testo', icon: 'font' },
  { id: 'cow', label: 'Mucca' },
  { id: 'scene', label: 'Scenografia', icon: 'image' }
]
// Param che rendono l'URL la sorgente dello stato
const STATE_PARAMS = ['msg', 'style', 'title', 'body', 'head', 'eyes', 'rot', 'size', 'textsize', 'bg', 'halo', 'halocolor', 'haloblur']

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
    style: validStyle(src.style),
    title: String(src.title ?? MOTTO),
    body: validBody(src.body),
    head: validHead(src.head),
    eyes: validEyes(src.eyes),
    rot: validRot(src.rot),
    size: validSize(src.size),
    textsize: validTextSize(src.textsize),
    bg: validBg(src.bg),
    halo: validHaloWidth(src.halo),
    halocolor: validHaloColor(src.halocolor),
    haloblur: validHaloBlur(src.haloblur)
  }
}

export default {
  name: 'App',
  data: function () {
    return {
      ...initialState(),
      BODIES,
      HEADS,
      EYES,
      BUBBLES,
      BURST,
      BACKGROUNDS,
      MAX_MSG,
      DEFAULT_SIZE,
      copied: false,
      exporting: false,
      panelOpen: true,
      TABS,
      tab: TABS[0].id,
      scale: 1,
      exportHeight: 640
    }
  },
  computed: {
    // split con gruppo di cattura: gli indici dispari sono le occorrenze di cow/cows
    msgParts: function () {
      return this.msg.split(/(cows?)/i)
    },
    background: function () {
      return BACKGROUNDS.find(b => b.id === this.bg)
    },
    cowMarkup: function () {
      return cowSvg({ body: this.body, head: this.head, eyes: this.eyes, rot: this.rot, halo: { width: this.haloWidth, color: this.halocolor, blur: this.haloblur } })
    },
    // spessore automatico (null): alone solo sugli sfondi scuri, per staccare il nero della mucca
    haloWidth: function () {
      return this.halo ?? (this.background.dark ? HALO_AUTO_WIDTH : 0)
    },
    bubbleType: function () {
      return BUBBLES.find(b => b.id === this.style)
    },
    bodyLabel: function () {
      return BODIES.find(b => b.id === this.body).label
    },
    headLabel: function () {
      return HEADS.find(h => h.id === this.head).label
    },
    eyesLabel: function () {
      return EYES.find(e => e.id === this.eyes).label
    },
    cowWidth: function () {
      return 302 * this.size / DEFAULT_SIZE
    },
    // il fumetto segue la testa: cima della testa a y=0 (il viewBox, largo 300, finisce a y=332) più la coda
    bubbleBottom: function () {
      return Math.round(332 * this.cowWidth / 300) + 45
    },
    bubbleStyle: function () {
      const n = this.msg.length
      const auto = n > 240 ? 0.75 : n > 120 ? 0.9 : 1
      // l'urlo corto è più grande; sui testi lunghi uscirebbe dallo stage
      const shout = this.style === 'shout' && n <= 60 ? 1.4 : 1
      return { fontSize: auto * shout * this.textsize / 100 + 'rem' }
    },
    query: function () {
      const q = new URLSearchParams()
      if (this.msg) q.set('msg', this.msg)
      if (this.style !== BUBBLES[0].id) q.set('style', this.style)
      if (this.title !== MOTTO) q.set('title', this.title)
      if (this.body !== BODIES[0].id) q.set('body', this.body)
      if (this.head !== HEADS[0].id) q.set('head', this.head)
      if (this.eyes !== EYES[0].id) q.set('eyes', this.eyes)
      if (this.rot !== 0) q.set('rot', this.rot)
      if (this.size !== DEFAULT_SIZE) q.set('size', this.size)
      if (this.textsize !== 100) q.set('textsize', this.textsize)
      if (this.bg !== BACKGROUNDS[0].id) q.set('bg', this.bg)
      if (this.halo !== null) q.set('halo', this.halo)
      if (this.halocolor !== '#ffffff') q.set('halocolor', this.halocolor)
      if (this.haloblur !== 3) q.set('haloblur', this.haloblur)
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
      if (e.key === 'Escape' && this.panelOpen && matchMedia(MOBILE_SHEET).matches) this.panelOpen = false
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
    // scorrimento circolare di un catalogo (balloon, sfondi, teste, occhi, schede)
    step: function (list, id, dir) {
      const i = list.findIndex(x => x.id === id)
      return list[(i + dir + list.length) % list.length].id
    },
    moveTab: function (dir) {
      this.tab = this.step(TABS, this.tab, dir)
      this.$nextTick(() => document.getElementById('tab-' + this.tab).focus())
    },
    persist: function () {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        msg: this.msg,
        style: this.style,
        title: this.title,
        body: this.body,
        head: this.head,
        eyes: this.eyes,
        rot: this.rot,
        size: this.size,
        textsize: this.textsize,
        bg: this.bg,
        halo: this.halo,
        halocolor: this.halocolor,
        haloblur: this.haloblur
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
}

.background {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.background svg {
  display: block;
}

.bg-prato {
  background: #86B7E4 url("./assets/prato.png") repeat-x left bottom;
}

.cow {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  /* flex: centrata anche quando è più larga dello stage */
  display: flex;
  justify-content: center;
}

/* overflow visibile: corna e visiere ruotate possono uscire dal viewBox */
.cow svg {
  flex-shrink: 0;
  width: var(--cow-width);
  overflow: visible;
}

.halo-color {
  width: 64px;
  height: 36px;
  padding: 2px;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: #fff;
}

/* tre fasce: schede, controlli (unica parte che scorre), azioni */
.panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
}

.panel > :not(.tabpanel),
.tabpanel > * {
  flex-shrink: 0;
}

.tabs {
  display: flex;
  border-bottom: 2px solid #007bff;
}

.tab {
  flex: 1;
  padding: 10px 0;
  border: 0;
  border-radius: 6px 6px 0 0;
  background: none;
  color: #555;
  font-size: 1.4rem;
  cursor: pointer;
}

.tab[aria-selected="true"] {
  background: #007bff;
  color: #fff;
}

.cow-icon {
  width: 1.15em;
  height: 1.15em;
  vertical-align: -0.2em;
}

.tabpanel {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
  overflow-y: auto;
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

.panel .btn,
.tabpanel .btn {
  align-self: flex-start;
  white-space: nowrap;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

/* .panel davanti: .btn di style.css arriva dopo nel bundle e vincerebbe */
.panel .sheet-toggle {
  display: none;
}

/* mobile verticale: scena in alto sempre visibile, pannello in basso che scorre */
@media (max-width: 767.98px) and (orientation: portrait) {
  .studio {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) auto;
    gap: 8px;
    padding: 8px;
  }

  .panel {
    position: relative;
    max-height: 45dvh;
    overflow-y: auto;
    border-top: 1px solid #ddd;
  }

  .panel:not(.open) .tabpanel {
    display: none;
  }

  .panel .sheet-toggle {
    display: inline-block;
    position: absolute;
    top: 4px;
    right: 0;
  }

  .panel .tabs {
    margin-right: 48px;
  }
}

/* mobile orizzontale: affiancati come su desktop, con margini stretti */
@media (max-width: 767.98px) and (orientation: landscape) {
  .studio {
    grid-template-columns: minmax(0, 360px) minmax(0, 320px);
    gap: 12px;
    padding: 8px;
  }

  .panel {
    overflow-y: auto;
  }
}

/* fumetto appoggiato sul fondo dello slot; se non ci sta, "safe" lo ferma in alto e copre la mucca */
.bubble-slot {
  position: absolute;
  top: 16px;
  left: 0;
  right: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: safe flex-end;
}

div.bubble {
  position: relative;
  flex-shrink: 0;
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
  /* Coming Soon ha un solo peso: il grassetto sintetico da solo si nota poco */
  -webkit-text-stroke: 0.03em;
}

.cow-word {
  color: #d00;
}

div.thought {
  border-radius: 200px;
  padding: 30px;
}

/* urlato: niente bordo CSS, il contorno è l'SVG frastagliato dietro il testo.
   Colori sul <polygon>, non qui: l'export PNG non copia il CSS dentro l'SVG. */
div.shout {
  width: 250px;
  padding: 30px;
  border: 0;
  background: none;
  isolation: isolate;
  text-transform: uppercase;
}

.burst {
  position: absolute;
  z-index: -1;
  top: -8px;
  left: 0;
  width: 100%;
  height: calc(100% + 16px);
  overflow: visible;
}

div.shout:before {
  left: 165px;
  bottom: -42px;
  border: 25px solid;
  border-color: #333 transparent transparent #333;
}

div.shout:after {
  left: 173px;
  bottom: -22px;
  border: 15px solid;
  border-color: #fff transparent transparent #fff;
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
