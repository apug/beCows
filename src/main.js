import { createApp } from 'vue'
import App from './App.vue'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faSlidersH, faTimes, faBrain, faDownload, faLink, faCheck } from '@fortawesome/free-solid-svg-icons'
import { faComment } from '@fortawesome/free-regular-svg-icons'
import './style.css'

library.add(faSlidersH, faTimes, faBrain, faDownload, faComment, faLink, faCheck)

createApp(App)
  .component('font-awesome-icon', FontAwesomeIcon)
  .mount('#app')
