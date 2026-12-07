<template>
  <div class="middle-container">
    <VisitorMap />
    <VisitorTrend />
  </div>
</template>

<script setup lang="ts">
import VisitorMap from '@/components/middle/visitor-map.vue'
import VisitorTrend from '@/components/middle/visitor-trend.vue'

defineOptions({
  name: 'DataScreenMiddle'
})
</script>

<style scoped lang="scss">
.middle-container {
  display: grid;
  grid-template-rows: 2.2fr 1fr;
  gap: 1vw;
  height: 100%;
  min-height: 0;
}
</style>