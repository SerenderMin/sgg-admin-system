<template>
  <div class="data-screen">
    <div class="data-screen__header">
      <TopHeader />
    </div>
    <div class="data-screen__body">
      <LeftPanel />
      <MiddlePanel />
      <RightPanel />
    </div>
  </div>
</template>

<script setup lang="ts">
import TopHeader from '@/components/top/index.vue'
import LeftPanel from './left.vue'
import MiddlePanel from './middle.vue'
import RightPanel from './right.vue'

defineOptions({
  name: 'DataScreenPage'
})
</script>

<style scoped lang="scss">
.data-screen {
  --screen-text: #7c616c;
  --screen-text-light: #9d8a94;
  --screen-blue: #bde0fe;
  --screen-pink: #ffc8dd;
  --screen-purple: #cdb4db;
  --screen-mauve: #bcabae;

  display: flex;
  flex-direction: column;
  gap: 0.9vh;
  width: 100vw;
  height: 100vh;
  padding: 1vh 1vw;
  overflow: hidden;
  color: var(--screen-text);
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background:
    radial-gradient(circle at 12% 16%,
      rgb(189 224 254 / 55%),
      transparent 30%),
    radial-gradient(circle at 88% 10%,
      rgb(255 200 221 / 50%),
      transparent 32%),
    radial-gradient(circle at 50% 108%,
      rgb(205 180 219 / 50%),
      transparent 46%),
    linear-gradient(135deg, #eafdf8 0%, #f8eff5 52%, #f1ebf8 100%);

  &__header {
    flex: 0 0 9vh;
    min-height: 64px;
  }

  &__body {
    display: grid;
    flex: 1;
    grid-template-columns: 23% 1fr 23%;
    gap: 1vw;
    min-height: 0;
  }

  &__body>* {
    min-height: 0;
  }
}
</style>