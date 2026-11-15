<template>
  <main class="app">
    <h1>{{ title }}</h1>
    <p class="desc">Vue 3 + TypeScript + Vite + Element Plus 模板已就绪</p>
    <el-button type="primary" @click="count++">点击了 {{ count }} 次</el-button>
  </main>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

// 环境变量在 vite-env.d.ts 中有类型声明
const title = import.meta.env.VITE_APP_TITLE
const count = ref(0)
</script>

<style lang="scss" scoped>
// $text-color / flex-center 来自 variables.scss（vite.config.ts 已全局注入）
.app {
  @include flex-center;

  flex-direction: column;
  gap: 16px;
  min-height: 100vh;
}

.desc {
  color: $text-color;
}
</style>
