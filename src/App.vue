<template>
  <div id="app" class="container">
    <div class="row">
      <h1 class="col text-center">There's no why, only beCows.</h1>
    </div>
    <div class="mainView row justify-content-center" ref="mainView">
      <div class="col">
        <div style="white-space: pre-line"
             class="bubble " :class="{'thought': is_thinking, 'speech': !is_thinking}"
             :style="bubbleStyle">
          <textarea class="form-control" v-model="msg" v-if="edit"></textarea>
          <div v-else>{{ msg }}</div>
        </div>
        <div class="cow" :class="cowtype" ref="cow"></div>
      </div>
    </div>
    <div class="row justify-content-center">
      <div class="btn-toolbar">

        <button type="button" class="btn btn-primary m-1" @click="toggleEdit()">
          <font-awesome-icon :icon="edit?'save':'edit'"></font-awesome-icon>
        </button>

        <button class="btn btn-primary m-1" @click="toggleThought()">
          <font-awesome-icon :icon="is_thinking?['fas','brain']:['far','comment']"></font-awesome-icon>
        </button>

        <select class="form-control m-1" v-model="cowtype" @change="persist()" aria-label="Mucca">
          <option v-for="c in cows" :key="c.id" :value="c.id">{{ c.label }}</option>
        </select>

        <button class="btn btn-primary m-1" @click="copyLink()" aria-label="Copia link condivisibile">
          <font-awesome-icon :icon="copied?'check':'link'"></font-awesome-icon>
        </button>

        <a class="btn btn-primary m-1" ref="download" :href="output || null" download="cow.png">
          <font-awesome-icon icon="download"></font-awesome-icon>
        </a>
      </div>
    </div>
  </div>
</template>

<script>
import { toPng } from 'html-to-image'

const COWS = [
  { id: 'cow1', label: 'Classica' },
  { id: 'cow-brown', label: 'Bruna' },
  { id: 'cow-pink', label: 'Rosa' }
]
const STORAGE_KEY = 'becows'

// Lo stato condivisibile viaggia nel query param; localStorage è il fallback al ritorno senza link
function initialState() {
  const q = new URLSearchParams(location.search)
  let saved = {}
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    // stato salvato corrotto: si riparte da vuoto
  }
  const cow = q.get('cow') ?? saved.cow
  return {
    msg: q.get('msg') ?? saved.msg ?? '',
    is_thinking: (q.get('style') ?? saved.style) === 'thought',
    cowtype: COWS.some(c => c.id === cow) ? cow : 'cow1'
  }
}

export default {
  name: 'App',
  data: function () {
    return {
      ...initialState(),
      cows: COWS,
      output: '',
      edit: false,
      copied: false
    }
  },
  computed: {
    bubbleStyle: function () {
      const n = this.msg.length
      return { fontSize: n > 240 ? '0.75rem' : n > 120 ? '0.9rem' : '1rem' }
    }
  },
  mounted: function () {
    this.render()
  },
  methods: {
    toggleEdit: function () {
      this.edit = !this.edit;
      if (!this.edit) {
        this.persist()
      }
    },
    toggleThought: function () {
      this.is_thinking = !this.is_thinking
      this.persist()
    },
    persist: function () {
      const q = new URLSearchParams()
      if (this.msg) q.set('msg', this.msg)
      if (this.is_thinking) q.set('style', 'thought')
      if (this.cowtype !== 'cow1') q.set('cow', this.cowtype)
      const qs = q.toString()
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''))
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        msg: this.msg,
        style: this.is_thinking ? 'thought' : 'speech',
        cow: this.cowtype
      }))
      this.render()
    },
    render: function () {
      toPng(this.$refs.mainView).then((out) => {
        this.output = out;
      });
    },
    copyLink: function () {
      navigator.clipboard.writeText(location.href).then(() => {
        this.copied = true
        setTimeout(() => { this.copied = false }, 1500)
      })
    }
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css?family=Coming+Soon');

* {
  font-family: 'Coming Soon';
}

.mainView {
  background-color: #86B7E4;
  background-image: url("./assets/cow1-bg.png");
  background-repeat: repeat-x;
  background-position: left bottom;
}

.cow {
  min-height: 330px;
  background-image: url("./assets/cow1.png");
  background-repeat: no-repeat;
  background-position: center bottom;
}

/* Varianti colore senza asset nuovi: filtri sulla stessa mucca */
.cow-brown {
  filter: sepia(0.55) saturate(2.2);
}

.cow-pink {
  filter: sepia(0.5) saturate(3) hue-rotate(310deg);
}

div.bubble {
  position: relative;
  width: min(280px, 100%);
  text-align: center;
  line-height: 1.4em;
  margin: 5px auto 40px auto;
  background-color: #fff;
  border: 8px solid #333;
  border-radius: 30px;
  font-family: 'Coming Soon';
  padding: 20px;

  font-weight: bold;
}

div.thought {
  width: min(280px, 100%);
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

.bubble textarea {
  font: inherit;
}

.btn-toolbar select {
  width: auto;
}

@media (max-width: 420px) {
  .cow {
    min-height: 250px;
    background-size: auto 230px;
  }
}

</style>
