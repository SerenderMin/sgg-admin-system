import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ElNotification } from 'element-plus'

export const useSettingStore = defineStore('settingStore', () => {
  const refresh = ref(false)
  const loading = ref(false)
  let timer: number | null = null

  const startRefresh = () => {
    if (loading.value) return

    loading.value = true
    refresh.value = !refresh.value

    timer = setTimeout(() => {
      loading.value = false
      ElNotification.error({
        title: '刷新超时',
        message: '请检查网络后重试',
        duration: 1000
      })
    }, 5000)
  }

  const endRefresh = () => {
    loading.value = false
    if (timer) clearTimeout(timer)
    timer = null
  }

  return { refresh, loading, startRefresh, endRefresh }
})