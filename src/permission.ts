// 路由鉴权
import router from '@/router'

import { documentSettings } from './settings.ts'

import nprogress from 'nprogress'

import type {
  RouteLocationNormalized
} from 'vue-router'

import { useUserStore } from './store/useUser'

import { useRoutes } from './store/useRoutes/index.ts'

import { buildAccessibleRoutes, normalizeAllowRoutes } from './utils/permission-routes.ts'

import { ElNotification } from 'element-plus'

import menuRoutes from '@/router/menu-routes'
import type { MenuRoute } from './store/useRoutes/type.ts'


router.beforeEach(async (to: RouteLocationNormalized, __from: RouteLocationNormalized) => {
  const userStore = useUserStore()
  const routesStore = useRoutes()

  nprogress.start()

  if (!userStore.token) {
    nprogress.done()
    return to.path === '/login' ? true : `/login?to=${to.path}`
  }
  if (to.path === '/login') {
    nprogress.done()
    return '/home'
  }
  if (!routesStore.isReady) {
    try {
      await userStore.userInfo()
      const allowed = normalizeAllowRoutes(userStore.routes)
      const accessible = buildAccessibleRoutes(menuRoutes, allowed)
      routesStore.addRoutes(accessible as MenuRoute[])
      return to.fullPath
    } catch {
      userStore.reset()
      routesStore.resetRoutes()
      nprogress.done()
      ElNotification.error('Token失效，请重新登录')
      return '/login'
    }
  }
  if (to.matched.length === 0) {
    nprogress.done()
    return '/404'
  }
  return true
}
)

router.afterEach((to: RouteLocationNormalized, __from: RouteLocationNormalized) => {
  document.title = `${documentSettings.title}--${to.meta.title}`
  nprogress.done()
})