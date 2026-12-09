<template>
  <div class="studio">
    <div class="stage-viewport" ref="viewport">
      <div class="stage-box" :style="{ width: 360 * scale + 'px', height: exportHeight * scale + 'px' }">
        <div class="stage-scaler" :style="{ transform: 'scale(' + scale + ')' }">
          <div class="export" ref="exportNode">
            <h1 v-if="title" class="title">{{ title }}</h1>
            <div class="stage" ref="stage" :style="{ '--k': scale }">
              <div class="background" :class="background.className" v-html="background.svg || ''"></div>
              <!-- tracce animate (src/anim.js): stile inline per istante, così la GIF è uguale alla vista -->
              <div v-for="tr in tracksOf('bg')" :key="tr.key" class="weather anim" :style="trackStyle(tr, t)" v-html="tr.svg"></div>
              <!-- meteo: dietro gli oggetti le nuvole, davanti pioggia, neve e nebbia; mai sopra il fumetto -->
              <div v-if="weatherSvg.back" class="weather" v-html="weatherSvg.back"></div>
              <div v-for="tr in tracksOf('back')" :key="tr.key" class="weather anim" :style="trackStyle(tr, t)" v-html="tr.svg"></div>
              <!-- oggetti dal fondo al davanti; cornice e maniglia (.sel-ui) restano fuori dal PNG -->
              <div class="objects" @pointerdown="onPointerDown" @pointermove="onPointerMove" @pointerup="onPointerUp" @pointercancel="onPointerUp">
                <div v-for="o in objects" :key="o.key" class="obj" :data-key="o.key" :style="objStyle(o)"
                     tabindex="0" role="button" :aria-label="objLabel(o)" :aria-pressed="o.key === selected" @focus="selected = o.key">
                  <div class="obj-art" :class="{ flipped: o.f }" v-html="o.id === COW ? cowMarkup : objectById(o.id).svg"></div>
                  <template v-if="o.key === selected">
                    <div class="sel-ui sel-frame"></div>
                    <div class="sel-ui sel-handle" title="Trascina per ruotare e ridimensionare"></div>
                  </template>
                </div>
              </div>
              <div v-if="weatherSvg.front" class="weather" v-html="weatherSvg.front"></div>
              <div v-for="tr in tracksOf('front')" :key="tr.key" class="weather anim" :style="trackStyle(tr, t)" v-html="tr.svg"></div>
              <!-- fumetto: posizione libera relativa alla mucca; contorno del parlato, bollicine e coda in SVG
                   (colori come attributi: l'export PNG non copia il CSS dentro l'SVG) -->
              <div class="bubble-slot">
                <svg class="bubble-art" viewBox="0 0 360 640" aria-hidden="true">
                  <path v-if="style === 'speech' && bubbleSize.w" :d="speechD" fill="#fff" :stroke="bordercolor" :stroke-width="borderwidth" stroke-linejoin="round"/>
                  <template v-if="style === 'thought' && tailGeo">
                    <circle v-for="(d, i) in thoughtDots" :key="i" :cx="d.x" :cy="d.y" :r="d.r" fill="#fff" :stroke="bordercolor" :stroke-width="Math.max(2, borderwidth * 0.6)"/>
                  </template>
                  <polygon v-if="style === 'shout' && tailGeo" :points="shoutTail.back" fill="#fff" :stroke="bordercolor" :stroke-width="2 * borderwidth" stroke-linejoin="round"/>
                </svg>
                <div ref="bubble" class="bubble" :class="style" :style="bubbleStyle" title="Trascina per spostare il fumetto"
                     @pointerdown="onBubbleDown" @pointermove="onPointerMove" @pointerup="onPointerUp" @pointercancel="onPointerUp"><svg v-if="style === 'shout'" class="burst" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon :points="BURST" fill="#fff" :stroke="bordercolor" :stroke-width="borderwidth" vector-effect="non-scaling-stroke"/></svg><span
                  v-for="(part, i) in msgParts" :key="i" :class="{ 'cow-word': i % 2 }">{{ part }}</span></div>
                <svg v-if="style === 'shout' && tailGeo" class="bubble-art" viewBox="0 0 360 640" aria-hidden="true">
                  <polygon :points="shoutTail.front" fill="#fff"/>
                </svg>
              </div>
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

        <span class="label" id="bubble-label">Fumetto</span>

        <label for="borderwidth">Spessore bordo: {{ borderwidth }}px</label>
        <div class="stepper">
          <input id="borderwidth" type="range" min="2" max="20" step="1" v-model.number="borderwidth" @dblclick="borderwidth = 8">
          <button type="button" class="btn" :disabled="borderwidth === 8" @click="borderwidth = 8">8</button>
        </div>

        <label for="bordercolor">Colore bordo</label>
        <input id="bordercolor" type="color" class="color-input" v-model="bordercolor">

        <label for="bubblewidth">Larghezza: {{ bubblewidth }}px</label>
        <div class="stepper">
          <input id="bubblewidth" type="range" min="120" max="360" step="5" v-model.number="bubblewidth" @dblclick="bubblewidth = 280">
          <button type="button" class="btn" :disabled="bubblewidth === 280" @click="bubblewidth = 280">280</button>
        </div>

        <label for="bubbleheight">Altezza minima: {{ bubbleheight === 'auto' ? 'auto' : bubbleheight + 'px' }}</label>
        <div class="stepper">
          <input id="bubbleheight" type="range" min="80" max="400" step="10"
                 :value="bubbleheight === 'auto' ? 80 : bubbleheight" @input="bubbleheight = +$event.target.value" @dblclick="bubbleheight = 'auto'">
          <button type="button" class="btn" :disabled="bubbleheight === 'auto'" @click="bubbleheight = 'auto'">auto</button>
        </div>

        <span class="label" id="tail-label">Freccia</span>
        <div class="stepper" role="group" aria-labelledby="tail-label">
          <button type="button" class="btn btn-primary" aria-label="Freccia precedente" @click="tail = step(TAILS, tail, -1)">
            <font-awesome-icon icon="chevron-left"></font-awesome-icon>
          </button>
          <span class="stepper-value" aria-live="polite">{{ labelOf(TAILS, tail) }}</span>
          <button type="button" class="btn btn-primary" aria-label="Freccia successiva" @click="tail = step(TAILS, tail, 1)">
            <font-awesome-icon icon="chevron-right"></font-awesome-icon>
          </button>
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

        <!-- accessori raccolti in un gruppo richiudibile; aperto/chiuso è solo interfaccia -->
        <button type="button" class="btn group-toggle" aria-controls="acc-group" :aria-expanded="accOpen" @click="accOpen = !accOpen">
          <span>Accessori: {{ accSummary }}</span>
          <font-awesome-icon :icon="accOpen ? 'chevron-up' : 'chevron-down'"></font-awesome-icon>
        </button>
        <div v-show="accOpen" id="acc-group" class="acc-group">
          <span class="label" id="hat-label">Cappello</span>
          <div class="stepper" role="group" aria-labelledby="hat-label">
            <button type="button" class="btn btn-primary" aria-label="Cappello precedente" @click="hat = step(HATS, hat, -1)">
              <font-awesome-icon icon="chevron-left"></font-awesome-icon>
            </button>
            <span class="stepper-value" aria-live="polite">{{ hatLabel }}</span>
            <button type="button" class="btn btn-primary" aria-label="Cappello successivo" @click="hat = step(HATS, hat, 1)">
              <font-awesome-icon icon="chevron-right"></font-awesome-icon>
            </button>
          </div>

          <span class="label" id="glasses-label">Occhiali</span>
          <div class="gear-row">
            <div class="stepper" role="group" aria-labelledby="glasses-label">
            <button type="button" class="btn btn-primary" aria-label="Occhiali precedenti" @click="glasses = step(GLASSES, glasses, -1)">
              <font-awesome-icon icon="chevron-left"></font-awesome-icon>
            </button>
            <span class="stepper-value" aria-live="polite">{{ glassesLabel }}</span>
            <button type="button" class="btn btn-primary" aria-label="Occhiali successivi" @click="glasses = step(GLASSES, glasses, 1)">
              <font-awesome-icon icon="chevron-right"></font-awesome-icon>
            </button>
          </div>
            <button type="button" class="btn gear" aria-label="Configura le lenti" title="Configura le lenti" aria-controls="pop-lens"
                    :aria-expanded="popover === 'lens'" :disabled="!hasLens" @click="togglePopover('lens', $event)">
              <font-awesome-icon icon="cog"></font-awesome-icon>
            </button>
            <div v-if="popover === 'lens'" id="pop-lens" class="popover" role="group" aria-label="Lenti">
              <label for="lenscolor">Colore lenti</label>
              <input id="lenscolor" type="color" class="color-input" :value="lens.color" @input="lenscolor = $event.target.value">
              <label for="lensalpha">Opacità lenti: {{ lens.alpha }}%</label>
              <input id="lensalpha" type="range" min="0" max="100" step="5" :value="lens.alpha" @input="lensalpha = +$event.target.value">
            </div>
          </div>

          <span class="label" id="horns-label">Corna</span>
          <div class="stepper" role="group" aria-labelledby="horns-label">
            <button type="button" class="btn btn-primary" aria-label="Corna precedenti" @click="horns = step(HORNS, horns, -1)">
              <font-awesome-icon icon="chevron-left"></font-awesome-icon>
            </button>
            <span class="stepper-value" aria-live="polite">{{ labelOf(HORNS, horns) }}</span>
            <button type="button" class="btn btn-primary" aria-label="Corna successive" @click="horns = step(HORNS, horns, 1)">
              <font-awesome-icon icon="chevron-right"></font-awesome-icon>
            </button>
          </div>

          <span class="label" id="neck-label">Collo</span>
          <div class="stepper" role="group" aria-labelledby="neck-label">
            <button type="button" class="btn btn-primary" aria-label="Collo precedente" @click="neck = step(NECKS, neck, -1)">
              <font-awesome-icon icon="chevron-left"></font-awesome-icon>
            </button>
            <span class="stepper-value" aria-live="polite">{{ labelOf(NECKS, neck) }}</span>
            <button type="button" class="btn btn-primary" aria-label="Collo successivo" @click="neck = step(NECKS, neck, 1)">
              <font-awesome-icon icon="chevron-right"></font-awesome-icon>
            </button>
          </div>
        </div>

        <label for="rot">Rotazione testa: {{ rot }}°</label>
        <div class="stepper">
          <input id="rot" type="range" min="-180" max="180" step="5" v-model.number="rot" @dblclick="rot = 0">
          <button type="button" class="btn" :disabled="rot === 0" @click="rot = 0">0°</button>
        </div>

        <div class="gear-row">
          <span class="label grow" id="halo-label">Alone: {{ haloSummary }}</span>
          <button type="button" class="btn gear" aria-label="Configura l'alone" title="Configura l'alone" aria-controls="pop-halo"
                  :aria-expanded="popover === 'halo'" @click="togglePopover('halo', $event)">
            <font-awesome-icon icon="cog"></font-awesome-icon>
          </button>
          <div v-if="popover === 'halo'" id="pop-halo" class="popover" role="group" aria-labelledby="halo-label">
            <label for="halo">Spessore alone: {{ halo === null ? 'auto (' + haloWidth + ')' : halo }}</label>
            <div class="stepper">
              <input id="halo" type="range" min="0" max="10" step="1" :value="haloWidth" @input="halo = +$event.target.value" @dblclick="halo = null">
              <button type="button" class="btn" :disabled="halo === null" title="Alone solo sugli sfondi scuri" @click="halo = null">auto</button>
            </div>

            <label for="halocolor">Colore alone</label>
            <input id="halocolor" type="color" class="color-input" v-model="halocolor">

            <label for="haloblur">Sfocatura alone: {{ haloblur }}</label>
            <div class="stepper">
              <input id="haloblur" type="range" min="0" max="10" step="1" v-model.number="haloblur" @dblclick="haloblur = 3">
              <button type="button" class="btn" :disabled="haloblur === 3" @click="haloblur = 3">3</button>
            </div>
          </div>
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

        <span class="label" id="sky-label">Cielo</span>
        <div class="stepper" role="group" aria-labelledby="sky-label">
          <button type="button" class="btn btn-primary" aria-label="Cielo precedente" @click="sky = step(SKIES, sky, -1)">
            <font-awesome-icon icon="chevron-left"></font-awesome-icon>
          </button>
          <span class="stepper-value" aria-live="polite">{{ labelOf(SKIES, sky) }}</span>
          <button type="button" class="btn btn-primary" aria-label="Cielo successivo" @click="sky = step(SKIES, sky, 1)">
            <font-awesome-icon icon="chevron-right"></font-awesome-icon>
          </button>
        </div>

        <span class="label" id="weather-label">Meteo</span>
        <div class="stepper" role="group" aria-labelledby="weather-label">
          <button type="button" class="btn btn-primary" aria-label="Meteo precedente" @click="weather = step(WEATHERS, weather, -1)">
            <font-awesome-icon icon="chevron-left"></font-awesome-icon>
          </button>
          <span class="stepper-value" aria-live="polite">{{ labelOf(WEATHERS, weather) }}</span>
          <button type="button" class="btn btn-primary" aria-label="Meteo successivo" @click="weather = step(WEATHERS, weather, 1)">
            <font-awesome-icon icon="chevron-right"></font-awesome-icon>
          </button>
        </div>

      </div>

      <div id="pane-objects" class="tabpanel" role="tabpanel" aria-labelledby="tab-objects" v-show="tab === 'objects'">
        <button type="button" class="btn btn-primary" ref="addButton" :disabled="objects.length > MAX_OBJECTS" @click="openPicker()">
          <font-awesome-icon icon="plus"></font-awesome-icon>
          Aggiungi oggetto
        </button>
        <p v-if="objects.length > MAX_OBJECTS" class="hint">Massimo {{ MAX_OBJECTS }} oggetti oltre alla mucca.</p>

        <span class="label" id="layers-label">Nella scena (in alto = davanti)</span>
        <ul class="layers" aria-labelledby="layers-label">
          <li v-for="(o, i) in layers" :key="o.key" :class="{ active: o.key === selected }">
            <button type="button" class="layer-pick" :aria-pressed="o.key === selected" @click="selected = o.key">
              <span class="thumb" :class="{ flipped: o.f }" v-html="o.id === COW ? cowMarkup : objectById(o.id).svg"></span>
              {{ objLabel(o) }}
            </button>
            <button type="button" class="btn icon" :aria-label="'Porta avanti: ' + objLabel(o)" :title="'Porta avanti'" :disabled="i === 0" @click="moveLayer(o, 1)">
              <font-awesome-icon icon="chevron-up"></font-awesome-icon>
            </button>
            <button type="button" class="btn icon" :aria-label="'Porta indietro: ' + objLabel(o)" :title="'Porta indietro'" :disabled="i === layers.length - 1" @click="moveLayer(o, -1)">
              <font-awesome-icon icon="chevron-down"></font-awesome-icon>
            </button>
            <button type="button" class="btn icon" :aria-label="'Specchia: ' + objLabel(o)" title="Specchia" :aria-pressed="!!o.f" @click="o.f = o.f ? 0 : 1">
              <font-awesome-icon icon="arrows-alt-h"></font-awesome-icon>
            </button>
            <button v-if="o.id !== COW" type="button" class="btn icon" :aria-label="'Elimina: ' + objLabel(o)" title="Elimina" @click="removeObject(o)">
              <font-awesome-icon icon="trash"></font-awesome-icon>
            </button>
          </li>
        </ul>

        <template v-if="selectedObject">
          <label for="obj-size">Dimensione {{ objLabel(selectedObject) }}: {{ selectedObject.s }}%</label>
          <input id="obj-size" type="range" :min="sizeLimits(selectedObject.id)[0]" :max="sizeLimits(selectedObject.id)[1]" step="5"
                 :value="selectedObject.s" @input="updateSelected({ s: +$event.target.value })">
          <label for="obj-rot">Rotazione {{ objLabel(selectedObject) }}: {{ selectedObject.r }}°</label>
          <div class="stepper">
            <input id="obj-rot" type="range" min="-180" max="180" step="5" :value="selectedObject.r" @input="updateSelected({ r: +$event.target.value })">
            <button type="button" class="btn" :disabled="selectedObject.r === 0" @click="updateSelected({ r: 0 })">0°</button>
          </div>
        </template>
        <p v-else class="hint">Tocca un oggetto nella scena o nell'elenco per modificarlo.</p>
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

        <button v-if="tracks.length" type="button" class="btn btn-primary" @click="exportGif()" :disabled="exporting">
          <font-awesome-icon icon="download"></font-awesome-icon>
          {{ gifProgress === null ? 'Scarica GIF' : 'GIF ' + gifProgress + '%' }}
        </button>
      </div>
    </aside>

    <!-- archivio: <dialog> nativo per focus trap, Esc e sfondo; può coprire la scena, serve solo a scegliere -->
    <dialog ref="picker" class="picker" aria-labelledby="picker-title" @close="$refs.addButton.focus()">
      <div class="picker-head">
        <h2 id="picker-title">Aggiungi un oggetto</h2>
        <button type="button" class="btn" aria-label="Chiudi" @click="$refs.picker.close()">
          <font-awesome-icon icon="times"></font-awesome-icon>
        </button>
      </div>
      <input type="search" class="form-control" v-model="search" ref="search" aria-label="Cerca oggetti" placeholder="Cerca: ufo, cappello, cibo…">
      <div class="picker-cats" role="group" aria-label="Categorie">
        <button type="button" class="chip" :aria-pressed="cat === null" @click="cat = null">Tutti</button>
        <button v-for="c in CATEGORIES" :key="c.id" type="button" class="chip" :aria-pressed="cat === c.id" @click="cat = c.id">{{ c.label }}</button>
      </div>
      <ul class="picker-grid">
        <li v-for="o in results" :key="o.id">
          <button type="button" @click="addObject(o.id)">
            <span class="thumb" v-html="o.svg"></span>
            {{ o.label }}
          </button>
        </li>
      </ul>
      <p v-if="!results.length" class="hint">Nessun oggetto trovato.</p>
    </dialog>
  </div>
