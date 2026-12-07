<template>
  <div class="right-container">
    <ScenicRank />
    <AnnualCompare />
    <ChannelStat />
  </div>
</template>

<script setup lang="ts">
import ScenicRank from '@/components/right/scenic-rank.vue'
import AnnualCompare from '@/components/right/annual-compare.vue'
import ChannelStat from '@/components/right/channel-stat.vue'

defineOptions({
  name: 'DataScreenRight'
})
</script>

<style scoped lang="scss">
.right-container {
  display: grid;
  grid-template-rows: 1.2fr 0.9fr 1fr;
  gap: 1vw;
  height: 100%;
  min-height: 0;
}
</style>