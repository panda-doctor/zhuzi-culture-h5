import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

import './styles/tokens.css'
import './styles/reset.css'
import './styles/global.css'
import './styles/desktop.css'

const app = createApp(App)

// Pinia 必须先于 router 安装：路由守卫内会读取进度状态
app.use(createPinia())
app.use(router)
app.mount('#app')
