<template>
  <div class="table-bar-container">
    <BarLeft></BarLeft>
    <BarRight></BarRight>
  </div>
</template>

<script setup lang="ts">
import BarLeft from './BarLeft.vue'
import BarRight from './BarRight.vue'

defineOptions({
  name: 'TableBar'
})
</script>

<style scoped lang="scss">
// 样式
.table-bar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 100%;
}
</style>