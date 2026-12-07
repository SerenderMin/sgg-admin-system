import { defineStore } from 'pinia'
import { ref } from 'vue'
import { reqInfo, reqLogin, reqLogout } from '@/api/user'
import { setToken, getToken, removeToken } from '@/utils/token'
import type { LoginForm } from '@/api/user/type'
import { getUsername, setUsername, getAvatar, setAvatar, removeUsername, removeAvatar } from '@/utils/user-info'
import { useRoutes } from '@/store/useRoutes'

export const useUserStore = defineStore('User', () => {
  const token = ref(getToken())
  const username = ref(getUsername())
  const avatar = ref(getAvatar())
  const routes = ref<string[]>([])
  const buttons = ref<string[]>([])
  const roles = ref<string[]>([])
  const userLogin = async (userData: LoginForm) => {
    const res = await reqLogin(userData)

    if (res.data.code === 200) {
      token.value = setToken(res.data.data)
      return Promise.resolve('ok')
    } else {
      throw new Error(res.data.message)
    }
  }

  const userInfo = async () => {
    const res = await reqInfo()

    if (res.data.code === 200 && res.data.data) {
      const info = res.data.data
      username.value = setUsername(info.name)
      avatar.value = setAvatar(info.avatar)
      routes.value = info.routes ?? []
      buttons.value = info.buttons ?? []
      roles.value = info.roles ?? []
    } else {
      throw new Error(res.data.message)
    }
  }

  const reset = () => {
    token.value = null
    removeToken()
    username.value = null
    removeUsername()
    avatar.value = null
    removeAvatar()
    routes.value = []
    buttons.value = []
    roles.value = []
  }

  const setProfile = (name?: string, avatarUrl?: string) => {
    if (name) username.value = setUsername(name)
    if (avatarUrl) avatar.value = setAvatar(avatarUrl)
  }

  const userLogout = async () => {
    try {
      await reqLogout()
    } finally {
      reset()
      const routesStore = useRoutes()
      routesStore.resetRoutes()
    }
  }



  return { token, username, avatar, routes, buttons, roles, reset, userLogin, userInfo, userLogout, setProfile }
})
