import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

import './styles/tokens.css'
import './styles/reset.css'
import './styles/global.css'
import './styles/desktop.css'

// 兜底：以 history 形式路径（无 #）打开或刷新页面时，统一重定向到 hash 形式，
// 保证刷新后仍定位到正确路由（hash 模式本身刷新会保持 #/路径）。
if (!window.location.hash && window.location.pathname !== '/') {
  window.location.replace(
    `${window.location.origin}/#${window.location.pathname}${window.location.search}`
  )
}

const app = createApp(App)

// Pinia 必须先于 router 安装：路由守卫内会读取进度状态
app.use(createPinia())
app.use(router)
app.mount('#app')