</template>

<script>
import { toPng, toCanvas, getFontEmbedCSS } from 'html-to-image'
import { GIFEncoder, quantize, applyPalette } from 'gifenc'
import { LOOP, FRAMES, FPS, trackSvg, trackStyle } from './anim.js'
import { BACKGROUNDS, validBg } from './backgrounds.js'
import { SKIES, WEATHERS, validSky, validWeather, skyIsDark, weatherLayers, weatherTracks } from './weather.js'
import { mouthPoint, tailGeometry, clampRect, parseBubble, serializeBubble, speechPath, alongTail, TAILS, validTail } from './bubble.js'
import { objectById, parseObjects, serializeObjects, clampObject, searchObjects, sizeLimits, COW, MAX_OBJECTS, cowWidthAt, cowHeightAt, CATEGORIES } from './objects.js'
import { BODIES, HEADS, EYES, cowSvg, validBody, validCowParts, validLensColor, validLensAlpha, lensOf, HATS, GLASSES, HORNS, NECKS, validRot, validTextSize, validBubbleColor, validBorderWidth, validBubbleWidth, validBubbleHeight, BUBBLES, validStyle, BURST, HALO_AUTO_WIDTH, validHaloWidth, validHaloColor, validHaloBlur } from './cow.js'

const STORAGE_KEY = 'becows'
// stessa condizione della media query del pannello in basso
const MOBILE_SHEET = '(max-width: 767.98px) and (orientation: portrait)'
const MOTTO = "There's no why, only beCows."
const MAX_MSG = 280
// Schede del pannello: stato di sola interfaccia, non va né nel link né in localStorage
const TABS = [
  { id: 'text', label: 'Testo', icon: 'font' },
  { id: 'cow', label: 'Mucca' },
  { id: 'scene', label: 'Scenografia', icon: 'image' },
  { id: 'objects', label: 'Oggetti', icon: 'shapes' }
]
// Param che rendono l'URL la sorgente dello stato
const STATE_PARAMS = ['msg', 'style', 'title', 'body', 'head', 'eyes', 'hat', 'glasses', 'horns', 'neck', 'lenscolor', 'lensalpha', 'rot', 'size', 'obj', 'textsize', 'bordercolor', 'borderwidth', 'bubblewidth', 'bubbleheight', 'bg', 'sky', 'weather', 'halo', 'halocolor', 'haloblur', 'bubble', 'tail']

