import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './assets/style.css'

// Import views
import Home from './views/Home.vue'
import GoogleSearch from './views/GoogleSearch.vue'
import GoogleImages from './views/GoogleImages.vue'
import GoogleMaps from './views/GoogleMaps.vue'
import GoogleTranslate from './views/GoogleTranslate.vue'
import YouTube from './views/YouTube.vue'

// Define routes
const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/google-search', name: 'GoogleSearch', component: GoogleSearch },
  { path: '/google-images', name: 'GoogleImages', component: GoogleImages },
  { path: '/google-maps', name: 'GoogleMaps', component: GoogleMaps },
  { path: '/google-translate', name: 'GoogleTranslate', component: GoogleTranslate },
  { path: '/youtube', name: 'YouTube', component: YouTube }
]

// Create router
const router = createRouter({
  history: createWebHistory(),
  routes
})

// Create and mount app
const app = createApp(App)
app.use(router)
app.mount('#app')
