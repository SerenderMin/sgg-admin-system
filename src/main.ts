import { createApp } from 'vue'
import App from './App.vue'
// 引入全局样式（reset + 全局变量 + 全局 scss）
import '@/styles/index.scss'

const app = createApp(App)

app.mount('#app')
