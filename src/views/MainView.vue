<template>
  <RouterView v-slot="{ Component }">
    <Transition mode="out-in" name="fade">
      <!-- 主要内容 -->
      <component :is="Component" :key="`${$router.fullPath}-${settingStore.refresh}`"></component>
    </Transition>
  </RouterView>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useSettingStore } from '@/store/useLayoutSetting'

defineOptions({
  name: 'MainView'
})

const $router = useRoute()

const settingStore = useSettingStore()

// const inLoading = () => {
//   console.log('loading状态')
// }

// const loadingDown = () => {
//   settingStore.endLoading()
//   console.log('加载完成')
// }

</script>

<style scoped lang="scss">
// 样式
.fade-enter-from {
  opacity: 0;
}

.fade-enter-active {
  transition: opacity 0.5s ease;
}

.fade-enter-to {
  opacity: 1;
}
</style>