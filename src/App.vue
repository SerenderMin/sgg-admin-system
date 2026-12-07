<template>
  <main class="app">
    <RouterView></RouterView>
  </main>
</template>

<script lang="ts" setup>
</script>

<style lang="scss" scoped>
// $text-color / flex-center 来自 variables.scss（vite.config.ts 已全局注入）
.app {
  width: 100%;
  min-height: 100vh;
}
</style>
