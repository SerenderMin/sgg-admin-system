<template>
  <div class="logo" v-if="logoSettings.isLogoAllowed">
    <img :src="logoSettings.logo" alt="Content">
    <p>{{ logoSettings.title }}</p>
  </div>
</template>

<script setup lang="ts">
import { logoSettings } from '@/settings.ts';
defineOptions({
  name: 'MyLogo'
})
</script>

<style scoped lang="scss">
// 样式
.logo {
  display: flex;
  width: 100%;
  height: $table-bar-height;
  padding: 0.5vw;
  align-items: center;

  // background-color: #E5E9EC;
  // color: #D1B1CB;

  img {
    width: 5vw;
    height: 5vw;
  }

  p {
    padding-left: 1vw;
    font-size: $logo-font-size;
    font-weight: 600;
    color: #EAFDF8;
  }
}
</style>