// chiave di sola interfaccia per v-for e selezione: due stelle uguali restano distinte
let nextKey = 1
const withKey = o => ({ ...o, key: nextKey++ })
// cattura il puntatore sul livello oggetti: i movimenti arrivano anche fuori dall'oggetto.
// Lancia se il puntatore non è più attivo (rilasciato nel frattempo): il gesto prosegue comunque senza cattura
function capture(e) {
  try {
    e.currentTarget.setPointerCapture(e.pointerId)
  } catch {
    // nessuna cattura: restano i pointermove sul livello oggetti
  }
}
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
    ...validCowParts(src),
    lenscolor: validLensColor(src.lenscolor),
    lensalpha: validLensAlpha(src.lensalpha),
    rot: validRot(src.rot),
    // `size` dei link precedenti vale solo senza `obj`
    objects: parseObjects(src.obj, src.size).map(withKey),
    textsize: validTextSize(src.textsize),
    bordercolor: validBubbleColor(src.bordercolor),
    borderwidth: validBorderWidth(src.borderwidth),
    bubblewidth: validBubbleWidth(src.bubblewidth),
    bubbleheight: validBubbleHeight(src.bubbleheight),
    bg: validBg(src.bg),
    sky: validSky(src.sky),
    weather: validWeather(src.weather),
    halo: validHaloWidth(src.halo),
    halocolor: validHaloColor(src.halocolor),
    haloblur: validHaloBlur(src.haloblur),
    // scarto del fumetto dalla mucca; null = sopra la testa
    bubble: parseBubble(src.bubble),
    tail: validTail(src.tail)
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
      HATS,
      GLASSES,
      HORNS,
      NECKS,
      BUBBLES,
      BURST,
      TAILS,
      // istante del ciclo delle animazioni (ms); avanza solo se ci sono tracce e il movimento non è ridotto
      t: 0,
      gifProgress: null,
      // misure del fumetto (px dello stage), aggiornate da un ResizeObserver
      bubbleSize: { w: 0, h: 0 },
      BACKGROUNDS,
      SKIES,
      WEATHERS,
      MAX_MSG,
      COW,
      MAX_OBJECTS,
      CATEGORIES,
      search: '',
      // categoria attiva nella finestra di aggiunta: null = "Tutti"; sola interfaccia
      cat: null,
      // oggetto selezionato (chiave) o null; stato di sola interfaccia
      selected: null,
      copied: false,
      exporting: false,
      panelOpen: true,
      // popover a ingranaggio aperto: null, 'lens' o 'halo' (uno alla volta)
      popover: null,
      // gruppo Accessori della scheda Mucca, chiuso di default
      accOpen: false,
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
      return cowSvg({ body: this.body, head: this.head, eyes: this.eyes, hat: this.hat, glasses: this.glasses, horns: this.horns, neck: this.neck, lens: { color: this.lenscolor, alpha: this.lensalpha }, rot: this.rot, halo: { width: this.haloWidth, color: this.halocolor, blur: this.haloblur } })
    },
    // spessore automatico (null): alone solo sugli sfondi scuri, per staccare il nero della mucca
    // tracce animate di sfondo, cielo e meteo, con l'SVG delle tessere già costruito
    tracks: function () {
      return [...(this.background.tracks || []), ...weatherTracks({ sky: this.sky, weather: this.weather })]
        .map((tr, i) => ({ ...tr, key: i, svg: trackSvg(tr) }))
    },
    weatherSvg: function () {
      return weatherLayers({ sky: this.sky, weather: this.weather })
    },
    haloWidth: function () {
      return this.halo ?? ((this.background.dark || skyIsDark(this.sky)) ? HALO_AUTO_WIDTH : 0)
    },
    bubbleType: function () {
      return BUBBLES.find(b => b.id === this.style)
    },
    bodyLabel: function () {
      return BODIES.find(b => b.id === this.body).label
    },
    // accessori diversi dal default, per l'intestazione del gruppo chiuso
    accSummary: function () {
      const on = [[HATS, this.hat], [GLASSES, this.glasses], [HORNS, this.horns], [NECKS, this.neck]]
        .filter(([list, id]) => id !== list[0].id).map(([list, id]) => this.labelOf(list, id))
      return on.length ? on.join(', ') : 'nessuno'
    },
    hatLabel: function () {
      return HATS.find(h => h.id === this.hat).label
    },
    glassesLabel: function () {
      return GLASSES.find(g => g.id === this.glasses).label
    },
    hasLens: function () {
      return GLASSES.find(g => g.id === this.glasses).lens !== null
    },
    lens: function () {
      return lensOf(this.glasses, { color: this.lenscolor, alpha: this.lensalpha })
    },
    haloSummary: function () {
      if (this.halo === null) return 'auto'
      return this.halo === 0 ? 'nessuno' : 'spessore ' + this.halo
    },
    headLabel: function () {
      return HEADS.find(h => h.id === this.head).label
    },
    eyesLabel: function () {
      return EYES.find(e => e.id === this.eyes).label
    },
    // elenco dei livelli: dal davanti al fondo (l'array è dal fondo al davanti)
    layers: function () {
      return [...this.objects].reverse()
    },
    selectedObject: function () {
      return this.objects.find(o => o.key === this.selected) || null
    },
    results: function () {
      return searchObjects(this.search, this.cat)
    },
    cow: function () {
      return this.objects.find(o => o.id === COW)
    },
    // riquadro del fumetto: di default sopra la testa (come prima del fumetto libero), altrimenti scarto dalla mucca
    bubbleRect: function () {
      const { w, h } = this.bubbleSize
      const c = this.cow
      if (this.bubble) return clampRect({ x: c.x + this.bubble.dx - w / 2, y: c.y + this.bubble.dy - h / 2, w, h })
      // la testa inizia 26 unità sotto la cima del viewBox; 45 px per la coda
      const headTop = c.y - cowHeightAt(c.s) / 2 + 26 * cowWidthAt(c.s) / 300
      return clampRect({ x: c.x - w / 2, y: Math.max(16, headTop - 45 - h), w, h })
    },
    // la coda si calcola sul tracciato del bordo (metà spessore dentro il riquadro)
    tailRect: function () {
      const r = this.bubbleRect
      const i = this.borderwidth / 2
      return { x: r.x + i, y: r.y + i, w: r.w - 2 * i, h: r.h - 2 * i }
    },
    tailGeo: function () {
      if (!this.bubbleSize.w) return null
      const radius = this.style === 'thought' ? this.tailRect.h / 2 : 30 - this.borderwidth / 2
      return tailGeometry(this.tailRect, mouthPoint(this.cow, this.rot), this.style === 'shout' ? 'dritta' : this.tail, radius)
    },
    speechD: function () {
      return speechPath(this.tailRect, 30 - this.borderwidth / 2, this.tailGeo)
    },
    thoughtDots: function () {
      return [[0.3, 12], [0.65, 8], [0.95, 5]].map(([t, r]) => ({ ...alongTail(this.tailGeo, t), r }))
    },
    // urlato: dietro la burst il triangolo col bordo, davanti il solo riempimento che copre il bordo della burst alla base
    shoutTail: function () {
      const { b1, b2, tip } = this.tailGeo
      const pts = ps => ps.map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ')
      const len = Math.hypot(tip.x - (b1.x + b2.x) / 2, tip.y - (b1.y + b2.y) / 2)
      const e = (this.borderwidth + 6) / len
      const back = p => ({ x: p.x + (p.x - tip.x) * e, y: p.y + (p.y - tip.y) * e })
      return { back: pts([b1, tip, b2]), front: pts([back(b1), tip, back(b2)]) }
    },
    bubbleStyle: function () {
      const n = this.msg.length
      const auto = n > 240 ? 0.75 : n > 120 ? 0.9 : 1
      // l'urlo corto è più grande; sui testi lunghi uscirebbe dallo stage
      const shout = this.style === 'shout' && n <= 60 ? 1.4 : 1
      return {
        fontSize: auto * shout * this.textsize / 100 + 'rem',
        // larghezza unica per i tre stili; altezza minima (cresce col testo)
        width: this.bubblewidth + 'px',
        minHeight: this.bubbleheight === 'auto' ? 'auto' : this.bubbleheight + 'px',
        left: this.bubbleRect.x + 'px',
        top: this.bubbleRect.y + 'px',
        // urlato: niente bordo CSS (lo dà il poligono BURST); parlato: bordo trasparente, il contorno è il tracciato SVG
        border: this.style === 'shout' ? '0' : `${this.borderwidth}px solid ${this.style === 'speech' ? 'transparent' : this.bordercolor}`
      }
    },
    query: function () {
      const q = new URLSearchParams()
      if (this.msg) q.set('msg', this.msg)
      if (this.style !== BUBBLES[0].id) q.set('style', this.style)
      if (this.title !== MOTTO) q.set('title', this.title)
      if (this.body !== BODIES[0].id) q.set('body', this.body)
      if (this.head !== HEADS[0].id) q.set('head', this.head)
      if (this.eyes !== EYES[0].id) q.set('eyes', this.eyes)
      if (this.hat !== HATS[0].id) q.set('hat', this.hat)
      if (this.glasses !== GLASSES[0].id) q.set('glasses', this.glasses)
      if (this.horns !== HORNS[0].id) q.set('horns', this.horns)
      if (this.neck !== NECKS[0].id) q.set('neck', this.neck)
      // lenti omesse se uguali ai default dell'occhiale corrente
      const lensDefault = lensOf(this.glasses, null)
      if (this.lenscolor && this.lenscolor !== lensDefault.color) q.set('lenscolor', this.lenscolor)
      if (this.lensalpha !== null && this.lensalpha !== lensDefault.alpha) q.set('lensalpha', this.lensalpha)
      if (this.rot !== 0) q.set('rot', this.rot)
      const obj = serializeObjects(this.objects)
      if (obj) q.set('obj', obj)
      if (this.textsize !== 100) q.set('textsize', this.textsize)
      if (this.borderwidth !== 8) q.set('borderwidth', this.borderwidth)
      if (this.bordercolor !== '#333') q.set('bordercolor', this.bordercolor)
      if (this.bubblewidth !== 280) q.set('bubblewidth', this.bubblewidth)
      if (this.bubbleheight !== 'auto') q.set('bubbleheight', this.bubbleheight)
      if (this.bg !== BACKGROUNDS[0].id) q.set('bg', this.bg)
      if (this.sky !== SKIES[0].id) q.set('sky', this.sky)
      if (this.weather !== WEATHERS[0].id) q.set('weather', this.weather)
      if (this.halo !== null) q.set('halo', this.halo)
      if (this.halocolor !== '#ffffff') q.set('halocolor', this.halocolor)
      if (this.haloblur !== 3) q.set('haloblur', this.haloblur)
      if (this.bubble) q.set('bubble', serializeBubble(this.bubble))
      if (this.tail !== TAILS[0].id) q.set('tail', this.tail)
      // URLSearchParams codifica ~ (separatore di `obj`): in chiaro il link resta leggibile ed è equivalente
      return q.toString().replace(/%7E/g, '~')
    }
  },
  watch: {
    // ogni occhiale ha le sue lenti: cambiando occhiale si torna ai suoi default
    glasses: function () {
      this.lenscolor = null
      this.lensalpha = null
      if (!this.hasLens && this.popover === 'lens') this.popover = null
    },
    // chiudere il gruppo Accessori chiude anche il popover delle lenti che sta dentro
    accOpen: function (open) {
      if (!open && this.popover === 'lens') this.popover = null
    },
    tracks: function () {
      this.syncClock()
    },
    // durante un gesto si salva solo alla fine (onPointerUp)
    query: function () {
      if (!this.gesture) this.persist()
    }
  },
  mounted: function () {
    // transform non cambia l'ingombro: il box esterno prende le misure scalate a mano
    this.resizeObserver = new ResizeObserver(() => this.fit())
    this.resizeObserver.observe(this.$refs.viewport)
    this.resizeObserver.observe(this.$refs.exportNode)
    // misure del fumetto in px di layout (offset* ignora lo scale dello stage)
    const measure = () => {
      const el = this.$refs.bubble
      this.bubbleSize = { w: el.offsetWidth, h: el.offsetHeight }
    }
    this.bubbleObserver = new ResizeObserver(measure)
    this.bubbleObserver.observe(this.$refs.bubble)
    measure()
    this.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    this.syncClock()
    this.onKeydown = (e) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && this.selectedObject && e.target.closest?.('.objects, .layers')) {
        e.preventDefault()
        this.removeObject(this.selectedObject)
        return
      }
      // con la finestra di aggiunta aperta Esc la chiude da sé (dialog nativo): il resto della pagina lo ignora
      if (e.key !== 'Escape' || this.$refs.picker.open) return
      // Esc chiude prima il popover, poi (su mobile) riduce il pannello
      if (this.popover) this.closePopover(true)
      else if (this.panelOpen && matchMedia(MOBILE_SHEET).matches) this.panelOpen = false
    }
    document.addEventListener('keydown', this.onKeydown)
    this.onPointerdown = (e) => {
      if (this.popover && !e.target.closest('.gear-row')) this.closePopover(false)
    }
    document.addEventListener('pointerdown', this.onPointerdown)
  },
  beforeUnmount: function () {
    this.resizeObserver.disconnect()
    cancelAnimationFrame(this.raf)
    document.removeEventListener('keydown', this.onKeydown)
    document.removeEventListener('pointerdown', this.onPointerdown)
    this.writeUrl()
  },
  methods: {
    trackStyle,
    tracksOf: function (layer) {
      return this.tracks.filter(tr => tr.layer === layer)
    },
    // orologio delle animazioni: gira solo con tracce, movimento non ridotto e nessun export in corso
    syncClock: function () {
      cancelAnimationFrame(this.raf)
      this.raf = null
      if (!this.tracks.length || this.reducedMotion?.matches || this.gifProgress !== null) {
        this.t = 0
        return
      }
      const t0 = performance.now() - this.t
      const tick = now => {
        this.t = (now - t0) % LOOP
        this.raf = requestAnimationFrame(tick)
      }
      this.raf = requestAnimationFrame(tick)
    },
    fit: function () {
      const v = this.$refs.viewport
      this.exportHeight = this.$refs.exportNode.offsetHeight
      this.scale = Math.min(1, v.clientWidth / 360, v.clientHeight / this.exportHeight)
    },
    // scorrimento circolare di un catalogo (balloon, sfondi, teste, occhi, schede)
    labelOf: function (list, id) {
      return list.find(x => x.id === id).label
    },
    step: function (list, id, dir) {
      const i = list.findIndex(x => x.id === id)
      return list[(i + dir + list.length) % list.length].id
    },
    togglePopover: function (id, e) {
      if (this.popover === id) return this.closePopover(true)
      this.popover = id
      this.popoverButton = e.currentTarget
      this.$nextTick(() => {
        const pop = document.getElementById('pop-' + id)
        pop.scrollIntoView({ block: 'nearest' })
        pop.querySelector('input, button').focus()
      })
    },
    // focus al bottone solo con Esc o bottone: dopo un clic fuori il focus va dove l'utente ha cliccato
    closePopover: function (refocus) {
      this.popover = null
      if (refocus) this.popoverButton?.focus()
    },
    objectById,
    sizeLimits,
    openPicker: function () {
      this.search = ''
      this.cat = null
      this.$refs.picker.showModal()
      this.$refs.search.focus()
    },
    // al centro, davanti a tutti e selezionato
    addObject: function (id) {
      const o = withKey(clampObject({ id, x: 180, y: 320, s: 100, r: 0, f: 0 }))
      this.objects.push(o)
      this.selected = o.key
      this.$refs.picker.close()
    },
    removeObject: function (o) {
      if (o.id === COW) return
      this.objects.splice(this.objects.indexOf(o), 1)
      if (this.selected === o.key) this.selected = null
    },
    // dir +1 = verso il davanti (fine dell'array)
    moveLayer: function (o, dir) {
      const i = this.objects.indexOf(o)
      const j = i + dir
      if (j < 0 || j >= this.objects.length) return
      this.objects.splice(i, 1)
      this.objects.splice(j, 0, o)
    },
    updateSelected: function (patch) {
      const o = this.selectedObject
      Object.assign(o, clampObject({ ...o, ...patch }))
    },
    objLabel: function (o) {
      return o.id === COW ? 'Mucca' : objectById(o.id).label
    },
    objStyle: function (o) {
      const w = o.id === COW ? cowWidthAt(o.s) : objectById(o.id).w * o.s / 100
      return { left: o.x + 'px', top: o.y + 'px', width: w + 'px', transform: 'translate(-50%, -50%) rotate(' + o.r + 'deg)' }
    },
    // coordinate del puntatore in px dello stage (lo stage è scalato di `scale`)
    stagePoint: function (e) {
      const rect = this.$refs.stage.getBoundingClientRect()
      return { x: (e.clientX - rect.left) / this.scale, y: (e.clientY - rect.top) / this.scale }
    },
    // Gesti: un dito/mouse sull'oggetto = trascina; sulla maniglia = ruota e scala attorno al centro;
    // un secondo dito ovunque sullo stage durante un gesto = pinch (scala, rotazione e spostamento)
    onPointerDown: function (e) {
      if (e.button > 0) return
      const g = this.gesture
      // il fumetto si sposta con un dito solo
      if (g && g.mode === 'bubble') return
      if (g && g.pointers.size === 1) {
        g.pointers.set(e.pointerId, this.stagePoint(e))
        capture(e)
        this.beginGesture('pinch')
        return
      }
      const el = e.target.closest('.obj')
      if (!el) {
        this.selected = null
        return
      }
      this.selected = +el.dataset.key
      this.gesture = { key: this.selected, pointers: new Map([[e.pointerId, this.stagePoint(e)]]) }
      capture(e)
      this.beginGesture(e.target.closest('.sel-handle') ? 'handle' : 'drag')
    },
    // trascinamento del fumetto: si salva lo scarto dalla mucca del riquadro già limitato allo stage
    onBubbleDown: function (e) {
      if (e.button > 0 || this.gesture) return
      const r = this.bubbleRect
      this.gesture = { mode: 'bubble', pointers: new Map([[e.pointerId, this.stagePoint(e)]]), start: { x: r.x, y: r.y } }
      this.gesture.p0 = [this.stagePoint(e)]
      capture(e)
    },
    beginGesture: function (mode) {
      const g = this.gesture
      g.mode = mode
      g.start = { ...this.objects.find(o => o.key === g.key) }
      g.p0 = [...g.pointers.values()].map(p => ({ ...p }))
    },
    onPointerMove: function (e) {
      const g = this.gesture
      if (!g || !g.pointers.has(e.pointerId)) return
      g.pointers.set(e.pointerId, this.stagePoint(e))
      if (g.mode === 'bubble') {
        const p = g.pointers.get(e.pointerId)
        const { w, h } = this.bubbleSize
        const r = clampRect({ x: g.start.x + p.x - g.p0[0].x, y: g.start.y + p.y - g.p0[0].y, w, h })
        this.bubble = { dx: Math.round(r.x + w / 2 - this.cow.x), dy: Math.round(r.y + h / 2 - this.cow.y) }
        return
      }
      const o = this.objects.find(x => x.key === g.key)
      const st = g.start
      const pts = [...g.pointers.values()]
      const next = { ...st }
      const angle = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI
      const dist = (a, b) => Math.hypot(b.x - a.x, b.y - a.y)
      if (g.mode === 'drag') {
        next.x = st.x + pts[0].x - g.p0[0].x
        next.y = st.y + pts[0].y - g.p0[0].y
      } else {
        // maniglia: segmento centro→puntatore; pinch: segmento tra le due dita (più lo spostamento del punto medio)
        const c = { x: st.x, y: st.y }
        const [a0, b0] = g.mode === 'handle' ? [c, g.p0[0]] : g.p0
        const [a1, b1] = g.mode === 'handle' ? [c, pts[0]] : pts
        if (dist(a0, b0) < 1) return
        next.s = st.s * dist(a1, b1) / dist(a0, b0)
        next.r = ((st.r + angle(a1, b1) - angle(a0, b0)) % 360 + 540) % 360 - 180
        if (g.mode === 'pinch') {
          next.x = st.x + (a1.x + b1.x - a0.x - b0.x) / 2
          next.y = st.y + (a1.y + b1.y - a0.y - b0.y) / 2
        }
      }
      Object.assign(o, clampObject({ ...next, x: Math.round(next.x), y: Math.round(next.y), s: Math.round(next.s), r: Math.round(next.r) }))
    },
    onPointerUp: function (e) {
      const g = this.gesture
      if (!g || !g.pointers.delete(e.pointerId)) return
      if (g.pointers.size === 0) {
        this.gesture = null
        this.persist()
      } else {
        // finito il pinch con un dito ancora giù: si continua a trascinare da lì
        this.beginGesture('drag')
      }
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
        hat: this.hat,
        glasses: this.glasses,
        horns: this.horns,
        neck: this.neck,
        lenscolor: this.lenscolor,
        lensalpha: this.lensalpha,
        rot: this.rot,
        obj: serializeObjects(this.objects),
        textsize: this.textsize,
        bordercolor: this.bordercolor,
        borderwidth: this.borderwidth,
        bubblewidth: this.bubblewidth,
        bubbleheight: this.bubbleheight,
        bg: this.bg,
        sky: this.sky,
        weather: this.weather,
        halo: this.halo,
        halocolor: this.halocolor,
        haloblur: this.haloblur,
        bubble: serializeBubble(this.bubble),
        tail: this.tail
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
    // GIF di un ciclo: un render di html-to-image per fotogramma, palette a 256 colori per fotogramma
    exportGif: async function () {
      this.exporting = true
      this.gifProgress = 0
      this.syncClock()
      const node = this.$refs.exportNode
      const filter = n => !n.classList?.contains('sel-ui')
      try {
        const fontEmbedCSS = await getFontEmbedCSS(node)
        const gif = GIFEncoder()
        for (let i = 0; i < FRAMES; i++) {
          this.t = i * LOOP / FRAMES
          await this.$nextTick()
          const canvas = await toCanvas(node, { pixelRatio: 1, filter, fontEmbedCSS })
          const { data, width, height } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height)
          const palette = quantize(data, 256)
          gif.writeFrame(applyPalette(data, palette), width, height, { palette, delay: 1000 / FPS, repeat: 0 })
          this.gifProgress = Math.round((i + 1) * 100 / FRAMES)
        }
        gif.finish()
        const a = document.createElement('a')
        a.href = URL.createObjectURL(new Blob([gif.bytes()], { type: 'image/gif' }))
        a.download = 'cow.gif'
        a.click()
        setTimeout(() => URL.revokeObjectURL(a.href), 1000)
      } finally {
        this.exporting = false
        this.gifProgress = null
        this.t = 0
        this.syncClock()
      }
    },
    exportPng: async function () {
      this.exporting = true
      // il PNG è il primo fotogramma delle animazioni
      cancelAnimationFrame(this.raf)
      this.t = 0
      await this.$nextTick()
      try {
        const a = document.createElement('a')
        a.href = await toPng(this.$refs.exportNode, { pixelRatio: 2, filter: n => !n.classList?.contains('sel-ui') })
        a.download = 'cow.png'
        a.click()
      } finally {
        this.exporting = false
        this.syncClock()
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

.weather {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.weather svg {
  display: block;
}

/* tracce animate: il div scorre e le copie della tessera fuori dal suo box devono restare visibili (taglia lo stage) */
.weather.anim {
  overflow: visible;
}



.bg-prato {
  background: #86B7E4 url("./assets/prato.png") repeat-x left bottom;
}

.layers {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.layers li {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px;
  border-radius: 6px;
}

.layers li.active {
  background: #e3f0ff;
}

.layer-pick {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 4px;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}

.btn.icon {
  padding: 6px 10px;
}

.thumb {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
}

.thumb svg {
  max-width: 100%;
  max-height: 100%;
  overflow: visible;
}

.thumb.flipped svg {
  transform: scaleX(-1);
}

.hint {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.picker {
  width: min(560px, 92vw);
  max-height: 80dvh;
  padding: 16px;
  border: 0;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.35);
}

.picker::backdrop {
  background: rgba(0, 0, 0, 0.4);
}

.picker-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.picker-head h2 {
  margin: 0;
  font-size: 1.3rem;
}

.picker-grid {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
  gap: 8px;
}

.picker-grid button {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 4px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #f7f9fb;
  font-size: 0.8rem;
  cursor: pointer;
}

.picker-grid button:hover,
.picker-grid button:focus-visible {
  border-color: #007bff;
  background: #e3f0ff;
}

.picker-grid .thumb {
  width: 64px;
  height: 56px;
}

/* chip delle categorie: una sola attiva, su mobile scorrono in orizzontale */
.picker-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.chip {
  padding: 4px 10px;
  border: 1px solid #ced4da;
  border-radius: 999px;
  background: #fff;
  font-size: 0.85rem;
  white-space: nowrap;
  cursor: pointer;
}

.chip[aria-pressed="true"] {
  background: #007bff;
  border-color: #007bff;
  color: #fff;
}

/* su mobile la finestra occupa tutto lo schermo */
@media (max-width: 767.98px) {
  .picker {
    box-sizing: border-box;
    width: 100%;
    max-width: none;
    height: 100%;
    max-height: none;
    margin: 0;
    border-radius: 0;
  }

  .picker-cats {
    flex-wrap: nowrap;
    overflow-x: auto;
  }
}

.objects {
  position: absolute;
  inset: 0;
  /* i gesti non scorrono né ingrandiscono la pagina */
  touch-action: none;
}

.obj {
  position: absolute;
  cursor: grab;
  outline: none;
}

.obj-art.flipped {
  transform: scaleX(-1);
}

/* overflow visibile: corna, cappelli e visiere ruotati possono uscire dal viewBox */
.obj-art svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

/* cornice e maniglia a misura di schermo: divise per la scala dello stage */
.sel-frame {
  position: absolute;
  inset: calc(-4px / var(--k));
  border: calc(2px / var(--k)) dashed #007bff;
  pointer-events: none;
}

.obj:focus-visible .sel-frame {
  border-style: solid;
}

.sel-handle {
  position: absolute;
  right: calc(-16px / var(--k));
  bottom: calc(-16px / var(--k));
  width: calc(28px / var(--k));
  height: calc(28px / var(--k));
  border-radius: 50%;
  background: #007bff;
  border: calc(3px / var(--k)) solid #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
  cursor: nwse-resize;
}

/* riga con ingranaggio: il popover si apre sotto, dentro il pannello (che lo contiene e lo fa scorrere) */
.group-toggle {
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  text-align: left;
}

.group-toggle span {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.acc-group {
  display: flex;
  flex-direction: column;
  gap: inherit;
  padding-left: 10px;
  border-left: 3px solid #e3f0ff;
}

.gear-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
}

.gear-row > .stepper,
.gear-row > .grow {
  flex: 1;
}

.popover {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: #fff;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.color-input {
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
  inset: 0;
  /* solo il riquadro del fumetto è interattivo: coda e resto dello slot lasciano passare i gesti */
  pointer-events: none;
  z-index: 1;
}

.bubble-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

div.bubble {
  position: absolute;
  pointer-events: auto;
  cursor: grab;
  touch-action: none;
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

/* parlato: contorno nel tracciato SVG, il riquadro resta trasparente */
div.speech {
  background: none;
}
</style>
