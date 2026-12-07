import { defineStore } from "pinia"
import { ref } from 'vue'
import type { RouteRecordRaw } from "vue-router"
import router from '@/router'
import type { MenuRoute } from './type'


export const useRoutes = defineStore('routesStore', () => {
  const menuList = ref<MenuRoute[]>([])
  const isReady = ref<boolean>(false)
  const removeFns: (() => void)[] = []
  const addRoutes = (routes: MenuRoute[]) => {
    routes.forEach((e) => {
      removeFns.push(router.addRoute('Home', e as unknown as RouteRecordRaw))
    })
    menuList.value = routes
    isReady.value = true
  }

  const resetRoutes = () => {
    removeFns.forEach((remove) => remove())
    removeFns.length = 0
    menuList.value = []
    isReady.value = false
  }

  return { menuList, isReady, addRoutes, resetRoutes }
})

