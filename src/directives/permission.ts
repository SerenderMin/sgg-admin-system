import type { Directive } from 'vue'
import { useUserStore } from '@/store/useUser'

export const permission: Directive<HTMLElement, string> = {
  mounted(el, binding) {
    const userStore = useUserStore()
    const hasPermission = userStore.routes.includes(binding.value)
    if (!hasPermission) {
      el.parentNode?.removeChild(el)
    }
  }
}