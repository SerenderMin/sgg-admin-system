import type { RouteRecordRaw } from 'vue-router'
const login = () => import('@/views/Login.vue')
// const home = () => import('@/views/Home.vue')
const home = () => import('@/layout/index.vue')
const notFound = () => import('@/views/404.vue')

// const initHome = () => import('@/views/Home.vue')

export const routes = [
  // {
  //   path: '/',
  //   redirect: '/home',
  //   meta: {
  //     title: '登录',
  //     icon: 'happy'
  //   }
  // },
  {
    name: 'Login',
    path: '/login',
    component: login,
    meta: {
      title: '登录'
    }
  },
  {
    name: 'Home',
    path: '/',
    component: home,
    redirect: '/home',
    children: []
  },
  {
    name: 'NotFound',
    path: '/404',
    component: notFound
  },
  // {
  //   path: '/:pathMatch(.*)*',
  //   redirect: '/404'
  // }
] satisfies RouteRecordRaw[]