import { createApp } from 'vue'
import App from './App.vue'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faChevronLeft, faChevronRight, faChevronDown, faChevronUp, faCog, faShapes, faPlus, faArrowsAltH, faTrash, faTimes, faBrain, faDownload, faLink, faCheck, faFont, faImage, faBullhorn } from '@fortawesome/free-solid-svg-icons'
import { faComment } from '@fortawesome/free-regular-svg-icons'
import './style.css'

library.add(faChevronLeft, faChevronRight, faChevronDown, faChevronUp, faCog, faShapes, faPlus, faArrowsAltH, faTrash, faTimes, faBrain, faDownload, faComment, faLink, faCheck, faFont, faImage, faBullhorn)

createApp(App)
  .component('font-awesome-icon', FontAwesomeIcon)
  .mount('#app')
