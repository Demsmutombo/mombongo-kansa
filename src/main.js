import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// Import du CSS pour emojis blancs
import './assets/css/emoji-visibilite.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
