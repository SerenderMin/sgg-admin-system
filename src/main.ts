import { createApp } from 'vue'
import type { Component } from 'vue'
import App from './App.vue'
// 引入全局样式（reset + 全局变量 + 全局 scss）
import '@/styles/index.scss'
import '@/styles/element-plus.scss'

import router from '@/router/index.ts'
import pinia from '@/store/index.ts'
import { HomeFilled, Monitor, Lock, User, UserFilled, Grid, ShoppingBag, ShoppingCart, DataBoard, View } from '@element-plus/icons-vue'
// main.ts
import './permission.ts'
import { permission } from '@/directives/permission.ts'
import 'element-plus/es/components/message/style/css'
import 'element-plus/es/components/message-box/style/css'
import 'element-plus/es/components/notification/style/css'
import 'element-plus/es/components/loading/style/css'

const app = createApp(App)
const icons: Record<string, Component> = {
  HomeFilled, Monitor, Lock, User, UserFilled, Grid, ShoppingBag, ShoppingCart, DataBoard, View
}

Object.entries(icons).forEach(([name, comp]) => app.component(name, comp))
app.use(router)
app.use(pinia)
app.directive('permission', permission)

app.mount('#app')
